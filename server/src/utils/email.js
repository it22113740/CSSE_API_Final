const SibApiV3Sdk = require('@sendinblue/client');
const config = require('../config/env');
const logger = require('../config/logger');

// Initialize Brevo API client
const apiInstance = new SibApiV3Sdk.TransactionalEmailsApi();
const apiKey = apiInstance.authentications['apiKey'];
apiKey.apiKey = config.brevo.apiKey;

// Verify configuration
if (config.brevo.apiKey && config.brevo.senderEmail) {
  logger.info('Brevo email service configured');
} else {
  logger.warn('Brevo email service not configured - email notifications will not work');
}

/**
 * Send email using Brevo
 * @param {Object} options - Email options
 * @param {string} options.to - Recipient email
 * @param {string} options.subject - Email subject
 * @param {string} options.text - Plain text body
 * @param {string} options.html - HTML body
 * @param {string} options.toName - Recipient name (optional)
 * @returns {Promise<Object>} Email info
 */
const sendEmail = async ({ to, subject, text, html, toName }) => {
  try {
    if (!config.brevo.apiKey || !config.brevo.senderEmail) {
      logger.error('Brevo credentials not configured');
      throw new Error('Email service not configured');
    }

    const sendSmtpEmail = new SibApiV3Sdk.SendSmtpEmail();
    
    sendSmtpEmail.sender = {
      email: config.brevo.senderEmail,
      name: config.brevo.senderName
    };
    
    sendSmtpEmail.to = [{
      email: to,
      name: toName || to
    }];
    
    sendSmtpEmail.subject = subject;
    sendSmtpEmail.htmlContent = html || `<html><body><p>${text}</p></body></html>`;
    sendSmtpEmail.textContent = text;

    const data = await apiInstance.sendTransacEmail(sendSmtpEmail);
    
    logger.info(`Email sent to ${to} via Brevo: ${data.messageId}`);
    return data;
  } catch (error) {
    logger.error(`Failed to send email to ${to} via Brevo: ${error.message}`);
    if (error.response) {
      logger.error(`Brevo API Error: ${JSON.stringify(error.response.body)}`);
    }
    throw error;
  }
};

/**
 * Send appointment confirmation email
 * @param {Object} data - Appointment data
 */
