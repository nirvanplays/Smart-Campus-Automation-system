const mongoose = require('mongoose');

const RoomSchema = new mongoose.Schema({
  roomName: { type: String, required: true },
  location: { type: String, required: true },
  capacity: { type: Number, required: true },
  amenities: [{ type: String }]
}, { timestamps: true });

module.exports = mongoose.model('Room', RoomSchema);
