const MedicalRecord = require('../models/MedicalRecord');
const { uploadMedicalRecord, deleteFile } = require('../utils/cloudinaryHelper');
const logger = require('../config/logger');

/**
 * Get medical records
 * GET /api/medical-records
 */
const getMedicalRecords = async (req, res, next) => {
  try {
    const { patientId, recordType, page = 1, limit = 20 } = req.query;
    const skip = (page - 1) * limit;

    let query = {};
    if (patientId) query.patientId = patientId;
    if (recordType) query.recordType = recordType;

    const records = await MedicalRecord.find(query)
      .populate('patientId', 'firstName lastName mrn')
      .populate('doctorId', 'name specialization')
      .skip(skip)
      .limit(parseInt(limit))
      .sort({ date: -1 });

    const total = await MedicalRecord.countDocuments(query);

    res.json({
      success: true,
      data: {
        records,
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
 * Get medical record by ID
 * GET /api/medical-records/:id
 */
const getMedicalRecord = async (req, res, next) => {
  try {
    const { id } = req.params;

    const record = await MedicalRecord.findById(id)
      .populate('patientId', 'firstName lastName mrn contactInfo')
      .populate('doctorId', 'name specialization contactInfo');

    if (!record) {
      return res.status(404).json({
        success: false,
        message: 'Medical record not found'
      });
    }

    res.json({
      success: true,
      data: { record }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Create medical record
 * POST /api/medical-records
 */
const createMedicalRecord = async (req, res, next) => {
  try {
    const recordData = req.body;

    // Handle file uploads if present
    if (req.files && req.files.length > 0) {
      const uploadedFiles = [];
      for (const file of req.files) {
        const result = await uploadMedicalRecord(file.buffer, recordData.patientId);
        uploadedFiles.push(result.url);
      }
      recordData.files = uploadedFiles;
    }

    const record = await MedicalRecord.create(recordData);

    logger.info(`Medical record created: ${record._id}`);

    res.status(201).json({
      success: true,
      message: 'Medical record created successfully',
      data: { record }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Update medical record
 * PUT /api/medical-records/:id
 */
const updateMedicalRecord = async (req, res, next) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    const record = await MedicalRecord.findByIdAndUpdate(
      id,
      updates,
      { new: true, runValidators: true }
    );

    if (!record) {
      return res.status(404).json({
        success: false,
        message: 'Medical record not found'
      });
    }

    logger.info(`Medical record updated: ${record._id}`);

    res.json({
      success: true,
      message: 'Medical record updated successfully',
      data: { record }
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getMedicalRecords,
  getMedicalRecord,
  createMedicalRecord,
  updateMedicalRecord
};

