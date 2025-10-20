const cron = require('node-cron');
const axios = require('axios');
const logger = require('../config/logger');
const config = require('../config/env');
const Appointment = require('../models/Appointment');
const { sendAppointmentReminder } = require('../utils/email');

/**
 * Self-ping to prevent Render free tier from spinning down
 * Runs every 14 minutes (Render spins down after 15 minutes of inactivity)
 */
const keepAliveJob = cron.schedule('*/14 * * * *', async () => {
  try {
    const url = process.env.APP_URL || `http://localhost:${config.port}`;
    const response = await axios.get(`${url}/health`);
    
    if (response.data.success) {
      logger.info('✓ Keep-alive ping successful');
    }
  } catch (error) {
    logger.error(`Keep-alive ping failed: ${error.message}`);
  }
}, {
  scheduled: false // Don't start automatically
});

/**
 * Send appointment reminders
 * Runs every hour to check for appointments in the next 24 hours
 */
const appointmentRemindersJob = cron.schedule('0 * * * *', async () => {
  try {
    logger.info('Running appointment reminders job...');
    
    // Get appointments for tomorrow
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    tomorrow.setHours(0, 0, 0, 0);
    
    const dayAfterTomorrow = new Date(tomorrow);
    dayAfterTomorrow.setDate(dayAfterTomorrow.getDate() + 1);
    
    // Find appointments scheduled for tomorrow that haven't been reminded yet
    const appointments = await Appointment.find({
      date: {
        $gte: tomorrow,
        $lt: dayAfterTomorrow
      },
      status: { $nin: ['cancelled', 'completed'] }
    })
    .populate('patientId', 'firstName lastName contactInfo')
    .populate('doctorId', 'name')
    .populate('hospitalId', 'name address');
    
    let sentCount = 0;
    
    for (const appointment of appointments) {
      try {
        if (appointment.patientId && appointment.patientId.contactInfo) {
          await sendAppointmentReminder({
            email: appointment.patientId.contactInfo.email,
            patientName: `${appointment.patientId.firstName} ${appointment.patientId.lastName}`,
            doctorName: appointment.doctorId?.name || 'Your Doctor',
            date: appointment.date.toLocaleDateString('en-US', { 
              weekday: 'long', 
              year: 'numeric', 
              month: 'long', 
              day: 'numeric' 
            }),
            time: appointment.time,
            hospital: appointment.hospitalId?.name || 'Hospital'
          });
          
          sentCount++;
          logger.info(`Reminder sent for appointment: ${appointment._id}`);
        }
      } catch (error) {
        logger.error(`Failed to send reminder for appointment ${appointment._id}: ${error.message}`);
      }
    }
    
    logger.info(`Appointment reminders job completed. Sent ${sentCount} reminders.`);
  } catch (error) {
    logger.error(`Appointment reminders job failed: ${error.message}`);
  }
}, {
  scheduled: false
});

/**
 * Clean up old registrations
 * Runs daily at 2 AM to delete incomplete registrations older than 7 days
 */
const cleanupOldRegistrationsJob = cron.schedule('0 2 * * *', async () => {
  try {
    logger.info('Running cleanup job for old registrations...');
    
    const Registration = require('../models/Registration');
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
    
    const result = await Registration.deleteMany({
      completedAt: null,
      startedAt: { $lt: sevenDaysAgo }
    });
    
    logger.info(`Cleanup job completed. Deleted ${result.deletedCount} old registrations.`);
  } catch (error) {
    logger.error(`Cleanup job failed: ${error.message}`);
  }
}, {
  scheduled: false
});

/**
 * Daily statistics report
 * Runs daily at 8 AM to log system statistics
 */
const dailyStatsJob = cron.schedule('0 8 * * *', async () => {
  try {
    logger.info('Generating daily statistics...');
    
    const User = require('../models/User');
    const Patient = require('../models/Patient');
    const Doctor = require('../models/Doctor');
    
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    const stats = {
      totalUsers: await User.countDocuments(),
      totalPatients: await Patient.countDocuments(),
      totalDoctors: await Doctor.countDocuments(),
      todayAppointments: await Appointment.countDocuments({
        date: {
          $gte: today,
          $lt: new Date(today.getTime() + 24 * 60 * 60 * 1000)
        }
      })
    };
    
    logger.info('Daily Stats:', stats);
  } catch (error) {
    logger.error(`Daily stats job failed: ${error.message}`);
  }
}, {
  scheduled: false
});

/**
 * Start all cron jobs based on configuration
 */
const startCronJobs = () => {
  const enableKeepAlive = process.env.ENABLE_KEEP_ALIVE !== 'false'; // Default: true
  const enableReminders = process.env.ENABLE_APPOINTMENT_REMINDERS === 'true'; // Default: false
  const enableCleanup = process.env.ENABLE_CLEANUP === 'true'; // Default: false
  const enableStats = process.env.ENABLE_DAILY_STATS === 'true'; // Default: false
  
  logger.info('Starting cron jobs...');
  
  if (enableKeepAlive && config.env === 'production') {
    keepAliveJob.start();
    logger.info('✓ Keep-alive job started (runs every 14 minutes)');
  }
  
  if (enableReminders) {
    appointmentRemindersJob.start();
    logger.info('✓ Appointment reminders job started (runs hourly)');
  }
  
  if (enableCleanup) {
    cleanupOldRegistrationsJob.start();
    logger.info('✓ Cleanup job started (runs daily at 2 AM)');
  }
  
  if (enableStats) {
    dailyStatsJob.start();
    logger.info('✓ Daily stats job started (runs daily at 8 AM)');
  }
  
  if (!enableKeepAlive && !enableReminders && !enableCleanup && !enableStats) {
    logger.info('ℹ No cron jobs enabled. Set environment variables to enable:');
    logger.info('  - ENABLE_KEEP_ALIVE=true (prevent Render spin-down)');
    logger.info('  - ENABLE_APPOINTMENT_REMINDERS=true');
    logger.info('  - ENABLE_CLEANUP=true');
    logger.info('  - ENABLE_DAILY_STATS=true');
  }
};

/**
 * Stop all cron jobs
 */
const stopCronJobs = () => {
  keepAliveJob.stop();
  appointmentRemindersJob.stop();
  cleanupOldRegistrationsJob.stop();
  dailyStatsJob.stop();
  logger.info('All cron jobs stopped');
};

module.exports = {
  startCronJobs,
  stopCronJobs,
  keepAliveJob,
  appointmentRemindersJob,
  cleanupOldRegistrationsJob,
  dailyStatsJob
};

