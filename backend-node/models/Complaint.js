const mongoose = require('mongoose');

const complaintSchema = new mongoose.Schema({
  userId:      { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  subject:     { type: String, required: true },
  description: { type: String, required: true },
  category:    { type: String, enum: ['food', 'hostel', 'academics', 'transport', 'other'], default: 'other' },
  status:      { type: String, enum: ['open', 'in-progress', 'resolved', 'closed'], default: 'open' },
}, { timestamps: true });

module.exports = mongoose.model('Complaint', complaintSchema);
