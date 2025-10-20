const mongoose = require('mongoose');

const emergencyAccessLogSchema = new mongoose.Schema({
  reason: {
    type: String,
    required: [true, 'Reason is required'],
    trim: true
  },
  supervisorId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Staff',
    required: true
  },
  staffId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Staff',
    required: true
  },
  patientId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Patient'
  },
  timestamp: {
    type: Date,
    default: Date.now,
    required: true
  },
  acknowledged: {
    type: Boolean,
    default: false
  }
}, {
  timestamps: true
});

emergencyAccessLogSchema.index({ timestamp: -1 });
emergencyAccessLogSchema.index({ staffId: 1 });

module.exports = mongoose.model('EmergencyAccessLog', emergencyAccessLogSchema);

