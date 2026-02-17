// routes/provider.js
const express = require('express');
const router = express.Router();
const Provider = require('../models/Provider');
const premiumAccess = require('../middleware/premium');
const auth = require('../middleware/auth');

// Get verified providers (premium only)
router.get('/verified', auth, premiumAccess, async (req, res) => {
  try {
    const { state, city, specialty } = req.query;
    const filter = { verified: true };
    if (state) filter.state = state;
    if (city) filter.city = city;
    if (specialty) filter.specialties = specialty;
    const providers = await Provider.find(filter);
    res.json(providers);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Provider signup
router.post('/signup', async (req, res) => {
  try {
    const provider = new Provider({ ...req.body, verified: false });
    await provider.save();
    res.status(201).json(provider);
  } catch (err) {
    res.status(400).json({ message: 'Invalid data' });
  }
});

// Admin: verify provider
router.patch('/verify/:id', auth, async (req, res) => {
  // Add admin check in production
  try {
    const provider = await Provider.findByIdAndUpdate(
      req.params.id,
      { verified: true },
      { new: true }
    );
    res.json(provider);
  } catch (err) {
    res.status(400).json({ message: 'Invalid provider' });
  }
});

// Get providers pending verification (admin)
router.get('/pending', auth, async (req, res) => {
  // Add admin check in production
  try {
    const providers = await Provider.find({ verified: false });
    res.json(providers);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
