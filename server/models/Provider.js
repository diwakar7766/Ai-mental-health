const mongoose = require('mongoose');

const ProviderSchema = new mongoose.Schema({
  name: { type: String, required: true },

  type: {
    type: String,
    enum: ['hospital', 'psychologist'],
    required: true
  },

  specialties: [{ type: String }],

  state: { type: String, required: true },
  city: { type: String, required: true },
  district: { type: String },

  address: { type: String },

  rating: {
    type: Number,
    min: 0,
    max: 5,
    default: 0
  },

  image: {
    type: String,
    default: ''
  },

  contact: {
    phone: String,
    email: String,
    website: String
  },

  services: [{
    type: String,
    enum: ['teleconsultation', 'in-person']
  }],

  verified: { type: Boolean, default: true },

  location: {
    type: {
      type: String,
      enum: ['Point'],
      default: 'Point'
    },
    coordinates: {
      type: [Number] // [lng, lat]
    }
  },

  createdAt: { type: Date, default: Date.now }
});

ProviderSchema.index({ location: '2dsphere' });

module.exports = mongoose.model('Provider', ProviderSchema);
