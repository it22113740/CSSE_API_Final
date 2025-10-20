#!/bin/bash

# Hospital Management API Testing Script
# This script tests all major endpoints sequentially

BASE_URL="http://localhost:5000/api"
HEALTH_URL="http://localhost:5000/health"

# Colors for output
GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Function to print section headers
print_header() {
    echo -e "\n${BLUE}================================${NC}"
    echo -e "${BLUE}$1${NC}"
    echo -e "${BLUE}================================${NC}"
}

# Function to print success
print_success() {
    echo -e "${GREEN}✓ $1${NC}"
}

# Function to print error
print_error() {
    echo -e "${RED}✗ $1${NC}"
}

# Function to print info
print_info() {
    echo -e "${YELLOW}ℹ $1${NC}"
}

# Check if jq is installed
if ! command -v jq &> /dev/null; then
    print_error "jq is not installed. Please install it first:"
    echo "  macOS: brew install jq"
    echo "  Ubuntu: sudo apt-get install jq"
    exit 1
fi

print_header "🧪 Hospital Management API Testing"

# 1. Health Check
print_header "1. Health Check"
HEALTH_RESPONSE=$(curl -s $HEALTH_URL)
if echo $HEALTH_RESPONSE | jq -e '.success == true' > /dev/null; then
    print_success "Server is running"
    echo $HEALTH_RESPONSE | jq '.'
else
    print_error "Server is not responding. Make sure it's running on port 5000"
    exit 1
fi

# 2. Register Admin
print_header "2. Register Admin User"
ADMIN_RESPONSE=$(curl -s -X POST $BASE_URL/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Admin User",
    "email": "admin-test@hospital.com",
    "password": "Admin@123",
    "role": "admin"
  }')

ADMIN_TOKEN=$(echo $ADMIN_RESPONSE | jq -r '.data.token')
ADMIN_ID=$(echo $ADMIN_RESPONSE | jq -r '.data.user.id')

if [ "$ADMIN_TOKEN" != "null" ] && [ "$ADMIN_TOKEN" != "" ]; then
    print_success "Admin registered successfully"
    print_info "Admin ID: $ADMIN_ID"
    print_info "Token: ${ADMIN_TOKEN:0:30}..."
else
    print_error "Admin registration failed"
    echo $ADMIN_RESPONSE | jq '.'
fi

# 3. Register Patient
print_header "3. Register Patient User"
PATIENT_RESPONSE=$(curl -s -X POST $BASE_URL/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test Patient",
    "email": "patient-test@example.com",
    "password": "Patient@123",
    "role": "patient"
  }')

PATIENT_TOKEN=$(echo $PATIENT_RESPONSE | jq -r '.data.token')
PATIENT_USER_ID=$(echo $PATIENT_RESPONSE | jq -r '.data.user.id')

if [ "$PATIENT_TOKEN" != "null" ] && [ "$PATIENT_TOKEN" != "" ]; then
    print_success "Patient user registered successfully"
    print_info "Patient User ID: $PATIENT_USER_ID"
else
    print_error "Patient registration failed"
    echo $PATIENT_RESPONSE | jq '.'
fi

# 4. Create Hospital
print_header "4. Create Hospital"
HOSPITAL_RESPONSE=$(curl -s -X POST $BASE_URL/hospitals \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $ADMIN_TOKEN" \
  -d '{
    "name": "Test City Hospital",
    "address": "123 Test Street, Test City, TC 12345",
    "phone": "+1-555-0100",
    "type": "Government",
    "specialities": ["Cardiology", "Neurology", "Pediatrics"]
  }')

HOSPITAL_ID=$(echo $HOSPITAL_RESPONSE | jq -r '.data.hospital.id // .data.hospital._id')

if [ "$HOSPITAL_ID" != "null" ] && [ "$HOSPITAL_ID" != "" ]; then
    print_success "Hospital created successfully"
    print_info "Hospital ID: $HOSPITAL_ID"
else
    print_error "Hospital creation failed"
    echo $HOSPITAL_RESPONSE | jq '.'
fi

