const express = require('express');
const router = express.Router();
const medicationsController = require('../controllers/medications.controller');
const { authenticate } = require('../middleware/auth');
const { requireStaff } = require('../middleware/rbac');

/**
 * @swagger
 * /api/medications:
 *   get:
 *     summary: Get medications
 *     tags: [Medications]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: patientId
 *         schema:
 *           type: string
 *         description: Filter by patient ID
 *       - in: query
 *         name: status
 *         schema:
 *           type: string
 *           enum: [Active, Completed]
 *         description: Filter by medication status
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
 *         description: Medications list
 */
router.get('/', authenticate, medicationsController.getMedications);

/**
 * @swagger
 * /api/medications:
 *   post:
 *     summary: Create medication
 *     tags: [Medications]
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
 *               - name
 *               - dosage
 *               - frequency
 *             properties:
 *               patientId:
 *                 type: string
 *                 example: 65f1a2b3c4d5e6f7g8h9i0j3
 *               name:
 *                 type: string
 *                 example: Lisinopril
 *               dosage:
 *                 type: string
 *                 example: 10mg
 *               frequency:
 *                 type: string
 *                 example: Once daily
 *               status:
 *                 type: string
 *                 enum: [Active, Completed]
 *                 default: Active
 *                 example: Active
 *               prescribedBy:
 *                 type: string
 *                 example: 65f1a2b3c4d5e6f7g8h9i0j4
 *                 description: Doctor ID
 *               startDate:
 *                 type: string
 *                 format: date-time
 *                 example: 2024-01-15T00:00:00Z
 *               endDate:
 *                 type: string
 *                 format: date-time
 *                 example: 2024-02-15T00:00:00Z
 *     responses:
 *       201:
 *         description: Medication created
 */
router.post('/', authenticate, requireStaff, medicationsController.createMedication);

/**
 * @swagger
 * /api/medications/{id}:
 *   put:
 *     summary: Update medication
 *     tags: [Medications]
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
 *               name:
 *                 type: string
 *               dosage:
 *                 type: string
 *               frequency:
 *                 type: string
 *               status:
 *                 type: string
 *                 enum: [Active, Completed]
 *               endDate:
 *                 type: string
 *                 format: date-time
 *     responses:
 *       200:
 *         description: Medication updated
 */
router.put('/:id', authenticate, requireStaff, medicationsController.updateMedication);

module.exports = router;
