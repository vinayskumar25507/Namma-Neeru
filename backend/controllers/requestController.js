const WaterRequest = require('../models/WaterRequest');

const calculateFairPrice = (capacityLiters) => {
  return Number(capacityLiters) === 12000 ? 1000 : 600;
};

exports.createRequest = async (req, res) => {
  try {
    const { ward, address, capacityLiters, urgency, notes } = req.body;
    if (!ward || !address) {
      return res.status(400).json({ message: 'Ward and delivery address are required' });
    }

    const capacity = Number(capacityLiters) === 12000 ? 12000 : 6000;
    const request = await WaterRequest.create({
      resident: req.user._id,
      ward,
      address,
      capacityLiters: capacity,
      estimatedPrice: calculateFairPrice(capacity),
      urgency: urgency === 'critical' ? 'critical' : 'normal',
      notes: notes || '',
    });

    res.status(201).json(request);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getMyRequests = async (req, res) => {
  try {
    const requests = await WaterRequest.find({ resident: req.user._id })
      .populate('assignedOperator', 'name phone vehicleNumber')
      .sort({ createdAt: -1 });
    res.json(requests);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.cancelRequest = async (req, res) => {
  try {
    const request = await WaterRequest.findById(req.params.id);
    if (!request) {
      return res.status(404).json({ message: 'Request not found' });
    }
    if (request.resident.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to cancel this request' });
    }
    if (request.status !== 'pending') {
      return res.status(400).json({ message: 'Only pending requests can be cancelled' });
    }

    request.status = 'cancelled';
    await request.save();
    res.json(request);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getOperatorRequests = async (req, res) => {
  try {
    const { ward } = req.query;
    const pendingFilter = { status: 'pending' };
    if (ward && ward !== 'All') {
      pendingFilter.ward = ward;
    }

    const [available, myJobs] = await Promise.all([
      WaterRequest.find(pendingFilter)
        .populate('resident', 'name phone')
        .sort({ urgency: 1, createdAt: -1 }),
      WaterRequest.find({ assignedOperator: req.user._id })
        .populate('resident', 'name phone')
        .sort({ updatedAt: -1 }),
    ]);

    res.json({
      isVerified: req.user.isVerified,
      available,
      myJobs,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.acceptRequest = async (req, res) => {
  try {
    if (!req.user.isVerified) {
      return res.status(403).json({
        message: 'Your operator account is pending BWSSB Admin verification',
      });
    }

    const request = await WaterRequest.findById(req.params.id);
    if (!request) {
      return res.status(404).json({ message: 'Water request not found' });
    }
    if (request.status !== 'pending') {
      return res.status(400).json({ message: 'This request is no longer pending' });
    }

    request.status = 'assigned';
    request.assignedOperator = req.user._id;
    await request.save();

    const populated = await WaterRequest.findById(request._id).populate('resident', 'name phone');
    res.json(populated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.markDelivered = async (req, res) => {
  try {
    const request = await WaterRequest.findById(req.params.id);
    if (!request) {
      return res.status(404).json({ message: 'Water request not found' });
    }
    if (
      !request.assignedOperator ||
      request.assignedOperator.toString() !== req.user._id.toString()
    ) {
      return res.status(403).json({ message: 'This job is not assigned to you' });
    }
    if (request.status !== 'assigned') {
      return res.status(400).json({ message: 'Only assigned requests can be marked delivered' });
    }

    request.status = 'delivered';
    await request.save();
    res.json(request);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
