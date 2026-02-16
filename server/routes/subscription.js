const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const {
    getSubscription,
    upgradeToPremium,
    cancelSubscription,
    getPricingPlans,
    isPremiumActive,
    getBillingHistory
} = require('../controllers/subscriptionController');

// @route   GET api/subscription/
// @desc    Get subscription details
// @access  Private
router.get('/', auth, getSubscription);

// @route   POST api/subscription/upgrade
// @desc    Upgrade to premium
// @access  Private
router.post('/upgrade', auth, upgradeToPremium);

// @route   POST api/subscription/cancel
// @desc    Cancel subscription
// @access  Private
router.post('/cancel', auth, cancelSubscription);

// @route   GET api/subscription/plans
// @desc    Get pricing plans
// @access  Public
router.get('/plans', getPricingPlans);

// @route   GET api/subscription/is-premium
// @desc    Check if premium subscription is active
// @access  Private
router.get('/is-premium', auth, isPremiumActive);

// @route   GET api/subscription/billing-history
// @desc    Get billing history
// @access  Private
router.get('/billing-history', auth, getBillingHistory);

module.exports = router;
