const express = require('express');
const router = express.Router();
const Event = require('../models/Event');
const auth = require('../middleware/authMiddleware');
const authorize = require('../middleware/roleMiddleware');

// GET all events — public (no auth required)
router.get('/', async (req, res) => {
  try {
    const events = await Event.find().sort({ date: 1 });
    res.json(events);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST create event
//   - only admin and faculty can create events
router.post('/', auth, authorize('admin', 'faculty'), async (req, res) => {
  try {
    const event = new Event({ ...req.body, createdBy: req.user.id });
    const saved = await event.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// PUT update event
//   - only admin and faculty can update events
router.put('/:id', auth, authorize('admin', 'faculty'), async (req, res) => {
  try {
    const event = await Event.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!event) return res.status(404).json({ error: 'Event not found' });
    res.json(event);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// DELETE event
//   - only admin can delete events
router.delete('/:id', auth, authorize('admin'), async (req, res) => {
  try {
    const event = await Event.findByIdAndDelete(req.params.id);
    if (!event) return res.status(404).json({ error: 'Event not found' });
    res.json({ message: 'Event deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST register student for event
//   - students and faculty can register
router.post('/:id/register', auth, authorize('student', 'faculty'), async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) return res.status(404).json({ error: 'Event not found' });

    if (event.capacity > 0 && event.registeredStudents.length >= event.capacity) {
      return res.status(400).json({ error: 'Event is full' });
    }

    const userId = req.user.id;
    if (event.registeredStudents.includes(userId)) {
      return res.status(400).json({ error: 'Already registered for this event' });
    }

    event.registeredStudents.push(userId);
    await event.save();
    res.json(event);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;
