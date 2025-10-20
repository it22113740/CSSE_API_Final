const express = require('express');
const router = express.Router();
const schedulesController = require('../controllers/schedules.controller');
const { authenticate } = require('../middleware/auth');
const { requireAdmin } = require('../middleware/rbac');

/**
 * @swagger
 * tags:
 *   - name: Schedules
 *     description: Staff scheduling for departments
 */

/**
 * @swagger
 * /api/schedules/suggestions:
 *   post:
 *     summary: Create staffing suggestions based on report metrics
 *     tags: [Schedules]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [from, to, aggregate, hospitalId]
 *             properties:
 *               from: { type: string, example: 2025-07-01 }
 *               to: { type: string, example: 2025-07-31 }
 *               aggregate: { type: string, enum: [daily, weekly, monthly], example: daily }
 *               hospitalId: { type: string }
 *               departmentIds:
 *                 type: array
 *                 items: { type: string }
 *               strategy:
 *                 type: object
 *                 properties:
 *                   targetAvgWaitSeconds: { type: integer, example: 1800 }
 *                   maxPatientsPerStaffPerHour: { type: integer, example: 6 }
 *                   hoursOfOperation:
 *                     type: array
 *                     items: { type: string, example: "08:00" }
 *     responses:
 *       200:
 *         description: Suggestions generated
 */
router.post('/suggestions', authenticate, requireAdmin, schedulesController.createSuggestions);

/**
 * @swagger
 * /api/schedules/staff-allocations:
 *   post:
 *     summary: Create a staff schedule
 *     tags: [Schedules]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [hospitalId, tz, dateRange, allocations]
 *             properties:
 *               hospitalId: { type: string }
 *               tz: { type: string, example: Asia/Colombo }
 *               dateRange:
 *                 type: object
 *                 properties:
 *                   from: { type: string, example: 2025-07-01 }
 *                   to: { type: string, example: 2025-07-31 }
 *               allocations:
 *                 type: array
 *                 items:
 *                   type: object
 *                   properties:
 *                     departmentId: { type: string }
 *                     date: { type: string, example: 2025-07-10 }
 *                     hour: { type: string, example: 14:00 }
 *                     requiredCount: { type: integer, example: 3 }
 *                     staffIds:
 *                       type: array
 *                       items: { type: string }
 *                     notes: { type: string }
 *     responses:
 *       201:
 *         description: Schedule created
 */
router.post('/staff-allocations', authenticate, requireAdmin, schedulesController.createSchedule);

/**
 * @swagger
 * /api/schedules/staff-allocations/{id}:
 *   put:
 *     summary: Update a schedule
 *     tags: [Schedules]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *     responses:
 *       200:
 *         description: Schedule updated
 */
router.put('/staff-allocations/:id', authenticate, requireAdmin, schedulesController.updateSchedule);

/**
 * @swagger
 * /api/schedules/staff-allocations/{id}/publish:
 *   post:
 *     summary: Publish schedule and notify staff via email
 *     tags: [Schedules]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: Published
 */
router.post('/staff-allocations/:id/publish', authenticate, requireAdmin, schedulesController.publishSchedule);

/**
 * @swagger
 * /api/schedules/staff-allocations:
 *   get:
 *     summary: List schedules
 *     tags: [Schedules]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: hospitalId
 *         schema: { type: string }
 *       - in: query
 *         name: from
 *         schema: { type: string }
 *       - in: query
 *         name: to
 *         schema: { type: string }
 *       - in: query
 *         name: page
 *         schema: { type: integer, default: 1 }
 *       - in: query
 *         name: limit
 *         schema: { type: integer, default: 20 }
 *     responses:
 *       200:
 *         description: List
 */
router.get('/staff-allocations', authenticate, requireAdmin, schedulesController.listSchedules);

/**
 * @swagger
 * /api/schedules/staff-allocations/{id}:
 *   get:
 *     summary: Get a schedule by id
 *     tags: [Schedules]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: Schedule
 */
router.get('/staff-allocations/:id', authenticate, requireAdmin, schedulesController.getSchedule);

/**
 * @swagger
 * /api/schedules/staff-allocations/{id}:
 *   delete:
 *     summary: Delete a schedule
 *     tags: [Schedules]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200:
 *         description: Deleted
 */
router.delete('/staff-allocations/:id', authenticate, requireAdmin, schedulesController.deleteSchedule);

module.exports = router;


