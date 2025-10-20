const mongoose = require('mongoose');

const slotSchema = new mongoose.Schema({
  doctorId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Doctor',
    required: true
  },
  date: {
    type: String,
    required: [true, 'Date is required']
  },
  timeLabel: {
    type: String,
    required: [true, 'Time label is required']
  },
  isAvailable: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

slotSchema.index({ doctorId: 1, date: 1 });

module.exports = mongoose.model('Slot', slotSchema);

