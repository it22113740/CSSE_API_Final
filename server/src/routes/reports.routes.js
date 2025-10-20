const express = require('express');
const router = express.Router();
const reportsController = require('../controllers/reports.controller');
const { authenticate } = require('../middleware/auth');
const { requireAdmin } = require('../middleware/rbac');

/**
 * @swagger
 * tags:
 *   - name: Reports
 *     description: Admin analytics and reporting
 */

/**
 * @swagger
 * /api/reports/overview:
 *   get:
 *     summary: Get overview data for reporting dashboard (charts + summary + first page of table)
 *     tags: [Reports]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: from
 *         schema: { type: string, example: 2025-07-01 }
 *       - in: query
 *         name: to
 *         schema: { type: string, example: 2025-07-31 }
 *       - in: query
 *         name: aggregate
 *         schema: { type: string, enum: [daily, weekly, monthly], default: daily }
 *       - in: query
 *         name: hospitalId
 *         required: true
 *         schema: { type: string }
 *       - in: query
 *         name: departmentIds
 *         schema:
 *           type: array
 *           items: { type: string }
 *           example: ["DID1", "DID2"]
 *         style: form
 *         explode: true
 *       - in: query
 *         name: page
 *         schema: { type: integer, default: 1 }
 *       - in: query
 *         name: limit
 *         schema: { type: integer, default: 25 }
 *       - in: query
 *         name: topLimit
 *         schema: { type: integer, default: 5 }
 *     responses:
 *       200:
 *         description: Overview data
 */
router.get('/overview', authenticate, requireAdmin, reportsController.getOverview);

/**
 * @swagger
 * /api/reports/visits-over-time:
 *   get:
 *     summary: Get per-department visits-over-time series
 *     tags: [Reports]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: from
 *         schema: { type: string }
 *       - in: query
 *         name: to
 *         schema: { type: string }
 *       - in: query
 *         name: aggregate
 *         schema: { type: string, enum: [daily, weekly, monthly], default: daily }
 *       - in: query
 *         name: hospitalId
 *         required: true
 *         schema: { type: string }
 *       - in: query
 *         name: departmentIds
 *         schema:
 *           type: array
 *           items: { type: string }
 *         style: form
 *         explode: true
 *     responses:
 *       200:
 *         description: Series data
 */
router.get('/visits-over-time', authenticate, requireAdmin, reportsController.getVisitsOverTime);

/**
 * @swagger
 * /api/reports/top-departments:
 *   get:
 *     summary: Get top departments by visits
 *     tags: [Reports]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: from
 *         schema: { type: string }
 *       - in: query
 *         name: to
 *         schema: { type: string }
 *       - in: query
 *         name: aggregate
 *         schema: { type: string, enum: [daily, weekly, monthly], default: daily }
 *       - in: query
 *         name: hospitalId
 *         required: true
 *         schema: { type: string }
 *       - in: query
 *         name: departmentIds
 *         schema:
 *           type: array
 *           items: { type: string }
 *         style: form
 *         explode: true
 *       - in: query
 *         name: topLimit
 *         schema: { type: integer, default: 5 }
 *     responses:
 *       200:
 *         description: Ranking
 */
router.get('/top-departments', authenticate, requireAdmin, reportsController.getTopDepartments);

/**
 * @swagger
 * /api/reports/summary:
 *   get:
 *     summary: Get summary KPIs for the selected range
 *     tags: [Reports]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: from
 *         schema: { type: string }
 *       - in: query
 *         name: to
 *         schema: { type: string }
 *       - in: query
 *         name: aggregate
 *         schema: { type: string, enum: [daily, weekly, monthly], default: daily }
 *       - in: query
 *         name: hospitalId
 *         required: true
 *         schema: { type: string }
 *       - in: query
 *         name: departmentIds
 *         schema:
 *           type: array
 *           items: { type: string }
 *         style: form
 *         explode: true
 *     responses:
 *       200:
 *         description: KPIs
 */
router.get('/summary', authenticate, requireAdmin, reportsController.getSummary);

/**
 * @swagger
 * /api/reports/table:
 *   get:
 *     summary: Get paginated table rows
 *     tags: [Reports]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: from
 *         schema: { type: string }
 *       - in: query
 *         name: to
 *         schema: { type: string }
 *       - in: query
 *         name: aggregate
 *         schema: { type: string, enum: [daily, weekly, monthly], default: daily }
 *       - in: query
 *         name: hospitalId
 *         required: true
 *         schema: { type: string }
 *       - in: query
 *         name: departmentIds
 *         schema:
 *           type: array
 *           items: { type: string }
 *         style: form
 *         explode: true
 *       - in: query
 *         name: page
 *         schema: { type: integer, default: 1 }
 *       - in: query
 *         name: limit
 *         schema: { type: integer, default: 25 }
 *     responses:
 *       200:
 *         description: Table page
 */
router.get('/table', authenticate, requireAdmin, reportsController.getTable);

/**
 * @swagger
 * /api/reports/export.csv:
 *   get:
 *     summary: Export CSV (Date, Department, Visits, Avg Wait, Peak Hour)
 *     tags: [Reports]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: from
 *         schema: { type: string }
 *       - in: query
 *         name: to
 *         schema: { type: string }
 *       - in: query
 *         name: aggregate
 *         schema: { type: string, enum: [daily, weekly, monthly], default: daily }
 *       - in: query
 *         name: hospitalId
 *         required: true
 *         schema: { type: string }
 *       - in: query
 *         name: departmentIds
 *         schema:
 *           type: array
 *           items: { type: string }
 *         style: form
 *         explode: true
 *     responses:
 *       200:
 *         description: CSV stream
 */
router.get('/export.csv', authenticate, requireAdmin, reportsController.exportCsv);

module.exports = router;


