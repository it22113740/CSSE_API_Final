# 📦 Sample Data for Testing

Complete sample data for testing all endpoints.

## 🏥 Hospitals

### Hospital 1: City General Hospital
```json
{
  "name": "City General Hospital",
  "address": "123 Medical Center Drive, New York, NY 10001",
  "phone": "+1-555-0100",
  "type": "Government",
  "distance": 2.5,
  "specialities": [
    "Cardiology",
    "Neurology",
    "Orthopedics",
    "Emergency Medicine",
    "Pediatrics"
  ]
}
```

### Hospital 2: St. Mary's Medical Center
```json
{
  "name": "St. Mary's Medical Center",
  "address": "456 Healthcare Boulevard, Los Angeles, CA 90001",
  "phone": "+1-555-0200",
  "type": "Private",
  "distance": 5.3,
  "specialities": [
    "Oncology",
    "Cardiology",
    "Surgery",
    "Radiology"
  ]
}
```

---

## 🏢 Departments

### Cardiology Department
```json
{
  "name": "Cardiology",
  "slug": "cardiology",
  "hospitalId": "HOSPITAL_ID_HERE"
}
```

### Emergency Department
```json
{
  "name": "Emergency Medicine",
  "slug": "emergency",
  "hospitalId": "HOSPITAL_ID_HERE"
}
```

### Pediatrics
```json
{
  "name": "Pediatrics",
  "slug": "pediatrics",
  "hospitalId": "HOSPITAL_ID_HERE"
}
```

---

## 👨‍⚕️ Doctors

### Dr. Sarah Johnson - Cardiologist
```json
{
  "userId": "USER_ID_HERE",
  "name": "Dr. Sarah Johnson",
  "specialization": "Cardiology",
  "departmentId": "DEPARTMENT_ID_HERE",
  "hospitalId": "HOSPITAL_ID_HERE",
  "profileImage": "https://example.com/doctor1.jpg",
  "contactInfo": {
    "phone": "+1-555-0101",
    "email": "sarah.johnson@hospital.com"
  },
  "bio": "Board-certified cardiologist with 15 years of experience in interventional cardiology. Specializes in heart disease prevention and treatment."
}
```

### Dr. Michael Chen - Neurologist
```json
{
  "userId": "USER_ID_HERE",
  "name": "Dr. Michael Chen",
  "specialization": "Neurology",
  "departmentId": "DEPARTMENT_ID_HERE",
  "hospitalId": "HOSPITAL_ID_HERE",
  "contactInfo": {
    "phone": "+1-555-0102",
    "email": "michael.chen@hospital.com"
  },
  "bio": "Neurologist specializing in stroke treatment and epilepsy management. 20+ years of clinical experience."
}
```

### Dr. Emily Rodriguez - Pediatrician
```json
{
  "userId": "USER_ID_HERE",
  "name": "Dr. Emily Rodriguez",
  "specialization": "Pediatrics",
  "departmentId": "DEPARTMENT_ID_HERE",
  "hospitalId": "HOSPITAL_ID_HERE",
  "contactInfo": {
    "phone": "+1-555-0103",
    "email": "emily.rodriguez@hospital.com"
  },
  "bio": "Pediatrician dedicated to child health and development. Special interest in childhood nutrition and preventive care."
}
```

---

## 👥 Patients

### Patient 1: John Doe
```json
{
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
  "medicalHistory": "No significant past medical history. Occasional seasonal allergies. Father has history of hypertension.",
  "cardNumber": "DHC001234"
}
```

### Patient 2: Jane Smith
```json
{
  "firstName": "Jane",
  "lastName": "Smith",
  "dob": "1985-08-22",
  "gender": "Female",
  "contactInfo": {
    "phone": "+1-555-5678",
    "email": "jane.smith@example.com",
    "address": "789 Pine Avenue, Suite 5, Los Angeles, CA 90001"
  },
  "allergies": ["Aspirin", "Latex"],
  "bloodType": "A+",
  "medicalHistory": "Type 2 Diabetes (controlled with Metformin). Previous appendectomy in 2010.",
  "cardNumber": "DHC002345"
}
```

### Patient 3: Robert Williams
```json
{
  "firstName": "Robert",
  "lastName": "Williams",
  "dob": "1975-12-03",
  "gender": "Male",
  "contactInfo": {
    "phone": "+1-555-9876",
    "email": "robert.williams@example.com",
    "address": "321 Elm Road, Chicago, IL 60601"
  },
  "allergies": [],
  "bloodType": "B-",
  "medicalHistory": "Hypertension diagnosed 2018. Currently on Lisinopril 10mg. Former smoker (quit 2020).",
  "cardNumber": "DHC003456"
}
```

---

## 📅 Appointments

