const express = require('express');
const router = express.Router();
const insuranceController = require('../controllers/insurance.controller');
const { authenticate } = require('../middleware/auth');
const { requireStaff } = require('../middleware/rbac');

/**
 * @swagger
 * /api/insurance:
 *   get:
 *     summary: Get insurance records
 *     tags: [Insurance]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: patientId
 *         schema:
 *           type: string
 *         description: Filter by patient ID
 *     responses:
 *       200:
 *         description: Insurance records list
 */
router.get('/', authenticate, insuranceController.getInsurance);

/**
 * @swagger
 * /api/insurance:
 *   post:
 *     summary: Create insurance record
 *     tags: [Insurance]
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
 *               - provider
 *               - policyNumber
 *             properties:
 *               patientId:
 *                 type: string
 *                 example: 65f1a2b3c4d5e6f7g8h9i0j3
 *               provider:
 *                 type: string
 *                 example: Blue Cross Blue Shield
 *               policyNumber:
 *                 type: string
 *                 example: BCBS123456789
 *               coverageDetails:
 *                 type: string
 *                 example: Full coverage for inpatient and outpatient services
 *               validUntil:
 *                 type: string
 *                 format: date
 *                 example: 2025-12-31
 *     responses:
 *       201:
 *         description: Insurance record created
 */
router.post('/', authenticate, requireStaff, insuranceController.createInsurance);

/**
 * @swagger
 * /api/insurance/check:
 *   post:
 *     summary: Check insurance coverage
 *     tags: [Insurance]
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
 *               departmentId:
 *                 type: string
 *                 example: 65f1a2b3c4d5e6f7g8h9i0j9
 *               serviceId:
 *                 type: string
 *                 example: 65f1a2b3c4d5e6f7g8h9i0j10
 *     responses:
 *       200:
 *         description: Coverage information (Mock)
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 data:
 *                   type: object
 *                   properties:
 *                     isCovered:
 *                       type: boolean
 *                       example: true
 *                     coveragePercentage:
 *                       type: integer
 *                       example: 80
 *                     message:
 *                       type: string
 *                       example: This service is 80% covered by your insurance
 */
router.post('/check', authenticate, insuranceController.checkInsurance);

module.exports = router;
