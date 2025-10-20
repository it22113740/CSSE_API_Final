const express = require('express');
const router = express.Router();
const paymentsController = require('../controllers/payments.controller');
const { authenticate } = require('../middleware/auth');

/**
 * @swagger
 * /api/payments:
 *   get:
 *     summary: Get payments
 *     tags: [Payments]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: appointmentId
 *         schema:
 *           type: string
 *         description: Filter by appointment ID
 *       - in: query
 *         name: patientId
 *         schema:
 *           type: string
 *         description: Filter by patient ID
 *       - in: query
 *         name: status
 *         schema:
 *           type: string
 *           enum: [pending, completed, failed]
 *         description: Filter by payment status
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           default: 1
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           default: 20
 *     responses:
 *       200:
 *         description: Payments list
 */
router.get('/', authenticate, paymentsController.getPayments);

/**
 * @swagger
 * /api/payments:
 *   post:
 *     summary: Process payment
 *     tags: [Payments]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - appointmentId
 *               - patientId
 *               - amount
 *               - method
 *             properties:
 *               appointmentId:
 *                 type: string
 *                 example: 65f1a2b3c4d5e6f7g8h9i0j5
 *               patientId:
 *                 type: string
 *                 example: 65f1a2b3c4d5e6f7g8h9i0j3
 *               amount:
 *                 type: number
 *                 format: float
 *                 example: 150.00
 *                 description: Payment amount
 *               method:
 *                 type: string
 *                 enum: [card, paypal, pay_on_site]
 *                 example: card
 *                 description: Payment method
 *     responses:
 *       201:
 *         description: Payment processed
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: Payment successful
 *                 data:
 *                   type: object
 *                   properties:
 *                     payment:
 *                       type: object
 *                       properties:
 *                         id:
 *                           type: string
 *                         amount:
 *                           type: number
 *                         method:
 *                           type: string
 *                         status:
 *                           type: string
 *                         transactionId:
 *                           type: string
 */
router.post('/', authenticate, paymentsController.processPayment);

module.exports = router;
