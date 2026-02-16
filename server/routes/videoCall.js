const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { 
    checkCallAccess,
    initiateCall,
    answerCall,
    declineCall,
    endCall,
    getCallHistory,
    getActiveCall,
    updateCallMetrics
} = require('../controllers/videoCallController');

// @route   GET api/video-call/access
// @desc    Check if user has video/voice call access
// @access  Private
router.get('/access', auth, checkCallAccess);

// @route   POST api/video-call/initiate
// @desc    Initiate a video/voice call
// @access  Private
router.post('/initiate', auth, initiateCall);

// @route   POST api/video-call/answer
// @desc    Answer/accept a call
// @access  Private
router.post('/answer', auth, answerCall);

// @route   POST api/video-call/decline
// @desc    Decline/reject a call
// @access  Private
router.post('/decline', auth, declineCall);

// @route   POST api/video-call/end
// @desc    End a call session
// @access  Private
router.post('/end', auth, endCall);

// @route   GET api/video-call/history
// @desc    Get call history
// @access  Private
router.get('/history', auth, getCallHistory);

// @route   GET api/video-call/active
// @desc    Get active call
// @access  Private
router.get('/active', auth, getActiveCall);

// @route   POST api/video-call/metrics
// @desc    Update call quality metrics
// @access  Private
router.post('/metrics', auth, updateCallMetrics);

module.exports = router;
