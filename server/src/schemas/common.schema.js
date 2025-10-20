const Joi = require('joi');

// MongoDB ObjectId validation
const objectIdSchema = Joi.string().regex(/^[0-9a-fA-F]{24}$/);

// Pagination schema
const paginationSchema = Joi.object({
  page: Joi.number().integer().min(1).default(1),
  limit: Joi.number().integer().min(1).max(100).default(20)
});

// ID param schema
const idParamSchema = Joi.object({
  id: objectIdSchema.required()
});

// Date range schema
const dateRangeSchema = Joi.object({
  startDate: Joi.date(),
  endDate: Joi.date().min(Joi.ref('startDate'))
});

module.exports = {
  objectIdSchema,
  paginationSchema,
  idParamSchema,
  dateRangeSchema
};

