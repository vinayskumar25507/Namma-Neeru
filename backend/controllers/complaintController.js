const PriceComplaint = require('../models/PriceComplaint');

exports.createComplaint = async (req, res) => {
  try {
    const { ward, tankerRegNumber, capacityLiters, priceCharged, description } = req.body;
    if (!ward || !tankerRegNumber || !priceCharged || !description) {
      return res.status(400).json({ message: 'All complaint fields are required' });
    }

    const complaint = await PriceComplaint.create({
      resident: req.user._id,
      ward,
      tankerRegNumber,
      capacityLiters: Number(capacityLiters) === 12000 ? 12000 : 6000,
      priceCharged: Number(priceCharged),
      description,
    });

    res.status(201).json(complaint);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getMyComplaints = async (req, res) => {
  try {
    const complaints = await PriceComplaint.find({ resident: req.user._id }).sort({
      createdAt: -1,
    });
    res.json(complaints);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getAllComplaints = async (req, res) => {
  try {
    const complaints = await PriceComplaint.find()
      .populate('resident', 'name email phone')
      .sort({ createdAt: -1 });
    res.json(complaints);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateComplaintStatus = async (req, res) => {
  try {
    const { status, adminRemarks } = req.body;
    const complaint = await PriceComplaint.findById(req.params.id);
    if (!complaint) {
      return res.status(404).json({ message: 'Complaint not found' });
    }

    if (['open', 'reviewed', 'action_taken'].includes(status)) {
      complaint.status = status;
    }
    if (adminRemarks !== undefined) {
      complaint.adminRemarks = adminRemarks;
    }

    await complaint.save();
    const populated = await PriceComplaint.findById(complaint._id).populate(
      'resident',
      'name email phone'
    );
    res.json(populated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
