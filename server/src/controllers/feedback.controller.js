const Feedback = require('../models/Feedback');
const Doctor = require('../models/Doctor');
const logger = require('../config/logger');

/**
 * Get feedback
 * GET /api/feedback
 */
const getFeedback = async (req, res, next) => {
  try {
    const { appointmentId, doctorId, patientId, page = 1, limit = 20 } = req.query;
    const skip = (page - 1) * limit;

    let query = {};
    if (appointmentId) query.appointmentId = appointmentId;
    if (doctorId) query.doctorId = doctorId;
    if (patientId) query.patientId = patientId;

    const feedback = await Feedback.find(query)
      .populate('patientId', 'firstName lastName')
      .populate('doctorId', 'name specialization')
      .populate('appointmentId', 'date time')
      .skip(skip)
      .limit(parseInt(limit))
      .sort({ createdAt: -1 });

    const total = await Feedback.countDocuments(query);

    res.json({
      success: true,
      data: {
        feedback,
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
 * Create feedback
 * POST /api/feedback
 */
const createFeedback = async (req, res, next) => {
  try {
    const feedbackData = req.body;

    const feedback = await Feedback.create(feedbackData);

    // Update doctor's rating
    const allFeedback = await Feedback.find({ doctorId: feedbackData.doctorId });
    const avgRating = allFeedback.reduce((sum, f) => sum + f.rating, 0) / allFeedback.length;

    await Doctor.findByIdAndUpdate(feedbackData.doctorId, {
      rating: avgRating,
      reviewCount: allFeedback.length
    });

    logger.info(`Feedback created: ${feedback._id}`);

    res.status(201).json({
      success: true,
      message: 'Feedback submitted successfully',
      data: { feedback }
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getFeedback,
  createFeedback
};

