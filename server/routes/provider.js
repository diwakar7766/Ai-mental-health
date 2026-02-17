const express = require('express');
const router = express.Router();
const Provider = require('../models/Provider');
const auth = require('../middleware/auth');
const premiumAccess = require('../middleware/premium');
const adminOnly = require('../middleware/admin');

router.get('/verified', auth, premiumAccess, async (req, res) => {
  try {
    const { state, city, specialty } = req.query;

    const filter = { verified: true };

    if (state) filter.state = state;
    if (city) filter.city = city;

    if (specialty) {
      filter.specialties = { $in: [specialty] };
    }

    const providers = await Provider.find(filter);
    res.json(providers);

  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch providers' });
  }
});

router.post('/signup', async (req, res) => {
  try {
    const {
      name,
      type,
      state,
      city,
      specialties,
      address,
      contact,
      services,
      location
    } = req.body;

    if (!name || !type || !state || !city) {
      return res.status(400).json({ message: 'Required fields missing' });
    }

    const provider = new Provider({
      name,
      type,
      state,
      city,
      specialties,
      address,
      contact,
      services,
      location,
      verified: false
    });

    await provider.save();
    res.status(201).json({ message: 'Signup successful. Awaiting verification.' });

  } catch (err) {
    res.status(400).json({ message: 'Invalid provider data' });
  }
});

router.patch('/verify/:id', auth, adminOnly, async (req, res) => {
  try {
    const provider = await Provider.findByIdAndUpdate(
      req.params.id,
      { verified: true },
      { new: true }
    );

    if (!provider) {
      return res.status(404).json({ message: 'Provider not found' });
    }

    res.json({ message: 'Provider verified successfully', provider });

  } catch (err) {
    res.status(400).json({ message: 'Verification failed' });
  }
});

router.get('/pending', auth, adminOnly, async (req, res) => {
  try {
    const providers = await Provider.find({ verified: false });
    res.json(providers);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch pending providers' });
  }
});

module.exports = router;
