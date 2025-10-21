const Imaging = require('../models/Imaging');
const Patient = require('../models/Patient');
const { uploadImagingFile } = require('../utils/cloudinaryHelper');
const logger = require('../config/logger');

/**
 * Get imaging records
 * GET /api/imaging
 * Patients can only see their own records
 * Staff/Doctor/Admin can see all records
 */
const getImagingRecords = async (req, res, next) => {
  try {
    const { patientId, type, page = 1, limit = 20 } = req.query;
    const skip = (page - 1) * limit;

    let query = {};

    // If user is a patient, restrict to their own records
    if (req.user.role === 'patient') {
      // Find the patient record linked to this user
      const patient = await Patient.findOne({ userId: req.user.id });
      if (!patient) {
        return res.status(404).json({
          success: false,
          message: 'Patient record not found'
        });
      }
      query.patientId = patient._id;
    } else {
      // Staff/Doctor/Admin can filter by patientId if provided
      if (patientId) query.patientId = patientId;
    }

    if (type) query.type = { $regex: type, $options: 'i' };

    const imaging = await Imaging.find(query)
      .populate('patientId', 'firstName lastName mrn')
      .skip(skip)
      .limit(parseInt(limit))
      .sort({ date: -1 });

    const total = await Imaging.countDocuments(query);

    res.json({
      success: true,
      data: {
        imaging,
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
 * Create imaging record
 * POST /api/imaging
 * Patients can only create records for themselves
 * Staff/Doctor/Admin can create records for any patient
 */
const createImaging = async (req, res, next) => {
  try {
    const imagingData = req.body;

    // If user is a patient, validate they can only create records for themselves
    if (req.user.role === 'patient') {
      // Find the patient record linked to this user
      const patient = await Patient.findOne({ userId: req.user.id });
      if (!patient) {
        return res.status(404).json({
          success: false,
          message: 'Patient record not found'
        });
      }

      // Ensure patient is creating record for themselves
      if (imagingData.patientId !== patient._id.toString()) {
        return res.status(403).json({
          success: false,
          message: 'Patients can only create imaging records for themselves'
        });
      }
    }

    // Handle file uploads if present (optional)
    if (req.files && req.files.length > 0) {
      try {
        const uploadedFiles = [];
        for (const file of req.files) {
          const result = await uploadImagingFile(file.buffer, imagingData.patientId);
          uploadedFiles.push(result.url);
        }
        imagingData.files = uploadedFiles;
        logger.info(`Uploaded ${uploadedFiles.length} imaging files`);
      } catch (uploadError) {
        // Log the error but don't fail the entire request
        logger.warn(`File upload failed: ${uploadError.message}. Creating record without files.`);
        // Optionally, you can still fail here if files are required:
        // throw uploadError;
      }
    }

    const imaging = await Imaging.create(imagingData);

    logger.info(`Imaging record created: ${imaging._id}`);

    res.status(201).json({
      success: true,
      message: 'Imaging record created successfully',
      data: { imaging }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Update imaging record
 * PUT /api/imaging/:id
 */
const updateImaging = async (req, res, next) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    const imaging = await Imaging.findByIdAndUpdate(
      id,
      updates,
      { new: true, runValidators: true }
    );

    if (!imaging) {
      return res.status(404).json({
        success: false,
        message: 'Imaging record not found'
      });
    }

    logger.info(`Imaging record updated: ${imaging._id}`);

    res.json({
      success: true,
      message: 'Imaging record updated successfully',
      data: { imaging }
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getImagingRecords,
  createImaging,
  updateImaging
};

