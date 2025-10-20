const express = require('express');
const router = express.Router();
const feedbackController = require('../controllers/feedback.controller');
const { authenticate } = require('../middleware/auth');

/**
 * @swagger
 * /api/feedback:
 *   get:
 *     summary: Get feedback
 *     tags: [Feedback]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: appointmentId
 *         schema:
 *           type: string
 *         description: Filter by appointment ID
 *       - in: query
 *         name: doctorId
 *         schema:
 *           type: string
 *         description: Filter by doctor ID
 *       - in: query
 *         name: patientId
 *         schema:
 *           type: string
 *         description: Filter by patient ID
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
 *         description: Feedback list
 */
router.get('/', authenticate, feedbackController.getFeedback);

/**
 * @swagger
 * /api/feedback:
 *   post:
 *     summary: Submit feedback
 *     tags: [Feedback]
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
 *               - doctorId
 *               - rating
 *             properties:
 *               appointmentId:
 *                 type: string
 *                 example: 65f1a2b3c4d5e6f7g8h9i0j5
 *               patientId:
 *                 type: string
 *                 example: 65f1a2b3c4d5e6f7g8h9i0j3
 *               doctorId:
 *                 type: string
 *                 example: 65f1a2b3c4d5e6f7g8h9i0j4
 *               rating:
 *                 type: integer
 *                 minimum: 1
 *                 maximum: 5
 *                 example: 5
 *                 description: Rating from 1 to 5
 *               comment:
 *                 type: string
 *                 example: Excellent service and care. Very professional doctor.
 *     responses:
 *       201:
 *         description: Feedback submitted
 */
router.post('/', authenticate, feedbackController.createFeedback);

module.exports = router;