# 5. Create Department
print_header "5. Create Department"
DEPT_RESPONSE=$(curl -s -X POST $BASE_URL/departments \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $ADMIN_TOKEN" \
  -d "{
    \"name\": \"Cardiology\",
    \"slug\": \"cardiology\",
    \"hospitalId\": \"$HOSPITAL_ID\"
  }")

DEPT_ID=$(echo $DEPT_RESPONSE | jq -r '.data.department.id // .data.department._id')

if [ "$DEPT_ID" != "null" ] && [ "$DEPT_ID" != "" ]; then
    print_success "Department created successfully"
    print_info "Department ID: $DEPT_ID"
else
    print_error "Department creation failed"
    echo $DEPT_RESPONSE | jq '.'
fi

# 6. Register Doctor User
print_header "6. Register Doctor User"
DOCTOR_USER_RESPONSE=$(curl -s -X POST $BASE_URL/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Dr. Test Doctor",
    "email": "doctor-test@hospital.com",
    "password": "Doctor@123",
    "role": "doctor"
  }')

DOCTOR_USER_ID=$(echo $DOCTOR_USER_RESPONSE | jq -r '.data.user.id')
DOCTOR_TOKEN=$(echo $DOCTOR_USER_RESPONSE | jq -r '.data.token')

if [ "$DOCTOR_USER_ID" != "null" ] && [ "$DOCTOR_USER_ID" != "" ]; then
    print_success "Doctor user registered successfully"
    print_info "Doctor User ID: $DOCTOR_USER_ID"
else
    print_error "Doctor user registration failed"
    echo $DOCTOR_USER_RESPONSE | jq '.'
fi

# 7. Create Doctor Profile
print_header "7. Create Doctor Profile"
DOCTOR_RESPONSE=$(curl -s -X POST $BASE_URL/doctors \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $ADMIN_TOKEN" \
  -d "{
    \"userId\": \"$DOCTOR_USER_ID\",
    \"name\": \"Dr. Test Doctor\",
    \"specialization\": \"Cardiology\",
    \"departmentId\": \"$DEPT_ID\",
    \"hospitalId\": \"$HOSPITAL_ID\",
    \"contactInfo\": {
      \"phone\": \"+1-555-0101\",
      \"email\": \"doctor-test@hospital.com\"
    },
    \"bio\": \"Test doctor for API testing\"
  }")

DOCTOR_ID=$(echo $DOCTOR_RESPONSE | jq -r '.data.doctor.id // .data.doctor._id')

if [ "$DOCTOR_ID" != "null" ] && [ "$DOCTOR_ID" != "" ]; then
    print_success "Doctor profile created successfully"
    print_info "Doctor ID: $DOCTOR_ID"
else
    print_error "Doctor profile creation failed"
    echo $DOCTOR_RESPONSE | jq '.'
fi

# 8. Create Time Slots
print_header "8. Create Time Slots"
TOMORROW=$(date -v+1d +%Y-%m-%d 2>/dev/null || date -d "+1 day" +%Y-%m-%d)
SLOT_RESPONSE=$(curl -s -X POST $BASE_URL/slots \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $ADMIN_TOKEN" \
  -d "{
    \"doctorId\": \"$DOCTOR_ID\",
    \"date\": \"$TOMORROW\",
    \"timeSlots\": [\"09:00 AM\", \"10:00 AM\", \"11:00 AM\", \"02:00 PM\", \"03:00 PM\"]
  }")

if echo $SLOT_RESPONSE | jq -e '.success == true' > /dev/null; then
    print_success "Time slots created successfully for $TOMORROW"
else
    print_error "Time slot creation failed"
    echo $SLOT_RESPONSE | jq '.'
fi

# 9. Create Patient Profile
print_header "9. Create Patient Profile"
PATIENT_PROFILE_RESPONSE=$(curl -s -X POST $BASE_URL/patients \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $PATIENT_TOKEN" \
  -d '{
    "firstName": "Test",
    "lastName": "Patient",
    "dob": "1990-01-15",
    "gender": "Male",
    "contactInfo": {
      "phone": "+1-555-1234",
      "email": "patient-test@example.com",
      "address": "456 Test Avenue, Test City, TC 12345"
    },
    "allergies": ["Penicillin"],
    "bloodType": "O+",
    "medicalHistory": "Test medical history",
    "cardNumber": "TEST001"
  }')

PATIENT_ID=$(echo $PATIENT_PROFILE_RESPONSE | jq -r '.data.patient.id // .data.patient._id')

if [ "$PATIENT_ID" != "null" ] && [ "$PATIENT_ID" != "" ]; then
    print_success "Patient profile created successfully"
    print_info "Patient ID: $PATIENT_ID"
else
    print_error "Patient profile creation failed"
    echo $PATIENT_PROFILE_RESPONSE | jq '.'
fi

# 10. Book Appointment
print_header "10. Book Appointment"
APPOINTMENT_RESPONSE=$(curl -s -X POST $BASE_URL/appointments \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $PATIENT_TOKEN" \
  -d "{
    \"patientId\": \"$PATIENT_ID\",
    \"doctorId\": \"$DOCTOR_ID\",
    \"hospitalId\": \"$HOSPITAL_ID\",
    \"departmentId\": \"$DEPT_ID\",
    \"date\": \"$TOMORROW\",
    \"time\": \"10:00 AM\",
    \"reason\": \"Test appointment\",
    \"notes\": \"This is a test appointment\",
    \"hasInsurance\": true,
    \"paymentMethod\": \"card\"
  }")

APPOINTMENT_ID=$(echo $APPOINTMENT_RESPONSE | jq -r '.data.appointment.id // .data.appointment._id')

if [ "$APPOINTMENT_ID" != "null" ] && [ "$APPOINTMENT_ID" != "" ]; then
    print_success "Appointment booked successfully"
    print_info "Appointment ID: $APPOINTMENT_ID"
    print_info "Date: $TOMORROW at 10:00 AM"
else
    print_error "Appointment booking failed"
    echo $APPOINTMENT_RESPONSE | jq '.'
fi

# 11. Get Appointments
print_header "11. Get Patient Appointments"
GET_APPT_RESPONSE=$(curl -s -H "Authorization: Bearer $PATIENT_TOKEN" \
  "$BASE_URL/appointments?patientId=$PATIENT_ID")

APPT_COUNT=$(echo $GET_APPT_RESPONSE | jq -r '.data.appointments | length')

if [ "$APPT_COUNT" != "null" ]; then
    print_success "Retrieved $APPT_COUNT appointment(s)"
else
    print_error "Failed to retrieve appointments"
    echo $GET_APPT_RESPONSE | jq '.'
fi

# 12. Get Available Slots
print_header "12. Get Available Slots"
AVAILABLE_SLOTS=$(curl -s "$BASE_URL/slots?doctorId=$DOCTOR_ID&date=$TOMORROW")

SLOT_COUNT=$(echo $AVAILABLE_SLOTS | jq -r '.data.availableSlots | length')

if [ "$SLOT_COUNT" != "null" ]; then
    print_success "Retrieved $SLOT_COUNT available slot(s)"
else
    print_error "Failed to retrieve slots"
    echo $AVAILABLE_SLOTS | jq '.'
fi

# 13. Get Hospitals
print_header "13. Get Hospitals List"
HOSPITALS_RESPONSE=$(curl -s $BASE_URL/hospitals)

HOSPITAL_COUNT=$(echo $HOSPITALS_RESPONSE | jq -r '.data.hospitals | length')

if [ "$HOSPITAL_COUNT" != "null" ]; then
    print_success "Retrieved $HOSPITAL_COUNT hospital(s)"
else
    print_error "Failed to retrieve hospitals"
    echo $HOSPITALS_RESPONSE | jq '.'
fi

# 14. Get Doctors
print_header "14. Get Doctors List"
DOCTORS_RESPONSE=$(curl -s $BASE_URL/doctors)

DOCTOR_COUNT=$(echo $DOCTORS_RESPONSE | jq -r '.data.doctors | length')

if [ "$DOCTOR_COUNT" != "null" ]; then
    print_success "Retrieved $DOCTOR_COUNT doctor(s)"
else
    print_error "Failed to retrieve doctors"
    echo $DOCTORS_RESPONSE | jq '.'
fi

# Summary
print_header "📊 Test Summary"
echo -e "\n${GREEN}✓ Created Resources:${NC}"
echo "  Admin User ID: $ADMIN_ID"
echo "  Patient User ID: $PATIENT_USER_ID"
echo "  Doctor User ID: $DOCTOR_USER_ID"
echo "  Hospital ID: $HOSPITAL_ID"
echo "  Department ID: $DEPT_ID"
echo "  Doctor Profile ID: $DOCTOR_ID"
echo "  Patient Profile ID: $PATIENT_ID"
echo "  Appointment ID: $APPOINTMENT_ID"

echo -e "\n${GREEN}✓ Tokens (save these for manual testing):${NC}"
echo "  Admin Token: $ADMIN_TOKEN"
echo "  Patient Token: $PATIENT_TOKEN"
echo "  Doctor Token: $DOCTOR_TOKEN"

echo -e "\n${YELLOW}📝 To use these tokens in curl:${NC}"
echo "  curl -H \"Authorization: Bearer \$PATIENT_TOKEN\" http://localhost:5000/api/appointments"

echo -e "\n${BLUE}🎉 Testing Complete!${NC}"
echo -e "Check Swagger UI at: ${YELLOW}http://localhost:5000/api-docs${NC}\n"

