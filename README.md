# Hospital Management System - Backend

A comprehensive hospital management system backend built with Node.js, Express, and MongoDB.

## Features

- 🔐 **Authentication & Authorization** - JWT-based auth with role-based access control (Patient, Staff, Doctor, Admin)
- 👥 **User Management** - Complete user, staff, patient, and doctor management
- 📅 **Appointment System** - Appointment booking, scheduling, and management
- 🏥 **Hospital & Department Management** - Multi-hospital and department support
- 📋 **Medical Records** - Comprehensive medical records management
- 💊 **Medications & Lab Results** - Track medications and lab results
- 🔬 **Imaging** - Medical imaging management
- 💳 **Payment Processing** - Integrated payment system
- 📧 **Email Notifications** - Automated email notifications
- ☁️ **File Storage** - Cloudinary integration for file uploads
- 🖥️ **Kiosk Support** - Self-service kiosk functionality
- 📱 **Messaging System** - Doctor-patient messaging
- 📊 **Swagger Documentation** - Interactive API documentation
- ✅ **Request Validation** - Joi schema validation
- 🛡️ **Security** - Helmet, CORS, rate limiting, password hashing

## Tech Stack

- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** MongoDB with Mongoose ODM
- **Authentication:** JWT (JSON Web Tokens)
- **Validation:** Joi
- **File Upload:** Multer + Cloudinary
- **Email:** Nodemailer
- **Logging:** Winston + Morgan
- **Documentation:** Swagger (swagger-ui-express, swagger-jsdoc)
- **Security:** Helmet, bcryptjs, express-rate-limit

## Project Structure

```
server/
├── src/
│   ├── app.js                 # Express app setup
│   ├── server.js              # Server entry point
│   ├── config/                # Configuration files
│   │   ├── env.js
│   │   ├── db.js
│   │   ├── logger.js
│   │   └── cloudinary.js
│   ├── middleware/            # Express middlewares
│   │   ├── auth.js
│   │   ├── rbac.js
│   │   ├── errorHandler.js
│   │   ├── validate.js
│   │   └── upload.js
│   ├── utils/                 # Utility functions
│   │   ├── crypto.js
│   │   ├── jwt.js
│   │   ├── email.js
│   │   └── cloudinaryHelper.js
│   ├── models/                # Mongoose models
│   │   ├── User.js
│   │   ├── Patient.js
│   │   ├── Doctor.js
│   │   ├── Appointment.js
│   │   └── ... (23 models total)
│   ├── controllers/           # Route controllers
│   │   ├── auth.controller.js
│   │   ├── patients.controller.js
│   │   ├── doctors.controller.js
│   │   └── ... (19 controllers total)
│   ├── routes/                # API routes
│   │   ├── auth.routes.js
│   │   ├── patients.routes.js
│   │   └── ... (19 route files)
│   └── schemas/               # Joi validation schemas
│       ├── auth.schema.js
│       ├── patient.schema.js
│       └── ...
```

## Installation

### Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or MongoDB Atlas)
- Cloudinary account (for file uploads)
- SMTP email service (Gmail, etc.)

### Steps

1. **Clone the repository**
   ```bash
   cd CSSE_backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   
   Copy `.env.example` to `.env` and update the values:
   ```bash
   cp .env.example .env
   ```

4. **Configure environment variables**
   
   Edit `.env` file with your configuration:
   ```env
   NODE_ENV=development
   PORT=5000
   
   # MongoDB
   MONGODB_URI=mongodb://localhost:27017/hospital_management
   
   # JWT
   JWT_SECRET=your-super-secret-jwt-key
   JWT_EXPIRE=7d
   
   # Cloudinary
   CLOUDINARY_CLOUD_NAME=your-cloud-name
   CLOUDINARY_API_KEY=your-api-key
   CLOUDINARY_API_SECRET=your-api-secret
   
   # Email
   EMAIL_HOST=smtp.gmail.com
   EMAIL_PORT=587
   EMAIL_USER=your-email@gmail.com
   EMAIL_PASSWORD=your-app-password
   EMAIL_FROM=Hospital System <noreply@hospital.com>
   
   # CORS
   CORS_ORIGIN=http://localhost:3000
   ```

5. **Start the server**
   
   Development mode (with auto-restart):
   ```bash
   npm run dev
   ```
   
   Production mode:
   ```bash
   npm start
   ```

6. **Access the API**
   - API Base URL: `http://localhost:5000/api`
   - API Documentation: `http://localhost:5000/api-docs`
   - Health Check: `http://localhost:5000/health`

## API Documentation

### Interactive Documentation
Access the Swagger UI at: `http://localhost:5000/api-docs`

### Comprehensive Documentation
See [API_DOCUMENTATION.md](./API_DOCUMENTATION.md) for detailed API documentation with:
- All endpoints
- Request/response examples
- Headers and body parameters
- Authentication requirements
- Error codes

## API Endpoints Overview

### Authentication
- `POST /api/auth/login` - Login user
- `POST /api/auth/register` - Register new user
- `POST /api/auth/logout` - Logout user
- `POST /api/auth/forgot-password` - Request password reset
- `POST /api/auth/reset-password` - Reset password

### Patients
- `GET /api/patients` - Search patients
- `GET /api/patients/:id` - Get patient details
- `POST /api/patients` - Create patient
- `PUT /api/patients/:id` - Update patient
- `POST /api/patients/scan` - Scan patient card
- `POST /api/patients/checkin` - Check in patient
- `GET /api/patients/:id/records` - Get patient records
- `GET /api/patients/:id/summary` - Get patient summary

