const express = require('express');
const router = express.Router();
const departmentsController = require('../controllers/departments.controller');
const { authenticate } = require('../middleware/auth');
const { requireAdmin } = require('../middleware/rbac');

/**
 * @swagger
 * /api/departments:
 *   get:
 *     summary: Get all departments
 *     tags: [Departments]
 *     parameters:
 *       - in: query
 *         name: hospitalId
 *         schema:
 *           type: string
 *         description: Filter by hospital ID
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           default: 1
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           default: 50
 *     responses:
 *       200:
 *         description: Departments list
 */
router.get('/', departmentsController.getDepartments);

/**
 * @swagger
 * /api/departments/{id}:
 *   get:
 *     summary: Get department by ID
 *     tags: [Departments]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Department details
 */
router.get('/:id', departmentsController.getDepartment);

/**
 * @swagger
 * /api/departments:
 *   post:
 *     summary: Create department
 *     tags: [Departments]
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
 *               - slug
 *               - hospitalId
 *             properties:
 *               name:
 *                 type: string
 *                 example: Cardiology
 *               slug:
 *                 type: string
 *                 example: cardiology
 *                 description: URL-friendly department identifier
 *               hospitalId:
 *                 type: string
 *                 example: 65f1a2b3c4d5e6f7g8h9i0j8
 *               services:
 *                 type: array
 *                 items:
 *                   type: string
 *                 example: ["65f1a2b3c4d5e6f7g8h9i0j10"]
 *                 description: Array of service IDs
 *     responses:
 *       201:
 *         description: Department created
 */
router.post('/', authenticate, requireAdmin, departmentsController.createDepartment);

/**
 * @swagger
 * /api/departments/{id}:
 *   put:
 *     summary: Update department
 *     tags: [Departments]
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
 *                 example: Cardiology Department
 *               slug:
 *                 type: string
 *                 example: cardiology
 *               hospitalId:
 *                 type: string
 *               services:
 *                 type: array
 *                 items:
 *                   type: string
 *     responses:
 *       200:
 *         description: Department updated
 */
router.put('/:id', authenticate, requireAdmin, departmentsController.updateDepartment);

module.exports = router;
