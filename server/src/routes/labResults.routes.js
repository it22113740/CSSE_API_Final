const express = require('express');
const router = express.Router();
const labResultsController = require('../controllers/labResults.controller');
const { authenticate } = require('../middleware/auth');
const { requireStaff } = require('../middleware/rbac');
const upload = require('../middleware/upload');

/**
 * @swagger
 * /api/lab-results:
 *   get:
 *     summary: Get lab results
 *     tags: [Lab Results]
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
 *           enum: [Normal, High, Low, Final, Preliminary]
 *         description: Filter by result status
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
 *         description: Lab results list
 */
router.get('/', authenticate, labResultsController.getLabResults);

/**
 * @swagger
 * /api/lab-results:
 *   post:
 *     summary: Create lab result
 *     tags: [Lab Results]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             required:
 *               - patientId
 *               - test
 *               - result
 *             properties:
 *               patientId:
 *                 type: string
 *                 example: 65f1a2b3c4d5e6f7g8h9i0j3
 *               doctorId:
 *                 type: string
 *                 example: 65f1a2b3c4d5e6f7g8h9i0j4
 *               test:
 *                 type: string
 *                 example: Complete Blood Count (CBC)
 *               result:
 *                 type: string
 *                 example: WBC 7.5 K/uL, RBC 4.8 M/uL, Hemoglobin 14.2 g/dL
 *               referenceRange:
 *                 type: string
 *                 example: WBC 4.5-11.0 K/uL
 *               date:
 *                 type: string
 *                 format: date-time
 *                 example: 2024-01-15T10:30:00Z
 *               status:
 *                 type: string
 *                 enum: [Normal, High, Low, Final, Preliminary]
 *                 example: Normal
 *               orderedBy:
 *                 type: string
 *                 example: 65f1a2b3c4d5e6f7g8h9i0j4
 *                 description: Doctor ID who ordered the test
 *               files:
 *                 type: array
 *                 items:
 *                   type: string
 *                   format: binary
 *                 description: Upload lab report files (max 5)
 *     responses:
 *       201:
 *         description: Lab result created
 */
router.post('/', authenticate, requireStaff, upload.array('files', 5), labResultsController.createLabResult);

/**
 * @swagger
 * /api/lab-results/{id}:
 *   put:
 *     summary: Update lab result
 *     tags: [Lab Results]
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
 *               test:
 *                 type: string
 *               result:
 *                 type: string
 *               referenceRange:
 *                 type: string
 *               status:
 *                 type: string
 *                 enum: [Normal, High, Low, Final, Preliminary]
 *               files:
 *                 type: array
 *                 items:
 *                   type: string
 *     responses:
 *       200:
 *         description: Lab result updated
 */
router.put('/:id', authenticate, requireStaff, labResultsController.updateLabResult);

/**
 * @swagger
 * /api/lab-results/{id}/send-email:
 *   post:
 *     summary: Send a lab result to patient's email
 *     tags: [Lab Results]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Lab result ID
 *     responses:
 *       200:
 *         description: Lab result emailed successfully
 *       400:
 *         description: Patient email not available
 *       404:
 *         description: Lab result not found
 */
router.post('/:id/send-email', authenticate, requireStaff, labResultsController.sendLabResultEmail);

module.exports = router;
