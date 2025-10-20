const Visit = require('../models/Visit');
const logger = require('../config/logger');

/**
 * Get visits
 * GET /api/visits
 */
const getVisits = async (req, res, next) => {
  try {
    const { patientId, doctorId, page = 1, limit = 20 } = req.query;
    const skip = (page - 1) * limit;

    let query = {};
    if (patientId) query.patientId = patientId;
    if (doctorId) query.doctorId = doctorId;

    const visits = await Visit.find(query)
      .populate('patientId', 'firstName lastName mrn')
      .populate('doctorId', 'name specialization')
      .skip(skip)
      .limit(parseInt(limit))
      .sort({ timestamp: -1 });

    const total = await Visit.countDocuments(query);

    res.json({
      success: true,
      data: {
        visits,
        pagination: {
          total,
          page: parseInt(page),
          limit: parseInt(limit),
          pages: Math.ceil(total / limit)
        }
      }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Create visit
 * POST /api/visits
 */
const createVisit = async (req, res, next) => {
  try {
    const visitData = req.body;

    const visit = await Visit.create(visitData);

    logger.info(`Visit created: ${visit._id}`);

    res.status(201).json({
      success: true,
      message: 'Visit created successfully',
      data: { visit }
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getVisits,
  createVisit
};

