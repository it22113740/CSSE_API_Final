const mongoose = require('mongoose');

const medicalRecordSchema = new mongoose.Schema({
  patientId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Patient',
    required: true
  },
  doctorId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Doctor'
  },
  recordType: {
    type: String,
    enum: ['diagnosis', 'procedure', 'medication', 'lab', 'imaging', 'allergy', 'immunization', 'document'],
    required: true
  },
  description: {
    type: String,
    trim: true
  },
  status: {
    type: String,
    trim: true
  },
  date: {
    type: Date,
    required: true,
    default: Date.now
  },
  files: [{
    type: String
  }]
}, {
  timestamps: true
});

medicalRecordSchema.index({ patientId: 1 });
medicalRecordSchema.index({ recordType: 1 });
medicalRecordSchema.index({ date: -1 });

module.exports = mongoose.model('MedicalRecord', medicalRecordSchema);

