const express = require('express');
const router = express.Router();
const hospitalsController = require('../controllers/hospitals.controller');
const { authenticate } = require('../middleware/auth');
const { requireAdmin } = require('../middleware/rbac');

/**
 * @swagger
 * /api/hospitals:
 *   get:
 *     summary: Get all hospitals
 *     tags: [Hospitals]
 *     parameters:
 *       - in: query
 *         name: type
 *         schema:
 *           type: string
 *           enum: [Government, Private]
 *         description: Filter by hospital type
 *         example: Government
 *       - in: query
 *         name: speciality
 *         schema:
 *           type: string
 *         description: Filter by speciality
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
 *         description: Hospitals list
 */
router.get('/', hospitalsController.getHospitals);

/**
 * @swagger
 * /api/hospitals/{id}:
 *   get:
 *     summary: Get hospital by ID
 *     tags: [Hospitals]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         example: 65f1a2b3c4d5e6f7g8h9i0j8
 *     responses:
 *       200:
 *         description: Hospital details
 */
router.get('/:id', hospitalsController.getHospital);

/**
 * @swagger
 * /api/hospitals:
 *   post:
 *     summary: Create hospital
 *     tags: [Hospitals]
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
 *               - type
 *             properties:
 *               name:
 *                 type: string
 *                 example: City General Hospital
 *               address:
 *                 type: string
 *                 example: 123 Hospital Road, City, State
 *               phone:
 *                 type: string
 *                 example: +1234567890
 *               type:
 *                 type: string
 *                 enum: [Government, Private]
 *                 example: Government
 *               distance:
 *                 type: number
 *                 example: 2.5
 *                 description: Distance in km
 *               image:
 *                 type: string
 *                 example: https://cloudinary.com/hospital.jpg
 *               specialities:
 *                 type: array
 *                 items:
 *                   type: string
 *                 example: [Cardiology, Neurology, Orthopedics]
 *     responses:
 *       201:
 *         description: Hospital created
 */
router.post('/', authenticate, requireAdmin, hospitalsController.createHospital);

/**
 * @swagger
 * /api/hospitals/{id}:
 *   put:
 *     summary: Update hospital
 *     tags: [Hospitals]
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
 *               address:
 *                 type: string
 *               phone:
 *                 type: string
 *               type:
 *                 type: string
 *                 enum: [Government, Private]
 *               distance:
 *                 type: number
 *               image:
 *                 type: string
 *               specialities:
 *                 type: array
 *                 items:
 *                   type: string
 *     responses:
 *       200:
 *         description: Hospital updated
 */
router.put('/:id', authenticate, requireAdmin, hospitalsController.updateHospital);

module.exports = router;
