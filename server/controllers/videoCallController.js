const VideoSession = require('../models/VideoSession');
const User = require('../models/User');
const Subscription = require('../models/Subscription');
const { v4: uuidv4 } = require('uuid');

// Check if user has video/voice call access
exports.checkCallAccess = async (req, res) => {
    try {
        const user = await User.findById(req.user.id);
        const subscription = await Subscription.findOne({ userId: req.user.id });

        if (!subscription) {
            return res.json({ 
                videoCallEnabled: false, 
                voiceCallEnabled: false,
                subscriptionTier: 'free'
            });
        }

        res.json({
            videoCallEnabled: subscription.videoCallEnabled && user.subscriptionTier === 'premium',
            voiceCallEnabled: subscription.voiceCallEnabled && user.subscriptionTier === 'premium',
            subscriptionTier: user.subscriptionTier,
            therapistAccessEnabled: subscription.therapistAccessEnabled,
            prioritySupportEnabled: subscription.prioritySupportEnabled
        });
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ msg: 'Server error checking call access' });
    }
};

// Initiate a video/voice call
exports.initiateCall = async (req, res) => {
    try {
        const { recipientId, type } = req.body; // type: 'video' or 'voice'
        const initiatorId = req.user.id;

        // Verify initiator has access
        const initiator = await User.findById(initiatorId);
        const initiatorSub = await Subscription.findOne({ userId: initiatorId });

        if (type === 'video' && !initiatorSub.videoCallEnabled) {
            return res.status(403).json({ msg: 'Video calling not enabled on your plan' });
        }
        if (type === 'voice' && !initiatorSub.voiceCallEnabled) {
            return res.status(403).json({ msg: 'Voice calling not enabled on your plan' });
        }

        // Verify recipient exists
        const recipient = await User.findById(recipientId);
        if (!recipient) {
            return res.status(404).json({ msg: 'Recipient not found' });
        }

        // Create session
        const sessionId = uuidv4();
        const session = new VideoSession({
            sessionId,
            type,
            initiatorId,
            recipientId,
            status: 'pending',
            meetingLink: `${process.env.CLIENT_URL}/call/${sessionId}`
        });

        await session.save();

        // In production, emit socket.io event here to notify recipient
        console.log(`Call initiated: ${sessionId} from ${initiator.name} to ${recipient.name}`);

        res.json({
            success: true,
            session: {
                sessionId,
                type,
                recipientName: recipient.name,
                meetingLink: session.meetingLink
            }
        });
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ msg: 'Server error initiating call' });
    }
};

// Answer/Accept a call
exports.answerCall = async (req, res) => {
    try {
        const { sessionId } = req.body;
        const userId = req.user.id;

        const session = await VideoSession.findOne({ sessionId });
        if (!session) {
            return res.status(404).json({ msg: 'Session not found' });
        }

        if (session.recipientId.toString() !== userId) {
            return res.status(403).json({ msg: 'Unauthorized' });
        }

        session.status = 'active';
        session.startTime = Date.now();
        await session.save();

        res.json({ success: true, msg: 'Call answered', session });
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ msg: 'Server error answering call' });
    }
};

// Reject/Decline a call
exports.declineCall = async (req, res) => {
    try {
        const { sessionId } = req.body;
        const userId = req.user.id;

        const session = await VideoSession.findOne({ sessionId });
        if (!session) {
            return res.status(404).json({ msg: 'Session not found' });
        }

        if (session.recipientId.toString() !== userId) {
            return res.status(403).json({ msg: 'Unauthorized' });
        }

        session.status = 'cancelled';
        await session.save();

        res.json({ success: true, msg: 'Call declined' });
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ msg: 'Server error declining call' });
    }
};

// End call session
exports.endCall = async (req, res) => {
    try {
        const { sessionId, durationSeconds, qualityScore, totalPacketsLost, averageLatency } = req.body;

        const session = await VideoSession.findOne({ sessionId });
        if (!session) {
            return res.status(404).json({ msg: 'Session not found' });
        }

        session.status = 'completed';
        session.endTime = Date.now();
        session.duration = durationSeconds || 0;
        if (qualityScore) session.qualityScore = qualityScore;
        if (totalPacketsLost) session.totalPacketsLost = totalPacketsLost;
        if (averageLatency) session.averageLatency = averageLatency;
        
        await session.save();

        res.json({ 
            success: true, 
            msg: 'Call ended',
            callDuration: session.duration,
            qualityScore: session.qualityScore
        });
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ msg: 'Server error ending call' });
    }
};

// Get call history
exports.getCallHistory = async (req, res) => {
    try {
        const userId = req.user.id;
        const limit = parseInt(req.query.limit) || 20;
        const skip = parseInt(req.query.skip) || 0;

        const sessions = await VideoSession.find({
            $or: [
                { initiatorId: userId },
                { recipientId: userId }
            ],
            status: { $in: ['completed', 'cancelled'] }
        })
        .populate('initiatorId', 'name email profilePicture')
        .populate('recipientId', 'name email profilePicture')
        .sort({ createdAt: -1 })
        .limit(limit)
        .skip(skip);

        const total = await VideoSession.countDocuments({
            $or: [
                { initiatorId: userId },
                { recipientId: userId }
            ],
            status: { $in: ['completed', 'cancelled'] }
        });

        res.json({ 
            success: true,
            sessions,
            pagination: { total, limit, skip }
        });
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ msg: 'Server error fetching call history' });
    }
};

// Get active call
exports.getActiveCall = async (req, res) => {
    try {
        const userId = req.user.id;

        const session = await VideoSession.findOne({
            $or: [
                { initiatorId: userId },
                { recipientId: userId }
            ],
            status: 'active'
        })
        .populate('initiatorId', 'name profilePicture')
        .populate('recipientId', 'name profilePicture');

        if (!session) {
            return res.json({ activeCall: null });
        }

        res.json({ 
            success: true,
            activeCall: {
                sessionId: session.sessionId,
                type: session.type,
                initiator: session.initiatorId,
                recipient: session.recipientId,
                startTime: session.startTime
            }
        });
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ msg: 'Server error fetching active call' });
    }
};

// Update call quality metrics
exports.updateCallMetrics = async (req, res) => {
    try {
        const { sessionId, qualityScore, totalPacketsLost, averageLatency } = req.body;

        const session = await VideoSession.findOne({ sessionId });
        if (!session) {
            return res.status(404).json({ msg: 'Session not found' });
        }

        if (qualityScore !== undefined) session.qualityScore = qualityScore;
        if (totalPacketsLost !== undefined) session.totalPacketsLost = totalPacketsLost;
        if (averageLatency !== undefined) session.averageLatency = averageLatency;

        await session.save();

        res.json({ success: true, msg: 'Metrics updated' });
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ msg: 'Server error updating metrics' });
    }
};
