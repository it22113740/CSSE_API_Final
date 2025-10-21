/**
 * Seed Script for Reports Testing
 * 
 * This script populates the database with sample data for testing
 * the Reports and Analytics endpoints.
 * 
 * Run: node seed-reports-data.js
 */

require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

// Models
const User = require('./server/src/models/User');
const Patient = require('./server/src/models/Patient');
const Hospital = require('./server/src/models/Hospital');
const Department = require('./server/src/models/Department');
const Doctor = require('./server/src/models/Doctor');
const Staff = require('./server/src/models/Staff');
const Visit = require('./server/src/models/Visit');
const CheckIn = require('./server/src/models/CheckIn');
const Appointment = require('./server/src/models/Appointment');
const StaffSchedule = require('./server/src/models/StaffSchedule');

// Database connection
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/hospital_db');
    console.log('✅ MongoDB Connected');
  } catch (error) {
    console.error('❌ MongoDB Connection Error:', error.message);
    process.exit(1);
  }
};

// Helper function to generate random date in the past 90 days
const getRandomDate = (daysBack = 90) => {
  const date = new Date();
  date.setDate(date.getDate() - Math.floor(Math.random() * daysBack));
  return date;
};

// Helper function to generate random hour (8 AM to 6 PM)
const getRandomHour = () => {
  const hours = ['08:00', '09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00'];
  return hours[Math.floor(Math.random() * hours.length)];
};

// Helper function to generate wait time (in seconds)
const getRandomWaitTime = () => {
  // Between 10 minutes to 2 hours
  return Math.floor(Math.random() * (7200 - 600) + 600);
};

