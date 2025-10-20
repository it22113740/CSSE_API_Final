const mongoose = require('mongoose');

const labResultSchema = new mongoose.Schema({
  patientId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Patient',
    required: true
  },
  doctorId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Doctor'
  },
  test: {
    type: String,
    required: [true, 'Test name is required'],
    trim: true
  },
  result: {
    type: String,
    required: [true, 'Result is required'],
    trim: true
  },
  referenceRange: {
    type: String,
    trim: true
  },
  date: {
    type: Date,
    required: true,
    default: Date.now
  },
  status: {
    type: String,
    enum: ['Normal', 'High', 'Low', 'Final', 'Preliminary']
  },
  orderedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Doctor'
  },
  files: [{
    type: String
  }]
}, {
  timestamps: true
});

labResultSchema.index({ patientId: 1 });
labResultSchema.index({ date: -1 });

module.exports = mongoose.model('LabResult', labResultSchema);

