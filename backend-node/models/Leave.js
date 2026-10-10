const mongoose = require('mongoose');

const leaveSchema = new mongoose.Schema({
  userId:      { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  name:        { type: String, required: true },
  role:        { type: String, required: true },
  startDate:   { type: String, required: true },
  endDate:     { type: String, required: true },
  reason:      { type: String, required: true },
  status:      { type: String, default: 'Pending', enum: ['Pending', 'Approved', 'Rejected'] },
  dateApplied: { type: String, default: () => new Date().toLocaleDateString() }
}, { timestamps: true });

module.exports = mongoose.model('Leave', leaveSchema);
