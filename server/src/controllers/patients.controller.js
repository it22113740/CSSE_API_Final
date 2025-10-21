const Patient = require('../models/Patient');
const User = require('../models/User');
const MedicalRecord = require('../models/MedicalRecord');
const Appointment = require('../models/Appointment');
const CheckIn = require('../models/CheckIn');
const logger = require('../config/logger');

/**
 * Get all patients
 * GET /api/patients/all
 */
const getAllPatients = async (req, res, next) => {
  try {
    const { gender, bloodType, page = 1, limit = 50 } = req.query;
    const skip = (page - 1) * limit;

    // Build query
    let query = {};
    if (gender) query.gender = gender;
    if (bloodType) query.bloodType = bloodType;

    const patients = await Patient.find(query)
      .populate('userId', 'name email role isActive')
      .skip(skip)
      .limit(parseInt(limit))
      .sort({ createdAt: -1 });

    const total = await Patient.countDocuments(query);

    res.json({
      success: true,
      data: {
        patients,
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
 * Search patients
 * GET /api/patients?search=...
 */
const searchPatients = async (req, res, next) => {
  try {
    const { search, page = 1, limit = 20 } = req.query;
    const skip = (page - 1) * limit;

    let query = {};
    
    if (search) {
      query = {
        $or: [
          { firstName: { $regex: search, $options: 'i' } },
          { lastName: { $regex: search, $options: 'i' } },
          { mrn: { $regex: search, $options: 'i' } },
          { cardNumber: { $regex: search, $options: 'i' } },
          { 'contactInfo.phone': { $regex: search, $options: 'i' } }
        ]
      };
    }

    const patients = await Patient.find(query)
      .skip(skip)
      .limit(parseInt(limit))
      .sort({ createdAt: -1 });

    const total = await Patient.countDocuments(query);

    res.json({
      success: true,
      data: {
        patients,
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
 * Get patient by ID
 * GET /api/patients/:id
 */
const getPatient = async (req, res, next) => {
  try {
    const { id } = req.params;

    const patient = await Patient.findById(id)
      .populate('userId', 'email name')
      .populate('assignedClinician', 'name specialization');

    if (!patient) {
      return res.status(404).json({
        success: false,
        message: 'Patient not found'
      });
    }

    res.json({
      success: true,
      data: { patient }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Create new patient
 * POST /api/patients
 */
const createPatient = async (req, res, next) => {
  try {
    const patientData = req.body;

    // Generate MRN if not provided
    if (!patientData.mrn) {
      patientData.mrn = `MRN${Date.now()}`;
    }

    const patient = await Patient.create(patientData);

    logger.info(`New patient created: ${patient._id}`);

    res.status(201).json({
      success: true,
      message: 'Patient created successfully',
      data: { patient }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Update patient
 * PUT /api/patients/:id
 */
const updatePatient = async (req, res, next) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    const patient = await Patient.findByIdAndUpdate(
      id,
      updates,
      { new: true, runValidators: true }
    );

    if (!patient) {
      return res.status(404).json({
        success: false,
        message: 'Patient not found'
      });
    }

    logger.info(`Patient updated: ${patient._id}`);

    res.json({
      success: true,
      message: 'Patient updated successfully',
      data: { patient }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Scan patient (by card number or MRN)
 * POST /api/patients/scan
 */
const scanPatient = async (req, res, next) => {
  try {
    const { cardNumber, mrn } = req.body;

    let patient;
    if (cardNumber) {
      patient = await Patient.findOne({ cardNumber });
    } else if (mrn) {
      patient = await Patient.findOne({ mrn });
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

    logger.info(`Patient scanned: ${patient._id}`);

    res.json({
      success: true,
      data: { patient }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Check in patient
 * POST /api/patients/checkin
 */
const checkInPatient = async (req, res, next) => {
  try {
    const { patientId, appointmentId, kioskLocation } = req.body;

    // Verify appointment exists
    const appointment = await Appointment.findById(appointmentId);
    if (!appointment) {
      return res.status(404).json({
        success: false,
        message: 'Appointment not found'
      });
    }

    // Create check-in record
    const checkIn = await CheckIn.create({
      patientId,
      appointmentId,
      kioskLocation,
      ticketNumber: `T${Date.now()}`
    });

    // Update appointment status
    appointment.status = 'Checked In';
    await appointment.save();

    logger.info(`Patient checked in: ${patientId}`);

    res.json({
      success: true,
      message: 'Check-in successful',
      data: { checkIn, ticketNumber: checkIn.ticketNumber }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get patient records
 * GET /api/patients/:id/records
 */
const getPatientRecords = async (req, res, next) => {
  try {
    const { id } = req.params;

    const records = await MedicalRecord.find({ patientId: id })
      .populate('doctorId', 'name specialization')
      .sort({ date: -1 });

    res.json({
      success: true,
      data: { records }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get patient summary
 * GET /api/patients/:id/summary
 */
const getPatientSummary = async (req, res, next) => {
  try {
    const { id } = req.params;

    const patient = await Patient.findById(id);
    if (!patient) {
      return res.status(404).json({
        success: false,
        message: 'Patient not found'
      });
    }

    const recentAppointments = await Appointment.find({ patientId: id })
      .sort({ date: -1 })
      .limit(5)
      .populate('doctorId', 'name specialization')
      .populate('hospitalId', 'name');

    const recentRecords = await MedicalRecord.find({ patientId: id })
      .sort({ date: -1 })
      .limit(10);

    res.json({
      success: true,
      data: {
        patient,
        recentAppointments,
        recentRecords
      }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get current user's patient ID
 * GET /api/patients/me
 */
const getMyPatientId = async (req, res, next) => {
  try {
    // Find patient record linked to the logged-in user
    const patient = await Patient.findOne({ userId: req.user.id });

    if (!patient) {
      // Debug: Show what user ID we're looking for
      logger.warn(`Patient not found for userId: ${req.user.id}`);
      
      // Check if there's a patient with matching email instead
      const patientByEmail = await Patient.findOne({ 
        'contactInfo.email': req.user.email 
      });
      
      if (patientByEmail) {
        logger.warn(`Found patient by email but userId mismatch. Patient userId: ${patientByEmail.userId}, Token userId: ${req.user.id}`);
        return res.status(404).json({
          success: false,
          message: 'Patient record found but user ID mismatch. Please contact support.',
          debug: {
            tokenUserId: req.user.id,
            patientUserId: patientByEmail.userId,
            patientEmail: patientByEmail.contactInfo?.email
          }
        });
      }
      
      return res.status(404).json({
        success: false,
        message: 'Patient record not found for this user. Please complete your registration first.',
        debug: {
          lookingForUserId: req.user.id,
          userEmail: req.user.email
        }
      });
    }

    res.json({
      success: true,
      data: {
        patient: {
          id: patient._id,
          mrn: patient.mrn,
          firstName: patient.firstName,
          lastName: patient.lastName,
          dob: patient.dob,
          gender: patient.gender,
          bloodType: patient.bloodType,
          contactInfo: patient.contactInfo,
          cardNumber: patient.cardNumber
        }
      }
    });

    logger.info(`Patient ID retrieved for user: ${req.user.id}`);
  } catch (error) {
    next(error);
  }
};

/**
 * Fix patient-user linkage
 * POST /api/patients/fix-linkage
 * Only for development/debugging
 */
const fixPatientLinkage = async (req, res, next) => {
  try {
    // Find patient by email
    const patient = await Patient.findOne({ 
      'contactInfo.email': req.user.email 
    });

    if (!patient) {
      return res.status(404).json({
        success: false,
        message: 'No patient record found with your email'
      });
    }

    // Check if userId already matches
    if (patient.userId && patient.userId.toString() === req.user.id) {
      return res.json({
        success: true,
        message: 'Patient record is already correctly linked',
        data: { patient }
      });
    }

    // Update the userId
    const oldUserId = patient.userId;
    patient.userId = req.user.id;
    await patient.save();

    logger.info(`Fixed patient linkage: ${patient._id}. Old userId: ${oldUserId}, New userId: ${req.user.id}`);

    res.json({
      success: true,
      message: 'Patient record linkage fixed successfully',
      data: {
        patient: {
          id: patient._id,
          mrn: patient.mrn,
          oldUserId: oldUserId,
          newUserId: patient.userId
        }
      }
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAllPatients,
  searchPatients,
  getPatient,
  createPatient,
  updatePatient,
  scanPatient,
  checkInPatient,
  getPatientRecords,
  getPatientSummary,
  getMyPatientId,
  fixPatientLinkage
};

