# Staff Schedules Testing Guide

Complete guide for testing the Staff Scheduling endpoints.

## 📋 Prerequisites

1. **Run the seed script** to populate test data:
   ```bash
   npm run seed
   ```

2. **Login as Admin** to get JWT token:
   ```bash
   POST http://localhost:3000/api/auth/login
   Content-Type: application/json

   {
     "email": "admin@hospital.com",
     "password": "Admin@123"
   }
   ```

3. **Save the IDs** from the seed script output:
   - Hospital ID
   - Department IDs
   - Staff IDs
   - Draft Schedule ID
   - Published Schedule ID
   - Test Schedule ID

---

## 🧪 API Endpoints Testing

### 1. Get Staffing Suggestions Based on Reports

This endpoint analyzes visit data and suggests optimal staff allocation.

**Endpoint:** `POST /api/schedules/suggestions`

**Request:**
```bash
POST http://localhost:3000/api/schedules/suggestions
Authorization: Bearer YOUR_JWT_TOKEN
Content-Type: application/json

{
  "hospitalId": "673c1a2b3c4d5e6f7g8h9i0j",
  "from": "2024-10-01",
  "to": "2025-01-31",
  "departmentIds": [],
  "strategy": {
    "targetAvgWaitSeconds": 1800,
    "maxPatientsPerStaffPerHour": 6,
    "hoursOfOperation": {
      "start": "08:00",
      "end": "18:00"
    }
  }
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "suggestions": [
      {
        "departmentId": "673c1a2b...",
        "departmentName": "Emergency",
        "totalVisits": 450,
        "avgWaitSeconds": 2100,
        "peakHour": "11:00",
        "recommendedStaff": 8,
        "reasoning": "High patient volume with peak at 11:00 AM"
      }
    ]
  }
}
```

**What to test:**
- ✅ With empty departmentIds (all departments)
- ✅ With specific department IDs
- ✅ Different date ranges
- ✅ Custom strategy parameters
- ❌ Invalid hospital ID (should return 404)
- ❌ Missing required fields (should return 400)

---

### 2. List All Schedules

**Endpoint:** `GET /api/schedules/staff-allocations`

**Request:**
```bash
GET http://localhost:3000/api/schedules/staff-allocations?hospitalId=YOUR_HOSPITAL_ID&status=draft&page=1&limit=10
Authorization: Bearer YOUR_JWT_TOKEN
```

**Query Parameters:**
- `hospitalId` (required) - Filter by hospital
- `status` (optional) - Filter by status: `draft`, `published`
- `page` (optional) - Page number (default: 1)
- `limit` (optional) - Items per page (default: 10)

**Response:**
```json
{
  "success": true,
  "data": {
    "schedules": [
      {
        "_id": "673c1a2b...",
        "hospitalId": "673c1a2b...",
        "dateRange": {
          "from": "2025-11-01",
          "to": "2025-11-30"
        },
        "status": "draft",
        "allocations": [...],
        "createdAt": "2025-10-21T10:00:00.000Z"
      }
    ],
    "pagination": {
      "total": 3,
      "page": 1,
      "limit": 10,
      "pages": 1
    }
  }
}
```

**What to test:**
- ✅ List all schedules
- ✅ Filter by status (draft, published)
- ✅ Pagination
- ❌ Invalid hospital ID

---

### 3. Get Schedule by ID

**Endpoint:** `GET /api/schedules/staff-allocations/:id`

**Request:**
```bash
GET http://localhost:3000/api/schedules/staff-allocations/DRAFT_SCHEDULE_ID
Authorization: Bearer YOUR_JWT_TOKEN
```

**Response:**
```json
{
  "success": true,
  "data": {
    "_id": "673c1a2b...",
    "hospitalId": "673c1a2b...",
    "tz": "Asia/Colombo",
    "dateRange": {
      "from": "2025-11-01",
      "to": "2025-11-30"
    },
    "status": "draft",
    "allocations": [
      {
        "departmentId": "673c1a2b...",
        "date": "2025-11-01",
        "hour": "08:00",
        "requiredCount": 5,
        "staffIds": ["673c1a2b...", "673c1a2b..."],
        "notes": "Morning shift - Emergency Department",
        "_id": "673c1a2b..."
      }
    ],
    "createdBy": "673c1a2b...",
    "createdAt": "2025-10-21T10:00:00.000Z",
    "updatedAt": "2025-10-21T10:00:00.000Z"
  }
}
```

