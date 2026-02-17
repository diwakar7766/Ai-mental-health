const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { getChats, sendMessage } = require('../controllers/chatController');

// Get chat history
router.get('/', auth, getChats);

// Send message & receive AI response
router.post('/', auth, sendMessage);

module.exports = router;
