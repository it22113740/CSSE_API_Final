# Testing Reports & Schedules - Quick Start

This guide provides a quick reference for testing Reports and Schedules endpoints.

## 🚀 Quick Setup (3 Steps)

### Step 1: Seed the Database
```bash
npm run seed
```

This creates:
- ✅ 1 Hospital
- ✅ 6 Departments
- ✅ 6 Doctors
- ✅ 20 Staff Members
- ✅ 50 Patients
- ✅ 1,500 Visits (90 days of data)
- ✅ 3 Staff Schedules (draft & published)
- ✅ 1 Admin User

### Step 2: Login as Admin
```bash
POST http://localhost:3000/api/auth/login
Content-Type: application/json

{
  "email": "admin@hospital.com",
  "password": "Admin@123"
}
```

**Save the JWT token** from the response!

### Step 3: Copy IDs from Seed Output
The seed script will print:
- Hospital ID
- Department IDs
- Schedule IDs
- Staff IDs

---

## 📊 Reports APIs - Quick Test

All requests need: `Authorization: Bearer YOUR_JWT_TOKEN`

### 1. Overview Report
```bash
GET /api/reports/overview?hospitalId=YOUR_HOSPITAL_ID&from=2024-10-01&to=2025-01-31&aggregate=daily&page=1&limit=25
```

**Returns:** Charts data + Summary KPIs + First page of table

### 2. Visits Over Time
```bash
GET /api/reports/visits-over-time?hospitalId=YOUR_HOSPITAL_ID&from=2024-10-01&to=2025-01-31&aggregate=weekly
```

**Returns:** Per-department time series data

### 3. Top Departments
```bash
GET /api/reports/top-departments?hospitalId=YOUR_HOSPITAL_ID&from=2024-10-01&to=2025-01-31&topLimit=5
```

**Returns:** Departments ranked by visit count

### 4. Summary KPIs
```bash
GET /api/reports/summary?hospitalId=YOUR_HOSPITAL_ID&from=2024-10-01&to=2025-01-31
```

**Returns:** Total visits, avg wait time, peak hour

### 5. Table Data
```bash
GET /api/reports/table?hospitalId=YOUR_HOSPITAL_ID&from=2024-10-01&to=2025-01-31&aggregate=daily&page=1&limit=25
```

**Returns:** Paginated table rows

### 6. Export CSV
```bash
GET /api/reports/export.csv?hospitalId=YOUR_HOSPITAL_ID&from=2024-10-01&to=2025-01-31&aggregate=daily
```

**Returns:** CSV file download

---

## 📅 Schedules APIs - Quick Test

All requests need: `Authorization: Bearer YOUR_JWT_TOKEN`

### 1. Get Staffing Suggestions
```bash
POST /api/schedules/suggestions
Content-Type: application/json

{
  "hospitalId": "YOUR_HOSPITAL_ID",
  "from": "2024-10-01",
  "to": "2025-01-31",
  "departmentIds": []
}
```

**Returns:** AI-powered staff allocation suggestions based on visit data

### 2. List Schedules
```bash
GET /api/schedules/staff-allocations?hospitalId=YOUR_HOSPITAL_ID&status=draft
```

**Returns:** All schedules (with pagination)

### 3. Get Schedule by ID
```bash
GET /api/schedules/staff-allocations/DRAFT_SCHEDULE_ID
```

**Returns:** Full schedule details with allocations

### 4. Create Schedule
```bash
POST /api/schedules/staff-allocations
Content-Type: application/json

{
  "hospitalId": "YOUR_HOSPITAL_ID",
  "tz": "Asia/Colombo",
  "dateRange": {
    "from": "2025-12-01",
    "to": "2025-12-31"
  },
  "allocations": [
    {
      "departmentId": "DEPT_ID",
      "date": "2025-12-01",
      "hour": "09:00",
      "requiredCount": 4,
      "staffIds": ["STAFF_ID_1", "STAFF_ID_2"],
      "notes": "Morning shift"
    }
  ]
}
```

**Returns:** Created schedule (status: draft)

