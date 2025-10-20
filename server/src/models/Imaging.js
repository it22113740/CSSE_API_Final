const mongoose = require('mongoose');

const imagingSchema = new mongoose.Schema({
  patientId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Patient',
    required: true
  },
  type: {
    type: String,
    required: [true, 'Imaging type is required'],
    trim: true
  },
  date: {
    type: Date,
    required: true,
    default: Date.now
  },
  findings: {
    type: String,
    trim: true
  },
  status: {
    type: String,
    trim: true
  },
  imagingCenter: {
    type: String,
    trim: true
  },
  files: [{
    type: String
  }]
}, {
  timestamps: true
});

imagingSchema.index({ patientId: 1 });
imagingSchema.index({ date: -1 });

module.exports = mongoose.model('Imaging', imagingSchema);

