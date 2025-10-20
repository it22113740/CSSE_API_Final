const mongoose = require('mongoose');

const doctorSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  name: {
    type: String,
    required: [true, 'Name is required'],
    trim: true
  },
  specialization: {
    type: String,
    required: [true, 'Specialization is required'],
    trim: true
  },
  departmentId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Department',
    required: true
  },
  hospitalId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Hospital',
    required: true
  },
  profileImage: {
    type: String
  },
  contactInfo: {
    phone: String,
    email: String
  },
  availableSlots: [{
    date: String,
    time: String
  }],
  rating: {
    type: Number,
    min: 0,
    max: 5,
    default: 0
  },
  reviewCount: {
    type: Number,
    default: 0
  },
  bio: {
    type: String
  },
  settings: {
    type: mongoose.Schema.Types.Mixed
  }
}, {
  timestamps: true
});

doctorSchema.index({ userId: 1 });
doctorSchema.index({ departmentId: 1 });
doctorSchema.index({ hospitalId: 1 });
doctorSchema.index({ specialization: 1 });

module.exports = mongoose.model('Doctor', doctorSchema);

