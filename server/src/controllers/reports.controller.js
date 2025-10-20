const mongoose = require('mongoose');
const Appointment = require('../models/Appointment');
const CheckIn = require('../models/CheckIn');
const Department = require('../models/Department');
const logger = require('../config/logger');

// Constants
const TZ = 'Asia/Colombo';

function parseId(id) {
  try { return new mongoose.Types.ObjectId(id); } catch { return null; }
}

function buildMatch({ from, to, hospitalId, departmentIds }) {
  const match = {};
  if (from || to) {
    match.checkInTime = {};
    if (from) match.checkInTime.$gte = new Date(from);
    if (to) {
      const end = new Date(to);
      // include entire 'to' day
      end.setHours(23,59,59,999);
      match.checkInTime.$lte = end;
    }
  }
  if (hospitalId) match['appt.hospitalId'] = parseId(hospitalId);
  if (departmentIds && departmentIds.length) match['appt.departmentId'] = { $in: departmentIds.map(parseId).filter(Boolean) };
  return match;
}

function dateTruncStage(aggregate) {
  // daily|weekly|monthly|custom (custom falls back to daily)
  const unit = aggregate === 'weekly' ? 'week' : aggregate === 'monthly' ? 'month' : 'day';
  return {
    $addFields: {
      bucketStart: {
        $dateTrunc: {
          date: '$checkInTime',
          unit,
          timezone: TZ,
          startOfWeek: 'Monday'
        }
      },
      hourOfDay: { $hour: { date: '$checkInTime', timezone: TZ } }
    }
  };
}

async function aggregateCore({ from, to, aggregate = 'daily', hospitalId, departmentIds, topLimit = 5, page = 1, limit = 25 }) {
  const matchJoin = buildMatch({ from, to, hospitalId, departmentIds });

  const pipeline = [
    { $lookup: { from: 'appointments', localField: 'appointmentId', foreignField: '_id', as: 'appt' } },
    { $unwind: '$appt' },
    { $match: matchJoin },
    dateTruncStage(aggregate),
    { $group: {
      _id: {
        departmentId: '$appt.departmentId',
        bucketStart: '$bucketStart'
      },
      visits: { $sum: 1 },
      // compute peak hour by counting per hour
      hours: { $push: '$hourOfDay' }
    } },
    { $addFields: {
      peakHour: {
        $let: {
          vars: { hours: '$hours' },
          in: {
            $first: {
              $map: {
                input: [ { $objectToArray: { $arrayToObject: { $map: { input: '$$hours', as: 'h', in: [ { $toString: '$$h' }, 1 ] } } } } ],
                as: 'x', in: '00'
              }
            }
          }
        }
      }
    } },
    // Peak hour calculation fallback below in post-processing
  ];

  // Run base aggregation
  const docs = await CheckIn.aggregate(pipeline);

  // Post-process peak hour properly
  const byKey = new Map();
  for (const d of docs) {
    const key = `${d._id.departmentId}|${d._id.bucketStart.toISOString()}`;
    if (!byKey.has(key)) byKey.set(key, { ...d, hourCounts: {} });
    const target = byKey.get(key);
    if (Array.isArray(d.hours)) {
      for (const h of d.hours) {
        target.hourCounts[h] = (target.hourCounts[h] || 0) + 1;
      }
    }
  }
  const rows = Array.from(byKey.values()).map(r => {
    let peak = null, cnt = -1;
    Object.keys(r.hourCounts).sort((a,b)=>a-b).forEach(h => { if (r.hourCounts[h] > cnt) { cnt = r.hourCounts[h]; peak = h; } });
    return { departmentId: r._id.departmentId, bucketStart: r._id.bucketStart, visits: r.visits, avgWaitSeconds: 0, peakHour: peak != null ? `${String(peak).padStart(2,'0')}:00` : null };
  });

  // Enrich department names
  const deptIds = [...new Set(rows.map(r => String(r.departmentId)))];
  const depts = await Department.find({ _id: { $in: deptIds } }).select('name');
  const idToName = new Map(depts.map(d => [String(d._id), d.name]));
  rows.forEach(r => r.departmentName = idToName.get(String(r.departmentId)) || 'Unknown');

  // Build series per department
  const seriesMap = new Map();
  for (const r of rows) {
    const key = String(r.departmentId);
    if (!seriesMap.has(key)) seriesMap.set(key, { departmentId: r.departmentId, departmentName: r.departmentName, points: [] });
    seriesMap.get(key).points.push({ bucketStart: r.bucketStart, visits: r.visits, avgWaitSeconds: r.avgWaitSeconds, peakHour: r.peakHour });
  }
  const visitsOverTime = Array.from(seriesMap.values()).map(s => ({ ...s, points: s.points.sort((a,b)=>a.bucketStart-b.bucketStart) }));

  // Top departments by visits
  const totalsByDept = new Map();
  for (const r of rows) totalsByDept.set(String(r.departmentId), (totalsByDept.get(String(r.departmentId)) || 0) + r.visits);
  const topDepartments = Array.from(totalsByDept.entries())
    .sort((a,b)=>b[1]-a[1])
    .slice(0, Number(topLimit) || 5)
    .map(([id,v]) => ({ departmentId: id, departmentName: idToName.get(id) || 'Unknown', visits: v }));

  // Summary
  const totalVisits = rows.reduce((s,r)=>s+r.visits,0);
  const summary = { totalVisits, avgWaitSeconds: 0, peakHour: null };
  // Overall peak hour across all rows
  const overallHourCounts = {};
  for (const r of rows) {
    const hour = r.peakHour?.slice(0,2);
    if (hour) overallHourCounts[hour] = (overallHourCounts[hour] || 0) + r.visits;
  }
  let peakH = null, best = -1;
  Object.keys(overallHourCounts).sort((a,b)=>a-b).forEach(h=>{ if (overallHourCounts[h] > best) { best = overallHourCounts[h]; peakH = h; } });
  summary.peakHour = peakH ? `${peakH}:00` : null;

  // Table rows with pagination (flatten per day & department)
  const tableRows = rows.map(r => ({
    date: r.bucketStart,
    department: r.departmentName,
    visits: r.visits,
    avgWaitSeconds: r.avgWaitSeconds,
    peakHour: r.peakHour
  })).sort((a,b)=>a.date-b.date || a.department.localeCompare(b.department));

  const p = Number(page) || 1; const lim = Number(limit) || 25;
  const total = tableRows.length; const pages = Math.ceil(total/lim) || 1;
  const slice = tableRows.slice((p-1)*lim, (p-1)*lim+lim);

  return { visitsOverTime, topDepartments, summary, table: { rows: slice, pagination: { page: p, limit: lim, total, pages } } };
}

