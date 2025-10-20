const mongoose = require('mongoose');

const hospitalSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Hospital name is required'],
    trim: true
  },
  address: {
    type: String,
    trim: true
  },
  phone: {
    type: String,
    trim: true
  },
  type: {
    type: String,
    enum: ['Government', 'Private'],
    required: [true, 'Hospital type is required']
  },
  distance: {
    type: Number
  },
  image: {
    type: String
  },
  specialities: [{
    type: String,
    trim: true
  }]
}, {
  timestamps: true
});

hospitalSchema.index({ name: 1 });
hospitalSchema.index({ type: 1 });

module.exports = mongoose.model('Hospital', hospitalSchema);

