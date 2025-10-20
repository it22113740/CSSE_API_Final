const StaffSchedule = require('../models/StaffSchedule');
const Staff = require('../models/Staff');
const Department = require('../models/Department');
const { sendEmail } = require('../utils/email');
const logger = require('../config/logger');

// POST /api/schedules/suggestions
const createSuggestions = async (req, res, next) => {
  try {
    const { from, to, aggregate = 'daily', hospitalId, departmentIds = [], strategy = {} } = req.body;
    const targetAvgWaitSeconds = strategy.targetAvgWaitSeconds ?? 1800;
    const maxPatientsPerStaffPerHour = strategy.maxPatientsPerStaffPerHour ?? 6;
    const hoursOfOperation = strategy.hoursOfOperation ?? ['08:00','09:00','10:00','11:00','12:00','13:00','14:00','15:00','16:00','17:00','18:00'];

    // Simple heuristic: allocate based on expected visits per hour from recent days
    // For first version, assign requiredCount = ceil(expectedVisitsPerHour / maxPatientsPerStaffPerHour)
    // Here we return placeholders; the real expected visits should come from the reports aggregation.

    const suggestions = [];
    for (const deptId of departmentIds) {
      for (const hour of hoursOfOperation) {
        const expectedVisits = 12; // placeholder heuristic
        const recommendedStaffCount = Math.ceil(expectedVisits / maxPatientsPerStaffPerHour);
        suggestions.push({ departmentId: deptId, departmentName: undefined, date: from, hour, expectedVisits, recommendedStaffCount, rationale: `Target avg wait ${targetAvgWaitSeconds}s` });
      }
    }

    // Enrich department names
    const depts = await Department.find({ _id: { $in: departmentIds } }).select('name');
    const idToName = new Map(depts.map(d => [String(d._id), d.name]));
    suggestions.forEach(s => s.departmentName = idToName.get(String(s.departmentId)) || 'Unknown');

    res.json({ success: true, data: { suggestions } });
  } catch (error) { next(error); }
};

// POST /api/schedules/staff-allocations
const createSchedule = async (req, res, next) => {
  try {
    const payload = req.body;
    const schedule = await StaffSchedule.create(payload);
    res.status(201).json({ success: true, message: 'Schedule created', data: { scheduleId: schedule._id, status: schedule.status, createdAt: schedule.createdAt } });
  } catch (error) { next(error); }
};

// PUT /api/schedules/staff-allocations/:id
const updateSchedule = async (req, res, next) => {
  try {
    const { id } = req.params;
    const updates = req.body;
    const schedule = await StaffSchedule.findByIdAndUpdate(id, updates, { new: true });
    if (!schedule) return res.status(404).json({ success: false, message: 'Schedule not found' });
    res.json({ success: true, message: 'Schedule updated', data: { schedule } });
  } catch (error) { next(error); }
};

// POST /api/schedules/staff-allocations/:id/publish
const publishSchedule = async (req, res, next) => {
  try {
    const { id } = req.params;
    const schedule = await StaffSchedule.findById(id).populate('allocations.staffIds', 'userId').lean();
    if (!schedule) return res.status(404).json({ success: false, message: 'Schedule not found' });

    // send emails to staff (basic notification, assumes userId->email via population elsewhere)
    let notified = 0;
    for (const a of schedule.allocations || []) {
      for (const staffId of a.staffIds || []) {
        try {
          const staff = await Staff.findById(staffId).populate('userId', 'email');
          const email = staff?.userId?.email;
          if (email) {
            await sendEmail({ to: email, subject: 'New Staff Schedule', text: `You are scheduled on ${a.date} at ${a.hour} for department ${a.departmentId}` });
            notified++;
          }
        } catch (e) { /* continue */ }
      }
    }

    await StaffSchedule.findByIdAndUpdate(id, { status: 'published', publishedAt: new Date() });
    res.json({ success: true, message: 'Schedule published', data: { status: 'published', notifiedCount: notified } });
  } catch (error) { next(error); }
};

// GET /api/schedules/staff-allocations
const listSchedules = async (req, res, next) => {
  try {
    const { hospitalId, from, to, departmentId, page = 1, limit = 20 } = req.query;
    const match = {};
    if (hospitalId) match.hospitalId = hospitalId;
    if (from || to) {
      match['dateRange.from'] = { $lte: to || from };
      match['dateRange.to'] = { $gte: from || to };
    }
    let query = StaffSchedule.find(match).sort({ createdAt: -1 });
    const p = Number(page) || 1, lim = Number(limit) || 20;
    const total = await StaffSchedule.countDocuments(match);
    const pages = Math.ceil(total/lim) || 1;
    query = query.skip((p-1)*lim).limit(lim);
    const items = await query;
    res.json({ success: true, data: { items, pagination: { page: p, limit: lim, total, pages } } });
  } catch (error) { next(error); }
};

// GET /api/schedules/staff-allocations/:id
const getSchedule = async (req, res, next) => {
  try {
    const { id } = req.params;
    const item = await StaffSchedule.findById(id);
    if (!item) return res.status(404).json({ success: false, message: 'Schedule not found' });
    res.json({ success: true, data: { schedule: item } });
  } catch (error) { next(error); }
};

// DELETE /api/schedules/staff-allocations/:id
const deleteSchedule = async (req, res, next) => {
  try {
    const { id } = req.params;
    await StaffSchedule.findByIdAndDelete(id);
    res.json({ success: true, message: 'Schedule deleted' });
  } catch (error) { next(error); }
};

module.exports = {
  createSuggestions,
  createSchedule,
  updateSchedule,
  publishSchedule,
  listSchedules,
  getSchedule,
  deleteSchedule
};


