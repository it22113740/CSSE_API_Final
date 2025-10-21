# Database Seeding Guide for Reports Testing

This guide explains how to populate your database with sample data for testing the Reports and Analytics endpoints.

## 📋 What Gets Created

The seed script (`seed-reports-data.js`) creates:

- **1 Hospital** - City General Hospital (Colombo)
- **6 Departments** - Emergency, Cardiology, Orthopedics, Pediatrics, General Medicine, Neurology
- **6 Doctors** - One specialist per department
- **20 Staff Members** - Nurses and receptionists
- **50 Patients** - With complete profiles
- **1,500 Visits** - Spread over the past 90 days with realistic patterns
- **1,500 Check-ins** - Linked to visits
- **1,500 Appointments** - Completed appointments
- **3 Staff Schedules** - Draft, published, and test schedules for different months
- **1 Admin User** - For testing admin endpoints

## 🚀 How to Run

### Step 1: Install Dependencies (if not already done)
```bash
npm install
```

### Step 2: Make sure MongoDB is running
```bash
# Check if MongoDB is running
# For local MongoDB:
mongosh

# For MongoDB Atlas, ensure your connection string is in .env
```

### Step 3: Run the seed script
```bash
node seed-reports-data.js
```

### Expected Output:
```
✅ MongoDB Connected
🗑️  Clearing existing data...
✅ Existing data cleared

👤 Creating admin user...
✅ Admin created: admin@hospital.com / Admin@123

🏥 Creating hospital...
✅ Hospital created: City General Hospital

🏢 Creating departments...
  ✓ Emergency
  ✓ Cardiology
  ...
✅ 6 departments created

...

✅ 1500 visits created
✅ 1500 check-ins created
✅ 1500 appointments created

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
✨ DATABASE SEEDING COMPLETED SUCCESSFULLY!
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
```

## 🔐 Admin Credentials

After seeding, use these credentials to login:

```
Email: admin@hospital.com
Password: Admin@123
```

## 🧪 Testing the Reports APIs

### 1. Login to get JWT Token

```bash
POST http://localhost:3000/api/auth/login
Content-Type: application/json

{
  "email": "admin@hospital.com",
  "password": "Admin@123"
}
```

**Copy the `token` from the response and use it in the Authorization header for all subsequent requests.**

### 2. Get Hospital and Department IDs

The seed script will output the IDs you need. Look for:
```
Hospital ID: 673c1a2b3c4d5e6f7g8h9i0j
Department IDs: 673c1a2b3c4d5e6f7g8h9i0k, ...
```

### 3. Test Report Endpoints

#### Get Overview Report
```bash
GET http://localhost:3000/api/reports/overview?hospitalId=YOUR_HOSPITAL_ID&from=2024-10-01&to=2025-01-31&aggregate=daily&page=1&limit=25
Authorization: Bearer YOUR_JWT_TOKEN
```

#### Get Visits Over Time
```bash
GET http://localhost:3000/api/reports/visits-over-time?hospitalId=YOUR_HOSPITAL_ID&from=2024-10-01&to=2025-01-31&aggregate=weekly
Authorization: Bearer YOUR_JWT_TOKEN
```

#### Get Top Departments
```bash
GET http://localhost:3000/api/reports/top-departments?hospitalId=YOUR_HOSPITAL_ID&from=2024-10-01&to=2025-01-31&topLimit=5
Authorization: Bearer YOUR_JWT_TOKEN
```

#### Get Summary KPIs
```bash
GET http://localhost:3000/api/reports/summary?hospitalId=YOUR_HOSPITAL_ID&from=2024-10-01&to=2025-01-31
Authorization: Bearer YOUR_JWT_TOKEN
```

#### Get Table Data
```bash
GET http://localhost:3000/api/reports/table?hospitalId=YOUR_HOSPITAL_ID&from=2024-10-01&to=2025-01-31&aggregate=daily&page=1&limit=25
Authorization: Bearer YOUR_JWT_TOKEN
```

#### Export CSV
```bash
GET http://localhost:3000/api/reports/export.csv?hospitalId=YOUR_HOSPITAL_ID&from=2024-10-01&to=2025-01-31&aggregate=daily
Authorization: Bearer YOUR_JWT_TOKEN
```

### 4. Test Schedule Endpoints

#### Get Staffing Suggestions
```bash
POST http://localhost:3000/api/schedules/suggestions
Authorization: Bearer YOUR_JWT_TOKEN
Content-Type: application/json

{
  "hospitalId": "YOUR_HOSPITAL_ID",
  "from": "2024-10-01",
  "to": "2025-01-31",
  "departmentIds": []
}
```

