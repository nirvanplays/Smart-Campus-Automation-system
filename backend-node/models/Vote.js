const mongoose = require('mongoose');

const voteSchema = new mongoose.Schema({
  title:       { type: String, required: true },
  description: { type: String },
  options: [{
    label: { type: String, required: true },
    votes: { type: Number, default: 0 },
  }],
  createdBy:  { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  isActive:   { type: Boolean, default: true },
  expiresAt:  { type: Date },
}, { timestamps: true });

module.exports = mongoose.model('Vote', voteSchema);
