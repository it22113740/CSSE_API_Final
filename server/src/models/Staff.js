const mongoose = require('mongoose');

const staffSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  staffId: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },
  department: {
    type: String,
    trim: true
  },
  lastLogin: {
    type: Date
  },
  role: {
    type: String,
    enum: ['nurse', 'doctor', 'admin', 'receptionist'],
    required: true
  }
}, {
  timestamps: true
});

staffSchema.index({ userId: 1 });
staffSchema.index({ staffId: 1 });

module.exports = mongoose.model('Staff', staffSchema);