### 5. Update Schedule
```bash
PUT /api/schedules/staff-allocations/DRAFT_SCHEDULE_ID
Content-Type: application/json

{
  "allocations": [...]
}
```

**Returns:** Updated schedule

### 6. Publish Schedule (Sends Emails!)
```bash
POST /api/schedules/staff-allocations/DRAFT_SCHEDULE_ID/publish
```

**Returns:** Published schedule + confirmation of emails sent

**⚠️ Note:** This will send real emails to staff members via Brevo!

### 7. Delete Schedule
```bash
DELETE /api/schedules/staff-allocations/TEST_SCHEDULE_ID
```

**Returns:** Success message

---

## 🎯 Complete Testing Flow

### Reports Flow:
1. ✅ Get Overview → See charts + summary + table
2. ✅ Get Visits Over Time → Visualize trends
3. ✅ Get Top Departments → Identify busy departments
4. ✅ Export CSV → Download full data

### Schedules Flow:
1. ✅ Get Suggestions → Analyze visit data
2. ✅ Create Schedule → Use suggestions to create draft
3. ✅ Review Schedule → Get by ID
4. ✅ Update Schedule → Modify allocations
5. ✅ Publish Schedule → Send emails to staff
6. ✅ List Schedules → View all schedules

---

## 📋 Available Test Data

After seeding, you have:

### Time Periods:
- **Past 90 days**: Full visit data for reports
- **Current month**: Published schedule
- **Next month**: Draft schedule (for testing)
- **February 2025**: Test schedule (for delete/update)

### Departments:
1. Emergency
2. Cardiology
3. Orthopedics
4. Pediatrics
5. General Medicine
6. Neurology

### Staff Roles:
- Nurses
- Receptionists
- All have valid email addresses

### Visit Data Patterns:
- Working hours: 8 AM - 6 PM
- Wait times: 10 min - 2 hours
- Peak hours: 10 AM - 3 PM
- Distributed across all departments

---

## 🎨 Testing with Postman

### Import Collection:
1. File → Import
2. Select `Hospital_API.postman_collection.json`
3. Create environment with:
   - `baseUrl`: http://localhost:3000
   - `token`: (paste JWT after login)
   - `hospitalId`: (from seed output)
   - `deptId`: (from seed output)
   - `scheduleId`: (from seed output)

### Use Variables:
```
{{baseUrl}}/api/reports/overview?hospitalId={{hospitalId}}
```

---

## 📖 Detailed Documentation

For more details, see:

| Guide | What's Inside |
|-------|---------------|
| **[SEED_DATA_GUIDE.md](./SEED_DATA_GUIDE.md)** | Complete seeding documentation |
| **[SCHEDULES_TESTING_GUIDE.md](./SCHEDULES_TESTING_GUIDE.md)** | Detailed schedules testing |
| **[API_DOCUMENTATION.md](./API_DOCUMENTATION.md)** | Full API reference |
| **[TESTING_GUIDE.md](./TESTING_GUIDE.md)** | General testing guide |

---

## 🐛 Troubleshooting

### No data in reports?
→ Run `npm run seed` first

### 401 Unauthorized?
→ Login again and update JWT token

### Schedule IDs don't work?
→ Copy exact IDs from seed script output

### Emails not sending?
→ Check `.env` has valid Brevo credentials

### MongoDB connection failed?
→ Check MongoDB is running (`mongosh`)

---

## 💡 Pro Tips

1. **Postman Collection**: Use provided collection for faster testing
2. **Environment Variables**: Save IDs in Postman environment
3. **Watch Logs**: Terminal shows detailed logs for debugging
4. **Brevo Dashboard**: Check email delivery status
5. **Re-seed Anytime**: Run `npm run seed` for fresh data

---

## ✅ Quick Verification Checklist

After seeding, verify:

- [ ] Can login as admin
- [ ] Overview report returns data
- [ ] CSV export downloads
- [ ] Can list schedules
- [ ] Can get schedule by ID
- [ ] Can create new schedule
- [ ] Can update draft schedule
- [ ] Can publish schedule (emails sent)
- [ ] Can delete schedule

---

**All systems go! Start testing! 🚀**

