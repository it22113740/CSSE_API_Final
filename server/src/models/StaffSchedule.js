const mongoose = require('mongoose');

const allocationSchema = new mongoose.Schema({
  departmentId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Department',
    required: true
  },
  date: {
    type: String, // YYYY-MM-DD in Asia/Colombo
    required: true
  },
  hour: {
    type: String, // HH:00
    required: true
  },
  requiredCount: {
    type: Number,
    min: 0,
    default: 0
  },
  staffIds: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Staff'
  }],
  notes: {
    type: String,
    trim: true
  }
}, { _id: false });

const staffScheduleSchema = new mongoose.Schema({
  hospitalId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Hospital',
    required: true
  },
  tz: {
    type: String,
    default: 'Asia/Colombo'
  },
  dateRange: {
    from: { type: String, required: true }, // YYYY-MM-DD
    to: { type: String, required: true }
  },
  allocations: [allocationSchema],
  status: {
    type: String,
    enum: ['draft', 'published'],
    default: 'draft'
  },
  publishedAt: { type: Date }
}, { timestamps: true });

staffScheduleSchema.index({ hospitalId: 1, 'dateRange.from': 1, 'dateRange.to': 1 });

module.exports = mongoose.model('StaffSchedule', staffScheduleSchema);


