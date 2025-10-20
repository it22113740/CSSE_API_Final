const Department = require('../models/Department');
const Service = require('../models/Service');
const logger = require('../config/logger');

/**
 * Get all departments
 * GET /api/departments
 */
const getDepartments = async (req, res, next) => {
  try {
    const { hospitalId, page = 1, limit = 50 } = req.query;
    const skip = (page - 1) * limit;

    let query = {};
    if (hospitalId) query.hospitalId = hospitalId;

    const departments = await Department.find(query)
      .populate('hospitalId', 'name')
      .populate('services')
      .skip(skip)
      .limit(parseInt(limit))
      .sort({ name: 1 });

    const total = await Department.countDocuments(query);

    res.json({
      success: true,
      data: {
        departments,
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
 * Get department by ID
 * GET /api/departments/:id
 */
const getDepartment = async (req, res, next) => {
  try {
    const { id } = req.params;

    const department = await Department.findById(id)
      .populate('hospitalId', 'name address')
      .populate('services');

    if (!department) {
      return res.status(404).json({
        success: false,
        message: 'Department not found'
      });
    }

    res.json({
      success: true,
      data: { department }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Create department
 * POST /api/departments
 */
const createDepartment = async (req, res, next) => {
  try {
    const departmentData = req.body;

    const department = await Department.create(departmentData);

    logger.info(`Department created: ${department._id}`);

    res.status(201).json({
      success: true,
      message: 'Department created successfully',
      data: { department }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Update department
 * PUT /api/departments/:id
 */
const updateDepartment = async (req, res, next) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    const department = await Department.findByIdAndUpdate(
      id,
      updates,
      { new: true, runValidators: true }
    );

    if (!department) {
      return res.status(404).json({
        success: false,
        message: 'Department not found'
      });
    }

    logger.info(`Department updated: ${department._id}`);

    res.json({
      success: true,
      message: 'Department updated successfully',
      data: { department }
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getDepartments,
  getDepartment,
  createDepartment,
  updateDepartment
};

