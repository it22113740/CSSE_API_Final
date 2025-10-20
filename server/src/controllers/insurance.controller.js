const Insurance = require('../models/Insurance');
const logger = require('../config/logger');

/**
 * Get insurance records
 * GET /api/insurance
 */
const getInsurance = async (req, res, next) => {
  try {
    const { patientId } = req.query;

    let query = {};
    if (patientId) query.patientId = patientId;

    const insurance = await Insurance.find(query)
      .populate('patientId', 'firstName lastName mrn');

    res.json({
      success: true,
      data: { insurance }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Create insurance record
 * POST /api/insurance
 */
const createInsurance = async (req, res, next) => {
  try {
    const insuranceData = req.body;

    const insurance = await Insurance.create(insuranceData);

    logger.info(`Insurance record created: ${insurance._id}`);

    res.status(201).json({
      success: true,
      message: 'Insurance record created successfully',
      data: { insurance }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Check insurance coverage (Mock)
 * POST /api/insurance/check
 */
const checkInsurance = async (req, res, next) => {
  try {
    const { patientId, departmentId, serviceId } = req.body;

    // Mock insurance check
    const coveragePercentage = Math.floor(Math.random() * 50) + 50; // Random 50-100%
    
    logger.info(`Insurance check for patient ${patientId}`);

    res.json({
      success: true,
      data: {
        isCovered: true,
        coveragePercentage,
        message: `This service is ${coveragePercentage}% covered by your insurance`
      }
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getInsurance,
  createInsurance,
  checkInsurance
};

