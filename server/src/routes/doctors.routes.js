const express = require('express');
const router = express.Router();
const doctorsController = require('../controllers/doctors.controller');
const { authenticate } = require('../middleware/auth');
const { requireAdmin, requireDoctor } = require('../middleware/rbac');

/**
 * @swagger
 * /api/doctors:
 *   get:
 *     summary: Get all doctors
 *     tags: [Doctors]
 *     parameters:
 *       - in: query
 *         name: departmentSlug
 *         schema:
 *           type: string
 *         description: Filter by department slug
 *         example: cardiology
 *       - in: query
 *         name: departmentId
 *         schema:
 *           type: string
 *         description: Filter by department ID
 *       - in: query
 *         name: hospitalId
 *         schema:
 *           type: string
 *         description: Filter by hospital ID
 *       - in: query
 *         name: specialization
 *         schema:
 *           type: string
 *         description: Filter by specialization
 *         example: Cardiology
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
 *         description: Doctors list
 */
router.get('/', doctorsController.getDoctors);
/**
 * @swagger
 * /api/doctors/me:
 *   get:
 *     summary: Get current authenticated doctor's profile
 *     tags: [Doctors]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Doctor profile
 */
router.get('/me', authenticate, requireDoctor, doctorsController.me);

/**
 * @swagger
 * /api/doctors/{id}:
 *   get:
 *     summary: Get doctor by ID
 *     tags: [Doctors]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         example: 65f1a2b3c4d5e6f7g8h9i0j4
 *     responses:
 *       200:
 *         description: Doctor details
 */
router.get('/:id', doctorsController.getDoctor);

/**
 * @swagger
 * /api/doctors:
 *   post:
 *     summary: Create doctor
 *     tags: [Doctors]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - userId
 *               - name
 *               - specialization
 *               - departmentId
 *               - hospitalId
 *             properties:
 *               userId:
 *                 type: string
 *                 example: 65f1a2b3c4d5e6f7g8h9i0j1
 *               name:
 *                 type: string
 *                 example: Dr. Sarah Johnson
 *               specialization:
 *                 type: string
 *                 example: Cardiology
 *               departmentId:
 *                 type: string
 *                 example: 65f1a2b3c4d5e6f7g8h9i0j9
 *               hospitalId:
 *                 type: string
 *                 example: 65f1a2b3c4d5e6f7g8h9i0j8
 *               profileImage:
 *                 type: string
 *                 example: https://cloudinary.com/doctor.jpg
 *               contactInfo:
 *                 type: object
 *                 properties:
 *                   phone:
 *                     type: string
 *                     example: +1234567890
 *                   email:
 *                     type: string
 *                     example: sarah.johnson@hospital.com
 *               bio:
 *                 type: string
 *                 example: Experienced cardiologist with 15 years of practice
 *     responses:
 *       201:
 *         description: Doctor created
 */
router.post('/', authenticate, requireAdmin, doctorsController.createDoctor);

/**
 * @swagger
 * /api/doctors/{id}:
 *   put:
 *     summary: Update doctor
 *     tags: [Doctors]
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
 *               specialization:
 *                 type: string
 *               departmentId:
 *                 type: string
 *               hospitalId:
 *                 type: string
 *               profileImage:
 *                 type: string
 *               contactInfo:
 *                 type: object
 *                 properties:
 *                   phone:
 *                     type: string
 *                   email:
 *                     type: string
 *               bio:
 *                 type: string
 *     responses:
 *       200:
 *         description: Doctor updated
 */
router.put('/:id', authenticate, requireAdmin, doctorsController.updateDoctor);

module.exports = router;
