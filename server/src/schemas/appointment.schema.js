const Joi = require('joi');

const createAppointmentSchema = Joi.object({
  patientId: Joi.string().required(),
  doctorId: Joi.string().required(),
  hospitalId: Joi.string().required(),
  departmentId: Joi.string().required(),
  serviceId: Joi.string(),
  date: Joi.string().required(),
  time: Joi.string().required(),
  reason: Joi.string(),
  notes: Joi.string(),
  hasInsurance: Joi.boolean().default(false),
  paymentMethod: Joi.string().valid('card', 'paypal', 'pay_on_site')
});

const updateAppointmentSchema = Joi.object({
  date: Joi.string(),
  time: Joi.string(),
  status: Joi.string().valid('Scheduled', 'Checked In', 'Completed', 'Cancelled', 'No Show'),
  reason: Joi.string(),
  notes: Joi.string(),
  room: Joi.string()
});

const appointmentQuerySchema = Joi.object({
  patientId: Joi.string(),
  doctorId: Joi.string(),
  hospitalId: Joi.string(),
  status: Joi.string().valid('Scheduled', 'Checked In', 'Completed', 'Cancelled', 'No Show'),
  date: Joi.string(),
  page: Joi.number().integer().min(1).default(1),
  limit: Joi.number().integer().min(1).max(100).default(20)
});

const slotQuerySchema = Joi.object({
  doctorId: Joi.string().required(),
  date: Joi.string().required()
});

module.exports = {
  createAppointmentSchema,
  updateAppointmentSchema,
  appointmentQuerySchema,
  slotQuerySchema
};