#### List All Schedules
```bash
GET http://localhost:3000/api/schedules/staff-allocations?hospitalId=YOUR_HOSPITAL_ID
Authorization: Bearer YOUR_JWT_TOKEN
```

#### Get Schedule by ID
```bash
GET http://localhost:3000/api/schedules/staff-allocations/DRAFT_SCHEDULE_ID
Authorization: Bearer YOUR_JWT_TOKEN
```

#### Create New Schedule
```bash
POST http://localhost:3000/api/schedules/staff-allocations
Authorization: Bearer YOUR_JWT_TOKEN
Content-Type: application/json

{
  "hospitalId": "YOUR_HOSPITAL_ID",
  "tz": "Asia/Colombo",
  "dateRange": {
    "from": "2025-03-01",
    "to": "2025-03-31"
  },
  "allocations": [
    {
      "departmentId": "YOUR_DEPARTMENT_ID",
      "date": "2025-03-01",
      "hour": "09:00",
      "requiredCount": 5,
      "staffIds": ["STAFF_ID_1", "STAFF_ID_2"],
      "notes": "Morning shift"
    }
  ]
}
```

#### Update Schedule
```bash
PUT http://localhost:3000/api/schedules/staff-allocations/DRAFT_SCHEDULE_ID
Authorization: Bearer YOUR_JWT_TOKEN
Content-Type: application/json

{
  "allocations": [
    {
      "departmentId": "YOUR_DEPARTMENT_ID",
      "date": "2025-03-01",
      "hour": "14:00",
      "requiredCount": 3,
      "staffIds": ["STAFF_ID_3"],
      "notes": "Afternoon shift - updated"
    }
  ]
}
```

#### Publish Schedule (Sends Emails to Staff)
```bash
POST http://localhost:3000/api/schedules/staff-allocations/DRAFT_SCHEDULE_ID/publish
Authorization: Bearer YOUR_JWT_TOKEN
```

#### Delete Schedule
```bash
DELETE http://localhost:3000/api/schedules/staff-allocations/TEST_SCHEDULE_ID
Authorization: Bearer YOUR_JWT_TOKEN
```

## 📊 Data Patterns

The seed script creates realistic data with:

- **Time Distribution**: Visits spread over 90 days
- **Working Hours**: Visits between 8 AM - 6 PM
- **Wait Times**: Between 10 minutes to 2 hours
- **Multiple Departments**: Equal distribution across 6 departments
- **Peak Hours**: More visits during midday (10 AM - 3 PM)

## 🔄 Re-running the Script

The script **clears all existing data** before seeding, so you can run it multiple times:

```bash
node seed-reports-data.js
```

⚠️ **Warning**: This will delete:
- All users (except system users)
- All patients
- All doctors
- All staff
- All visits
- All check-ins
- All appointments
- All departments
- All hospitals
- All staff schedules

## 📝 Customizing the Data

To modify the seed data, edit `seed-reports-data.js`:

### Change number of visits:
```javascript
const totalVisits = 1500; // Line ~235
```

### Change date range:
```javascript
const getRandomDate = (daysBack = 90) => { // Line ~33
  // Change 90 to desired number of days
```

### Add more departments:
```javascript
const departmentNames = [
  'Emergency',
  'Cardiology',
  // Add more here...
]; // Line ~85
```

### Change number of patients:
```javascript
for (let i = 0; i < 50; i++) { // Line ~146
  // Change 50 to desired number
```

## 🐛 Troubleshooting

### Error: MongoDB Connection Failed
```
❌ MongoDB Connection Error: connect ECONNREFUSED
```
**Solution**: Make sure MongoDB is running:
```bash
# For local MongoDB
brew services start mongodb-community

# Or check your .env file for correct MONGODB_URI
```

### Error: Module not found
```
Error: Cannot find module 'dotenv'
```
**Solution**: Install dependencies:
```bash
npm install
```

### Error: Duplicate key error
```
MongoServerError: E11000 duplicate key error
```
**Solution**: The script already clears data first, but if you see this, manually clear the collections:
```javascript
// In MongoDB shell
use hospital_db
db.visits.drop()
db.checkins.drop()
// ... etc
```

## 💡 Tips

1. **First Time Setup**: Run the seed script right after setting up your project
2. **Testing**: Re-run the script whenever you need fresh test data
3. **Development**: Keep the script handy for resetting your database during development
4. **Production**: ⚠️ **NEVER run this script in production!** It will delete all data.

## 📚 Related Documentation

- [API_DOCUMENTATION.md](./API_DOCUMENTATION.md) - Complete API reference
- [TESTING_GUIDE.md](./TESTING_GUIDE.md) - Full testing guide
- [README.md](./README.md) - Project overview

---

**Happy Testing! 🎉**