// Seed data
const seedData = async () => {
  try {
    console.log('\n🌱 Starting database seeding...\n');

    // Clear existing data
    console.log('🗑️  Clearing existing data...');
    await StaffSchedule.deleteMany({});
    await Visit.deleteMany({});
    await CheckIn.deleteMany({});
    await Appointment.deleteMany({});
    await Staff.deleteMany({});
    await Doctor.deleteMany({});
    await Department.deleteMany({});
    await Hospital.deleteMany({});
    await Patient.deleteMany({});
    await User.deleteMany({});
    console.log('✅ Existing data cleared\n');

    // 1. Create Admin User
    console.log('👤 Creating admin user...');
    const passwordHash = await bcrypt.hash('Admin@123', 10);
    const adminUser = await User.create({
      name: 'Admin User',
      email: 'admin@hospital.com',
      passwordHash,
      role: 'admin',
      isActive: true
    });
    console.log(`✅ Admin created: ${adminUser.email} / Admin@123\n`);

    // 2. Create Hospital
    console.log('🏥 Creating hospital...');
    const hospital = await Hospital.create({
      name: 'City General Hospital',
      address: '123 Medical District, Colombo',
      phone: '+94112345678',
      email: 'info@cityhospital.lk',
      type: 'Government',
      specialities: ['Emergency', 'Cardiology', 'Orthopedics', 'Pediatrics', 'General Medicine'],
      facilities: ['ICU', 'Emergency', 'Laboratory', 'Radiology'],
      operatingHours: {
        weekday: { open: '08:00', close: '18:00' },
        weekend: { open: '08:00', close: '14:00' }
      }
    });
    console.log(`✅ Hospital created: ${hospital.name}\n`);

    // 3. Create Departments
    console.log('🏢 Creating departments...');
    const departmentNames = [
      'Emergency',
      'Cardiology',
      'Orthopedics',
      'Pediatrics',
      'General Medicine',
      'Neurology'
    ];

    const departments = [];
    for (const deptName of departmentNames) {
      const dept = await Department.create({
        name: deptName,
        slug: deptName.toLowerCase().replace(/\s+/g, '-'),
        hospitalId: hospital._id,
        services: []
      });
      departments.push(dept);
      console.log(`  ✓ ${deptName}`);
    }
    console.log(`✅ ${departments.length} departments created\n`);

    // 4. Create Doctors
    console.log('👨‍⚕️ Creating doctors...');
    const doctors = [];
    const doctorData = [
      { name: 'Dr. Nimal Silva', dept: 'Emergency', spec: 'Emergency Medicine' },
      { name: 'Dr. Priya Fernando', dept: 'Cardiology', spec: 'Cardiology' },
      { name: 'Dr. Kamal Perera', dept: 'Orthopedics', spec: 'Orthopedic Surgery' },
      { name: 'Dr. Amara Wijesinghe', dept: 'Pediatrics', spec: 'Pediatrics' },
      { name: 'Dr. Ravi Kumar', dept: 'General Medicine', spec: 'General Medicine' },
      { name: 'Dr. Saman Jayawardena', dept: 'Neurology', spec: 'Neurology' }
    ];

    for (const doc of doctorData) {
      const userDoc = await User.create({
        name: doc.name,
        email: `${doc.name.toLowerCase().replace(/\s+/g, '.')}@hospital.com`,
        passwordHash: await bcrypt.hash('Doctor@123', 10),
        role: 'doctor'
      });

      const dept = departments.find(d => d.name === doc.dept);
      const doctor = await Doctor.create({
        userId: userDoc._id,
        name: doc.name,
        specialization: doc.spec,
        departmentId: dept._id,
        hospitalId: hospital._id,
        contactInfo: {
          phone: `+9471${Math.floor(1000000 + Math.random() * 9000000)}`,
          email: userDoc.email
        },
        rating: Math.random() * 1 + 4, // 4.0 to 5.0
        reviewCount: Math.floor(Math.random() * 200)
      });
      doctors.push(doctor);
      console.log(`  ✓ ${doc.name} - ${doc.spec}`);
    }
    console.log(`✅ ${doctors.length} doctors created\n`);

    // 5. Create Staff
    console.log('👥 Creating staff members...');
    const staffMembers = [];
    for (let i = 0; i < 20; i++) {
      const userStaff = await User.create({
        name: `Staff Member ${i + 1}`,
        email: `staff${i + 1}@hospital.com`,
        passwordHash: await bcrypt.hash('Staff@123', 10),
        role: 'staff'
      });

      const randomDept = departments[Math.floor(Math.random() * departments.length)];
      const staff = await Staff.create({
        userId: userStaff._id,
        staffId: `STF${String(i + 1).padStart(3, '0')}`,
        department: randomDept.name,
        role: ['nurse', 'receptionist'][Math.floor(Math.random() * 2)]
      });
      staffMembers.push(staff);
    }
    console.log(`✅ ${staffMembers.length} staff members created\n`);

    // 6. Create Patients
    console.log('🧑‍⚕️ Creating patients...');
    const patients = [];
    const firstNames = ['Anil', 'Bandula', 'Chaminda', 'Dinesh', 'Eranga', 'Fathima', 'Gihan', 'Harini', 'Ishara', 'Janaki'];
    const lastNames = ['Silva', 'Fernando', 'Perera', 'Wijesinghe', 'Kumar', 'Jayawardena', 'Dissanayake', 'Rajapakse', 'Mendis', 'Gunasekara'];

    for (let i = 0; i < 50; i++) {
      const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
      const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];
      
      const userPatient = await User.create({
        name: `${firstName} ${lastName}`,
        email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}${i}@example.com`,
        passwordHash: await bcrypt.hash('Patient@123', 10),
        role: 'patient'
      });

      const patient = await Patient.create({
        userId: userPatient._id,
        mrn: `MRN${Date.now()}${i}`,
        firstName,
        lastName,
        dob: new Date(1950 + Math.floor(Math.random() * 50), Math.floor(Math.random() * 12), Math.floor(Math.random() * 28)),
        gender: ['Male', 'Female'][Math.floor(Math.random() * 2)],
        bloodType: ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'][Math.floor(Math.random() * 8)],
        contactInfo: {
          phone: `+9477${Math.floor(1000000 + Math.random() * 9000000)}`,
          email: userPatient.email,
          address: `${i + 1} Main Street, Colombo`
        },
        allergies: []
      });
      patients.push(patient);
    }
    console.log(`✅ ${patients.length} patients created\n`);

    // 7. Create Visits with realistic patterns
    console.log('📊 Creating visits data (this may take a moment)...');
    const visits = [];
    const checkIns = [];
    const appointments = [];

    // Generate visits for the past 90 days
    // More visits on weekdays, peak hours between 10 AM - 3 PM
    const totalVisits = 1500; // ~16-17 visits per day average

    for (let i = 0; i < totalVisits; i++) {
      const visitDate = getRandomDate(90);
      const randomPatient = patients[Math.floor(Math.random() * patients.length)];
      const randomDoctor = doctors[Math.floor(Math.random() * doctors.length)];
      const randomDept = departments[Math.floor(Math.random() * departments.length)];

      // Create appointment first
      const appointment = await Appointment.create({
        patientId: randomPatient._id,
        doctorId: randomDoctor._id,
        hospitalId: hospital._id,
        departmentId: randomDept._id,
        date: visitDate.toISOString().split('T')[0],
        time: getRandomHour(),
        status: 'Completed',
        reason: 'Regular checkup'
      });
      appointments.push(appointment);

      // Create check-in
      const checkInTime = new Date(visitDate);
      checkInTime.setHours(parseInt(appointment.time.split(':')[0]));
      
      const checkIn = await CheckIn.create({
        patientId: randomPatient._id,
        appointmentId: appointment._id,
        checkInTime: checkInTime,
        status: 'Completed',
        kioskLocation: 'Main Lobby',
        ticketNumber: `T${Date.now()}${i}`
      });
      checkIns.push(checkIn);

      // Create visit with wait time
      const waitSeconds = getRandomWaitTime();
      const doctorStartTime = new Date(checkInTime.getTime() + waitSeconds * 1000);

      const visit = await Visit.create({
        patientId: randomPatient._id,
        doctorId: randomDoctor._id,
        department: randomDept.name,
        departmentId: randomDept._id,
        hospitalId: hospital._id,
        reason: 'Regular checkup',
        timestamp: checkInTime,
        triageLevel: Math.floor(Math.random() * 5) + 1,
        notes: 'Patient checked in via kiosk',
        checkInTime: checkInTime,
        doctorStartTime: doctorStartTime,
        waitTimeSeconds: waitSeconds
      });
      visits.push(visit);

      // Progress indicator
      if ((i + 1) % 100 === 0) {
        console.log(`  📈 Progress: ${i + 1}/${totalVisits} visits created...`);
      }
    }
    console.log(`✅ ${visits.length} visits created`);
    console.log(`✅ ${checkIns.length} check-ins created`);
    console.log(`✅ ${appointments.length} appointments created\n`);

    // 8. Create Staff Schedules
    console.log('📅 Creating staff schedules...');
    const schedules = [];

    // Create a draft schedule for next month
    const nextMonth = new Date();
    nextMonth.setMonth(nextMonth.getMonth() + 1);
    const nextMonthStart = new Date(nextMonth.getFullYear(), nextMonth.getMonth(), 1);
    const nextMonthEnd = new Date(nextMonth.getFullYear(), nextMonth.getMonth() + 1, 0);

    const draftSchedule = await StaffSchedule.create({
      hospitalId: hospital._id,
      tz: 'Asia/Colombo',
      dateRange: {
        from: nextMonthStart.toISOString().split('T')[0],
        to: nextMonthEnd.toISOString().split('T')[0]
      },
      status: 'draft',
      allocations: [
        {
          departmentId: departments[0]._id, // Emergency
          date: nextMonthStart.toISOString().split('T')[0],
          hour: '08:00',
          requiredCount: 5,
          staffIds: [staffMembers[0]._id, staffMembers[1]._id, staffMembers[2]._id],
          notes: 'Morning shift - Emergency Department'
        },
        {
          departmentId: departments[0]._id, // Emergency
          date: nextMonthStart.toISOString().split('T')[0],
          hour: '14:00',
          requiredCount: 4,
          staffIds: [staffMembers[3]._id, staffMembers[4]._id],
          notes: 'Afternoon shift - Peak hours'
        },
        {
          departmentId: departments[1]._id, // Cardiology
          date: nextMonthStart.toISOString().split('T')[0],
          hour: '09:00',
          requiredCount: 3,
          staffIds: [staffMembers[5]._id, staffMembers[6]._id],
          notes: 'Morning consultations'
        }
      ],
      createdBy: adminUser._id
    });
    schedules.push(draftSchedule);

    // Create a published schedule for current month
    const currentMonthStart = new Date(new Date().getFullYear(), new Date().getMonth(), 1);
    const currentMonthEnd = new Date(new Date().getFullYear(), new Date().getMonth() + 1, 0);

    const publishedSchedule = await StaffSchedule.create({
      hospitalId: hospital._id,
      tz: 'Asia/Colombo',
      dateRange: {
        from: currentMonthStart.toISOString().split('T')[0],
        to: currentMonthEnd.toISOString().split('T')[0]
      },
      status: 'published',
      allocations: [
        {
          departmentId: departments[0]._id,
          date: currentMonthStart.toISOString().split('T')[0],
          hour: '08:00',
          requiredCount: 4,
          staffIds: [staffMembers[0]._id, staffMembers[1]._id, staffMembers[2]._id, staffMembers[3]._id],
          notes: 'Current month - Emergency morning shift'
        },
        {
          departmentId: departments[1]._id,
          date: currentMonthStart.toISOString().split('T')[0],
          hour: '10:00',
          requiredCount: 3,
          staffIds: [staffMembers[7]._id, staffMembers[8]._id, staffMembers[9]._id],
          notes: 'Cardiology consultation hours'
        },
        {
          departmentId: departments[2]._id,
          date: currentMonthStart.toISOString().split('T')[0],
          hour: '14:00',
          requiredCount: 2,
          staffIds: [staffMembers[10]._id, staffMembers[11]._id],
          notes: 'Orthopedics afternoon clinic'
        }
      ],
      publishedAt: new Date(),
      publishedBy: adminUser._id,
      createdBy: adminUser._id
    });
    schedules.push(publishedSchedule);

    // Create another schedule for testing updates
    const testSchedule = await StaffSchedule.create({
      hospitalId: hospital._id,
      tz: 'Asia/Colombo',
      dateRange: {
        from: '2025-02-01',
        to: '2025-02-28'
      },
      status: 'draft',
      allocations: [
        {
          departmentId: departments[3]._id, // Pediatrics
          date: '2025-02-01',
          hour: '09:00',
          requiredCount: 3,
          staffIds: [staffMembers[12]._id, staffMembers[13]._id],
          notes: 'Pediatrics morning shift'
        }
      ],
      createdBy: adminUser._id
    });
    schedules.push(testSchedule);

    console.log(`✅ ${schedules.length} staff schedules created\n`);

    // Summary
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log('✨ DATABASE SEEDING COMPLETED SUCCESSFULLY!');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');

    console.log('📊 DATA SUMMARY:');
    console.log(`  • Hospital: ${hospital.name}`);
    console.log(`  • Departments: ${departments.length}`);
    console.log(`  • Doctors: ${doctors.length}`);
    console.log(`  • Staff: ${staffMembers.length}`);
    console.log(`  • Patients: ${patients.length}`);
    console.log(`  • Visits: ${visits.length}`);
    console.log(`  • Check-ins: ${checkIns.length}`);
    console.log(`  • Appointments: ${appointments.length}`);
    console.log(`  • Staff Schedules: ${schedules.length}\n`);

    console.log('🔐 ADMIN CREDENTIALS:');
    console.log(`  Email: admin@hospital.com`);
    console.log(`  Password: Admin@123\n`);

    console.log('🧪 SAMPLE API TESTS:');
    console.log(`  Hospital ID: ${hospital._id}`);
    console.log(`  Department IDs: ${departments.slice(0, 3).map(d => d._id).join(', ')}\n`);

    console.log('📝 EXAMPLE API CALLS:');
    console.log('  1. Login as Admin:');
    console.log('     POST /api/auth/login');
    console.log('     Body: { "email": "admin@hospital.com", "password": "Admin@123" }\n');

    console.log('  2. Get Overview Report:');
    console.log(`     GET /api/reports/overview?hospitalId=${hospital._id}&from=2024-10-01&to=2025-01-31&aggregate=daily\n`);

    console.log('  3. Get Visits Over Time:');
    console.log(`     GET /api/reports/visits-over-time?hospitalId=${hospital._id}&from=2024-10-01&to=2025-01-31&aggregate=weekly\n`);

    console.log('  4. Get Top Departments:');
    console.log(`     GET /api/reports/top-departments?hospitalId=${hospital._id}&from=2024-10-01&to=2025-01-31&topLimit=5\n`);

    console.log('  5. Export CSV:');
    console.log(`     GET /api/reports/export.csv?hospitalId=${hospital._id}&from=2024-10-01&to=2025-01-31\n`);

    console.log('  6. Get Staffing Suggestions:');
    console.log(`     POST /api/schedules/suggestions`);
    console.log(`     Body: { "hospitalId": "${hospital._id}", "from": "2024-10-01", "to": "2025-01-31" }\n`);

    console.log('  7. List Staff Schedules:');
    console.log(`     GET /api/schedules/staff-allocations?hospitalId=${hospital._id}\n`);

    console.log('  8. Get Schedule by ID:');
    console.log(`     GET /api/schedules/staff-allocations/${draftSchedule._id}\n`);

    console.log('  9. Publish Schedule:');
    console.log(`     POST /api/schedules/staff-allocations/${draftSchedule._id}/publish\n`);

    console.log('💡 SCHEDULE IDs FOR TESTING:');
    console.log(`  • Draft Schedule ID: ${draftSchedule._id}`);
    console.log(`  • Published Schedule ID: ${publishedSchedule._id}`);
    console.log(`  • Test Schedule ID: ${testSchedule._id}\n`);

    console.log('👥 SAMPLE STAFF IDs:');
    console.log(`  • ${staffMembers.slice(0, 5).map((s, i) => `Staff ${i + 1}: ${s._id}`).join('\n  • ')}\n`);

    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');

  } catch (error) {
    console.error('❌ Error seeding database:', error);
    throw error;
  }
};

// Main execution
const main = async () => {
  try {
    await connectDB();
    await seedData();
    console.log('🎉 All done! Database is ready for testing.\n');
    process.exit(0);
  } catch (error) {
    console.error('❌ Fatal error:', error);
    process.exit(1);
  }
};

// Run the script
main();

