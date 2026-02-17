// models/Referral.js
const mongoose = require('mongoose');

const ReferralSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  provider: { type: mongoose.Schema.Types.ObjectId, ref: 'Provider' },
  issueType: { type: String, enum: ['stress', 'anxiety', 'depression'], required: true },
  state: { type: String, required: true },
  city: { type: String, required: true },
  status: { type: String, enum: ['requested', 'accepted', 'booked', 'completed', 'declined'], default: 'requested' },
  consent: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Referral', ReferralSchema);
