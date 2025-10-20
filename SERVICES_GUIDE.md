# 🏥 Services Management Guide

## Overview

Services are medical procedures, tests, or treatments offered by departments. Each service belongs to a specific department (e.g., "Echocardiogram" belongs to "Cardiology").

I've created the **missing Services endpoints** for you!

---

## 🆕 New Endpoints Created

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/api/services` | Get all services | No |
| GET | `/api/services/:id` | Get service by ID | No |
| POST | `/api/services` | Create new service | Admin only |
| PUT | `/api/services/:id` | Update service | Admin only |
| DELETE | `/api/services/:id` | Delete service | Admin only |

---

## 📋 Complete Workflow

### Step 1: Create a Hospital
```bash
curl -X POST http://localhost:3000/api/hospitals \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_ADMIN_TOKEN" \
  -d '{
    "name": "City General Hospital",
    "address": "123 Medical Center Drive",
    "phone": "+1-555-0100",
    "type": "Government",
    "specialities": ["Cardiology", "Neurology"]
  }'
```

**Save the `hospitalId`!**

---

### Step 2: Create a Department
```bash
curl -X POST http://localhost:3000/api/departments \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_ADMIN_TOKEN" \
  -d '{
    "name": "Cardiology",
    "slug": "cardiology",
    "hospitalId": "YOUR_HOSPITAL_ID"
  }'
```

**Save the `departmentId`!**

---

### Step 3: Create Services for the Department

**Service 1: Echocardiogram**
```bash
curl -X POST http://localhost:3000/api/services \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_ADMIN_TOKEN" \
  -d '{
    "title": "Echocardiogram",
    "description": "Non-invasive ultrasound test for heart health assessment",
    "departmentId": "YOUR_DEPARTMENT_ID"
  }'
```

**Service 2: Stress Test**
```bash
curl -X POST http://localhost:3000/api/services \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_ADMIN_TOKEN" \
  -d '{
    "title": "Cardiac Stress Test",
    "description": "Exercise or medication-induced stress test to evaluate heart function",
    "departmentId": "YOUR_DEPARTMENT_ID"
  }'
```

**Service 3: ECG**
```bash
curl -X POST http://localhost:3000/api/services \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_ADMIN_TOKEN" \
  -d '{
    "title": "Electrocardiogram (ECG/EKG)",
    "description": "Records electrical activity of the heart",
    "departmentId": "YOUR_DEPARTMENT_ID"
  }'
```

**✅ Note:** When you create a service, it's automatically added to the department's `services` array!

---

### Step 4: Verify Services Were Added

**Get all services:**
```bash
curl http://localhost:3000/api/services
```

**Get services for a specific department:**
```bash
curl http://localhost:3000/api/services?departmentId=YOUR_DEPARTMENT_ID
```

**Get department with populated services:**
```bash
curl http://localhost:3000/api/departments/YOUR_DEPARTMENT_ID
```

You should now see the service IDs in the department's `services` array!

---

## 🎯 Using Swagger UI (Easiest Method)

1. **Start your server:**
   ```bash
   npm run dev
   ```

2. **Open Swagger:**
   http://localhost:3000/api-docs

3. **Authorize (for creating services):**
   - Click "Authorize" button at top
   - Enter: `Bearer YOUR_ADMIN_TOKEN`
   - Click "Authorize"

4. **Find Services section:**
   - Scroll down to "Services"

5. **Create a service:**
   - Click `POST /api/services`
   - Click "Try it out"
   - Use the example or modify:
     ```json
     {
       "title": "Echocardiogram",
       "description": "Non-invasive ultrasound test",
       "departmentId": "68f5dbd48cf607cf84d59c81"
     }
     ```
   - Click "Execute"
   - ✅ Service created!

6. **Get all services:**
   - Click `GET /api/services`
   - Click "Try it out"
   - Click "Execute"
   - See all services!

---

## 📊 Sample Services by Department

### Cardiology Services
```json
[
  {
    "title": "Echocardiogram",
    "description": "Ultrasound imaging of the heart",
    "departmentId": "CARDIOLOGY_DEPT_ID"
  },
  {
    "title": "Cardiac Catheterization",
    "description": "Minimally invasive procedure to diagnose and treat heart conditions",
    "departmentId": "CARDIOLOGY_DEPT_ID"
  },
  {
    "title": "Holter Monitor",
    "description": "24-hour continuous ECG monitoring",
    "departmentId": "CARDIOLOGY_DEPT_ID"
  },
  {
    "title": "Cardiac Stress Test",
    "description": "Exercise-based heart function evaluation",
    "departmentId": "CARDIOLOGY_DEPT_ID"
  }
]
```

### Neurology Services
```json
[
  {
    "title": "EEG (Electroencephalogram)",
    "description": "Brain activity recording",
    "departmentId": "NEUROLOGY_DEPT_ID"
  },
  {
    "title": "EMG (Electromyography)",
    "description": "Nerve and muscle function test",
    "departmentId": "NEUROLOGY_DEPT_ID"
  },
  {
    "title": "Brain MRI",
    "description": "Detailed brain imaging",
    "departmentId": "NEUROLOGY_DEPT_ID"
  }
]
```

### Emergency Department Services
```json
[
  {
    "title": "Trauma Assessment",
    "description": "Rapid evaluation of traumatic injuries",
    "departmentId": "EMERGENCY_DEPT_ID"
  },
  {
    "title": "Minor Suturing",
    "description": "Wound closure for minor lacerations",
    "departmentId": "EMERGENCY_DEPT_ID"
  },
  {
    "title": "Emergency CT Scan",
    "description": "Urgent imaging for critical conditions",
    "departmentId": "EMERGENCY_DEPT_ID"
  }
]
```

---

## 🔧 Update/Delete Services

### Update a Service
```bash
curl -X PUT http://localhost:3000/api/services/SERVICE_ID \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_ADMIN_TOKEN" \
  -d '{
    "title": "Advanced Echocardiogram",
    "description": "3D echocardiogram with strain imaging"
  }'