### Doctors
- `GET /api/doctors` - Get all doctors
- `GET /api/doctors/:id` - Get doctor details
- `POST /api/doctors` - Create doctor (Admin)
- `PUT /api/doctors/:id` - Update doctor (Admin)

### Hospitals
- `GET /api/hospitals` - Get all hospitals
- `GET /api/hospitals/:id` - Get hospital details
- `POST /api/hospitals` - Create hospital (Admin)
- `PUT /api/hospitals/:id` - Update hospital (Admin)

### Appointments
- `GET /api/appointments` - Get appointments
- `GET /api/appointments/:id` - Get appointment details
- `POST /api/appointments` - Create appointment
- `PUT /api/appointments/:id` - Update appointment
- `DELETE /api/appointments/:id` - Cancel appointment
- `POST /api/appointments/:id/checkin` - Check in appointment

### Slots
- `GET /api/slots` - Get available slots
- `POST /api/slots` - Create slots (Admin)
- `PUT /api/slots/:id` - Update slot (Admin)

### Medical Records
- `GET /api/medical-records` - Get medical records
- `GET /api/medical-records/:id` - Get record details
- `POST /api/medical-records` - Create record (Staff/Doctor)
- `PUT /api/medical-records/:id` - Update record (Staff/Doctor)

### And more...
See [API_DOCUMENTATION.md](./API_DOCUMENTATION.md) for complete list.

## Authentication

The API uses JWT (JSON Web Tokens) for authentication. Include the token in the Authorization header:

```
Authorization: Bearer YOUR_JWT_TOKEN
```

### User Roles

- **patient** - Patient users
- **staff** - Hospital staff (nurses, receptionists)
- **doctor** - Medical doctors
- **admin** - System administrators

## Security Features

- ✅ Password hashing with bcrypt (salt rounds: 10)
- ✅ JWT token-based authentication
- ✅ Role-based access control (RBAC)
- ✅ Request validation with Joi
- ✅ Rate limiting (100 req/15min per IP)
- ✅ Helmet for security headers
- ✅ CORS configuration
- ✅ Input sanitization
- ✅ Error handling
- ✅ Logging with Winston

## Password Requirements

Passwords must:
- Be at least 8 characters long
- Contain at least one number
- Contain at least one special character (!@#$%^&*(),.?":{}|<>)

## Email Notifications

The system automatically sends emails for:
- Appointment confirmations
- Appointment reminders
- Lab results availability
- Password reset requests

Configure email settings in `.env` file.

## File Uploads

Files are uploaded to Cloudinary with the following specifications:
- **Supported formats:** JPEG, PNG, GIF, PDF, DOC, DOCX, TXT
- **Max file size:** 10MB per file
- **Storage:** Organized by patient ID in folders

## Database Models

The system includes 23 comprehensive models:
- User, Staff, Patient, Doctor
- Hospital, Department, Service
- Appointment, Slot
- MedicalRecord, Visit, Medication
- LabResult, Imaging, Feedback
- Insurance, Payment, Notification
- Message, CheckIn, EmergencyAccessLog
- KioskStatus, Registration

## Error Handling

The API uses consistent error responses:

```json
{
  "success": false,
  "message": "Error description",
  "errors": [
    {
      "field": "fieldName",
      "message": "Specific error"
    }
  ]
}
```

Common error codes:
- `400` - Bad Request (validation errors)
- `401` - Unauthorized (authentication required)
- `403` - Forbidden (insufficient permissions)
- `404` - Not Found
- `409` - Conflict (duplicate data)
- `500` - Internal Server Error

## Logging

Logs are stored in the `logs/` directory:
- `error.log` - Error logs only
- `combined.log` - All logs

Logs include:
- Timestamp
- Log level (info, warn, error)
- Message
- Request details (for HTTP logs)

## Development

### Running in Development Mode

```bash
npm run dev
```

This uses nodemon for auto-restart on file changes.

### Creating a New Endpoint

1. Create model in `models/`
2. Create controller in `controllers/`
3. Create validation schema in `schemas/`
4. Create routes in `routes/`
5. Add routes to `app.js`
6. Add Swagger documentation in route file
7. Update API_DOCUMENTATION.md

## Testing

Health check endpoint:
```bash
curl http://localhost:5000/health
```

Expected response:
```json
{
  "success": true,
  "message": "Server is running",
  "timestamp": "2024-01-15T10:30:00.000Z",
  "environment": "development"
}
```

## Deployment

### Environment Variables for Production

Update these in production:
- Set `NODE_ENV=production`
- Use strong `JWT_SECRET`
- Configure production MongoDB URI
- Set up production email service
- Configure production CORS origin
- Use environment-specific Cloudinary account

### Recommended Production Setup

- Use PM2 for process management
- Set up MongoDB replica set
- Configure nginx as reverse proxy
- Enable HTTPS/SSL
- Set up log rotation
- Configure backup strategy
- Monitor with tools like New Relic or DataDog

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

ISC

## Support

For support and questions:
- Email: support@hospital.com
- Documentation: [API_DOCUMENTATION.md](./API_DOCUMENTATION.md)
- Swagger UI: http://localhost:5000/api-docs

---

**Built with ❤️ for modern healthcare management**

