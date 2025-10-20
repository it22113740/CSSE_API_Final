# 🚀 Quick Start: Testing Your API

## Prerequisites

1. **Start MongoDB:**
   ```bash
   # macOS
   brew services start mongodb-community
   
   # Or manually
   mongod --dbpath ~/data/db
   ```

2. **Start Your Server:**
   ```bash
   npm run dev
   ```

3. **Verify Server is Running:**
   ```bash
   curl http://localhost:5000/health
   ```

---

## 3 Ways to Test

### Option 1: 🎯 Automated Script (Fastest)

Run the complete test suite automatically:

```bash
./test-api.sh
```

This will:
- ✅ Create admin, patient, and doctor users
- ✅ Set up hospital and departments
- ✅ Create doctor profiles
- ✅ Book an appointment
- ✅ Test all major endpoints
- ✅ Give you all the tokens and IDs you need

**Result:** You'll get all tokens and IDs printed at the end!

---

### Option 2: 🌐 Swagger UI (Most Visual)

1. **Open Swagger:**
   - Navigate to: http://localhost:5000/api-docs

2. **Test an Endpoint:**
   - Find the endpoint (e.g., `POST /api/auth/register`)
   - Click "Try it out"
   - The request body is already filled with examples!
   - Click "Execute"
   - See the response

3. **Authenticate:**
   - After login/register, copy the token
   - Click "Authorize" button at top
   - Enter: `Bearer YOUR_TOKEN_HERE`
   - Now you can test protected endpoints!

**Pro Tip:** All request bodies are pre-filled with working examples!

---

### Option 3: 📬 Postman (Most Professional)

1. **Import Collection:**
   - Open Postman
   - Click "Import"
   - Select `Hospital_API.postman_collection.json`

2. **Test the Flow:**
   - Start with `Auth > Register Patient` (automatically saves token)
   - Then `Auth > Register Admin` (automatically saves admin token)
   - Continue with the other endpoints

3. **Variables:**
   - The collection automatically saves tokens and IDs
   - Access via `{{token}}`, `{{patient_id}}`, etc.

---

## 📝 Step-by-Step Manual Testing

### Step 1: Register & Login

**Register Patient:**
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "Patient@123",
    "role": "patient"
  }'
```

**Save the token from response!**

---

### Step 2: Create Hospital (Admin Only)

First, register an admin:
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

Create hospital:
```bash
curl -X POST http://localhost:5000/api/hospitals \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_ADMIN_TOKEN" \
  -d '{
    "name": "City Hospital",
    "address": "123 Main St",
    "phone": "+1-555-0100",
    "type": "Government",
    "specialities": ["Cardiology", "Neurology"]
  }'
```

---

### Step 3: Get Hospitals List (No Auth Required)

```bash
curl http://localhost:5000/api/hospitals
```

---

### Step 4: Get Doctors List (No Auth Required)

```bash
curl http://localhost:5000/api/doctors
```

---

### Step 5: Book Appointment (Patient)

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
    "reason": "Regular checkup",
    "hasInsurance": true,
    "paymentMethod": "card"
  }'
```

---

## 📚 Full Documentation

For complete details, see:

- **`TESTING_GUIDE.md`** - Comprehensive testing guide with all endpoints
- **`SAMPLE_DATA.md`** - All sample data for testing
- **`API_DOCUMENTATION.md`** - Complete API reference
- **Swagger UI** - http://localhost:5000/api-docs

---

## 🎯 Quick Test Checklist

Test these key features:

```bash
# 1. Health Check
curl http://localhost:5000/health

# 2. Register Patient
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Test","email":"test@test.com","password":"Test@123","role":"patient"}'

# 3. Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@test.com","password":"Test@123"}'

# 4. Get Hospitals
curl http://localhost:5000/api/hospitals

# 5. Get Doctors
curl http://localhost:5000/api/doctors
```

---

## 🔧 Common Issues

### Issue: "Connection refused"
**Solution:** Make sure server is running on port 5000
```bash
npm run dev
```

### Issue: "MongoDB connection error"
**Solution:** Start MongoDB
```bash
brew services start mongodb-community
# or
mongod --dbpath ~/data/db
```

### Issue: "401 Unauthorized"
**Solution:** Include token in header
```bash
-H "Authorization: Bearer YOUR_TOKEN"
```

### Issue: "400 Bad Request"
**Solution:** Check request body format (must be valid JSON)

---

## 💡 Pro Tips

1. **Use Swagger UI first** - It's the easiest way to test
2. **Save tokens** - You'll need them for authenticated endpoints
3. **Follow the workflow** - Create hospital → departments → doctors → patients → appointments
4. **Check server logs** - They show detailed error messages
5. **Use the automated script** - It sets up everything for you

---

## 📊 What to Test

### Essential Features ✅
- [ ] User registration (patient, admin, doctor)
- [ ] User login
- [ ] Get hospitals list
- [ ] Get doctors list
- [ ] Create patient profile
- [ ] Book appointment
- [ ] Get appointments

### Advanced Features 🚀
- [ ] Create hospital (admin)
- [ ] Create department (admin)
- [ ] Create doctor profile (admin)
- [ ] Create time slots
- [ ] Check-in patient
- [ ] Medical records
- [ ] Lab results
- [ ] Medications
- [ ] Feedback
- [ ] Payments

### Complete Features 🎯
- [ ] All GET endpoints
- [ ] All POST endpoints
- [ ] All PUT endpoints
- [ ] All DELETE endpoints
- [ ] File uploads
- [ ] Search functionality
- [ ] Filtering
- [ ] Pagination

---

## 🎉 Ready to Test!

**Quickest way to start:**
```bash
# 1. Start server
npm run dev

# 2. Run automated tests
./test-api.sh

# 3. Open Swagger
open http://localhost:5000/api-docs
```

**Happy Testing! 🚀**

