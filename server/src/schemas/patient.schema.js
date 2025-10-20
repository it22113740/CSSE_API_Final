const Joi = require('joi');

const createPatientSchema = Joi.object({
  firstName: Joi.string().required(),
  lastName: Joi.string().required(),
  dob: Joi.date().required(),
  gender: Joi.string().valid('Male', 'Female', 'Other'),
  contactInfo: Joi.object({
    phone: Joi.string(),
    email: Joi.string().email(),
    address: Joi.string()
  }),
  allergies: Joi.array().items(Joi.string()),
  bloodType: Joi.string().valid('A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'),
  medicalHistory: Joi.string(),
  cardNumber: Joi.string()
});

const updatePatientSchema = Joi.object({
  firstName: Joi.string(),
  lastName: Joi.string(),
  dob: Joi.date(),
  gender: Joi.string().valid('Male', 'Female', 'Other'),
  contactInfo: Joi.object({
    phone: Joi.string(),
    email: Joi.string().email(),
    address: Joi.string()
  }),
  allergies: Joi.array().items(Joi.string()),
  bloodType: Joi.string().valid('A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'),
  medicalHistory: Joi.string(),
  assignedClinician: Joi.string()
});

const patientSearchSchema = Joi.object({
  search: Joi.string(),
  page: Joi.number().integer().min(1).default(1),
  limit: Joi.number().integer().min(1).max(100).default(20)
});

const scanPatientSchema = Joi.object({
  cardNumber: Joi.string().required(),
  mrn: Joi.string()
});

const checkInSchema = Joi.object({
  patientId: Joi.string().required(),
  appointmentId: Joi.string().required(),
  kioskLocation: Joi.string()
});

module.exports = {
  createPatientSchema,
  updatePatientSchema,
  patientSearchSchema,
  scanPatientSchema,
  checkInSchema
};

