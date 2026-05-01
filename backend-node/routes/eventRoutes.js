const express = require('express');
const router = express.Router();
const Event = require('../models/Event');
const Student = require('../models/Student');

// GET all events
router.get('/', async (req, res) => {
  try {
    const events = await Event.find().sort({ date: 1 });
    res.json(events);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST create event
router.post('/', async (req, res) => {
  try {
    const event = new Event(req.body);
    const saved = await event.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// POST register for event
router.post('/:id/register', async (req, res) => {
  try {
    const eventId = req.params.id;
    const { studentId } = req.body;

    const event = await Event.findById(eventId);
    if (!event) return res.status(404).json({ error: 'Event not found' });

    if (event.capacity > 0 && event.registeredStudents.length >= event.capacity) {
      return res.status(400).json({ error: 'Event is full' });
    }

    if (event.registeredStudents.includes(studentId)) {
      return res.status(400).json({ error: 'Student already registered' });
    }

    event.registeredStudents.push(studentId);
    await event.save();

    res.json(event);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;