// GET /api/reports/overview
const getOverview = async (req, res, next) => {
  try {
    const result = await aggregateCore(req.query);
    res.json({ success: true, data: result });
  } catch (error) { next(error); }
};

const getVisitsOverTime = async (req, res, next) => {
  try {
    const { visitsOverTime } = await aggregateCore(req.query);
    res.json({ success: true, data: { visitsOverTime } });
  } catch (error) { next(error); }
};

const getTopDepartments = async (req, res, next) => {
  try {
    const { topDepartments } = await aggregateCore(req.query);
    res.json({ success: true, data: { topDepartments } });
  } catch (error) { next(error); }
};

const getSummary = async (req, res, next) => {
  try {
    const { summary } = await aggregateCore(req.query);
    res.json({ success: true, data: { summary } });
  } catch (error) { next(error); }
};

const getTable = async (req, res, next) => {
  try {
    const { table } = await aggregateCore(req.query);
    res.json({ success: true, data: { table } });
  } catch (error) { next(error); }
};

const exportCsv = async (req, res, next) => {
  try {
    const { table } = await aggregateCore({ ...req.query, page: 1, limit: Number.MAX_SAFE_INTEGER });
    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', 'attachment; filename="report.csv"');
    res.write('Date,Department,Visits,Avg Wait,Peak Hour\n');
    for (const r of table.rows) {
      const dateStr = new Date(r.date).toISOString();
      const avg = r.avgWaitSeconds ? `${Math.floor(r.avgWaitSeconds/60).toString().padStart(2,'0')}:${(r.avgWaitSeconds%60).toString().padStart(2,'0')}` : '00:00';
      res.write(`${dateStr},"${r.department}",${r.visits},${avg},${r.peakHour || ''}\n`);
    }
    res.end();
  } catch (error) { next(error); }
};

module.exports = {
  getOverview,
  getVisitsOverTime,
  getTopDepartments,
  getSummary,
  getTable,
  exportCsv
};


