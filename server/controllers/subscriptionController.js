const Subscription = require('../models/Subscription');
const User = require('../models/User');

// Get subscription details
exports.getSubscription = async (req, res) => {
    try {
        const userId = req.user.id;

        let subscription = await Subscription.findOne({ userId });
        
        if (!subscription) {
            // Create free subscription if it doesn't exist
            subscription = new Subscription({
                userId,
                plan: 'free',
                status: 'active'
            });
            await subscription.save();
        }

        res.json({ 
            success: true, 
            subscription: {
                plan: subscription.plan,
                status: subscription.status,
                voiceCallEnabled: subscription.voiceCallEnabled,
                videoCallEnabled: subscription.videoCallEnabled,
                therapistAccessEnabled: subscription.therapistAccessEnabled,
                prioritySupportEnabled: subscription.prioritySupportEnabled,
                analyticsEnabled: subscription.analyticsEnabled,
                startDate: subscription.startDate,
                endDate: subscription.endDate,
                renewalDate: subscription.renewalDate
            }
        });
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ msg: 'Server error fetching subscription' });
    }
};

// Upgrade to premium
exports.upgradeToPremium = async (req, res) => {
    try {
        const userId = req.user.id;
        const { planDuration } = req.body; // 'monthly' or 'annual'

        const user = await User.findById(userId);
        if (!user) {
            return res.status(404).json({ msg: 'User not found' });
        }

        let subscription = await Subscription.findOne({ userId });
        if (!subscription) {
            subscription = new Subscription({ userId });
        }

        // Calculate subscription dates
        const startDate = new Date();
        const endDate = new Date();
        
        if (planDuration === 'monthly') {
            endDate.setMonth(endDate.getMonth() + 1);
        } else if (planDuration === 'annual') {
            endDate.setFullYear(endDate.getFullYear() + 1);
        }

        // Update subscription
        subscription.plan = 'premium';
        subscription.status = 'active';
        subscription.startDate = startDate;
        subscription.endDate = endDate;
        subscription.renewalDate = endDate;
        subscription.voiceCallEnabled = true;
        subscription.videoCallEnabled = true;
        subscription.therapistAccessEnabled = true;
        subscription.prioritySupportEnabled = true;
        subscription.analyticsEnabled = true;

        await subscription.save();

        // Update user
        user.subscriptionTier = 'premium';
        user.premiumExpiry = endDate;
        await user.save();

        res.json({
            success: true,
            msg: 'Successfully upgraded to premium',
            subscription: {
                plan: subscription.plan,
                status: subscription.status,
                endDate: subscription.endDate,
                features: {
                    voiceCall: true,
                    videoCall: true,
                    therapistAccess: true,
                    prioritySupport: true,
                    analytics: true
                }
            }
        });
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ msg: 'Server error upgrading subscription' });
    }
};

// Cancel subscription
exports.cancelSubscription = async (req, res) => {
    try {
        const userId = req.user.id;
        const { reason } = req.body;

        const subscription = await Subscription.findOne({ userId });
        if (!subscription) {
            return res.status(404).json({ msg: 'Subscription not found' });
        }

        if (subscription.plan === 'free') {
            return res.status(400).json({ msg: 'Cannot cancel free subscription' });
        }

        subscription.status = 'cancelled';
        subscription.cancelledAt = Date.now();
        subscription.cancellationReason = reason || '';
        
        await subscription.save();

        // Downgrade user to free
        const user = await User.findById(userId);
        user.subscriptionTier = 'free';
        user.premiumExpiry = null;
        await user.save();

        res.json({
            success: true,
            msg: 'Subscription cancelled successfully'
        });
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ msg: 'Server error cancelling subscription' });
    }
};

// Get pricing plans
exports.getPricingPlans = async (req, res) => {
    try {
        const plans = {
            free: {
                name: 'Free',
                price: 0,
                period: 'forever',
                description: 'Perfect for getting started',
                features: [
                    'AI Chat Support',
                    'Basic Mood Tracking',
                    'Community Access',
                    'Email Support'
                ],
                limitations: [
                    'Limited to 5 chats per day',
                    'No video calls',
                    'No voice calls',
                    'No therapist access'
                ]
            },
            premium: {
                name: 'Premium',
                price: 9.99,
                priceAnnual: 99.99,
                period: 'month',
                description: 'Unlock professional support',
                features: [
                    'Unlimited AI Chat',
                    'Advanced Mood Analytics',
                    'Video Calls with Therapists',
                    'Voice Calls with Therapists',
                    'Priority Support',
                    'Call Recordings',
                    'Session Notes',
                    'Advanced Reports',
                    'Appointment Scheduling',
                    'Weekly Progress Insights'
                ]
            }
        };

        res.json({ success: true, plans });
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ msg: 'Server error fetching pricing' });
    }
};

// Check if premium subscription is active
exports.isPremiumActive = async (req, res) => {
    try {
        const userId = req.user.id;
        const user = await User.findById(userId);

        if (!user) {
            return res.status(404).json({ msg: 'User not found' });
        }

        const isPremium = user.subscriptionTier === 'premium' && 
                         user.premiumExpiry && 
                         user.premiumExpiry > new Date();

        res.json({ 
            success: true,
            isPremium,
            subscriptionTier: user.subscriptionTier,
            expiryDate: user.premiumExpiry
        });
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ msg: 'Server error checking premium status' });
    }
};

// Get subscription history/billing
exports.getBillingHistory = async (req, res) => {
    try {
        const userId = req.user.id;

        const subscription = await Subscription.findOne({ userId });
        if (!subscription) {
            return res.status(404).json({ msg: 'Subscription not found' });
        }

        res.json({
            success: true,
            billingHistory: subscription.billingHistory || []
        });
    } catch (err) {
        console.error(err.message);
        res.status(500).json({ msg: 'Server error fetching billing history' });
    }
};
