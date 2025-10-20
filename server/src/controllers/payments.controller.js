const Payment = require('../models/Payment');
const logger = require('../config/logger');

/**
 * Get payments
 * GET /api/payments
 */
const getPayments = async (req, res, next) => {
  try {
    const { appointmentId, patientId, status, page = 1, limit = 20 } = req.query;
    const skip = (page - 1) * limit;

    let query = {};
    if (appointmentId) query.appointmentId = appointmentId;
    if (patientId) query.patientId = patientId;
    if (status) query.status = status;

    const payments = await Payment.find(query)
      .populate('appointmentId', 'date time status')
      .populate('patientId', 'firstName lastName mrn')
      .skip(skip)
      .limit(parseInt(limit))
      .sort({ createdAt: -1 });

    const total = await Payment.countDocuments(query);

    res.json({
      success: true,
      data: {
        payments,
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
 * Process payment
 * POST /api/payments
 */
const processPayment = async (req, res, next) => {
  try {
    const paymentData = req.body;

    // Simulate payment processing
    if (paymentData.method === 'pay_on_site') {
      paymentData.status = 'pending';
    } else {
      // Simulate card/paypal processing
      const isSuccess = Math.random() > 0.1; // 90% success rate
      paymentData.status = isSuccess ? 'completed' : 'failed';
      paymentData.transactionId = `TXN${Date.now()}`;
    }

    const payment = await Payment.create(paymentData);

    logger.info(`Payment processed: ${payment._id} - ${payment.status}`);

    res.status(201).json({
      success: true,
      message: payment.status === 'completed' ? 'Payment successful' : 'Payment processing',
      data: { payment }
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getPayments,
  processPayment
};

