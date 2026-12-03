const mongoose = require('mongoose');

const waterRequestSchema = new mongoose.Schema(
  {
    resident: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    ward: {
      type: String,
      required: [true, 'Please select a Bangalore ward'],
    },
    address: {
      type: String,
      required: [true, 'Please provide delivery address'],
      trim: true,
    },
    capacityLiters: {
      type: Number,
      enum: [6000, 12000],
      default: 6000,
    },
    estimatedPrice: {
      type: Number,
      default: 600,
    },
    urgency: {
      type: String,
      enum: ['normal', 'critical'],
      default: 'normal',
    },
    status: {
      type: String,
      enum: ['pending', 'assigned', 'delivered', 'cancelled'],
      default: 'pending',
    },
    assignedOperator: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null,
    },
    notes: {
      type: String,
      default: '',
      trim: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('WaterRequest', waterRequestSchema);
