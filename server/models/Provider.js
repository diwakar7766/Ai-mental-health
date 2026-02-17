// models/Provider.js
const mongoose = require('mongoose');

const ProviderSchema = new mongoose.Schema({
  name: { type: String, required: true },
  type: { type: String, enum: ['hospital', 'psychologist'], required: true },
  specialties: [{ type: String }],
  state: { type: String, required: true },
  city: { type: String, required: true },
  district: { type: String },
  address: { type: String },
  rating: { type: Number, default: 0 },
  image: { type: String },
  contactInfo: { type: String },
  services: [{ type: String, enum: ['teleconsultation', 'in-person'] }],
  verified: { type: Boolean, default: false },
  verificationDocs: [{ type: String }],
  coordinates: {
    lat: { type: Number },
    lng: { type: Number }
  },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Provider', ProviderSchema);
