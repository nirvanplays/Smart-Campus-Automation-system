const express = require('express');
const router = express.Router();
const studentController = require('../controllers/studentController');
const auth = require('../middleware/authMiddleware');
const authorize = require('../middleware/roleMiddleware');

// GET all students — PUBLIC (Angular frontend reads without a token)
router.get('/',       studentController.getAllStudents);

// GET single student — PUBLIC
router.get('/:id',    studentController.getStudent);

// POST create student — PUBLIC (Angular frontend adds students without auth)
router.post('/',      studentController.createStudent);

// PUT update student — admin only (requires login)
router.put('/:id',    auth, authorize('admin'), studentController.updateStudent);

// DELETE student — admin only (requires login)
router.delete('/:id', auth, authorize('admin'), studentController.deleteStudent);

module.exports = router;
