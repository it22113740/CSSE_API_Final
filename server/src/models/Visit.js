const mongoose = require('mongoose');

const visitSchema = new mongoose.Schema({
  patientId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Patient',
    required: true
  },
  doctorId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Doctor'
  },
  department: {
    type: String,
    trim: true
  },
  reason: {
    type: String,
    trim: true
  },
  triageLevel: {
    type: Number,
    min: 1,
    max: 5
  },
  timestamp: {
    type: Date,
    default: Date.now,
    required: true
  },
  notes: {
    type: String,
    trim: true
  }
}, {
  timestamps: true
});

visitSchema.index({ patientId: 1 });
visitSchema.index({ timestamp: -1 });

module.exports = mongoose.model('Visit', visitSchema);

