const Slot = require('../models/Slot');
const logger = require('../config/logger');

/**
 * Get available slots for a doctor on a specific date
 * GET /api/slots?doctorId=...&date=...
 */
const getSlots = async (req, res, next) => {
  try {
    const { doctorId, date } = req.query;

    if (!doctorId || !date) {
      return res.status(400).json({
        success: false,
        message: 'doctorId and date are required'
      });
    }

    const slots = await Slot.find({
      doctorId,
      date,
      isAvailable: true
    }).sort({ timeLabel: 1 });

    res.json({
      success: true,
      data: { slots }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Create slots for a doctor
 * POST /api/slots
 */
const createSlots = async (req, res, next) => {
  try {
    const { doctorId, date, timeSlots } = req.body;

    if (!doctorId || !date || !timeSlots || !Array.isArray(timeSlots)) {
      return res.status(400).json({
        success: false,
        message: 'doctorId, date, and timeSlots array are required'
      });
    }

    const slots = await Slot.insertMany(
      timeSlots.map(time => ({
        doctorId,
        date,
        timeLabel: time,
        isAvailable: true
      }))
    );

    logger.info(`Slots created for doctor ${doctorId} on ${date}`);

    res.status(201).json({
      success: true,
      message: 'Slots created successfully',
      data: { slots }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Update slot availability
 * PUT /api/slots/:id
 */
const updateSlot = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { isAvailable } = req.body;

    const slot = await Slot.findByIdAndUpdate(
      id,
      { isAvailable },
      { new: true, runValidators: true }
    );

    if (!slot) {
      return res.status(404).json({
        success: false,
        message: 'Slot not found'
      });
    }

    res.json({
      success: true,
      message: 'Slot updated successfully',
      data: { slot }
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getSlots,
  createSlots,
  updateSlot
};

