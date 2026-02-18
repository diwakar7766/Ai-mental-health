// routes/referral.js
const express = require('express');
const router = express.Router();
const Referral = require('../models/Referral');
const Provider = require('../models/Provider');
const premiumAccess = require('../middleware/premium');
const auth = require('../middleware/auth');

// Submit help request (premium only)
router.post('/request', auth, premiumAccess, async (req, res) => {
  try {
    const { issueType, state, city, consent } = req.body;
    if (!consent) return res.status(400).json({ message: 'Consent required' });
    // Match providers
    const providers = await Provider.find({
      verified: true,
      state,
      city,
      specialties: issueType
    });
    if (!providers.length) return res.status(404).json({ message: 'No providers found' });
    // Create referral for each provider
    const referrals = await Promise.all(providers.map(provider => {
      return Referral.create({
        user: req.user.id,
        provider: provider._id,
        issueType,
        state,
        city,
        consent
      });
    }));
    // Notify providers (stub)
    // ...notification logic here...
    res.status(201).json(referrals);
  } catch (err) {
    res.status(400).json({ message: 'Invalid request' });
  }
});

// Provider accepts/declines referral
router.patch('/status/:id', auth, async (req, res) => {
  // Add provider check in production
  try {
    const { status } = req.body;
    const referral = await Referral.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );
    res.json(referral);
  } catch (err) {
    res.status(400).json({ message: 'Invalid referral' });
  }
});

// User views referral status
router.get('/user', auth, premiumAccess, async (req, res) => {
  try {
    const referrals = await Referral.find({ user: req.user.id }).populate('provider');
    res.json(referrals);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Admin: view all referrals
router.get('/all', auth, async (req, res) => {
  // Add admin check in production
  try {
    const referrals = await Referral.find().populate('provider user');
    res.json(referrals);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
