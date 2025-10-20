const mongoose = require('mongoose');

const patientSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  mrn: {
    type: String,
    unique: true,
    sparse: true,
    trim: true
  },
  firstName: {
    type: String,
    required: [true, 'First name is required'],
    trim: true
  },
  lastName: {
    type: String,
    required: [true, 'Last name is required'],
    trim: true
  },
  dob: {
    type: Date,
    required: [true, 'Date of birth is required']
  },
  gender: {
    type: String,
    enum: ['Male', 'Female', 'Other']
  },
  contactInfo: {
    phone: String,
    email: String,
    address: String
  },
  allergies: [{
    type: String,
    trim: true
  }],
  bloodType: {
    type: String,
    enum: ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-']
  },
  medicalHistory: {
    type: String
  },
  lastAccess: {
    type: Date
  },
  assignedClinician: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Doctor'
  },
  department: {
    type: String
  },
  cardNumber: {
    type: String,
    unique: true,
    sparse: true,
    trim: true
  }
}, {
  timestamps: true
});

patientSchema.index({ userId: 1 });
patientSchema.index({ mrn: 1 });
patientSchema.index({ cardNumber: 1 });
patientSchema.index({ firstName: 1, lastName: 1 });

module.exports = mongoose.model('Patient', patientSchema);

