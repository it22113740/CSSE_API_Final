const Patient = require('../models/Patient');
const KioskStatus = require('../models/KioskStatus');
const EmergencyAccessLog = require('../models/EmergencyAccessLog');
const logger = require('../config/logger');

/**
 * Scan patient at kiosk (manual ID entry)
 * POST /api/kiosk/scan
 */
const scanPatient = async (req, res, next) => {
  try {
    const { patientId, mrn, cardNumber } = req.body;

    let patient;
    
    if (patientId) {
      patient = await Patient.findById(patientId);
    } else if (mrn) {
      patient = await Patient.findOne({ mrn });
    } else if (cardNumber) {
      patient = await Patient.findOne({ cardNumber });
    } else {
      return res.status(400).json({
        success: false,
        message: 'Please provide patientId, MRN, or cardNumber'
      });
    }

    if (!patient) {
      return res.status(404).json({
        success: false,
        message: 'Patient not found'
      });
    }

    // Update last access
    patient.lastAccess = new Date();
    await patient.save();

    logger.info(`Kiosk scan successful: ${patient._id}`);

    res.json({
      success: true,
      data: { patient }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get kiosk status
 * GET /api/kiosk/status
 */
const getKioskStatus = async (req, res, next) => {
  try {
    let status = await KioskStatus.findOne().sort({ lastSync: -1 });

    if (!status) {
      status = await KioskStatus.create({
        connectionStatus: 'Online',
        cachedPatients: 0
      });
    }

    res.json({
      success: true,
      data: { status }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Log emergency access
 * POST /api/kiosk/emergency-access
 */
const logEmergencyAccess = async (req, res, next) => {
  try {
    const { reason, supervisorId, staffId, patientId } = req.body;

    const log = await EmergencyAccessLog.create({
      reason,
      supervisorId,
      staffId,
      patientId
    });

    logger.warn(`Emergency access logged: ${log._id} by staff ${staffId}`);

    res.status(201).json({
      success: true,
      message: 'Emergency access logged',
      data: { log }
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  scanPatient,
  getKioskStatus,
  logEmergencyAccess
};

