const mongoose = require('mongoose');

const messageSchema = new mongoose.Schema({
  doctorId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Doctor',
    required: true
  },
  patientId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Patient',
    required: true
  },
  sender: {
    type: String,
    enum: ['doctor', 'patient'],
    required: true
  },
  receiver: {
    type: String,
    enum: ['doctor', 'patient'],
    required: true
  },
  content: {
    type: String,
    required: [true, 'Message content is required'],
    trim: true
  },
  sentAt: {
    type: Date,
    default: Date.now,
    required: true
  },
  readAt: {
    type: Date
  }
}, {
  timestamps: true
});

messageSchema.index({ doctorId: 1, patientId: 1 });
messageSchema.index({ sentAt: -1 });

module.exports = mongoose.model('Message', messageSchema);

