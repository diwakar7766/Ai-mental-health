const mongoose = require('mongoose');

const VideoSessionSchema = new mongoose.Schema({
    sessionId: {
        type: String,
        required: true,
        unique: true
    },
    type: {
        type: String,
        enum: ['voice', 'video'],
        required: true
    },
    initiatorId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    recipientId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    status: {
        type: String,
        enum: ['pending', 'active', 'completed', 'missed', 'cancelled'],
        default: 'pending'
    },
    startTime: {
        type: Date,
        default: null
    },
    endTime: {
        type: Date,
        default: null
    },
    duration: {
        type: Number,
        default: 0 // in seconds
    },
    
    // Quality Metrics
    qualityScore: {
        type: Number,
        min: 0,
        max: 100,
        default: null
    },
    totalPacketsLost: {
        type: Number,
        default: 0
    },
    averageLatency: {
        type: Number,
        default: 0 // in ms
    },
    
    // Meeting Link
    meetingLink: {
        type: String,
        default: null
    },
    
    // Recording
    isRecorded: {
        type: Boolean,
        default: false
    },
    recordingUrl: {
        type: String,
        default: null
    },
    
    notes: {
        type: String,
        default: ''
    },
    
    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('VideoSession', VideoSessionSchema);
