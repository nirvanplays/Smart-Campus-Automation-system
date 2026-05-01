const express = require('express');
const router = express.Router();
const voteController = require('../controllers/voteController');

router.get('/',        voteController.getPolls);
router.post('/',       voteController.createPoll);
router.put('/:id',     voteController.castVote);
router.delete('/:id',  voteController.deletePoll);

module.exports = router;
