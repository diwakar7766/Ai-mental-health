const mongoose = require('mongoose');

const ProviderSchema = new mongoose.Schema({
  name: String,
  verified: { type: Boolean, default: true },
  state: String,
  city: String,
  specialties: [String]
});

module.exports = mongoose.model('Provider', ProviderSchema);