### Appointment 1: Routine Checkup
```json
{
  "patientId": "PATIENT_ID",
  "doctorId": "DOCTOR_ID",
  "hospitalId": "HOSPITAL_ID",
  "departmentId": "DEPARTMENT_ID",
  "date": "2024-01-25",
  "time": "10:00 AM",
  "reason": "Annual cardiovascular checkup",
  "notes": "Patient experiencing occasional chest discomfort during exercise. Wants to discuss preventive measures.",
  "hasInsurance": true,
  "paymentMethod": "card"
}
```

### Appointment 2: Follow-up
```json
{
  "patientId": "PATIENT_ID",
  "doctorId": "DOCTOR_ID",
  "hospitalId": "HOSPITAL_ID",
  "departmentId": "DEPARTMENT_ID",
  "date": "2024-01-26",
  "time": "02:00 PM",
  "reason": "Follow-up visit for diabetes management",
  "notes": "Review recent blood sugar readings and adjust medication if needed.",
  "hasInsurance": true,
  "paymentMethod": "paypal"
}
```

### Appointment 3: Consultation
```json
{
  "patientId": "PATIENT_ID",
  "doctorId": "DOCTOR_ID",
  "hospitalId": "HOSPITAL_ID",
  "departmentId": "DEPARTMENT_ID",
  "date": "2024-01-27",
  "time": "11:00 AM",
  "reason": "New patient consultation",
  "notes": "First visit. Patient referred by primary care physician for specialist evaluation.",
  "hasInsurance": false,
  "paymentMethod": "pay_on_site"
}
```

---

## 🏥 Medical Records

### Diagnosis Record
```json
{
  "patientId": "PATIENT_ID",
  "doctorId": "DOCTOR_ID",
  "recordType": "diagnosis",
  "description": "Hypertension (Stage 1) - Blood Pressure: 138/88 mmHg. Recommended lifestyle modifications including reduced sodium intake, regular exercise, and stress management. Prescribed Lisinopril 10mg daily. Follow-up in 3 months.",
  "status": "Active",
  "date": "2024-01-25T10:30:00Z"
}
```

### Procedure Record
```json
{
  "patientId": "PATIENT_ID",
  "doctorId": "DOCTOR_ID",
  "recordType": "procedure",
  "description": "Electrocardiogram (ECG) performed. Normal sinus rhythm observed. No signs of arrhythmia or ischemia. Heart rate: 72 bpm.",
  "status": "Completed",
  "date": "2024-01-25T10:45:00Z"
}
```

### Allergy Record
```json
{
  "patientId": "PATIENT_ID",
  "doctorId": "DOCTOR_ID",
  "recordType": "allergy",
  "description": "Confirmed allergy to Penicillin. Patient reports rash and difficulty breathing when exposed. Marked as high severity. All prescriptions will avoid penicillin-based antibiotics.",
  "status": "Active",
  "date": "2024-01-25T11:00:00Z"
}
```

---

## 🔬 Lab Results

### Complete Blood Count
```json
{
  "patientId": "PATIENT_ID",
  "doctorId": "DOCTOR_ID",
  "test": "Complete Blood Count (CBC)",
  "result": "WBC: 7.5 K/uL, RBC: 4.8 M/uL, Hemoglobin: 14.2 g/dL, Hematocrit: 42%, Platelets: 250 K/uL",
  "referenceRange": "WBC: 4.5-11.0 K/uL, RBC: 4.5-5.5 M/uL, Hemoglobin: 13.5-17.5 g/dL",
  "date": "2024-01-25T11:00:00Z",
  "status": "Normal",
  "orderedBy": "DOCTOR_ID"
}
```

### Lipid Panel
```json
{
  "patientId": "PATIENT_ID",
  "doctorId": "DOCTOR_ID",
  "test": "Lipid Panel",
  "result": "Total Cholesterol: 210 mg/dL, LDL: 135 mg/dL, HDL: 45 mg/dL, Triglycerides: 150 mg/dL",
  "referenceRange": "Total Cholesterol: <200 mg/dL, LDL: <100 mg/dL, HDL: >40 mg/dL, Triglycerides: <150 mg/dL",
  "date": "2024-01-25T11:15:00Z",
  "status": "High",
  "orderedBy": "DOCTOR_ID"
}
```

### Blood Glucose
```json
{
  "patientId": "PATIENT_ID",
  "doctorId": "DOCTOR_ID",
  "test": "Fasting Blood Glucose",
  "result": "105 mg/dL",
  "referenceRange": "70-100 mg/dL (fasting)",
  "date": "2024-01-25T09:00:00Z",
  "status": "High",
  "orderedBy": "DOCTOR_ID"
}
```

---

## 💊 Medications

