const mongoose = require('mongoose');

const kioskStatusSchema = new mongoose.Schema({
  lastSync: {
    type: Date,
    default: Date.now,
    required: true
  },
  cachedPatients: {
    type: Number,
    default: 0
  },
  connectionStatus: {
    type: String,
    enum: ['Online', 'Offline'],
    default: 'Online'
  },
  kioskLocation: {
    type: String,
    trim: true
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('KioskStatus', kioskStatusSchema);

