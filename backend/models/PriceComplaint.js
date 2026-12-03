const mongoose = require('mongoose');

const priceComplaintSchema = new mongoose.Schema(
  {
    resident: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    ward: {
      type: String,
      required: [true, 'Please select a ward'],
    },
    tankerRegNumber: {
      type: String,
      required: [true, 'Please provide tanker registration number'],
      uppercase: true,
      trim: true,
    },
    capacityLiters: {
      type: Number,
      enum: [6000, 12000],
      default: 6000,
    },
    priceCharged: {
      type: Number,
      required: [true, 'Please enter the price charged'],
    },
    description: {
      type: String,
      required: [true, 'Please provide brief details'],
      trim: true,
    },
    status: {
      type: String,
      enum: ['open', 'reviewed', 'action_taken'],
      default: 'open',
    },
    adminRemarks: {
      type: String,
      default: '',
      trim: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('PriceComplaint', priceComplaintSchema);
