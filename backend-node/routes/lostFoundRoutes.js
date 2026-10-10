const express = require('express');
const router = express.Router();
const LostFoundItem = require('../models/LostFoundItem');
const auth = require('../middleware/authMiddleware');
const authorize = require('../middleware/roleMiddleware');

// GET all items — PUBLIC
router.get('/', async (req, res) => {
  try {
    const filter = {};
    if (req.query.type) filter.type = req.query.type;
    const items = await LostFoundItem.find(filter).sort({ createdAt: -1 });
    res.json(items);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST report an item — PUBLIC (any user can report)
router.post('/', async (req, res) => {
  try {
    const item = new LostFoundItem(req.body);
    const saved = await item.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// PUT update status — admin and faculty only (requires login)
router.put('/:id/status', auth, authorize('admin', 'faculty'), async (req, res) => {
  try {
    const { status } = req.body;
    const item = await LostFoundItem.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );
    if (!item) return res.status(404).json({ error: 'Item not found' });
    res.json(item);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// DELETE item — admin only (requires login)
router.delete('/:id', auth, authorize('admin'), async (req, res) => {
  try {
    const item = await LostFoundItem.findByIdAndDelete(req.params.id);
    if (!item) return res.status(404).json({ error: 'Item not found' });
    res.json({ message: 'Item deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
