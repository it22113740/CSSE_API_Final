const mongoose = require('mongoose');

const insuranceSchema = new mongoose.Schema({
  patientId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Patient',
    required: true
  },
  provider: {
    type: String,
    required: [true, 'Provider is required'],
    trim: true
  },
  policyNumber: {
    type: String,
    required: [true, 'Policy number is required'],
    trim: true
  },
  coverageDetails: {
    type: String,
    trim: true
  },
  validUntil: {
    type: Date
  }
}, {
  timestamps: true
});

insuranceSchema.index({ patientId: 1 });
insuranceSchema.index({ policyNumber: 1 });

module.exports = mongoose.model('Insurance', insuranceSchema);

