const express = require('express');
const router = express.Router();
const Referral = require('../models/Referral');
const Provider = require('../models/Provider');
const premiumAccess = require('../middleware/premium');
const auth = require('../middleware/auth');

router.post('/request', auth, premiumAccess, async (req, res) => {
  const { issueType, state, city, consent } = req.body;
  if (!consent) return res.status(400).json({ message: 'Consent required' });

  const providers = await Provider.find({
    verified: true,
    state,
    city,
    specialties: issueType
  });

  if (!providers.length) {
    return res.status(404).json({ message: 'No providers found' });
  }

  const referrals = await Promise.all(
    providers.map(p =>
      Referral.create({
        user: req.user.id,
        provider: p._id,
        issueType,
        state,
        city,
        consent
      })
    )
  );

  res.status(201).json(referrals);
});

router.patch('/status/:id', auth, async (req, res) => {
  const referral = await Referral.findByIdAndUpdate(
    req.params.id,
    { status: req.body.status },
    { new: true }
  );
  res.json(referral);
});

router.get('/user', auth, premiumAccess, async (req, res) => {
  const referrals = await Referral.find({ user: req.user.id }).populate('provider');
  res.json(referrals);
});

router.get('/all', auth, async (req, res) => {
  const referrals = await Referral.find().populate('provider user');
  res.json(referrals);
});

module.exports = router;
