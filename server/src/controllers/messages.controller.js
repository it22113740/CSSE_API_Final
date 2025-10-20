const Message = require('../models/Message');
const logger = require('../config/logger');

/**
 * Get messages
 * GET /api/messages
 */
const getMessages = async (req, res, next) => {
  try {
    const { doctorId, patientId, page = 1, limit = 50 } = req.query;
    const skip = (page - 1) * limit;

    let query = {};
    if (doctorId && patientId) {
      query = { doctorId, patientId };
    } else if (doctorId) {
      query.doctorId = doctorId;
    } else if (patientId) {
      query.patientId = patientId;
    }

    const messages = await Message.find(query)
      .populate('doctorId', 'name specialization')
      .populate('patientId', 'firstName lastName')
      .skip(skip)
      .limit(parseInt(limit))
      .sort({ sentAt: 1 });

    const total = await Message.countDocuments(query);

    res.json({
      success: true,
      data: {
        messages,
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
 * Send message
 * POST /api/messages
 */
const sendMessage = async (req, res, next) => {
  try {
    const messageData = req.body;

    const message = await Message.create(messageData);

    logger.info(`Message sent: ${message._id}`);

    res.status(201).json({
      success: true,
      message: 'Message sent successfully',
      data: { message }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Mark message as read
 * PUT /api/messages/:id/read
 */
const markMessageAsRead = async (req, res, next) => {
  try {
    const { id } = req.params;

    const message = await Message.findByIdAndUpdate(
      id,
      { readAt: new Date() },
      { new: true }
    );

    if (!message) {
      return res.status(404).json({
        success: false,
        message: 'Message not found'
      });
    }

    res.json({
      success: true,
      data: { message }
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getMessages,
  sendMessage,
  markMessageAsRead
};