**What to test:**
- ✅ Valid schedule ID
- ❌ Invalid/non-existent ID (should return 404)

---

### 4. Create New Schedule

**Endpoint:** `POST /api/schedules/staff-allocations`

**Request:**
```bash
POST http://localhost:3000/api/schedules/staff-allocations
Authorization: Bearer YOUR_JWT_TOKEN
Content-Type: application/json

{
  "hospitalId": "673c1a2b3c4d5e6f7g8h9i0j",
  "tz": "Asia/Colombo",
  "dateRange": {
    "from": "2025-12-01",
    "to": "2025-12-31"
  },
  "allocations": [
    {
      "departmentId": "673c1a2b...",
      "date": "2025-12-01",
      "hour": "09:00",
      "requiredCount": 4,
      "staffIds": ["673c1a2b...", "673c1a2b..."],
      "notes": "Morning shift"
    },
    {
      "departmentId": "673c1a2b...",
      "date": "2025-12-01",
      "hour": "14:00",
      "requiredCount": 3,
      "staffIds": ["673c1a2b..."],
      "notes": "Afternoon shift"
    }
  ]
}
```

**Response:**
```json
{
  "success": true,
  "message": "Schedule created successfully",
  "data": {
    "_id": "673c1a2b...",
    "status": "draft",
    ...
  }
}
```

**What to test:**
- ✅ Valid schedule data
- ✅ Multiple allocations
- ✅ Different departments
- ❌ Missing required fields (hospitalId, dateRange)
- ❌ Invalid date format
- ❌ Invalid staff/department IDs

---

### 5. Update Schedule

**Endpoint:** `PUT /api/schedules/staff-allocations/:id`

**Request:**
```bash
PUT http://localhost:3000/api/schedules/staff-allocations/DRAFT_SCHEDULE_ID
Authorization: Bearer YOUR_JWT_TOKEN
Content-Type: application/json

{
  "dateRange": {
    "from": "2025-12-01",
    "to": "2025-12-31"
  },
  "allocations": [
    {
      "departmentId": "673c1a2b...",
      "date": "2025-12-01",
      "hour": "10:00",
      "requiredCount": 6,
      "staffIds": ["673c1a2b...", "673c1a2b...", "673c1a2b..."],
      "notes": "Updated morning shift with more staff"
    }
  ]
}
```

**Response:**
```json
{
  "success": true,
  "message": "Schedule updated successfully",
  "data": { ... }
}
```

**What to test:**
- ✅ Update allocations
- ✅ Update date range
- ✅ Add new allocations
- ✅ Remove allocations (empty array)
- ❌ Update published schedule (should fail)
- ❌ Invalid schedule ID

---

### 6. Publish Schedule (Sends Email Notifications)

This endpoint publishes a draft schedule and sends email notifications to all assigned staff members.

**Endpoint:** `POST /api/schedules/staff-allocations/:id/publish`

**Request:**
```bash
POST http://localhost:3000/api/schedules/staff-allocations/DRAFT_SCHEDULE_ID/publish
Authorization: Bearer YOUR_JWT_TOKEN
```

**Response:**
```json
{
  "success": true,
  "message": "Schedule published successfully. Notifications sent to 12 staff members.",
  "data": {
    "_id": "673c1a2b...",
    "status": "published",
    "publishedAt": "2025-10-21T12:00:00.000Z",
    "publishedBy": "673c1a2b...",
    ...
  }
}
```

**What happens:**
1. Schedule status changes from `draft` to `published`
2. `publishedAt` timestamp is set
3. `publishedBy` is set to current user
4. Email sent to each staff member with:
   - Their assigned shifts
   - Department details
   - Date and time
   - Hospital information

**Email sent to staff:**
```
Subject: New Schedule Assignment - [Date Range]

Hello [Staff Name],

You have been assigned to the following shifts:

Department: Emergency
Date: 2025-11-01
Time: 08:00 - 09:00
Required Staff: 5
Notes: Morning shift - Emergency Department

---

Department: Cardiology
Date: 2025-11-01
Time: 10:00 - 11:00
Required Staff: 3
Notes: Morning consultations

---

Hospital: City General Hospital
Please contact your supervisor if you have any questions.
```

