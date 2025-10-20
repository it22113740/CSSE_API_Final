# 🧪 Complete API Testing Guide

This guide walks you through testing **ALL** endpoints from start to finish with real sample data.

## 📋 Table of Contents
1. [Prerequisites](#prerequisites)
2. [Setup & Start Server](#setup--start-server)
3. [Testing Methods](#testing-methods)
4. [Complete Testing Workflow](#complete-testing-workflow)
5. [Endpoint Testing by Category](#endpoint-testing-by-category)
6. [Troubleshooting](#troubleshooting)

---

## Prerequisites

### Required Tools
Choose ONE of these methods:
- ✅ **Swagger UI** (Built-in, easiest)
- ✅ **Postman** (Professional)
- ✅ **curl** (Command line)
- ✅ **Thunder Client** (VS Code extension)

### What You Need
- MongoDB running
- Server started
- `.env` file configured

---

## Setup & Start Server

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Configure .env
```env
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/hospital_management
JWT_SECRET=my-test-secret-key-12345
JWT_EXPIRE=7d

# Optional (for file uploads)
CLOUDINARY_CLOUD_NAME=your-cloud-name
CLOUDINARY_API_KEY=your-api-key
CLOUDINARY_API_SECRET=your-api-secret

# Optional (for emails)
BREVO_API_KEY=your-brevo-key
BREVO_SENDER_EMAIL=noreply@hospital.com
BREVO_SENDER_NAME=Hospital System

CORS_ORIGIN=http://localhost:3000
```

### Step 3: Start MongoDB
```bash
# macOS with Homebrew
brew services start mongodb-community

# Or directly
mongod --dbpath ~/data/db
```

### Step 4: Start Server
```bash
npm run dev
```

**Expected output:**
```
✓ MongoDB Connected: localhost
✓ Brevo email service configured
✓ Server running on port 5000
✓ API Documentation available at http://localhost:5000/api-docs
```

### Step 5: Verify Server
```bash
curl http://localhost:5000/health
```

**Expected response:**
```json
{
  "success": true,
  "message": "Server is running",
  "timestamp": "2024-01-15T10:30:00.000Z",
  "environment": "development"
}
```

✅ Server is ready!

---

## Testing Methods

### Method 1: Swagger UI (Recommended for Beginners)

**Open:** http://localhost:5000/api-docs

**Advantages:**
- ✅ Visual interface
- ✅ All fields pre-filled with examples
- ✅ Automatic authentication
- ✅ See responses immediately

**How to use:**
1. Find your endpoint
2. Click "Try it out"
3. Modify the values
4. Click "Execute"
5. See the response

### Method 2: Postman

**Advantages:**
- ✅ Save requests in collections
- ✅ Environment variables
- ✅ Automated testing
- ✅ Team collaboration

**Import Collection:**
I'll create a Postman collection file below.

### Method 3: curl (Command Line)

**Advantages:**
- ✅ Fast and scriptable
- ✅ No installation needed
- ✅ Works everywhere

---

## Complete Testing Workflow

This workflow tests the entire system from registration to appointment completion.

### 🎯 Workflow Overview
```
1. Register User (Patient)
2. Login & Get Token
3. Create Hospital
4. Create Department
5. Register Doctor
6. Create Doctor Profile
7. Create Time Slots
8. Create Patient Profile
9. Book Appointment
10. Check-in Patient
11. Create Medical Record
12. Add Lab Results
13. Add Medications
14. Submit Feedback
15. Process Payment
```

Let's test each step!

---

## Step-by-Step Testing

### 1️⃣ Register a Patient User

**Endpoint:** `POST /api/auth/register`

**curl:**
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john.doe@example.com",
    "password": "Patient@123",
    "role": "patient"
  }'
```

**Expected Response:**
```json
{
  "success": true,
  "message": "Registration successful",
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "user": {
      "id": "65f1a2b3c4d5e6f7g8h9i0j1",
      "email": "john.doe@example.com",
      "name": "John Doe",
      "role": "patient"
    }
  }
}
```

**✅ Save this token!** You'll need it for authenticated requests.

---

### 2️⃣ Login (Alternative to Register)

**Endpoint:** `POST /api/auth/login`

**curl:**
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john.doe@example.com",
    "password": "Patient@123"
  }'
```

---

### 3️⃣ Create Admin User (For Hospital Setup)

**Register as Admin:**
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Admin User",
    "email": "admin@hospital.com",
    "password": "Admin@123",
    "role": "admin"
  }'
```

**✅ Save admin token!**

---

### 4️⃣ Create Hospital

**Endpoint:** `POST /api/hospitals`

**curl:**
```bash
curl -X POST http://localhost:5000/api/hospitals \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_ADMIN_TOKEN" \
  -d '{
    "name": "City General Hospital",
    "address": "123 Medical Center Drive, New York, NY 10001",
    "phone": "+1-555-0100",
    "type": "Government",
    "specialities": ["Cardiology", "Neurology", "Orthopedics", "Emergency Medicine"]
  }'
```

**Expected Response:**
```json
{
  "success": true,
  "message": "Hospital created successfully",
  "data": {
    "hospital": {
      "id": "65f1a2b3c4d5e6f7g8h9i0j8",
      "name": "City General Hospital",
      "type": "Government"
    }
  }
}
```

**✅ Save hospital ID!**

---

### 5️⃣ Create Department

**Endpoint:** `POST /api/departments`

**curl:**
```bash
curl -X POST http://localhost:5000/api/departments \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_ADMIN_TOKEN" \
  -d '{
    "name": "Cardiology",
    "slug": "cardiology",
    "hospitalId": "65f1a2b3c4d5e6f7g8h9i0j8"
  }'
```

**✅ Save department ID!**

---

### 6️⃣ Register Doctor User

**curl:**
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Dr. Sarah Johnson",
    "email": "sarah.johnson@hospital.com",
    "password": "Doctor@123",
    "role": "doctor"
  }'
```

**✅ Save doctor user ID and token!**

---

### 7️⃣ Create Doctor Profile

**Endpoint:** `POST /api/doctors`

**curl:**
```bash
curl -X POST http://localhost:5000/api/doctors \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_ADMIN_TOKEN" \
  -d '{
    "userId": "DOCTOR_USER_ID",
    "name": "Dr. Sarah Johnson",
    "specialization": "Cardiology",
    "departmentId": "DEPARTMENT_ID",
    "hospitalId": "HOSPITAL_ID",
    "contactInfo": {
      "phone": "+1-555-0101",
      "email": "sarah.johnson@hospital.com"
    },
    "bio": "Board-certified cardiologist with 15 years of experience"
  }'
```

**✅ Save doctor ID!**

---

### 8️⃣ Create Time Slots

**Endpoint:** `POST /api/slots`

**curl:**
```bash
curl -X POST http://localhost:5000/api/slots \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_ADMIN_TOKEN" \
  -d '{
    "doctorId": "DOCTOR_ID",
    "date": "2024-01-25",
    "timeSlots": [
      "09:00 AM",
      "10:00 AM",
      "11:00 AM",
      "02:00 PM",
      "03:00 PM",
      "04:00 PM"
    ]
  }'
```

---

### 9️⃣ Create Patient Profile

**Endpoint:** `POST /api/patients`

**curl:**
```bash
curl -X POST http://localhost:5000/api/patients \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_PATIENT_TOKEN" \
  -d '{
    "firstName": "John",
    "lastName": "Doe",
    "dob": "1990-05-15",
    "gender": "Male",
    "contactInfo": {
      "phone": "+1-555-1234",
      "email": "john.doe@example.com",
      "address": "456 Oak Street, Apt 2B, New York, NY 10002"
    },
    "allergies": ["Penicillin", "Shellfish"],
    "bloodType": "O+",
    "medicalHistory": "No significant past medical history. Occasional seasonal allergies.",
    "cardNumber": "DHC001234"
  }'
```

**✅ Save patient ID!**

---

### 🔟 Book Appointment

**Endpoint:** `POST /api/appointments`

**curl:**
```bash
curl -X POST http://localhost:5000/api/appointments \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_PATIENT_TOKEN" \
  -d '{
    "patientId": "PATIENT_ID",
    "doctorId": "DOCTOR_ID",
    "hospitalId": "HOSPITAL_ID",
    "departmentId": "DEPARTMENT_ID",
    "date": "2024-01-25",
    "time": "10:00 AM",
    "reason": "Regular cardiovascular checkup",
    "notes": "Patient experiencing occasional chest discomfort during exercise",
    "hasInsurance": true,
    "paymentMethod": "card"
  }'
```

**✅ Save appointment ID!**

---

### 1️⃣1️⃣ Check-in Patient

**Endpoint:** `POST /api/patients/checkin`

**curl:**
```bash
curl -X POST http://localhost:5000/api/patients/checkin \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "patientId": "PATIENT_ID",
    "appointmentId": "APPOINTMENT_ID",
    "kioskLocation": "Main Lobby - Kiosk 3"
  }'
```

**Expected Response:**
```json
{
  "success": true,
  "message": "Check-in successful",
  "data": {
    "checkIn": {
      "id": "...",
      "checkInTime": "2024-01-25T09:45:00Z",
      "ticketNumber": "T1706177100000"
    },
    "ticketNumber": "T1706177100000"
  }
}
```

---

### 1️⃣2️⃣ Create Medical Record

**Endpoint:** `POST /api/medical-records`

**curl (without file):**
```bash
curl -X POST http://localhost:5000/api/medical-records \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_STAFF_TOKEN" \
  -d '{
    "patientId": "PATIENT_ID",
    "doctorId": "DOCTOR_ID",
    "recordType": "diagnosis",
    "description": "Mild hypertension (Stage 1). BP: 138/88. Recommended lifestyle modifications and follow-up in 3 months.",
    "status": "Active",
    "date": "2024-01-25T10:30:00Z"
  }'
```

---

### 1️⃣3️⃣ Add Lab Results

**Endpoint:** `POST /api/lab-results`

**curl:**
```bash
curl -X POST http://localhost:5000/api/lab-results \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_STAFF_TOKEN" \
  -d '{
    "patientId": "PATIENT_ID",
    "doctorId": "DOCTOR_ID",
    "test": "Lipid Panel",
    "result": "Total Cholesterol: 210 mg/dL, LDL: 135 mg/dL, HDL: 45 mg/dL, Triglycerides: 150 mg/dL",
    "referenceRange": "Total Cholesterol: <200 mg/dL, LDL: <100 mg/dL, HDL: >40 mg/dL",
    "date": "2024-01-25T11:00:00Z",
    "status": "High",
    "orderedBy": "DOCTOR_ID"
  }'
```

---

### 1️⃣4️⃣ Add Medication

**Endpoint:** `POST /api/medications`

**curl:**
```bash
curl -X POST http://localhost:5000/api/medications \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_STAFF_TOKEN" \
  -d '{
    "patientId": "PATIENT_ID",
    "name": "Lisinopril",
    "dosage": "10mg",
    "frequency": "Once daily in the morning",
    "status": "Active",
    "prescribedBy": "DOCTOR_ID",
    "startDate": "2024-01-25T00:00:00Z",
    "endDate": "2024-04-25T00:00:00Z"
  }'
```

---

### 1️⃣5️⃣ Submit Feedback

**Endpoint:** `POST /api/feedback`

**curl:**
```bash
curl -X POST http://localhost:5000/api/feedback \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_PATIENT_TOKEN" \
  -d '{
    "appointmentId": "APPOINTMENT_ID",
    "patientId": "PATIENT_ID",
    "doctorId": "DOCTOR_ID",
    "rating": 5,
    "comment": "Excellent care! Dr. Johnson was very thorough and explained everything clearly. The staff was professional and friendly."
  }'
```

---

### 1️⃣6️⃣ Process Payment

**Endpoint:** `POST /api/payments`

**curl:**
```bash
curl -X POST http://localhost:5000/api/payments \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_PATIENT_TOKEN" \
  -d '{
    "appointmentId": "APPOINTMENT_ID",
    "patientId": "PATIENT_ID",
    "amount": 150.00,
    "method": "card"
  }'
```

---

## 📊 GET Endpoints Testing

### Get All Hospitals
```bash
curl http://localhost:5000/api/hospitals
```

### Get All Doctors
```bash
curl http://localhost:5000/api/doctors
```

### Get Departments
```bash
curl http://localhost:5000/api/departments?hospitalId=HOSPITAL_ID
```

### Get Available Slots
```bash
curl "http://localhost:5000/api/slots?doctorId=DOCTOR_ID&date=2024-01-25"
```

### Get Patient Appointments
```bash
curl -H "Authorization: Bearer YOUR_TOKEN" \
  "http://localhost:5000/api/appointments?patientId=PATIENT_ID"
```

### Get Doctor Appointments
```bash
curl -H "Authorization: Bearer YOUR_TOKEN" \
  "http://localhost:5000/api/appointments?doctorId=DOCTOR_ID"
```

### Get Patient Medical Records
```bash
curl -H "Authorization: Bearer YOUR_TOKEN" \
  "http://localhost:5000/api/medical-records?patientId=PATIENT_ID"
```

### Get Lab Results
```bash
curl -H "Authorization: Bearer YOUR_TOKEN" \
  "http://localhost:5000/api/lab-results?patientId=PATIENT_ID"
```

### Get Medications
```bash
curl -H "Authorization: Bearer YOUR_TOKEN" \
  "http://localhost:5000/api/medications?patientId=PATIENT_ID"
```

### Get Notifications
```bash
curl -H "Authorization: Bearer YOUR_TOKEN" \
  "http://localhost:5000/api/notifications?userId=USER_ID"
```

---

## 🔄 UPDATE & DELETE Endpoints

### Update Appointment
```bash
curl -X PUT http://localhost:5000/api/appointments/APPOINTMENT_ID \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "date": "2024-01-26",
    "time": "11:00 AM",
    "notes": "Rescheduled due to patient request"
  }'
```

### Cancel Appointment
```bash
curl -X DELETE http://localhost:5000/api/appointments/APPOINTMENT_ID \
  -H "Authorization: Bearer YOUR_TOKEN"
```

### Update Patient
```bash
curl -X PUT http://localhost:5000/api/patients/PATIENT_ID \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "contactInfo": {
      "phone": "+1-555-9999"
    },
    "allergies": ["Penicillin", "Shellfish", "Latex"]
  }'
```

---

## 🎭 Advanced Features Testing

### Registration Wizard (Multi-step)

**Step 1: Start Registration**
```bash
curl -X POST http://localhost:5000/api/registration/start
```

**Response:** Get `registrationId`

**Step 2: Personal Info**
```bash
curl -X POST http://localhost:5000/api/registration/personal-info \
  -H "Content-Type: application/json" \
  -d '{
    "registrationId": "REGISTRATION_ID",
    "firstName": "Jane",
    "lastName": "Smith",
    "dob": "1985-03-20",
    "gender": "Female",
    "phone": "+1-555-5678",
    "address": "789 Pine Ave"
  }'
```

**Step 3: Medical Info**
```bash
curl -X POST http://localhost:5000/api/registration/medical-info \
  -H "Content-Type: application/json" \
  -d '{
    "registrationId": "REGISTRATION_ID",
    "allergies": ["Aspirin"],
    "bloodType": "A+",
    "history": "Diabetes Type 2, controlled with medication"
  }'
```

**Step 4: Complete**
```bash
curl -X POST http://localhost:5000/api/registration/complete \
  -H "Content-Type: application/json" \
  -d '{
    "registrationId": "REGISTRATION_ID"
  }'
```

---

### Doctor-Patient Messaging

**Send Message (Patient to Doctor)**
```bash
curl -X POST http://localhost:5000/api/messages \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_PATIENT_TOKEN" \
  -d '{
    "doctorId": "DOCTOR_ID",
    "patientId": "PATIENT_ID",
    "sender": "patient",
    "receiver": "doctor",
    "content": "Hello Dr. Johnson, I have a question about my medication dosage."
  }'
```

**Get Messages**
```bash
curl -H "Authorization: Bearer YOUR_TOKEN" \
  "http://localhost:5000/api/messages?doctorId=DOCTOR_ID&patientId=PATIENT_ID"
```

---

### Insurance Check (Mock)

```bash
curl -X POST http://localhost:5000/api/insurance/check \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "patientId": "PATIENT_ID",
    "departmentId": "DEPARTMENT_ID"
  }'
```

**Expected Response:**
```json
{
  "success": true,
  "data": {
    "isCovered": true,
    "coveragePercentage": 80,
    "message": "This service is 80% covered by your insurance"
  }
}
```

---

## 📦 Postman Collection

Create a file `Hospital_API.postman_collection.json`:

```json
{
  "info": {
    "name": "Hospital Management API",
    "schema": "https://schema.getpostman.com/json/collection/v2.1.0/collection.json"
  },
  "variable": [
    {
      "key": "base_url",
      "value": "http://localhost:5000/api"
    },
    {
      "key": "token",
      "value": ""
    }
  ],
  "item": [
    {
      "name": "Auth",
      "item": [
        {
          "name": "Register Patient",
          "request": {
            "method": "POST",
            "header": [],
            "body": {
              "mode": "raw",
              "raw": "{\n  \"name\": \"John Doe\",\n  \"email\": \"john@example.com\",\n  \"password\": \"Patient@123\",\n  \"role\": \"patient\"\n}",
              "options": {
                "raw": {
                  "language": "json"
                }
              }
            },
            "url": {
              "raw": "{{base_url}}/auth/register",
              "host": ["{{base_url}}"],
              "path": ["auth", "register"]
            }
          }
        },
        {
          "name": "Login",
          "request": {
            "method": "POST",
            "header": [],
            "body": {
              "mode": "raw",
              "raw": "{\n  \"email\": \"john@example.com\",\n  \"password\": \"Patient@123\"\n}",
              "options": {
                "raw": {
                  "language": "json"
                }
              }
            },
            "url": {
              "raw": "{{base_url}}/auth/login",
              "host": ["{{base_url}}"],
              "path": ["auth", "login"]
            }
          }
        }
      ]
    }
  ]
}
```

**Import to Postman:**
1. Open Postman
2. Click "Import"
3. Select the JSON file
4. Set `token` variable after login

---

## ✅ Testing Checklist

Use this checklist to ensure all endpoints work:

### Authentication
- [ ] Register patient
- [ ] Register admin
- [ ] Register doctor
- [ ] Login
- [ ] Logout
- [ ] Forgot password
- [ ] Reset password

### Hospital Setup
- [ ] Create hospital
- [ ] Get hospitals list
- [ ] Get hospital by ID
- [ ] Update hospital

### Departments
- [ ] Create department
- [ ] Get departments
- [ ] Get department by ID
- [ ] Update department

### Doctors
- [ ] Create doctor profile
- [ ] Get doctors list
- [ ] Get doctor by ID
- [ ] Filter doctors by specialization
- [ ] Update doctor

### Patients
- [ ] Create patient
- [ ] Search patients
- [ ] Get patient by ID
- [ ] Update patient
- [ ] Scan patient (by ID/MRN/card)
- [ ] Get patient records
- [ ] Get patient summary

### Appointments
- [ ] Get available slots
- [ ] Create appointment
- [ ] Get appointments (patient view)
- [ ] Get appointments (doctor view)
- [ ] Update appointment
- [ ] Cancel appointment
- [ ] Check-in appointment

### Medical Records
- [ ] Create medical record
- [ ] Create with file upload
- [ ] Get medical records
- [ ] Get record by ID
- [ ] Update medical record

### Lab Results
- [ ] Create lab result
- [ ] Create with file upload
- [ ] Get lab results
- [ ] Update lab result

### Medications
- [ ] Add medication
- [ ] Get medications
- [ ] Update medication status

### Imaging
- [ ] Create imaging record
- [ ] Upload imaging files
- [ ] Get imaging records

### Visits
- [ ] Create visit record
- [ ] Get visits

### Feedback
- [ ] Submit feedback
- [ ] Get feedback

### Insurance
- [ ] Create insurance record
- [ ] Check coverage

### Payments
- [ ] Process payment
- [ ] Get payment history

### Notifications
- [ ] Create notification
- [ ] Get notifications
- [ ] Mark as read
- [ ] Mark all as read

### Messages
- [ ] Send message
- [ ] Get messages
- [ ] Mark message as read

### Kiosk
- [ ] Scan patient
- [ ] Get kiosk status
- [ ] Log emergency access

### Registration Wizard
- [ ] Start registration
- [ ] Save personal info
- [ ] Save document info
- [ ] Save medical info
- [ ] Save communication prefs
- [ ] Save credentials
- [ ] Complete registration

### Staff
- [ ] Staff login
- [ ] Create staff member
- [ ] Get staff list

---

## 🐛 Troubleshooting

### Issue: 401 Unauthorized
**Solution:** 
- Check your token is valid
- Make sure you're using the correct token for the role
- Token format: `Bearer YOUR_TOKEN`

### Issue: 404 Not Found
**Solution:**
- Verify the endpoint URL
- Check server is running
- Ensure you're using the correct HTTP method

### Issue: 400 Bad Request
**Solution:**
- Check request body format (must be JSON)
- Verify all required fields are present
- Check field types (string, number, date, etc.)

### Issue: 500 Internal Server Error
**Solution:**
- Check server logs
- Verify MongoDB is running
- Check `.env` configuration

### Issue: File upload fails
**Solution:**
- Verify Cloudinary credentials in `.env`
- Check file size (max 10MB)
- Verify file type is allowed

---

## 📝 Quick Test Script

Save as `test-api.sh`:

```bash
#!/bin/bash

BASE_URL="http://localhost:5000/api"

echo "🧪 Testing Hospital Management API"
echo "=================================="

# 1. Health Check
echo "\n✓ Testing health endpoint..."
curl -s $BASE_URL/../health | jq

# 2. Register
echo "\n✓ Registering user..."
REGISTER_RESPONSE=$(curl -s -X POST $BASE_URL/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "password": "Test@123",
    "role": "patient"
  }')

TOKEN=$(echo $REGISTER_RESPONSE | jq -r '.data.token')
echo "Token: ${TOKEN:0:20}..."

# 3. Get Hospitals
echo "\n✓ Getting hospitals..."
curl -s $BASE_URL/hospitals | jq '.data.hospitals[0].name'

# 4. Get Doctors
echo "\n✓ Getting doctors..."
curl -s $BASE_URL/doctors | jq '.data.doctors[0].name'

echo "\n\n✅ Basic tests complete!"
```

**Run:**
```bash
chmod +x test-api.sh
./test-api.sh
```

---

## 🎉 Complete!

You now have a comprehensive guide to test all endpoints!

**Next Steps:**
1. Start with the workflow above
2. Use Swagger UI for visual testing
3. Create Postman collection for organized testing
4. Use the checklist to track progress

**Pro Tips:**
- Save all IDs as you create resources
- Use environment variables in Postman
- Test error cases too (invalid data, missing fields)
- Check server logs for debugging

Happy Testing! 🚀

