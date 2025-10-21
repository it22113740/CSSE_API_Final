const express = require('express');
const router = express.Router();
const patientsController = require('../controllers/patients.controller');
const { validateBody, validateQuery } = require('../middleware/validate');
const { patientSearchSchema, createPatientSchema, updatePatientSchema, scanPatientSchema, checkInSchema } = require('../schemas/patient.schema');
const { authenticate } = require('../middleware/auth');
const { requireStaff } = require('../middleware/rbac');

/**
 * @swagger
 * /api/patients/all:
 *   get:
 *     summary: Get all patients (Staff/Doctor/Admin only)
 *     tags: [Patients]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: gender
 *         schema:
 *           type: string
 *           enum: [Male, Female, Other]
 *         description: Filter by gender
 *       - in: query
 *         name: bloodType
 *         schema:
 *           type: string
 *           enum: [A+, A-, B+, B-, AB+, AB-, O+, O-]
 *         description: Filter by blood type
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
 *         description: List of all patients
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
 *                     patients:
 *                       type: array
 *                       items:
 *                         type: object
 *                     pagination:
 *                       type: object
 */
router.get('/all', authenticate, requireStaff, patientsController.getAllPatients);

/**
 * @swagger
 * /api/patients/me:
 *   get:
 *     summary: Get current user's patient ID and details
 *     description: Returns the patient record associated with the logged-in user (for patients)
 *     tags: [Patients]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Patient details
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
 *                     patient:
 *                       type: object
 *                       properties:
 *                         id:
 *                           type: string
 *                           example: 65f1a2b3c4d5e6f7g8h9i0j3
 *                         mrn:
 *                           type: string
 *                           example: MRN123456
 *                         firstName:
 *                           type: string
 *                           example: John
 *                         lastName:
 *                           type: string
 *                           example: Doe
 *       404:
 *         description: Patient record not found for this user
 */
router.get('/me', authenticate, patientsController.getMyPatientId);

/**
 * @swagger
 * /api/patients/fix-linkage:
 *   post:
 *     summary: Fix patient-user linkage (Development only)
 *     tags: [Patients]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Linkage fixed
 */
router.post('/fix-linkage', authenticate, patientsController.fixPatientLinkage);

/**
 * @swagger
 * /api/patients:
 *   get:
 *     summary: Search patients
 *     tags: [Patients]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: search
 *         schema:
 *           type: string
 *         description: Search by name, MRN, card number, or phone
 *         example: John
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
 *         description: Patients list
 */
router.get('/', authenticate, requireStaff, validateQuery(patientSearchSchema), patientsController.searchPatients);

/**
 * @swagger
 * /api/patients/{id}:
 *   get:
 *     summary: Get patient by ID
 *     tags: [Patients]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         example: 65f1a2b3c4d5e6f7g8h9i0j3
 *     responses:
 *       200:
 *         description: Patient details
 */
router.get('/:id', authenticate, patientsController.getPatient);

/**
 * @swagger
 * /api/patients:
 *   post:
 *     summary: Create new patient
 *     tags: [Patients]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - firstName
 *               - lastName
 *               - dob
 *             properties:
 *               firstName:
 *                 type: string
 *                 example: John
 *               lastName:
 *                 type: string
 *                 example: Doe
 *               dob:
 *                 type: string
 *                 format: date
 *                 example: 1990-05-15
 *               gender:
 *                 type: string
 *                 enum: [Male, Female, Other]
 *                 example: Male
 *               contactInfo:
 *                 type: object
 *                 properties:
 *                   phone:
 *                     type: string
 *                     example: +1234567890
 *                   email:
 *                     type: string
 *                     format: email
 *                     example: john@example.com
 *                   address:
 *                     type: string
 *                     example: 123 Main St, City, State
 *               allergies:
 *                 type: array
 *                 items:
 *                   type: string
 *                 example: [Penicillin, Peanuts]
 *               bloodType:
 *                 type: string
 *                 enum: [A+, A-, B+, B-, AB+, AB-, O+, O-]
 *                 example: O+
 *               medicalHistory:
 *                 type: string
 *                 example: No significant medical history
 *               cardNumber:
 *                 type: string
 *                 example: DHC001234
 *     responses:
 *       201:
 *         description: Patient created
 */
router.post('/', authenticate, validateBody(createPatientSchema), patientsController.createPatient);

/**
 * @swagger
 * /api/patients/{id}:
 *   put:
 *     summary: Update patient
 *     tags: [Patients]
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
 *               firstName:
 *                 type: string
 *               lastName:
 *                 type: string
 *               dob:
 *                 type: string
 *                 format: date
 *               gender:
 *                 type: string
 *                 enum: [Male, Female, Other]
 *               contactInfo:
 *                 type: object
 *                 properties:
 *                   phone:
 *                     type: string
 *                   email:
 *                     type: string
 *                   address:
 *                     type: string
 *               allergies:
 *                 type: array
 *                 items:
 *                   type: string
 *               bloodType:
 *                 type: string
 *                 enum: [A+, A-, B+, B-, AB+, AB-, O+, O-]
 *               medicalHistory:
 *                 type: string
 *               assignedClinician:
 *                 type: string
 *     responses:
 *       200:
 *         description: Patient updated
 */
router.put('/:id', authenticate, requireStaff, validateBody(updatePatientSchema), patientsController.updatePatient);

/**
 * @swagger
 * /api/patients/scan:
 *   post:
 *     summary: Scan patient card/QR
 *     tags: [Patients]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               cardNumber:
 *                 type: string
 *                 example: DHC001234
 *                 description: Scan by card number
 *               mrn:
 *                 type: string
 *                 example: MRN123456
 *                 description: Or scan by MRN
 *     responses:
 *       200:
 *         description: Patient found
 */
router.post('/scan', authenticate, validateBody(scanPatientSchema), patientsController.scanPatient);

/**
 * @swagger
 * /api/patients/checkin:
 *   post:
 *     summary: Check in patient
 *     tags: [Patients]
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
 *               - appointmentId
 *             properties:
 *               patientId:
 *                 type: string
 *                 example: 65f1a2b3c4d5e6f7g8h9i0j3
 *               appointmentId:
 *                 type: string
 *                 example: 65f1a2b3c4d5e6f7g8h9i0j5
 *               kioskLocation:
 *                 type: string
 *                 example: Main Lobby
 *     responses:
 *       200:
 *         description: Check-in successful
 */
router.post('/checkin', authenticate, validateBody(checkInSchema), patientsController.checkInPatient);

/**
 * @swagger
 * /api/patients/{id}/records:
 *   get:
 *     summary: Get patient medical records
 *     tags: [Patients]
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
 *         description: Patient records
 */
router.get('/:id/records', authenticate, patientsController.getPatientRecords);

/**
 * @swagger
 * /api/patients/{id}/summary:
 *   get:
 *     summary: Get patient summary
 *     tags: [Patients]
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
 *         description: Patient summary
 */
router.get('/:id/summary', authenticate, patientsController.getPatientSummary);

module.exports = router;
