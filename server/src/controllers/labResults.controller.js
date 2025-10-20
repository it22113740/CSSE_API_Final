const LabResult = require('../models/LabResult');
const { uploadLabResult } = require('../utils/cloudinaryHelper');
const { sendLabResultsNotification } = require('../utils/email');
const Patient = require('../models/Patient');
const logger = require('../config/logger');

/**
 * Get lab results
 * GET /api/lab-results
 */
const getLabResults = async (req, res, next) => {
  try {
    const { patientId, status, page = 1, limit = 20 } = req.query;
    const skip = (page - 1) * limit;

    let query = {};
    if (patientId) query.patientId = patientId;
    if (status) query.status = status;

    const results = await LabResult.find(query)
      .populate('patientId', 'firstName lastName mrn')
      .populate('doctorId', 'name specialization')
      .populate('orderedBy', 'name specialization')
      .skip(skip)
      .limit(parseInt(limit))
      .sort({ date: -1 });

    const total = await LabResult.countDocuments(query);

    res.json({
      success: true,
      data: {
        results,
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
 * Create lab result
 * POST /api/lab-results
 */
const createLabResult = async (req, res, next) => {
  try {
    const resultData = req.body;

    // Handle file uploads if present
    if (req.files && req.files.length > 0) {
      const uploadedFiles = [];
      for (const file of req.files) {
        const result = await uploadLabResult(file.buffer, resultData.patientId);
        uploadedFiles.push(result.url);
      }
      resultData.files = uploadedFiles;
    }

    const labResult = await LabResult.create(resultData);

    // Send notification email to patient
    const patient = await Patient.findById(resultData.patientId);
    if (patient && patient.contactInfo?.email) {
      await sendLabResultsNotification({
        email: patient.contactInfo.email,
        patientName: `${patient.firstName} ${patient.lastName}`,
        testName: resultData.test
      });
    }

    logger.info(`Lab result created: ${labResult._id}`);

    res.status(201).json({
      success: true,
      message: 'Lab result created successfully',
      data: { labResult }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Update lab result
 * PUT /api/lab-results/:id
 */
const updateLabResult = async (req, res, next) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    const labResult = await LabResult.findByIdAndUpdate(
      id,
      updates,
      { new: true, runValidators: true }
    );

    if (!labResult) {
      return res.status(404).json({
        success: false,
        message: 'Lab result not found'
      });
    }

    logger.info(`Lab result updated: ${labResult._id}`);

    res.json({
      success: true,
      message: 'Lab result updated successfully',
      data: { labResult }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Send a lab result to patient's email
 * POST /api/lab-results/:id/send-email
 */
const sendLabResultEmail = async (req, res, next) => {
  try {
    const { id } = req.params;

    const labResult = await LabResult.findById(id)
      .populate('patientId', 'firstName lastName contactInfo')
      .populate('doctorId', 'name')
      .populate('orderedBy', 'name');

    if (!labResult) {
      return res.status(404).json({
        success: false,
        message: 'Lab result not found'
      });
    }

    const patient = labResult.patientId;
    const patientEmail = patient?.contactInfo?.email;
    if (!patientEmail) {
      return res.status(400).json({
        success: false,
        message: 'Patient does not have a valid email address'
      });
    }

    // Build email payload
    const testName = labResult.test || 'Lab Result';
    const dateStr = labResult.date
      ? new Date(labResult.date).toLocaleString('en-US', {
          year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit'
        })
      : undefined;

    await sendLabResultsNotification({
      email: patientEmail,
      patientName: `${patient.firstName} ${patient.lastName}`,
      testName,
      date: dateStr,
      portalLink: process.env.APP_URL ? `${process.env.APP_URL}/api/lab-results/${labResult._id}` : undefined
    });

    logger.info(`Lab result email sent: ${labResult._id} to ${patientEmail}`);

    res.json({
      success: true,
      message: 'Lab result emailed to patient successfully'
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getLabResults,
  createLabResult,
  updateLabResult,
  sendLabResultEmail
};

