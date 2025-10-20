const Medication = require('../models/Medication');
const logger = require('../config/logger');

/**
 * Get medications
 * GET /api/medications
 */
const getMedications = async (req, res, next) => {
  try {
    const { patientId, status, page = 1, limit = 20 } = req.query;
    const skip = (page - 1) * limit;

    let query = {};
    if (patientId) query.patientId = patientId;
    if (status) query.status = status;

    const medications = await Medication.find(query)
      .populate('patientId', 'firstName lastName mrn')
      .populate('prescribedBy', 'name specialization')
      .skip(skip)
      .limit(parseInt(limit))
      .sort({ startDate: -1 });

    const total = await Medication.countDocuments(query);

    res.json({
      success: true,
      data: {
        medications,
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
 * Create medication
 * POST /api/medications
 */
const createMedication = async (req, res, next) => {
  try {
    const medicationData = req.body;

    const medication = await Medication.create(medicationData);

    logger.info(`Medication created: ${medication._id}`);

    res.status(201).json({
      success: true,
      message: 'Medication created successfully',
      data: { medication }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Update medication
 * PUT /api/medications/:id
 */
const updateMedication = async (req, res, next) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    const medication = await Medication.findByIdAndUpdate(
      id,
      updates,
      { new: true, runValidators: true }
    );

    if (!medication) {
      return res.status(404).json({
        success: false,
        message: 'Medication not found'
      });
    }

    logger.info(`Medication updated: ${medication._id}`);

    res.json({
      success: true,
      message: 'Medication updated successfully',
      data: { medication }
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getMedications,
  createMedication,
  updateMedication
};

