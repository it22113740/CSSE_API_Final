const mongoose = require('mongoose');

const registrationSchema = new mongoose.Schema({
  stepsCompleted: [{
    type: String,
    trim: true
  }],
  data: {
    type: mongoose.Schema.Types.Mixed,
    default: {}
  },
  startedAt: {
    type: Date,
    default: Date.now,
    required: true
  },
  completedAt: {
    type: Date
  }
}, {
  timestamps: true
});

registrationSchema.index({ startedAt: -1 });

module.exports = mongoose.model('Registration', registrationSchema);