### Medication 1: Blood Pressure
```json
{
  "patientId": "PATIENT_ID",
  "name": "Lisinopril",
  "dosage": "10mg",
  "frequency": "Once daily in the morning",
  "status": "Active",
  "prescribedBy": "DOCTOR_ID",
  "startDate": "2024-01-25T00:00:00Z",
  "endDate": "2024-04-25T00:00:00Z"
}
```

### Medication 2: Cholesterol
```json
{
  "patientId": "PATIENT_ID",
  "name": "Atorvastatin",
  "dosage": "20mg",
  "frequency": "Once daily at bedtime",
  "status": "Active",
  "prescribedBy": "DOCTOR_ID",
  "startDate": "2024-01-25T00:00:00Z",
  "endDate": "2024-07-25T00:00:00Z"
}
```

### Medication 3: Diabetes
```json
{
  "patientId": "PATIENT_ID",
  "name": "Metformin",
  "dosage": "500mg",
  "frequency": "Twice daily with meals",
  "status": "Active",
  "prescribedBy": "DOCTOR_ID",
  "startDate": "2024-01-01T00:00:00Z"
}
```

---

## 🏥 Visits

### Emergency Visit
```json
{
  "patientId": "PATIENT_ID",
  "doctorId": "DOCTOR_ID",
  "department": "Emergency",
  "reason": "Chest pain and difficulty breathing",
  "triageLevel": 2,
  "timestamp": "2024-01-24T22:30:00Z",
  "notes": "Patient presented with acute chest pain. ECG performed - no signs of MI. Diagnosed with costochondritis. Discharged with pain management instructions."
}
```

### Routine Visit
```json
{
  "patientId": "PATIENT_ID",
  "doctorId": "DOCTOR_ID",
  "department": "Cardiology",
  "reason": "Regular follow-up appointment",
  "triageLevel": 5,
  "timestamp": "2024-01-25T10:00:00Z",
  "notes": "Routine checkup. Patient doing well on current medication regimen. Blood pressure stable. Continue current treatment plan."
}
```

---

## 📸 Imaging

### X-Ray Record
```json
{
  "patientId": "PATIENT_ID",
  "type": "Chest X-ray",
  "date": "2024-01-25T11:30:00Z",
  "findings": "No acute cardiopulmonary abnormality. Heart size normal. Lung fields clear bilaterally. No pleural effusion or pneumothorax.",
  "status": "Final",
  "imagingCenter": "Radiology Department - Main Building"
}
```

### MRI Record
```json
{
  "patientId": "PATIENT_ID",
  "type": "MRI Brain",
  "date": "2024-01-25T14:00:00Z",
  "findings": "No acute intracranial abnormality. No evidence of mass, hemorrhage, or infarction. White matter appears normal for patient's age.",
  "status": "Final",
  "imagingCenter": "Advanced Imaging Center"
}
```

---

## ⭐ Feedback

### Excellent Feedback
```json
{
  "appointmentId": "APPOINTMENT_ID",
  "patientId": "PATIENT_ID",
  "doctorId": "DOCTOR_ID",
  "rating": 5,
  "comment": "Excellent care! Dr. Johnson was very thorough, took time to explain everything clearly, and answered all my questions. The staff was professional and friendly. Highly recommend!"
}
```

### Good Feedback
```json
{
  "appointmentId": "APPOINTMENT_ID",
  "patientId": "PATIENT_ID",
  "doctorId": "DOCTOR_ID",
  "rating": 4,
  "comment": "Good experience overall. Doctor was knowledgeable and helpful. Only minor wait time before appointment."
}
```

---

## 🏥 Insurance

### Insurance Record
```json
{
  "patientId": "PATIENT_ID",
  "provider": "Blue Cross Blue Shield",
  "policyNumber": "BCBS123456789",
  "coverageDetails": "Full coverage for inpatient and outpatient services. $30 copay for specialist visits. $500 annual deductible.",
  "validUntil": "2025-12-31"
}
```

---

## 💳 Payments

### Card Payment
```json
{
  "appointmentId": "APPOINTMENT_ID",
  "patientId": "PATIENT_ID",
  "amount": 150.00,
  "method": "card"
}
```

### PayPal Payment
```json
{
  "appointmentId": "APPOINTMENT_ID",
  "patientId": "PATIENT_ID",
  "amount": 200.00,
  "method": "paypal"
}
```

---

## 📬 Notifications

### Appointment Notification
```json
{
  "userId": "USER_ID",
  "message": "Your appointment with Dr. Sarah Johnson is scheduled for tomorrow, January 25th at 10:00 AM. Please arrive 15 minutes early for check-in.",
  "type": "appointment",
  "isRead": false
}
```

