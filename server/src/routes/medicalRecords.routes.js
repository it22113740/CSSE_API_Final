const express = require('express');
const router = express.Router();
const medicalRecordsController = require('../controllers/medicalRecords.controller');
const { validateBody, validateQuery } = require('../middleware/validate');
const { createMedicalRecordSchema, updateMedicalRecordSchema, medicalRecordQuerySchema } = require('../schemas/medicalRecord.schema');
const { authenticate } = require('../middleware/auth');
const { requireStaff } = require('../middleware/rbac');
const upload = require('../middleware/upload');

/**
 * @swagger
 * /api/medical-records:
 *   get:
 *     summary: Get medical records
 *     tags: [Medical Records]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: patientId
 *         schema:
 *           type: string
 *         description: Filter by patient ID
 *       - in: query
 *         name: recordType
 *         schema:
 *           type: string
 *           enum: [diagnosis, procedure, medication, lab, imaging, allergy, immunization, document]
 *         description: Filter by record type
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
 *         description: Medical records list
 */
router.get('/', authenticate, validateQuery(medicalRecordQuerySchema), medicalRecordsController.getMedicalRecords);

/**
 * @swagger
 * /api/medical-records/{id}:
 *   get:
 *     summary: Get medical record by ID
 *     tags: [Medical Records]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Medical record details
 */
router.get('/:id', authenticate, medicalRecordsController.getMedicalRecord);

/**
 * @swagger
 * /api/medical-records:
 *   post:
 *     summary: Create medical record
 *     tags: [Medical Records]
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
 *               - recordType
 *             properties:
 *               patientId:
 *                 type: string
 *                 example: 65f1a2b3c4d5e6f7g8h9i0j3
 *               doctorId:
 *                 type: string
 *                 example: 65f1a2b3c4d5e6f7g8h9i0j4
 *               recordType:
 *                 type: string
 *                 enum: [diagnosis, procedure, medication, lab, imaging, allergy, immunization, document]
 *                 example: diagnosis
 *               description:
 *                 type: string
 *                 example: Patient diagnosed with hypertension
 *               status:
 *                 type: string
 *                 example: Active
 *               date:
 *                 type: string
 *                 format: date-time
 *                 example: 2024-01-15T10:30:00Z
 *               files:
 *                 type: array
 *                 items:
 *                   type: string
 *                   format: binary
 *                 description: Upload up to 5 files
 *     responses:
 *       201:
 *         description: Medical record created
 */
router.post('/', authenticate, requireStaff, upload.array('files', 5), validateBody(createMedicalRecordSchema), medicalRecordsController.createMedicalRecord);

/**
 * @swagger
 * /api/medical-records/{id}:
 *   put:
 *     summary: Update medical record
 *     tags: [Medical Records]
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
 *               description:
 *                 type: string
 *                 example: Updated diagnosis information
 *               status:
 *                 type: string
 *                 example: Resolved
 *               files:
 *                 type: array
 *                 items:
 *                   type: string
 *                 example: ["https://cloudinary.com/file1.pdf"]
 *     responses:
 *       200:
 *         description: Medical record updated
 */
router.put('/:id', authenticate, requireStaff, validateBody(updateMedicalRecordSchema), medicalRecordsController.updateMedicalRecord);

module.exports = router;
