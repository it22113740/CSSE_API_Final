const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const rateLimit = require('express-rate-limit');
const swaggerUi = require('swagger-ui-express');
const swaggerJsdoc = require('swagger-jsdoc');
const config = require('./config/env');
const logger = require('./config/logger');
const { errorHandler, notFound } = require('./middleware/errorHandler');

// Import routes
const authRoutes = require('./routes/auth.routes');
const staffRoutes = require('./routes/staff.routes');
const patientsRoutes = require('./routes/patients.routes');
const doctorsRoutes = require('./routes/doctors.routes');
const hospitalsRoutes = require('./routes/hospitals.routes');
const departmentsRoutes = require('./routes/departments.routes');
const reportsRoutes = require('./routes/reports.routes');
const schedulesRoutes = require('./routes/schedules.routes');
const servicesRoutes = require('./routes/services.routes');
const appointmentsRoutes = require('./routes/appointments.routes');
const slotsRoutes = require('./routes/slots.routes');
const medicalRecordsRoutes = require('./routes/medicalRecords.routes');
const visitsRoutes = require('./routes/visits.routes');
const medicationsRoutes = require('./routes/medications.routes');
const labResultsRoutes = require('./routes/labResults.routes');
const imagingRoutes = require('./routes/imaging.routes');
const feedbackRoutes = require('./routes/feedback.routes');
const insuranceRoutes = require('./routes/insurance.routes');
const paymentsRoutes = require('./routes/payments.routes');
const notificationsRoutes = require('./routes/notifications.routes');
const messagesRoutes = require('./routes/messages.routes');
const kioskRoutes = require('./routes/kiosk.routes');
const registrationRoutes = require('./routes/registration.routes');

// Initialize Express app
const app = express();

// Swagger configuration
const swaggerOptions = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Hospital Management System API',
      version: '1.0.0',
      description: 'Comprehensive API for Hospital Management System with patient, doctor, appointment, and medical records management',
      contact: {
        name: 'API Support',
        email: 'support@hospital.com'
      }
    },
    servers: [
      {
        url: `http://localhost:${config.port}`,
        description: 'Development server'
      },{
        url: `https://csse-api-final.onrender.com`,
        description: 'Production server'
      }
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT'
        }
      }
    },
    security: [{
      bearerAuth: []
    }],
    tags: [
      { name: 'Auth', description: 'Authentication endpoints' },
      { name: 'Staff', description: 'Staff management' },
      { name: 'Patients', description: 'Patient management' },
      { name: 'Doctors', description: 'Doctor management' },
      { name: 'Hospitals', description: 'Hospital management' },
      { name: 'Departments', description: 'Department management' },
      { name: 'Services', description: 'Service management' },
      { name: 'Appointments', description: 'Appointment management' },
      { name: 'Slots', description: 'Slot management' },
      { name: 'Medical Records', description: 'Medical records management' },
      { name: 'Visits', description: 'Visit management' },
      { name: 'Medications', description: 'Medication management' },
      { name: 'Lab Results', description: 'Lab results management' },
      { name: 'Imaging', description: 'Imaging management' },
      { name: 'Feedback', description: 'Feedback management' },
      { name: 'Insurance', description: 'Insurance management' },
      { name: 'Payments', description: 'Payment processing' },
      { name: 'Notifications', description: 'Notification management' },
      { name: 'Messages', description: 'Messaging system' },
      { name: 'Kiosk', description: 'Kiosk operations' },
      { name: 'Registration', description: 'Patient registration wizard' },
      { name: 'Reports', description: 'Admin analytics and reporting' },
      { name: 'Schedules', description: 'Staff scheduling for departments' }
    ]
  },
  apis: ['./server/src/routes/*.js']
};

const swaggerSpec = swaggerJsdoc(swaggerOptions);

// Middleware
app.use(helmet()); // Security headers
app.use(cors({ origin: config.cors.origin, credentials: true })); // CORS
app.use(express.json({ limit: '10mb' })); // Body parser
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Logging
if (config.env === 'development') {
  app.use(morgan('dev'));
} else {
  app.use(morgan('combined', {
    stream: { write: (message) => logger.info(message.trim()) }
  }));
}

// Rate limiting
const limiter = rateLimit({
  windowMs: config.rateLimit.windowMs,
  max: config.rateLimit.max,
  message: 'Too many requests from this IP, please try again later.'
});
app.use('/api/', limiter);

// API Documentation
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec, {
  customCss: '.swagger-ui .topbar { display: none }',
  customSiteTitle: 'Hospital API Documentation'
}));

// Health check
app.get('/health', (req, res) => {
  res.json({
    success: true,
    message: 'Server is running',
    timestamp: new Date().toISOString(),
    environment: config.env
  });
});

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/staff', staffRoutes);
app.use('/api/patients', patientsRoutes);
app.use('/api/doctors', doctorsRoutes);
app.use('/api/hospitals', hospitalsRoutes);
app.use('/api/departments', departmentsRoutes);
app.use('/api/reports', reportsRoutes);
app.use('/api/schedules', schedulesRoutes);
app.use('/api/services', servicesRoutes);
app.use('/api/appointments', appointmentsRoutes);
app.use('/api/slots', slotsRoutes);
app.use('/api/medical-records', medicalRecordsRoutes);
app.use('/api/visits', visitsRoutes);
app.use('/api/medications', medicationsRoutes);
app.use('/api/lab-results', labResultsRoutes);
app.use('/api/imaging', imagingRoutes);
app.use('/api/feedback', feedbackRoutes);
app.use('/api/insurance', insuranceRoutes);
app.use('/api/payments', paymentsRoutes);
app.use('/api/notifications', notificationsRoutes);
app.use('/api/messages', messagesRoutes);
app.use('/api/kiosk', kioskRoutes);
app.use('/api/registration', registrationRoutes);

// 404 handler
app.use(notFound);

// Error handler
app.use(errorHandler);

module.exports = app;

