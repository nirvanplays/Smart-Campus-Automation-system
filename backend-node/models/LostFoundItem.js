const mongoose = require('mongoose');

const LostFoundItemSchema = new mongoose.Schema({
  itemName: { type: String, required: true },
  category: { type: String, required: true },
  description: { type: String, required: true },
  type: { type: String, enum: ['Lost', 'Found'], required: true },
  status: { type: String, enum: ['Open', 'Claimed'], default: 'Open' },
  contactInfo: { type: String, required: true },
  reportedBy: { type: String, required: true }
}, { timestamps: true });

module.exports = mongoose.model('LostFoundItem', LostFoundItemSchema);