const sendAppointmentConfirmation = async (data) => {
  const { email, patientName, doctorName, date, time, hospital } = data;
  
  const subject = 'Appointment Confirmation - Hospital Management System';
  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background-color: #4CAF50; color: white; padding: 20px; text-align: center; }
        .content { background-color: #f9f9f9; padding: 20px; border: 1px solid #ddd; }
        .details { background-color: white; padding: 15px; margin: 15px 0; border-left: 4px solid #4CAF50; }
        .footer { text-align: center; padding: 20px; color: #777; font-size: 12px; }
        .button { background-color: #4CAF50; color: white; padding: 12px 24px; text-decoration: none; display: inline-block; margin: 10px 0; border-radius: 4px; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>✓ Appointment Confirmed</h1>
        </div>
        <div class="content">
          <p>Dear <strong>${patientName}</strong>,</p>
          <p>Your appointment has been successfully scheduled. Here are the details:</p>
          <div class="details">
            <p><strong>Doctor:</strong> ${doctorName}</p>
            <p><strong>Date:</strong> ${date}</p>
            <p><strong>Time:</strong> ${time}</p>
            <p><strong>Hospital:</strong> ${hospital}</p>
          </div>
          <p><strong>Important:</strong> Please arrive 15 minutes early for check-in.</p>
          <p>If you need to cancel or reschedule, please contact us at least 24 hours in advance.</p>
        </div>
        <div class="footer">
          <p>This is an automated message from Hospital Management System</p>
          <p>© ${new Date().getFullYear()} Hospital Management System. All rights reserved.</p>
        </div>
      </div>
    </body>
    </html>
  `;
  
  return await sendEmail({ 
    to: email, 
    subject, 
    html,
    toName: patientName,
    text: `Appointment Confirmed for ${patientName} with ${doctorName} on ${date} at ${time}`
  });
};

/**
 * Send appointment reminder email
 * @param {Object} data - Appointment data
 */
const sendAppointmentReminder = async (data) => {
  const { email, patientName, doctorName, date, time, hospital } = data;
  
  const subject = '⏰ Appointment Reminder - Tomorrow';
  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background-color: #FF9800; color: white; padding: 20px; text-align: center; }
        .content { background-color: #f9f9f9; padding: 20px; border: 1px solid #ddd; }
        .details { background-color: white; padding: 15px; margin: 15px 0; border-left: 4px solid #FF9800; }
        .footer { text-align: center; padding: 20px; color: #777; font-size: 12px; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>⏰ Appointment Reminder</h1>
        </div>
        <div class="content">
          <p>Dear <strong>${patientName}</strong>,</p>
          <p>This is a friendly reminder about your upcoming appointment:</p>
          <div class="details">
            <p><strong>Doctor:</strong> ${doctorName}</p>
            <p><strong>Date:</strong> ${date}</p>
            <p><strong>Time:</strong> ${time}</p>
            <p><strong>Hospital:</strong> ${hospital}</p>
          </div>
          <p><strong>Remember to bring:</strong></p>
          <ul>
            <li>Your medical card</li>
            <li>Any relevant medical documents</li>
            <li>Insurance card (if applicable)</li>
            <li>List of current medications</li>
          </ul>
        </div>
        <div class="footer">
          <p>This is an automated reminder from Hospital Management System</p>
        </div>
      </div>
    </body>
    </html>
  `;
  
  return await sendEmail({ 
    to: email, 
    subject, 
    html,
    toName: patientName,
    text: `Reminder: Appointment with ${doctorName} on ${date} at ${time}`
  });
};

/**
 * Send password reset email
 * @param {Object} data - Reset data
 */
const sendPasswordResetEmail = async (data) => {
  const { email, name, resetToken, resetUrl } = data;
  
  const subject = '🔐 Password Reset Request';
  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background-color: #2196F3; color: white; padding: 20px; text-align: center; }
        .content { background-color: #f9f9f9; padding: 20px; border: 1px solid #ddd; }
        .button { background-color: #2196F3; color: white; padding: 12px 24px; text-decoration: none; display: inline-block; margin: 10px 0; border-radius: 4px; }
        .code { background-color: #fff; padding: 15px; border: 2px dashed #2196F3; text-align: center; font-size: 24px; font-weight: bold; margin: 15px 0; }
        .footer { text-align: center; padding: 20px; color: #777; font-size: 12px; }
        .warning { background-color: #fff3cd; padding: 10px; border-left: 4px solid #ffc107; margin: 15px 0; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>🔐 Password Reset</h1>
        </div>
        <div class="content">
          <p>Dear <strong>${name}</strong>,</p>
          <p>We received a request to reset your password. Click the button below to proceed:</p>
          <p style="text-align: center;">
            <a href="${resetUrl}" class="button">Reset Password</a>
          </p>
          <p>Or use this reset code:</p>
          <div class="code">${resetToken}</div>
          <div class="warning">
            <p><strong>⚠️ Security Notice:</strong></p>
            <ul>
              <li>This link will expire in 1 hour</li>
              <li>If you didn't request this, please ignore this email</li>
              <li>Never share this code with anyone</li>
            </ul>
          </div>
        </div>
        <div class="footer">
          <p>This is an automated message from Hospital Management System</p>
          <p>For security reasons, this email was sent from a no-reply address.</p>
        </div>
      </div>
    </body>
    </html>
  `;
  
  return await sendEmail({ 
    to: email, 
    subject, 
    html,
    toName: name,
    text: `Password reset requested. Use code: ${resetToken} or visit: ${resetUrl}`
  });
};

/**
 * Send lab results notification
 * @param {Object} data - Lab results data
 */
const sendLabResultsNotification = async (data) => {
  const { email, patientName, testName } = data;
  
  const subject = '📋 Lab Results Available';
  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background-color: #9C27B0; color: white; padding: 20px; text-align: center; }
        .content { background-color: #f9f9f9; padding: 20px; border: 1px solid #ddd; }
        .highlight { background-color: white; padding: 15px; margin: 15px 0; border-left: 4px solid #9C27B0; }
        .footer { text-align: center; padding: 20px; color: #777; font-size: 12px; }
        .button { background-color: #9C27B0; color: white; padding: 12px 24px; text-decoration: none; display: inline-block; margin: 10px 0; border-radius: 4px; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>📋 Lab Results Ready</h1>
        </div>
        <div class="content">
          <p>Dear <strong>${patientName}</strong>,</p>
          <p>Your lab results are now available for review.</p>
          <div class="highlight">
            <p><strong>Test:</strong> ${testName}</p>
            <p>Results have been reviewed by your healthcare provider.</p>
          </div>
          <p>Please log in to your patient portal to view the complete results.</p>
          <p>If you have any questions or concerns about your results, please don't hesitate to contact your healthcare provider.</p>
        </div>
        <div class="footer">
          <p>This is an automated notification from Hospital Management System</p>
          <p>Your health information is confidential and secure.</p>
        </div>
      </div>
    </body>
    </html>
  `;
  
  return await sendEmail({ 
    to: email, 
    subject, 
    html,
    toName: patientName,
    text: `Lab Results Available: ${testName} for ${patientName}`
  });
};

/**
 * Send welcome email for new registration
 * @param {Object} data - User data
 */
const sendWelcomeEmail = async (data) => {
  const { email, name } = data;
  
  const subject = '🎉 Welcome to Hospital Management System';
  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background-color: #4CAF50; color: white; padding: 20px; text-align: center; }
        .content { background-color: #f9f9f9; padding: 20px; border: 1px solid #ddd; }
        .footer { text-align: center; padding: 20px; color: #777; font-size: 12px; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>🎉 Welcome!</h1>
        </div>
        <div class="content">
          <p>Dear <strong>${name}</strong>,</p>
          <p>Welcome to Hospital Management System! Your account has been successfully created.</p>
          <p>You can now:</p>
          <ul>
            <li>Book appointments with doctors</li>
            <li>View your medical records</li>
            <li>Access lab results</li>
            <li>Manage your health information</li>
          </ul>
          <p>If you have any questions, feel free to contact our support team.</p>
        </div>
        <div class="footer">
          <p>Thank you for choosing Hospital Management System</p>
        </div>
      </div>
    </body>
    </html>
  `;
  
  return await sendEmail({ 
    to: email, 
    subject, 
    html,
    toName: name,
    text: `Welcome to Hospital Management System, ${name}!`
  });
};

module.exports = {
  sendEmail,
  sendAppointmentConfirmation,
  sendAppointmentReminder,
  sendPasswordResetEmail,
  sendLabResultsNotification,
  sendWelcomeEmail
};
