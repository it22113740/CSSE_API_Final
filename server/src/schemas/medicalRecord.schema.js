const Joi = require('joi');

const createMedicalRecordSchema = Joi.object({
  patientId: Joi.string().required(),
  doctorId: Joi.string(),
  recordType: Joi.string()
    .valid('diagnosis', 'procedure', 'medication', 'lab', 'imaging', 'allergy', 'immunization', 'document')
    .required(),
  description: Joi.string(),
  status: Joi.string(),
  date: Joi.date().default(Date.now),
  files: Joi.array().items(Joi.string())
});

const updateMedicalRecordSchema = Joi.object({
  description: Joi.string(),
  status: Joi.string(),
  files: Joi.array().items(Joi.string())
});

const medicalRecordQuerySchema = Joi.object({
  patientId: Joi.string(),
  recordType: Joi.string().valid('diagnosis', 'procedure', 'medication', 'lab', 'imaging', 'allergy', 'immunization', 'document'),
  page: Joi.number().integer().min(1).default(1),
  limit: Joi.number().integer().min(1).max(100).default(20)
});

module.exports = {
  createMedicalRecordSchema,
  updateMedicalRecordSchema,
  medicalRecordQuerySchema
};

