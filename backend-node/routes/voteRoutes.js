const express = require('express');
const router = express.Router();
const voteController = require('../controllers/voteController');
const auth = require('../middleware/authMiddleware');
const authorize = require('../middleware/roleMiddleware');

// GET all polls — PUBLIC (frontend apps read without token)
router.get('/',       voteController.getPolls);

// POST create poll — only admin and faculty (requires login)
router.post('/',      auth, authorize('admin', 'faculty'), voteController.createPoll);

// PUT cast a vote — PUBLIC (any visitor can vote)
router.put('/:id',    voteController.castVote);

// DELETE poll — admin only (requires login)
router.delete('/:id', auth, authorize('admin'), voteController.deletePoll);

module.exports = router;
