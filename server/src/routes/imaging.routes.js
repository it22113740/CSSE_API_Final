const express = require('express');
const router = express.Router();
const imagingController = require('../controllers/imaging.controller');
const { authenticate } = require('../middleware/auth');
const { requireStaff } = require('../middleware/rbac');
const upload = require('../middleware/upload');

/**
 * @swagger
 * /api/imaging:
 *   get:
 *     summary: Get imaging records
 *     tags: [Imaging]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: patientId
 *         schema:
 *           type: string
 *         description: Filter by patient ID
 *       - in: query
 *         name: type
 *         schema:
 *           type: string
 *         description: Filter by imaging type (X-ray, MRI, CT, etc.)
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
 *         description: Imaging records list
 */
router.get('/', authenticate, imagingController.getImagingRecords);

/**
 * @swagger
 * /api/imaging:
 *   post:
 *     summary: Create imaging record
 *     tags: [Imaging]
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
 *               - type
 *             properties:
 *               patientId:
 *                 type: string
 *                 example: 65f1a2b3c4d5e6f7g8h9i0j3
 *               type:
 *                 type: string
 *                 example: X-ray
 *                 description: Type of imaging (X-ray, MRI, CT Scan, Ultrasound, etc.)
 *               date:
 *                 type: string
 *                 format: date-time
 *                 example: 2024-01-15T10:30:00Z
 *               findings:
 *                 type: string
 *                 example: No acute fracture or dislocation observed
 *               status:
 *                 type: string
 *                 example: Final
 *               imagingCenter:
 *                 type: string
 *                 example: Radiology Department - Main Building
 *               files:
 *                 type: array
 *                 items:
 *                   type: string
 *                 description: Optional array of file URLs
 *           example:
 *             patientId: "65f1a2b3c4d5e6f7g8h9i0j3"
 *             type: "X-ray"
 *             date: "2024-01-15T10:30:00Z"
 *             findings: "No acute fracture or dislocation observed"
 *             status: "Final"
 *             imagingCenter: "Radiology Department - Main Building"
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             required:
 *               - patientId
 *               - type
 *             properties:
 *               patientId:
 *                 type: string
 *               type:
 *                 type: string
 *               date:
 *                 type: string
 *                 format: date-time
 *               findings:
 *                 type: string
 *               status:
 *                 type: string
 *               imagingCenter:
 *                 type: string
 *               files:
 *                 type: array
 *                 items:
 *                   type: string
 *                   format: binary
 *                 description: Upload imaging files (max 10, optional)
 *     responses:
 *       201:
 *         description: Imaging record created successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: Imaging record created successfully
 *                 data:
 *                   type: object
 *                   properties:
 *                     imaging:
 *                       type: object
 */
router.post('/', authenticate, requireStaff, upload.array('files', 10), imagingController.createImaging);

/**
 * @swagger
 * /api/imaging/{id}:
 *   put:
 *     summary: Update imaging record
 *     tags: [Imaging]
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
 *               type:
 *                 type: string
 *                 example: MRI
 *               findings:
 *                 type: string
 *                 example: Updated findings after radiologist review
 *               status:
 *                 type: string
 *                 example: Final
 *               imagingCenter:
 *                 type: string
 *               files:
 *                 type: array
 *                 items:
 *                   type: string
 *     responses:
 *       200:
 *         description: Imaging record updated
 */
router.put('/:id', authenticate, requireStaff, imagingController.updateImaging);

module.exports = router;
