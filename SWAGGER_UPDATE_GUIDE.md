# Swagger Documentation Update Guide

## What Was Fixed

I've updated the Swagger documentation for all major endpoints to include:
- ✅ Complete request body schemas with all fields
- ✅ Field descriptions and examples
- ✅ Query parameters with examples
- ✅ Response schemas
- ✅ Required fields marked
- ✅ Enum values for dropdown fields

## Updated Routes

The following route files have been updated with complete Swagger documentation:

1. **Auth Routes** (`/api/auth/*`)
   - Login
   - Register
   - Forgot Password
   - Reset Password

2. **Patient Routes** (`/api/patients/*`)
   - Search patients
   - Create patient (with all fields: name, DOB, gender, contact info, allergies, blood type, etc.)
   - Scan patient
   - Check-in patient

3. **Appointment Routes** (`/api/appointments/*`)
   - List appointments
   - Create appointment (with all required fields)
   - Update appointment
   - Cancel appointment
   - Check-in appointment

4. **Doctor Routes** (`/api/doctors/*`)
   - List doctors (with filter parameters)
   - Create doctor
   - Update doctor

5. **Hospital Routes** (`/api/hospitals/*`)
   - List hospitals
   - Create hospital
   - Update hospital

6. **Slot Routes** (`/api/slots/*`)
   - Get available slots
   - Create time slots

7. **Feedback Routes** (`/api/feedback/*`)
   - Submit feedback with rating (1-5)

8. **Payment Routes** (`/api/payments/*`)
   - Process payment

## How to See the Changes

### Step 1: Restart Your Server

If your server is running, restart it:

```bash
# Press Ctrl+C to stop the server
# Then start it again:
npm run dev
```

### Step 2: Open Swagger UI

Open your browser and go to:
```
http://localhost:5000/api-docs
```

### Step 3: Test an Endpoint

Let's test the **Register** endpoint:

1. **Find** `POST /api/auth/register` in the Auth section
2. **Click** "Try it out"
3. **You should now see** a form with these fields:
   - `name` (string) - Example: John Doe
   - `email` (string) - Example: john@example.com
   - `password` (string) - Example: Password@123
   - `role` (dropdown) - Options: patient, staff, doctor, admin

4. **Fill in the fields** or use the example values
5. **Click** "Execute"
6. **See** the response below

## Example: Testing Patient Creation

1. Go to `POST /api/patients`
2. Click "Try it out"
3. You'll see all fields with examples:
   ```json
   {
     "firstName": "John",
     "lastName": "Doe",
     "dob": "1990-05-15",
     "gender": "Male",
     "contactInfo": {
       "phone": "+1234567890",
       "email": "john@example.com",
       "address": "123 Main St, City, State"
     },
     "allergies": ["Penicillin", "Peanuts"],
     "bloodType": "O+",
     "medicalHistory": "No significant medical history",
     "cardNumber": "DHC001234"
   }
   ```
4. Modify values as needed
5. Click "Execute"

## Example: Testing Appointment Creation

1. Go to `POST /api/appointments`
2. Click "Try it out"
3. **Add your auth token** in the "Authorize" button at the top (get token from login/register)
4. Fill in the appointment details:
   ```json
   {
     "patientId": "YOUR_PATIENT_ID",
     "doctorId": "YOUR_DOCTOR_ID",
     "hospitalId": "YOUR_HOSPITAL_ID",
     "departmentId": "YOUR_DEPARTMENT_ID",
     "date": "2024-01-20",
     "time": "10:00 AM",
     "reason": "Regular checkup",
     "hasInsurance": true,
     "paymentMethod": "card"
   }
   ```

## All Available Fields by Endpoint

### Register (`POST /api/auth/register`)
- `name` (required) - Full name
- `email` (required) - Email address
- `password` (required) - Min 8 chars, number & special char
- `role` (optional) - patient, staff, doctor, admin

### Create Patient (`POST /api/patients`)
- `firstName` (required)
- `lastName` (required)
- `dob` (required) - Date of birth (YYYY-MM-DD)
- `gender` (optional) - Male, Female, Other
- `contactInfo` (optional)
  - `phone`
  - `email`
  - `address`
- `allergies` (optional) - Array of strings
- `bloodType` (optional) - A+, A-, B+, B-, AB+, AB-, O+, O-
- `medicalHistory` (optional)
- `cardNumber` (optional)

### Create Appointment (`POST /api/appointments`)
- `patientId` (required)
- `doctorId` (required)
- `hospitalId` (required)
- `departmentId` (required)
- `serviceId` (optional)
- `date` (required) - YYYY-MM-DD
- `time` (required) - e.g., "10:00 AM"
- `reason` (optional)
- `notes` (optional)
- `hasInsurance` (optional) - boolean
- `paymentMethod` (optional) - card, paypal, pay_on_site

### Submit Feedback (`POST /api/feedback`)
- `appointmentId` (required)
- `patientId` (required)
- `doctorId` (required)
- `rating` (required) - 1 to 5
- `comment` (optional)

### Process Payment (`POST /api/payments`)
- `appointmentId` (required)
- `patientId` (required)
- `amount` (required) - e.g., 150.00
- `method` (required) - card, paypal, pay_on_site

## Authentication in Swagger

For protected endpoints (those with a 🔒 lock icon):

1. **Click** the green "Authorize" button at the top of Swagger UI
2. **Enter** your JWT token in this format:
   ```
   Bearer YOUR_JWT_TOKEN_HERE
   ```
   (Don't include the word "Bearer" - Swagger adds it automatically)
3. **Click** "Authorize"
4. **Click** "Close"
5. Now you can test protected endpoints!

## Tips

### Getting a Token
1. Use `POST /api/auth/register` or `POST /api/auth/login`
2. Copy the token from the response
3. Use it in the Authorize button

### Using Query Parameters
- For endpoints like `GET /api/patients?search=John`
- Fill in the parameter fields in Swagger
- Or click the URL and modify it

### Dropdown Fields
- Fields like `gender`, `bloodType`, `role` show as dropdowns
- Select from the available options

### Arrays
- For fields like `allergies` or `specialities`
- Format: `["item1", "item2"]`
- Or modify the example provided

## Remaining Route Files

The following routes still have basic documentation (you can update them using the same pattern if needed):
- Departments
- Medical Records
- Visits
- Medications
- Lab Results
- Imaging
- Insurance
- Notifications
- Messages
- Kiosk
- Registration
- Staff

To update any of these, follow the same pattern used in the updated files.

## Need Help?

If you still don't see fields:
1. Make sure you restarted the server
2. Clear your browser cache
3. Try a hard refresh (Ctrl+Shift+R or Cmd+Shift+R)
4. Check the browser console for any errors

---

**Now you can fully test all endpoints in Swagger UI! 🎉**

