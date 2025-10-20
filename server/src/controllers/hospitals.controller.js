const Hospital = require('../models/Hospital');
const logger = require('../config/logger');

/**
 * Get all hospitals
 * GET /api/hospitals
 */
const getHospitals = async (req, res, next) => {
  try {
    const { type, speciality, page = 1, limit = 20 } = req.query;
    const skip = (page - 1) * limit;

    let query = {};
    
    if (type) query.type = type;
    if (speciality) query.specialities = { $in: [speciality] };

    const hospitals = await Hospital.find(query)
      .skip(skip)
      .limit(parseInt(limit))
      .sort({ name: 1 });

    const total = await Hospital.countDocuments(query);

    res.json({
      success: true,
      data: {
        hospitals,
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
 * Get hospital by ID
 * GET /api/hospitals/:id
 */
const getHospital = async (req, res, next) => {
  try {
    const { id } = req.params;

    const hospital = await Hospital.findById(id);

    if (!hospital) {
      return res.status(404).json({
        success: false,
        message: 'Hospital not found'
      });
    }

    res.json({
      success: true,
      data: { hospital }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Create hospital
 * POST /api/hospitals
 */
const createHospital = async (req, res, next) => {
  try {
    const hospitalData = req.body;

    const hospital = await Hospital.create(hospitalData);

    logger.info(`Hospital created: ${hospital._id}`);

    res.status(201).json({
      success: true,
      message: 'Hospital created successfully',
      data: { hospital }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Update hospital
 * PUT /api/hospitals/:id
 */
const updateHospital = async (req, res, next) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    const hospital = await Hospital.findByIdAndUpdate(
      id,
      updates,
      { new: true, runValidators: true }
    );

    if (!hospital) {
      return res.status(404).json({
        success: false,
        message: 'Hospital not found'
      });
    }

    logger.info(`Hospital updated: ${hospital._id}`);

    res.json({
      success: true,
      message: 'Hospital updated successfully',
      data: { hospital }
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getHospitals,
  getHospital,
  createHospital,
  updateHospital
};

