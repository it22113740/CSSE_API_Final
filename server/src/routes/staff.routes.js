const express = require('express');
const router = express.Router();
const staffController = require('../controllers/staff.controller');
const { validateBody } = require('../middleware/validate');
const { loginSchema } = require('../schemas/auth.schema');
const { authenticate } = require('../middleware/auth');
const { requireAdmin } = require('../middleware/rbac');

/**
 * @swagger
 * /api/staff/login:
 *   post:
 *     summary: Staff login
 *     tags: [Staff]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - password
 *             properties:
 *               email:
 *                 type: string
 *                 format: email
 *                 example: staff@hospital.com
 *               password:
 *                 type: string
 *                 format: password
 *                 example: StaffPass@123
 *     responses:
 *       200:
 *         description: Login successful
 */
router.post('/login', validateBody(loginSchema), staffController.staffLogin);

/**
 * @swagger
 * /api/staff/logout:
 *   post:
 *     summary: Staff logout
 *     tags: [Staff]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Logout successful
 */
router.post('/logout', authenticate, staffController.staffLogout);

/**
 * @swagger
 * /api/staff:
 *   get:
 *     summary: Get all staff members
 *     tags: [Staff]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: department
 *         schema:
 *           type: string
 *         description: Filter by department
 *         example: Emergency
 *       - in: query
 *         name: role
 *         schema:
 *           type: string
 *           enum: [nurse, doctor, admin, receptionist]
 *         description: Filter by staff role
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
 *         description: Staff list retrieved
 */
router.get('/', authenticate, requireAdmin, staffController.getAllStaff);

/**
 * @swagger
 * /api/staff:
 *   post:
 *     summary: Create staff member
 *     tags: [Staff]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - email
 *               - password
 *               - staffId
 *               - role
 *             properties:
 *               name:
 *                 type: string
 *                 example: Jane Smith
 *               email:
 *                 type: string
 *                 format: email
 *                 example: jane.smith@hospital.com
 *               password:
 *                 type: string
 *                 format: password
 *                 example: StaffPass@123
 *                 description: Min 8 chars with number and special character
 *               staffId:
 *                 type: string
 *                 example: STF001
 *                 description: Unique staff identifier
 *               department:
 *                 type: string
 *                 example: Emergency
 *               role:
 *                 type: string
 *                 enum: [nurse, doctor, admin, receptionist]
 *                 example: nurse
 *     responses:
 *       201:
 *         description: Staff member created
 */
router.post('/', authenticate, requireAdmin, staffController.createStaff);

module.exports = router;