### Lab Results Notification
```json
{
  "userId": "USER_ID",
  "message": "Your lab results for Lipid Panel are now available. Please log in to view your results.",
  "type": "lab",
  "isRead": false
}
```

---

## 💬 Messages

### Patient to Doctor
```json
{
  "doctorId": "DOCTOR_ID",
  "patientId": "PATIENT_ID",
  "sender": "patient",
  "receiver": "doctor",
  "content": "Hello Dr. Johnson, I have a question about the medication dosage you prescribed. Should I take it before or after meals?"
}
```

### Doctor to Patient
```json
{
  "doctorId": "DOCTOR_ID",
  "patientId": "PATIENT_ID",
  "sender": "doctor",
  "receiver": "patient",
  "content": "Hi John, please take the Lisinopril in the morning, preferably at the same time each day. It can be taken with or without food. Let me know if you have any side effects."
}
```

---

## 🖥️ Kiosk

### Scan Patient
```json
{
  "cardNumber": "DHC001234"
}
```

Or:
```json
{
  "mrn": "MRN1705324800000"
}
```

Or:
```json
{
  "patientId": "PATIENT_ID"
}
```

### Emergency Access Log
```json
{
  "reason": "Patient emergency - immediate access required for unconscious patient",
  "supervisorId": "SUPERVISOR_STAFF_ID",
  "staffId": "STAFF_ID",
  "patientId": "PATIENT_ID"
}
```

---

## 👥 Staff

### Nurse
```json
{
  "name": "Jennifer Martinez",
  "email": "jennifer.martinez@hospital.com",
  "password": "Nurse@123",
  "staffId": "STF001",
  "department": "Emergency",
  "role": "nurse"
}
```

### Receptionist
```json
{
  "name": "Michael Brown",
  "email": "michael.brown@hospital.com",
  "password": "Staff@123",
  "staffId": "STF002",
  "department": "Front Desk",
  "role": "receptionist"
}
```

---

## 📝 Registration Wizard

### Complete Registration Flow

**Step 1: Start**
```json
{}
```

**Step 2: Personal Info**
```json
{
  "registrationId": "FROM_STEP_1",
  "firstName": "Alice",
  "lastName": "Williams",
  "dob": "1992-07-10",
  "gender": "Female",
  "phone": "+1-555-4321",
  "address": "987 Maple Drive, Boston, MA 02101"
}
```

**Step 3: Document**
```json
{
  "registrationId": "FROM_STEP_1",
  "idType": "Driver License",
  "idNumber": "DL987654321"
}
```

**Step 4: Medical Info**
```json
{
  "registrationId": "FROM_STEP_1",
  "allergies": ["Ibuprofen"],
  "bloodType": "AB+",
  "history": "Asthma (mild, controlled with inhaler). No surgical history.",
  "currentMedications": ["Albuterol inhaler as needed"]
}
```

**Step 5: Communication**
```json
{
  "registrationId": "FROM_STEP_1",
  "emailNotifications": true,
  "smsNotifications": true,
  "appointmentReminders": true,
  "labResultsNotifications": true
}
```

**Step 6: Credentials**
```json
{
  "registrationId": "FROM_STEP_1",
  "email": "alice.williams@example.com",
  "password": "SecurePass@123"
}
```

**Step 7: Complete**
```json
{
  "registrationId": "FROM_STEP_1"
}
```

---

## 🎯 Time Slots

### Create Multiple Slots
```json
{
  "doctorId": "DOCTOR_ID",
  "date": "2024-01-25",
  "timeSlots": [
    "08:00 AM",
    "09:00 AM",
    "10:00 AM",
    "11:00 AM",
    "12:00 PM",
    "02:00 PM",
    "03:00 PM",
    "04:00 PM",
    "05:00 PM"
  ]
}
```

---

## 📊 Use These IDs for Testing

After creating resources, save their IDs:

```bash
# Save these in your terminal session or Postman environment

export ADMIN_TOKEN="your_admin_token_here"
export PATIENT_TOKEN="your_patient_token_here"
export DOCTOR_TOKEN="your_doctor_token_here"
export STAFF_TOKEN="your_staff_token_here"

export HOSPITAL_ID="hospital_id_here"
export DEPARTMENT_ID="department_id_here"
export DOCTOR_ID="doctor_id_here"
export PATIENT_ID="patient_id_here"
export APPOINTMENT_ID="appointment_id_here"
```

Then use them in curl commands:
```bash
curl -H "Authorization: Bearer $PATIENT_TOKEN" \
  http://localhost:5000/api/appointments/$APPOINTMENT_ID
```

---

## 🎉 Ready to Test!

Use this sample data with:
- Swagger UI (copy-paste into request bodies)
- Postman (save as collection variables)
- curl (save in shell scripts)

All data is realistic and ready to use!

