const mongoose = require('mongoose');

const checkInSchema = new mongoose.Schema({
  patientId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Patient',
    required: true
  },
  appointmentId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Appointment',
    required: true
  },
  checkInTime: {
    type: Date,
    default: Date.now,
    required: true
  },
  kioskLocation: {
    type: String,
    trim: true
  },
  ticketNumber: {
    type: String,
    trim: true
  }
}, {
  timestamps: true
});

checkInSchema.index({ patientId: 1 });
checkInSchema.index({ appointmentId: 1 });
checkInSchema.index({ checkInTime: -1 });

module.exports = mongoose.model('CheckIn', checkInSchema);