**What to test:**
- ✅ Publish draft schedule
- ✅ Verify emails are sent (check logs or Brevo dashboard)
- ❌ Publish already published schedule (should fail)
- ❌ Publish non-existent schedule (should return 404)
- ❌ Publish schedule with no allocations (should fail validation)

---

### 7. Delete Schedule

**Endpoint:** `DELETE /api/schedules/staff-allocations/:id`

**Request:**
```bash
DELETE http://localhost:3000/api/schedules/staff-allocations/TEST_SCHEDULE_ID
Authorization: Bearer YOUR_JWT_TOKEN
```

**Response:**
```json
{
  "success": true,
  "message": "Schedule deleted successfully"
}
```

**What to test:**
- ✅ Delete draft schedule
- ❌ Delete published schedule (may want to prevent this)
- ❌ Delete non-existent schedule (should return 404)

---

## 🎯 Complete Testing Flow

### Scenario: Create and Publish a New Schedule

```bash
# Step 1: Get staffing suggestions
POST /api/schedules/suggestions
{
  "hospitalId": "YOUR_HOSPITAL_ID",
  "from": "2024-10-01",
  "to": "2025-01-31"
}

# Step 2: Create schedule based on suggestions
POST /api/schedules/staff-allocations
{
  "hospitalId": "YOUR_HOSPITAL_ID",
  "tz": "Asia/Colombo",
  "dateRange": { "from": "2025-12-01", "to": "2025-12-31" },
  "allocations": [...]
}

# Step 3: Review the created schedule
GET /api/schedules/staff-allocations/{schedule_id}

# Step 4: Update if needed
PUT /api/schedules/staff-allocations/{schedule_id}
{
  "allocations": [... updated allocations ...]
}

# Step 5: Publish and notify staff
POST /api/schedules/staff-allocations/{schedule_id}/publish

# Step 6: Verify published schedule
GET /api/schedules/staff-allocations/{schedule_id}
# Should show status: "published", publishedAt, publishedBy
```

---

## 📊 Sample Test Data

After running `npm run seed`, you'll have:

### Schedules Created:
1. **Draft Schedule** (Next Month)
   - Status: draft
   - 3 allocations across Emergency, Cardiology
   - Can be updated and published

2. **Published Schedule** (Current Month)
   - Status: published
   - 3 allocations across Emergency, Cardiology, Orthopedics
   - Already published (cannot be modified)

3. **Test Schedule** (February 2025)
   - Status: draft
   - 1 allocation in Pediatrics
   - Can be used for update/delete tests

### Staff Members:
- 20 staff members created
- Roles: nurses, receptionists
- Assigned to different departments
- Have valid user accounts with email addresses

---

## 🐛 Common Issues

### Issue 1: "Schedule not found"
**Cause:** Using wrong schedule ID
**Solution:** Copy the exact ID from seed script output

### Issue 2: "Cannot update published schedule"
**Cause:** Trying to modify a schedule that's already published
**Solution:** Only update draft schedules, or create a new one

### Issue 3: "Staff member not found"
**Cause:** Using invalid staff IDs in allocations
**Solution:** Use staff IDs from the seed script output

### Issue 4: "Emails not sending"
**Cause:** Brevo API not configured
**Solution:** Check `.env` file has valid `BREVO_API_KEY`, `BREVO_SENDER_EMAIL`, `BREVO_SENDER_NAME`

---

## 💡 Tips

1. **Use Postman/Thunder Client** for easier testing with saved environments
2. **Check Brevo Dashboard** to verify email delivery after publishing schedules
3. **Test pagination** by creating multiple schedules
4. **Test filters** by creating schedules with different statuses and date ranges
5. **Monitor logs** (`server/logs/`) for detailed error messages

---

## 🔗 Related Documentation

- [SEED_DATA_GUIDE.md](./SEED_DATA_GUIDE.md) - How to populate test data
- [API_DOCUMENTATION.md](./API_DOCUMENTATION.md) - Complete API reference
- [BREVO_SETUP_GUIDE.md](./BREVO_SETUP_GUIDE.md) - Email service configuration

---

**Happy Testing! 🚀**

