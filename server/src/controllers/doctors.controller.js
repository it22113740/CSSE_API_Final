const Doctor = require('../models/Doctor');
const Department = require('../models/Department');
const logger = require('../config/logger');

/**
 * Get all doctors
 * GET /api/doctors
 */
const getDoctors = async (req, res, next) => {
  try {
    const { departmentSlug, departmentId, hospitalId, specialization, page = 1, limit = 20 } = req.query;
    const skip = (page - 1) * limit;

    let query = {};
    
    if (departmentId) {
      query.departmentId = departmentId;
    } else if (departmentSlug) {
      const department = await Department.findOne({ slug: departmentSlug });
      if (department) {
        query.departmentId = department._id;
      }
    }
    
    if (hospitalId) query.hospitalId = hospitalId;
    if (specialization) query.specialization = { $regex: specialization, $options: 'i' };

    const doctors = await Doctor.find(query)
      .populate('departmentId', 'name slug')
      .populate('hospitalId', 'name address')
      .skip(skip)
      .limit(parseInt(limit))
      .sort({ rating: -1 });

    const total = await Doctor.countDocuments(query);

    res.json({
      success: true,
      data: {
        doctors,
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
 * Get doctor by ID
 * GET /api/doctors/:id
 */
const getDoctor = async (req, res, next) => {
  try {
    const { id } = req.params;

    const doctor = await Doctor.findById(id)
      .populate('departmentId', 'name slug')
      .populate('hospitalId', 'name address phone');

    if (!doctor) {
      return res.status(404).json({
        success: false,
        message: 'Doctor not found'
      });
    }

    res.json({
      success: true,
      data: { doctor }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Create doctor
 * POST /api/doctors
 */
const createDoctor = async (req, res, next) => {
  try {
    const doctorData = req.body;

    const doctor = await Doctor.create(doctorData);

    logger.info(`Doctor created: ${doctor._id}`);

    res.status(201).json({
      success: true,
      message: 'Doctor created successfully',
      data: { doctor }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Update doctor
 * PUT /api/doctors/:id
 */
const updateDoctor = async (req, res, next) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    const doctor = await Doctor.findByIdAndUpdate(
      id,
      updates,
      { new: true, runValidators: true }
    );

    if (!doctor) {
      return res.status(404).json({
        success: false,
        message: 'Doctor not found'
      });
    }

    logger.info(`Doctor updated: ${doctor._id}`);

    res.json({
      success: true,
      message: 'Doctor updated successfully',
      data: { doctor }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get current authenticated doctor's profile
 * GET /api/doctors/me
 */
const me = async (req, res, next) => {
  try {
    const userId = req.user && req.user.id;

    if (!userId) {
      return res.status(401).json({
        success: false,
        message: 'Authentication required'
      });
    }

    const doctor = await Doctor.findOne({ userId })
      .populate('departmentId', 'name slug')
      .populate('hospitalId', 'name address phone');

    if (!doctor) {
      return res.status(404).json({
        success: false,
        message: 'Doctor profile not found'
      });
    }

    res.json({
      success: true,
      data: { doctor }
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getDoctors,
  getDoctor,
  createDoctor,
  updateDoctor
  ,
  me
};

