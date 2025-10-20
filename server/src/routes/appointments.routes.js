const express = require('express');
const router = express.Router();
const appointmentsController = require('../controllers/appointments.controller');
const { validateBody, validateQuery } = require('../middleware/validate');
const { createAppointmentSchema, updateAppointmentSchema, appointmentQuerySchema } = require('../schemas/appointment.schema');
const { authenticate } = require('../middleware/auth');
const { requireStaff } = require('../middleware/rbac');

/**
 * @swagger
 * /api/appointments:
 *   get:
 *     summary: Get appointments
 *     tags: [Appointments]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: patientId
 *         schema:
 *           type: string
 *         description: Filter by patient ID
 *       - in: query
 *         name: doctorId
 *         schema:
 *           type: string
 *         description: Filter by doctor ID
 *       - in: query
 *         name: hospitalId
 *         schema:
 *           type: string
 *         description: Filter by hospital ID
 *       - in: query
 *         name: status
 *         schema:
 *           type: string
 *           enum: [Scheduled, Checked In, Completed, Cancelled, No Show]
 *         description: Filter by status
 *       - in: query
 *         name: date
 *         schema:
 *           type: string
 *           format: date
 *         description: Filter by date (YYYY-MM-DD)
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
 *         description: Appointments list
 */
router.get('/', authenticate, validateQuery(appointmentQuerySchema), appointmentsController.getAppointments);

/**
 * @swagger
 * /api/appointments/{id}:
 *   get:
 *     summary: Get appointment by ID
 *     tags: [Appointments]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Appointment details
 */
router.get('/:id', authenticate, appointmentsController.getAppointment);

/**
 * @swagger
 * /api/appointments:
 *   post:
 *     summary: Create appointment
 *     tags: [Appointments]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - patientId
 *               - doctorId
 *               - hospitalId
 *               - departmentId
 *               - date
 *               - time
 *             properties:
 *               patientId:
 *                 type: string
 *                 example: 65f1a2b3c4d5e6f7g8h9i0j3
 *               doctorId:
 *                 type: string
 *                 example: 65f1a2b3c4d5e6f7g8h9i0j4
 *               hospitalId:
 *                 type: string
 *                 example: 65f1a2b3c4d5e6f7g8h9i0j8
 *               departmentId:
 *                 type: string
 *                 example: 65f1a2b3c4d5e6f7g8h9i0j9
 *               serviceId:
 *                 type: string
 *                 example: 65f1a2b3c4d5e6f7g8h9i0j10
 *               date:
 *                 type: string
 *                 format: date
 *                 example: 2024-01-20
 *               time:
 *                 type: string
 *                 example: 10:00 AM
 *               reason:
 *                 type: string
 *                 example: Regular checkup
 *               notes:
 *                 type: string
 *                 example: Patient has history of hypertension
 *               hasInsurance:
 *                 type: boolean
 *                 default: false
 *                 example: true
 *               paymentMethod:
 *                 type: string
 *                 enum: [card, paypal, pay_on_site]
 *                 example: card
 *     responses:
 *       201:
 *         description: Appointment created successfully
 */
router.post('/', authenticate, validateBody(createAppointmentSchema), appointmentsController.createAppointment);

/**
 * @swagger
 * /api/appointments/{id}:
 *   put:
 *     summary: Update appointment
 *     tags: [Appointments]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               date:
 *                 type: string
 *                 format: date
 *                 example: 2024-01-21
 *               time:
 *                 type: string
 *                 example: 11:00 AM
 *               status:
 *                 type: string
 *                 enum: [Scheduled, Checked In, Completed, Cancelled, No Show]
 *                 example: Scheduled
 *               reason:
 *                 type: string
 *                 example: Follow-up appointment
 *               notes:
 *                 type: string
 *               room:
 *                 type: string
 *                 example: Room 101
 *     responses:
 *       200:
 *         description: Appointment updated successfully
 */
router.put('/:id', authenticate, validateBody(updateAppointmentSchema), appointmentsController.updateAppointment);

/**
 * @swagger
 * /api/appointments/{id}:
 *   delete:
 *     summary: Cancel appointment
 *     tags: [Appointments]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Appointment cancelled
 */
router.delete('/:id', authenticate, appointmentsController.cancelAppointment);

/**
 * @swagger
 * /api/appointments/{id}/checkin:
 *   post:
 *     summary: Check in appointment
 *     tags: [Appointments]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Check-in successful
 */
router.post('/:id/checkin', authenticate, requireStaff, appointmentsController.checkInAppointment);

module.exports = router;
