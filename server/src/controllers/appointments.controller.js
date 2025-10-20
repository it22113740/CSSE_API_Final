const Appointment = require('../models/Appointment');
const Slot = require('../models/Slot');
const Doctor = require('../models/Doctor');
const { sendAppointmentConfirmation } = require('../utils/email');
const Notification = require('../models/Notification');
const Patient = require('../models/Patient');
const logger = require('../config/logger');

/**
 * Get appointments
 * GET /api/appointments
 */
const getAppointments = async (req, res, next) => {
  try {
    const { patientId, doctorId, hospitalId, status, date, page = 1, limit = 20 } = req.query;
    const skip = (page - 1) * limit;

    let query = {};
    
    if (patientId) query.patientId = patientId;
    if (doctorId) query.doctorId = doctorId;
    if (hospitalId) query.hospitalId = hospitalId;
    if (status) query.status = status;
    if (date) query.date = date;

    const appointments = await Appointment.find(query)
      .populate('patientId', 'firstName lastName contactInfo')
      .populate('doctorId', 'name specialization')
      .populate('hospitalId', 'name address')
      .populate('departmentId', 'name')
      .skip(skip)
      .limit(parseInt(limit))
      .sort({ date: -1, time: -1 });

    const total = await Appointment.countDocuments(query);

    res.json({
      success: true,
      data: {
        appointments,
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
 * Get appointment by ID
 * GET /api/appointments/:id
 */
const getAppointment = async (req, res, next) => {
  try {
    const { id } = req.params;

    const appointment = await Appointment.findById(id)
      .populate('patientId', 'firstName lastName contactInfo')
      .populate('doctorId', 'name specialization contactInfo')
      .populate('hospitalId', 'name address phone')
      .populate('departmentId', 'name')
      .populate('serviceId', 'title description');

    if (!appointment) {
      return res.status(404).json({
        success: false,
        message: 'Appointment not found'
      });
    }

    res.json({
      success: true,
      data: { appointment }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Create appointment
 * POST /api/appointments
 */
const createAppointment = async (req, res, next) => {
  try {
    const appointmentData = req.body;

    // Check if slot is available
    const slot = await Slot.findOne({
      doctorId: appointmentData.doctorId,
      date: appointmentData.date,
      timeLabel: appointmentData.time,
      isAvailable: true
    });

    if (!slot) {
      return res.status(400).json({
        success: false,
        message: 'Selected time slot is not available'
      });
    }

    // Create appointment
    const appointment = await Appointment.create(appointmentData);

    // Mark slot as unavailable
    slot.isAvailable = false;
    await slot.save();

    // Populate appointment details for email
    await appointment.populate([
      { path: 'patientId', select: 'firstName lastName contactInfo' },
      { path: 'doctorId', select: 'name' },
      { path: 'hospitalId', select: 'name' }
    ]);

    // Send confirmation email
    if (appointment.patientId.contactInfo?.email) {
      await sendAppointmentConfirmation({
        email: appointment.patientId.contactInfo.email,
        patientName: `${appointment.patientId.firstName} ${appointment.patientId.lastName}`,
        doctorName: appointment.doctorId.name,
        date: appointment.date,
        time: appointment.time,
        hospital: appointment.hospitalId.name
      });
    }

    // Create notification for patient
    if (appointment.patientId.userId) {
      await Notification.create({
        userId: appointment.patientId.userId,
        message: `Your appointment has been scheduled for ${appointment.date} at ${appointment.time}`,
        type: 'appointment'
      });
    }

    logger.info(`Appointment created: ${appointment._id}`);

    res.status(201).json({
      success: true,
      message: 'Appointment created successfully',
      data: { appointment }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Update appointment
 * PUT /api/appointments/:id
 */
const updateAppointment = async (req, res, next) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    const appointment = await Appointment.findByIdAndUpdate(
      id,
      updates,
      { new: true, runValidators: true }
    );

    if (!appointment) {
      return res.status(404).json({
        success: false,
        message: 'Appointment not found'
      });
    }

    logger.info(`Appointment updated: ${appointment._id}`);

    res.json({
      success: true,
      message: 'Appointment updated successfully',
      data: { appointment }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Cancel appointment
 * DELETE /api/appointments/:id
 */
const cancelAppointment = async (req, res, next) => {
  try {
    const { id } = req.params;

    const appointment = await Appointment.findById(id);
    
    if (!appointment) {
      return res.status(404).json({
        success: false,
        message: 'Appointment not found'
      });
    }

    appointment.status = 'Cancelled';
    await appointment.save();

    // Make slot available again
    await Slot.findOneAndUpdate(
      {
        doctorId: appointment.doctorId,
        date: appointment.date,
        timeLabel: appointment.time
      },
      { isAvailable: true }
    );

    logger.info(`Appointment cancelled: ${appointment._id}`);

    res.json({
      success: true,
      message: 'Appointment cancelled successfully',
      data: { appointment }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Check in appointment
 * POST /api/appointments/:id/checkin
 */
const checkInAppointment = async (req, res, next) => {
  try {
    const { id } = req.params;

    const appointment = await Appointment.findById(id);
    
    if (!appointment) {
      return res.status(404).json({
        success: false,
        message: 'Appointment not found'
      });
    }

    appointment.status = 'Checked In';
    await appointment.save();

    logger.info(`Appointment checked in: ${appointment._id}`);

    res.json({
      success: true,
      message: 'Check-in successful',
      data: { appointment }
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAppointments,
  getAppointment,
  createAppointment,
  updateAppointment,
  cancelAppointment,
  checkInAppointment
};

