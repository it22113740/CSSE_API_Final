const mongoose = require('mongoose');

const departmentSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Department name is required'],
    trim: true
  },
  slug: {
    type: String,
    required: [true, 'Department slug is required'],
    unique: true,
    lowercase: true,
    trim: true
  },
  hospitalId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Hospital',
    required: true
  },
  services: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Service'
  }]
}, {
  timestamps: true
});

departmentSchema.index({ slug: 1 });
departmentSchema.index({ hospitalId: 1 });

module.exports = mongoose.model('Department', departmentSchema);

