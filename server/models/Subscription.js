const mongoose = require('mongoose');

const SubscriptionSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    plan: {
        type: String,
        enum: ['free', 'premium'],
        default: 'free'
    },
    stripeSubscriptionId: {
        type: String,
        default: null
    },
    stripePaymentMethodId: {
        type: String,
        default: null
    },
    status: {
        type: String,
        enum: ['active', 'cancelled', 'expired', 'pending'],
        default: 'active'
    },
    startDate: {
        type: Date,
        default: Date.now
    },
    endDate: {
        type: Date,
        default: null
    },
    renewalDate: {
        type: Date,
        default: null
    },
    amount: {
        type: Number,
        default: 0
    },
    currency: {
        type: String,
        default: 'USD'
    },
    
    // Features Access
    voiceCallEnabled: {
        type: Boolean,
        default: false
    },
    videoCallEnabled: {
        type: Boolean,
        default: false
    },
    therapistAccessEnabled: {
        type: Boolean,
        default: false
    },
    prioritySupportEnabled: {
        type: Boolean,
        default: false
    },
    analyticsEnabled: {
        type: Boolean,
        default: false
    },
    
    // Billing History
    billingHistory: [{
        chargeId: String,
        amount: Number,
        date: { type: Date, default: Date.now },
        status: String
    }],
    
    cancelledAt: {
        type: Date,
        default: null
    },
    cancellationReason: {
        type: String,
        default: null
    },
    
    createdAt: {
        type: Date,
        default: Date.now
    },
    updatedAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('Subscription', SubscriptionSchema);
