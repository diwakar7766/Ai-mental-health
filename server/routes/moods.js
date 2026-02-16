const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { addMood, getMoods } = require('../controllers/moodController');

// @route   POST api/moods
// @desc    Add a mood entry
// @access  Private
router.post('/', auth, addMood);

// @route   GET api/moods
// @desc    Get all user moods
// @access  Private
router.get('/', auth, getMoods);

module.exports = router;
