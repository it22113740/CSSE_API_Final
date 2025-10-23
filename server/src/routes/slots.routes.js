const express = require('express');
const router = express.Router();
const slotsController = require('../controllers/slots.controller');
const { validateQuery } = require('../middleware/validate');
const { slotQuerySchema } = require('../schemas/appointment.schema');
const { authenticate } = require('../middleware/auth');
const { requireAdmin, requireDoctor } = require('../middleware/rbac');

/**
 * @swagger
 * /api/slots:
 *   get:
 *     summary: Get available slots
 *     tags: [Slots]
 *     parameters:
 *       - in: query
 *         name: doctorId
 *         required: true
 *         schema:
 *           type: string
 *         description: Doctor ID
 *         example: 65f1a2b3c4d5e6f7g8h9i0j4
 *       - in: query
 *         name: date
 *         required: true
 *         schema:
 *           type: string
 *           format: date
 *         description: Date (YYYY-MM-DD)
 *         example: 2024-01-20
 *     responses:
 *       200:
 *         description: Available slots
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
 *                     slots:
 *                       type: array
 *                       items:
 *                         type: object
 *                         properties:
 *                           id:
 *                             type: string
 *                           doctorId:
 *                             type: string
 *                           date:
 *                             type: string
 *                           timeLabel:
 *                             type: string
 *                           isAvailable:
 *                             type: boolean
 */
router.get('/', validateQuery(slotQuerySchema), slotsController.getSlots);

/**
 * @swagger
 * /api/slots:
 *   post:
 *     summary: Create slots
 *     tags: [Slots]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - doctorId
 *               - date
 *               - timeSlots
 *             properties:
 *               doctorId:
 *                 type: string
 *                 example: 65f1a2b3c4d5e6f7g8h9i0j4
 *               date:
 *                 type: string
 *                 format: date
 *                 example: 2024-01-20
 *               timeSlots:
 *                 type: array
 *                 items:
 *                   type: string
 *                 example: ["09:00 AM", "10:00 AM", "11:00 AM", "02:00 PM", "03:00 PM"]
 *     responses:
 *       201:
 *         description: Slots created
 */
// Allow both admin and doctor to create slots
router.post('/', authenticate, requireDoctor, slotsController.createSlots);

/**
 * @swagger
 * /api/slots/{id}:
 *   put:
 *     summary: Update slot
 *     tags: [Slots]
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
 *               isAvailable:
 *                 type: boolean
 *                 example: false
 *     responses:
 *       200:
 *         description: Slot updated
 */
// Allow both admin and doctor to update slots
router.put('/:id', authenticate, requireDoctor, slotsController.updateSlot);

module.exports = router;
