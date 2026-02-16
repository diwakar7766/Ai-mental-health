const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { getChats, sendMessage } = require('../controllers/chatController');

// @route   GET api/chat
// @desc    Get chat history
// @access  Private
router.get('/', auth, getChats);

// @route   POST api/chat
// @desc    Send message & get AI response
// @access  Private
router.post('/', auth, sendMessage);

module.exports = router;
