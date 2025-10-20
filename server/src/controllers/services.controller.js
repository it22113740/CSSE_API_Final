const Service = require('../models/Service');
const Department = require('../models/Department');
const logger = require('../config/logger');

/**
 * Get all services
 * GET /api/services
 */
const getServices = async (req, res, next) => {
  try {
    const { departmentId, page = 1, limit = 50 } = req.query;
    const skip = (page - 1) * limit;

    let query = {};
    if (departmentId) query.departmentId = departmentId;

    const services = await Service.find(query)
      .populate('departmentId', 'name slug')
      .skip(skip)
      .limit(parseInt(limit))
      .sort({ title: 1 });

    const total = await Service.countDocuments(query);

    res.json({
      success: true,
      data: {
        services,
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
 * Get service by ID
 * GET /api/services/:id
 */
const getService = async (req, res, next) => {
  try {
    const { id } = req.params;

    const service = await Service.findById(id)
      .populate('departmentId', 'name slug hospitalId');

    if (!service) {
      return res.status(404).json({
        success: false,
        message: 'Service not found'
      });
    }

    res.json({
      success: true,
      data: { service }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Create service
 * POST /api/services
 */
const createService = async (req, res, next) => {
  try {
    const { title, description, departmentId } = req.body;

    // Verify department exists
    const department = await Department.findById(departmentId);
    if (!department) {
      return res.status(404).json({
        success: false,
        message: 'Department not found'
      });
    }

    const service = await Service.create({
      title,
      description,
      departmentId
    });

    // Add service to department's services array
    if (!department.services.includes(service._id)) {
      department.services.push(service._id);
      await department.save();
    }

    logger.info(`Service created: ${service._id} for department: ${departmentId}`);

    res.status(201).json({
      success: true,
      message: 'Service created successfully',
      data: { service }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Update service
 * PUT /api/services/:id
 */
const updateService = async (req, res, next) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    const service = await Service.findByIdAndUpdate(
      id,
      updates,
      { new: true, runValidators: true }
    );

    if (!service) {
      return res.status(404).json({
        success: false,
        message: 'Service not found'
      });
    }

    logger.info(`Service updated: ${service._id}`);

    res.json({
      success: true,
      message: 'Service updated successfully',
      data: { service }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Delete service
 * DELETE /api/services/:id
 */
const deleteService = async (req, res, next) => {
  try {
    const { id } = req.params;

    const service = await Service.findById(id);
    if (!service) {
      return res.status(404).json({
        success: false,
        message: 'Service not found'
      });
    }

    // Remove service from department's services array
    await Department.findByIdAndUpdate(
      service.departmentId,
      { $pull: { services: service._id } }
    );

    await Service.findByIdAndDelete(id);

    logger.info(`Service deleted: ${id}`);

    res.json({
      success: true,
      message: 'Service deleted successfully'
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getServices,
  getService,
  createService,
  updateService,
  deleteService
};

