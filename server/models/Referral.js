const mongoose = require('mongoose');

const ReferralSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  provider: { type: mongoose.Schema.Types.ObjectId, ref: 'Provider' },
  issueType: String,
  state: String,
  city: String,
  consent: Boolean,
  status: { type: String, default: 'pending' }
});

module.exports = mongoose.model('Referral', ReferralSchema);
