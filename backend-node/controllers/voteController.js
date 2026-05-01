const Vote = require('../models/Vote');

// GET all polls
exports.getPolls = async (req, res) => {
  try {
    const polls = await Vote.find().sort({ createdAt: -1 });
    res.json(polls);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// POST create poll
exports.createPoll = async (req, res) => {
  try {
    const poll = new Vote(req.body);
    const saved = await poll.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// PUT cast vote on an option
exports.castVote = async (req, res) => {
  try {
    const { optionIndex } = req.body;
    const poll = await Vote.findById(req.params.id);
    if (!poll) return res.status(404).json({ error: 'Poll not found' });
    if (!poll.isActive) return res.status(400).json({ error: 'Poll is closed' });

    poll.options[optionIndex].votes += 1;
    await poll.save();
    res.json(poll);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// DELETE poll
exports.deletePoll = async (req, res) => {
  try {
    const poll = await Vote.findByIdAndDelete(req.params.id);
    if (!poll) return res.status(404).json({ error: 'Poll not found' });
    res.json({ message: 'Poll deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
