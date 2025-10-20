const express = require('express');
const router = express.Router();
const visitsController = require('../controllers/visits.controller');
const { authenticate } = require('../middleware/auth');
const { requireStaff } = require('../middleware/rbac');

/**
 * @swagger
 * /api/visits:
 *   get:
 *     summary: Get visits
 *     tags: [Visits]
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
 *         description: Visits list
 */
router.get('/', authenticate, requireStaff, visitsController.getVisits);

/**
 * @swagger
 * /api/visits:
 *   post:
 *     summary: Create visit
 *     tags: [Visits]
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
 *             properties:
 *               patientId:
 *                 type: string
 *                 example: 65f1a2b3c4d5e6f7g8h9i0j3
 *               doctorId:
 *                 type: string
 *                 example: 65f1a2b3c4d5e6f7g8h9i0j4
 *               department:
 *                 type: string
 *                 example: Emergency
 *               reason:
 *                 type: string
 *                 example: Chest pain and difficulty breathing
 *               triageLevel:
 *                 type: integer
 *                 minimum: 1
 *                 maximum: 5
 *                 example: 2
 *                 description: Priority level (1=Critical, 5=Non-urgent)
 *               timestamp:
 *                 type: string
 *                 format: date-time
 *                 example: 2024-01-15T14:30:00Z
 *               notes:
 *                 type: string
 *                 example: Patient appears stable, vitals checked
 *     responses:
 *       201:
 *         description: Visit created
 */
router.post('/', authenticate, requireStaff, visitsController.createVisit);

module.exports = router;
