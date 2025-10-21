const express = require('express');
const router = express.Router();
const registrationController = require('../controllers/registration.controller');

/**
 * @swagger
 * /api/registration/start:
 *   post:
 *     summary: Start registration process
 *     tags: [Registration]
 *     responses:
 *       201:
 *         description: Registration started
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 data:
 *                   type: object
 *                   properties:
 *                     registrationId:
 *                       type: string
 */
router.post('/start', registrationController.startRegistration);

/**
 * @swagger
 * /api/registration/personal-info:
 *   post:
 *     summary: Save personal information
 *     tags: [Registration]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - registrationId
 *               - firstName
 *               - lastName
 *               - dob
 *             properties:
 *               registrationId:
 *                 type: string
 *                 example: 65f1a2b3c4d5e6f7g8h9i0j19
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
 *               phone:
 *                 type: string
 *                 example: +1234567890
 *               address:
 *                 type: string
 *                 example: 123 Main St, City, State
 *     responses:
 *       200:
 *         description: Personal info saved
 */
router.post('/personal-info', registrationController.savePersonalInfo);

/**
 * @swagger
 * /api/registration/document:
 *   post:
 *     summary: Save document information
 *     tags: [Registration]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - registrationId
 *             properties:
 *               registrationId:
 *                 type: string
 *                 example: 65f1a2b3c4d5e6f7g8h9i0j19
 *               idType:
 *                 type: string
 *                 example: Driver License
 *               idNumber:
 *                 type: string
 *                 example: DL123456789
 *               documentUrl:
 *                 type: string
 *                 example: https://cloudinary.com/doc123.pdf
 *     responses:
 *       200:
 *         description: Document info saved
 */
router.post('/document', registrationController.saveDocument);

/**
 * @swagger
 * /api/registration/medical-info:
 *   post:
 *     summary: Save medical information
 *     tags: [Registration]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - registrationId
 *             properties:
 *               registrationId:
 *                 type: string
 *                 example: 65f1a2b3c4d5e6f7g8h9i0j19
 *               allergies:
 *                 type: array
 *                 items:
 *                   type: string
 *                 example: [Penicillin, Peanuts]
 *               bloodType:
 *                 type: string
 *                 enum: [A+, A-, B+, B-, AB+, AB-, O+, O-]
 *                 example: O+
 *               history:
 *                 type: string
 *                 example: No significant medical history
 *               currentMedications:
 *                 type: array
 *                 items:
 *                   type: string
 *                 example: [Aspirin 81mg daily]
 *     responses:
 *       200:
 *         description: Medical info saved
 */
router.post('/medical-info', registrationController.saveMedicalInfo);

/**
 * @swagger
 * /api/registration/communication:
 *   post:
 *     summary: Save communication preferences
 *     tags: [Registration]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - registrationId
 *             properties:
 *               registrationId:
 *                 type: string
 *                 example: 65f1a2b3c4d5e6f7g8h9i0j19
 *               emailNotifications:
 *                 type: boolean
 *                 example: true
 *               smsNotifications:
 *                 type: boolean
 *                 example: true
 *               appointmentReminders:
 *                 type: boolean
 *                 example: true
 *               labResultsNotifications:
 *                 type: boolean
 *                 example: true
 *     responses:
 *       200:
 *         description: Communication preferences saved
 */
router.post('/communication', registrationController.saveCommunication);

/**
 * @swagger
 * /api/registration/credentials:
 *   post:
 *     summary: Save credentials
 *     tags: [Registration]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - registrationId
 *               - email
 *               - password
 *             properties:
 *               registrationId:
 *                 type: string
 *                 example: 65f1a2b3c4d5e6f7g8h9i0j19
 *               email:
 *                 type: string
 *                 format: email
 *                 example: john.doe@example.com
 *               password:
 *                 type: string
 *                 format: password
 *                 example: SecurePass@123
 *                 description: Min 8 chars with number and special character
 *     responses:
 *       200:
 *         description: Credentials saved
 */
router.post('/credentials', registrationController.saveCredentials);

/**
 * @swagger
 * /api/registration/check-email:
 *   post:
 *     summary: Check if email is available
 *     tags: [Registration]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *             properties:
 *               email:
 *                 type: string
 *                 format: email
 *                 example: john@example.com
 *     responses:
 *       200:
 *         description: Email availability status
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
 *                     available:
 *                       type: boolean
 *                       example: true
 *                     message:
 *                       type: string
 *                       example: Email is available
 */
router.post('/check-email', registrationController.checkEmailAvailability);

/**
 * @swagger
 * /api/registration/complete:
 *   post:
 *     summary: Complete registration
 *     tags: [Registration]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - registrationId
 *             properties:
 *               registrationId:
 *                 type: string
 *                 example: 65f1a2b3c4d5e6f7g8h9i0j19
 *     responses:
 *       200:
 *         description: Registration completed
 *       409:
 *         description: Email already exists
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 message:
 *                   type: string
 *                 data:
 *                   type: object
 *                   properties:
 *                     token:
 *                       type: string
 *                     user:
 *                       type: object
 *                     patient:
 *                       type: object
 */
router.post('/complete', registrationController.completeRegistration);

/**
 * @swagger
 * /api/registration/status/{id}:
 *   get:
 *     summary: Get registration status
 *     tags: [Registration]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         example: 65f1a2b3c4d5e6f7g8h9i0j19
 *     responses:
 *       200:
 *         description: Registration status
 */
router.get('/status/:id', registrationController.getRegistrationStatus);

module.exports = router;
