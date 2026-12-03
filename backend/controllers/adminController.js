const User = require('../models/User');
const WaterRequest = require('../models/WaterRequest');
const PriceComplaint = require('../models/PriceComplaint');

exports.getDashboardStats = async (req, res) => {
  try {
    const [
      totalRequests,
      pendingRequests,
      assignedRequests,
      deliveredRequests,
      totalComplaints,
      openComplaints,
      totalOperators,
      verifiedOperators,
      wardStats,
    ] = await Promise.all([
      WaterRequest.countDocuments(),
      WaterRequest.countDocuments({ status: 'pending' }),
      WaterRequest.countDocuments({ status: 'assigned' }),
      WaterRequest.countDocuments({ status: 'delivered' }),
      PriceComplaint.countDocuments(),
      PriceComplaint.countDocuments({ status: 'open' }),
      User.countDocuments({ role: 'operator' }),
      User.countDocuments({ role: 'operator', isVerified: true }),
      WaterRequest.aggregate([
        { $match: { status: { $ne: 'cancelled' } } },
        { $group: { _id: '$ward', requests: { $sum: 1 } } },
        { $sort: { requests: -1 } },
        { $limit: 10 },
        { $project: { _id: 0, ward: '$_id', requests: 1 } },
      ]),
    ]);

    res.json({
      summary: {
        totalRequests,
        pendingRequests,
        assignedRequests,
        deliveredRequests,
        totalComplaints,
        openComplaints,
        totalOperators,
        verifiedOperators,
      },
      wardStats,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getAllRequests = async (req, res) => {
  try {
    const requests = await WaterRequest.find()
      .populate('resident', 'name email phone')
      .populate('assignedOperator', 'name phone vehicleNumber')
      .sort({ createdAt: -1 });
    res.json(requests);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getOperators = async (req, res) => {
  try {
    const operators = await User.find({ role: 'operator' })
      .select('-password')
      .sort({ createdAt: -1 });
    res.json(operators);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.toggleVerifyOperator = async (req, res) => {
  try {
    const operator = await User.findOne({ _id: req.params.id, role: 'operator' });
    if (!operator) {
      return res.status(404).json({ message: 'Tanker operator not found' });
    }

    operator.isVerified = !operator.isVerified;
    await operator.save();

    res.json({
      _id: operator._id,
      name: operator.name,
      email: operator.email,
      ward: operator.ward,
      phone: operator.phone,
      vehicleNumber: operator.vehicleNumber,
      isVerified: operator.isVerified,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
