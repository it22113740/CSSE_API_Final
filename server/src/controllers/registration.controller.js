const Registration = require('../models/Registration');
const Patient = require('../models/Patient');
const User = require('../models/User');
const { hashPassword, validatePasswordStrength } = require('../utils/crypto');
const { generateToken } = require('../utils/jwt');
const logger = require('../config/logger');

/**
 * Start registration
 * POST /api/registration/start
 */
const startRegistration = async (req, res, next) => {
  try {
    const registration = await Registration.create({
      stepsCompleted: [],
      data: {}
    });

    logger.info(`Registration started: ${registration._id}`);

    res.status(201).json({
      success: true,
      data: { registrationId: registration._id }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Save personal info
 * POST /api/registration/personal-info
 */
const savePersonalInfo = async (req, res, next) => {
  try {
    const { registrationId, ...personalInfo } = req.body;

    const registration = await Registration.findById(registrationId);
    if (!registration) {
      return res.status(404).json({
        success: false,
        message: 'Registration not found'
      });
    }

    // Ensure data object exists
    if (!registration.data) {
      registration.data = {};
    }

    registration.data.personalInfo = personalInfo;
    if (!registration.stepsCompleted.includes('personal-info')) {
      registration.stepsCompleted.push('personal-info');
    }
    
    // Mark the data field as modified for Mongoose to detect changes
    registration.markModified('data');
    await registration.save();

    res.json({
      success: true,
      message: 'Personal info saved',
      data: { registration }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Save document info
 * POST /api/registration/document
 */
const saveDocument = async (req, res, next) => {
  try {
    const { registrationId, ...documentInfo } = req.body;

    const registration = await Registration.findById(registrationId);
    if (!registration) {
      return res.status(404).json({
        success: false,
        message: 'Registration not found'
      });
    }

    // Ensure data object exists
    if (!registration.data) {
      registration.data = {};
    }

    registration.data.documentInfo = documentInfo;
    if (!registration.stepsCompleted.includes('document')) {
      registration.stepsCompleted.push('document');
    }
    
    // Mark the data field as modified for Mongoose to detect changes
    registration.markModified('data');
    await registration.save();

    res.json({
      success: true,
      message: 'Document info saved',
      data: { registration }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Save medical info
 * POST /api/registration/medical-info
 */
const saveMedicalInfo = async (req, res, next) => {
  try {
    const { registrationId, ...medicalInfo } = req.body;

    const registration = await Registration.findById(registrationId);
    if (!registration) {
      return res.status(404).json({
        success: false,
        message: 'Registration not found'
      });
    }

    // Ensure data object exists
    if (!registration.data) {
      registration.data = {};
    }

    registration.data.medicalInfo = medicalInfo;
    if (!registration.stepsCompleted.includes('medical-info')) {
      registration.stepsCompleted.push('medical-info');
    }
    
    // Mark the data field as modified for Mongoose to detect changes
    registration.markModified('data');
    await registration.save();

    res.json({
      success: true,
      message: 'Medical info saved',
      data: { registration }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Save communication preferences
 * POST /api/registration/communication
 */
const saveCommunication = async (req, res, next) => {
  try {
    const { registrationId, ...communication } = req.body;

    const registration = await Registration.findById(registrationId);
    if (!registration) {
      return res.status(404).json({
        success: false,
        message: 'Registration not found'
      });
    }

    // Ensure data object exists
    if (!registration.data) {
      registration.data = {};
    }

    registration.data.communication = communication;
    if (!registration.stepsCompleted.includes('communication')) {
      registration.stepsCompleted.push('communication');
    }
    
    // Mark the data field as modified for Mongoose to detect changes
    registration.markModified('data');
    await registration.save();

    res.json({
      success: true,
      message: 'Communication preferences saved',
      data: { registration }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Save credentials
 * POST /api/registration/credentials
 */
const saveCredentials = async (req, res, next) => {
  try {
    const { registrationId, email, password } = req.body;

    if (!validatePasswordStrength(password)) {
      return res.status(400).json({
        success: false,
        message: 'Password must be at least 8 characters with at least one number and one special character'
      });
    }

    const registration = await Registration.findById(registrationId);
    if (!registration) {
      return res.status(404).json({
        success: false,
        message: 'Registration not found'
      });
    }

    // Ensure data object exists
    if (!registration.data) {
      registration.data = {};
    }

    registration.data.credentials = { email, password };
    if (!registration.stepsCompleted.includes('credentials')) {
      registration.stepsCompleted.push('credentials');
    }
    
    // Mark the data field as modified for Mongoose to detect changes
    registration.markModified('data');
    await registration.save();

    res.json({
      success: true,
      message: 'Credentials saved',
      data: { registration }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Check if email is available
 * POST /api/registration/check-email
 */
const checkEmailAvailability = async (req, res, next) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({
        success: false,
        message: 'Email is required'
      });
    }

    const existingUser = await User.findOne({ email });

    res.json({
      success: true,
      data: {
        available: !existingUser,
        message: existingUser ? 'Email is already registered' : 'Email is available'
      }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Complete registration
 * POST /api/registration/complete
 */
const completeRegistration = async (req, res, next) => {
  try {
    const { registrationId } = req.body;

    const registration = await Registration.findById(registrationId);
    if (!registration) {
      return res.status(404).json({
        success: false,
        message: 'Registration not found'
      });
    }

    // Ensure data object exists
    if (!registration.data) {
      return res.status(400).json({
        success: false,
        message: 'No registration data found. Please complete all steps.'
      });
    }

    const { personalInfo, medicalInfo, credentials } = registration.data;

    // Validate required data
    if (!personalInfo || !credentials) {
      return res.status(400).json({
        success: false,
        message: 'Missing required information. Please complete personal info and credentials steps.'
      });
    }

    // Check if email already exists
    const existingUser = await User.findOne({ email: credentials.email });
    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: 'Email already exists. Please use a different email or login with your existing account.'
      });
    }

    // Create user
    const passwordHash = await hashPassword(credentials.password || 'TempPass@123');
    const user = await User.create({
      name: `${personalInfo.firstName} ${personalInfo.lastName}`,
      email: credentials.email,
      passwordHash,
      role: 'patient'
    });

    // Create patient
    const patient = await Patient.create({
      userId: user._id,
      firstName: personalInfo.firstName,
      lastName: personalInfo.lastName,
      dob: personalInfo.dob,
      gender: personalInfo.gender,
      contactInfo: {
        phone: personalInfo.phone,
        email: credentials.email,
        address: personalInfo.address
      },
      allergies: medicalInfo?.allergies,
      bloodType: medicalInfo?.bloodType,
      medicalHistory: medicalInfo?.history,
      mrn: `MRN${Date.now()}`
    });

    registration.completedAt = new Date();
    await registration.save();

    // Generate token
    const token = generateToken({ userId: user._id, role: user.role });

    logger.info(`Registration completed: ${registration._id}`);

    res.json({
      success: true,
      message: 'Registration completed successfully',
      data: {
        token,
        user: {
          id: user._id,
          email: user.email,
          name: user.name,
          role: user.role
        },
        patient
      }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Get registration status
 * GET /api/registration/status/:id
 */
const getRegistrationStatus = async (req, res, next) => {
  try {
    const { id } = req.params;

    const registration = await Registration.findById(id);
    if (!registration) {
      return res.status(404).json({
        success: false,
        message: 'Registration not found'
      });
    }

    res.json({
      success: true,
      data: { registration }
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  startRegistration,
  savePersonalInfo,
  saveDocument,
  saveMedicalInfo,
  saveCommunication,
  saveCredentials,
  checkEmailAvailability,
  completeRegistration,
  getRegistrationStatus
};

