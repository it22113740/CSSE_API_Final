const express = require('express');
const router = express.Router();
const kioskController = require('../controllers/kiosk.controller');
const { authenticate } = require('../middleware/auth');
const { requireStaff } = require('../middleware/rbac');

/**
 * @swagger
 * /api/kiosk/scan:
 *   post:
 *     summary: Scan patient at kiosk (manual ID entry)
 *     tags: [Kiosk]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               patientId:
 *                 type: string
 *                 example: 65f1a2b3c4d5e6f7g8h9i0j3
 *                 description: Patient ID (use one of patientId, mrn, or cardNumber)
 *               mrn:
 *                 type: string
 *                 example: MRN123456
 *                 description: Medical Record Number
 *               cardNumber:
 *                 type: string
 *                 example: DHC001234
 *                 description: Patient card number
 *     responses:
 *       200:
 *         description: Patient information
 */
router.post('/scan', kioskController.scanPatient);

/**
 * @swagger
 * /api/kiosk/status:
 *   get:
 *     summary: Get kiosk status
 *     tags: [Kiosk]
 *     responses:
 *       200:
 *         description: Kiosk status
 */
router.get('/status', kioskController.getKioskStatus);

/**
 * @swagger
 * /api/kiosk/emergency-access:
 *   post:
 *     summary: Log emergency access
 *     tags: [Kiosk]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - reason
 *               - supervisorId
 *               - staffId
 *             properties:
 *               reason:
 *                 type: string
 *                 example: Patient emergency - immediate access required
 *               supervisorId:
 *                 type: string
 *                 example: 65f1a2b3c4d5e6f7g8h9i0j11
 *                 description: Supervisor staff ID
 *               staffId:
 *                 type: string
 *                 example: 65f1a2b3c4d5e6f7g8h9i0j12
 *                 description: Staff member requesting access
 *               patientId:
 *                 type: string
 *                 example: 65f1a2b3c4d5e6f7g8h9i0j3
 *                 description: Patient ID (optional)
 *     responses:
 *       201:
 *         description: Emergency access logged
 */
router.post('/emergency-access', authenticate, requireStaff, kioskController.logEmergencyAccess);

module.exports = router;