```

### Delete a Service
```bash
curl -X DELETE http://localhost:3000/api/services/SERVICE_ID \
  -H "Authorization: Bearer YOUR_ADMIN_TOKEN"
```

**✅ Note:** When you delete a service, it's automatically removed from the department's `services` array!

---

## 📝 Creating Department with Services

You can now create a department and then add services to it:

### Step 1: Create Department
```bash
curl -X POST http://localhost:3000/api/departments \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_ADMIN_TOKEN" \
  -d '{
    "name": "Cardiology",
    "slug": "cardiology",
    "hospitalId": "68f5dbd48cf607cf84d59c81"
  }'
```

**Response:**
```json
{
  "success": true,
  "message": "Department created successfully",
  "data": {
    "department": {
      "_id": "68f5e1234567890abcdef123",
      "name": "Cardiology",
      "slug": "cardiology",
      "hospitalId": "68f5dbd48cf607cf84d59c81",
      "services": []  // Empty initially
    }
  }
}
```

### Step 2: Create Services
```bash
# Service 1
curl -X POST http://localhost:3000/api/services \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_ADMIN_TOKEN" \
  -d '{
    "title": "Echocardiogram",
    "description": "Heart ultrasound",
    "departmentId": "68f5e1234567890abcdef123"
  }'

# Service 2
curl -X POST http://localhost:3000/api/services \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_ADMIN_TOKEN" \
  -d '{
    "title": "Stress Test",
    "description": "Cardiac stress evaluation",
    "departmentId": "68f5e1234567890abcdef123"
  }'
```

### Step 3: Verify Department Now Has Services
```bash
curl http://localhost:3000/api/departments/68f5e1234567890abcdef123
```

**Response:**
```json
{
  "success": true,
  "data": {
    "department": {
      "_id": "68f5e1234567890abcdef123",
      "name": "Cardiology",
      "slug": "cardiology",
      "services": [
        "SERVICE_ID_1",
        "SERVICE_ID_2"
      ]
    }
  }
}
```

---

## 🎯 Your Original Question

You asked how to add services when creating a department. You have **two options**:

### Option 1: Create Services First, Then Create Department
```bash
# 1. Create services and collect their IDs
SERVICE_1_ID="..." # From response
SERVICE_2_ID="..." # From response

# 2. Create department with service IDs
curl -X POST http://localhost:3000/api/departments \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_ADMIN_TOKEN" \
  -d '{
    "name": "Cardiology",
    "slug": "cardiology",
    "hospitalId": "68f5dbd48cf607cf84d59c81",
    "services": ["'$SERVICE_1_ID'", "'$SERVICE_2_ID'"]
  }'
```

### Option 2: Create Department First, Then Add Services (Recommended)
```bash
# 1. Create department
curl -X POST http://localhost:3000/api/departments \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_ADMIN_TOKEN" \
  -d '{
    "name": "Cardiology",
    "slug": "cardiology",
    "hospitalId": "68f5dbd48cf607cf84d59c81"
  }'

# 2. Create services (they auto-link to department)
curl -X POST http://localhost:3000/api/services \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_ADMIN_TOKEN" \
  -d '{
    "title": "Echocardiogram",
    "description": "Heart ultrasound",
    "departmentId": "DEPARTMENT_ID_FROM_STEP_1"
  }'
```

**✅ Recommended:** Use Option 2 - it's cleaner and the services are automatically added to the department!

---

## 🔍 Query Services

### Get All Services
```bash
curl http://localhost:3000/api/services
```

### Filter by Department
```bash
curl http://localhost:3000/api/services?departmentId=YOUR_DEPARTMENT_ID
```

### Pagination
```bash
curl http://localhost:3000/api/services?page=1&limit=20
```

### Combined
```bash
curl "http://localhost:3000/api/services?departmentId=YOUR_DEPT_ID&page=1&limit=10"
```

---

## 📁 Files Created

✅ **`server/src/controllers/services.controller.js`** - Service business logic
✅ **`server/src/routes/services.routes.js`** - Service API endpoints
✅ **`server/src/app.js`** - Updated to include services routes
✅ **Full Swagger documentation** - Available at `/api-docs`

---

## 🚀 Quick Test

**Restart your server:**
```bash
npm run dev
```

**Test in Swagger:**
1. Open http://localhost:3000/api-docs
2. Find "Services" section
3. Try `POST /api/services`
4. Create your first service!

---

## 📋 Summary

- ✅ **Services Model** - Already existed
- ✅ **Services Routes** - Created
- ✅ **Services Controller** - Created
- ✅ **Integrated** - Added to app.js
- ✅ **Swagger Docs** - Complete
- ✅ **Auto-linking** - Services automatically link to departments

**You're all set to manage services!** 🎉

