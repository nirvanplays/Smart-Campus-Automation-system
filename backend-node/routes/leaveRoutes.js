const express = require('express');
const router = express.Router();
const Leave = require('../models/Leave');

// GET all leaves
router.get('/', async (req, res) => {
  try {
    const leaves = await Leave.find().sort({ createdAt: -1 });
    res.json(leaves);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST a new leave application
router.post('/', async (req, res) => {
  try {
    const newLeave = new Leave(req.body);
    const savedLeave = await newLeave.save();
    res.status(201).json(savedLeave);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;
