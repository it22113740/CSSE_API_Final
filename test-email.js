/**
 * Email Service Test Script
 * Tests if Brevo email integration is working correctly
 */

require('dotenv').config();
const emailService = require('./server/src/utils/email');

// Test email address
const TEST_EMAIL = 'siritharsanthosh@gmail.com';

console.log('🧪 Email Service Test\n');
console.log('====================\n');

// Check environment variables
console.log('📋 Checking Configuration...\n');
console.log(`BREVO_API_KEY: ${process.env.BREVO_API_KEY ? '✅ Set' : '❌ Missing'}`);
console.log(`BREVO_SENDER_EMAIL: ${process.env.BREVO_SENDER_EMAIL || '❌ Missing'}`);
console.log(`BREVO_SENDER_NAME: ${process.env.BREVO_SENDER_NAME || '❌ Missing'}`);
console.log('\n');

if (!process.env.BREVO_API_KEY) {
  console.error('❌ Error: BREVO_API_KEY is not set in .env file');
  console.log('\nPlease add to your .env file:');
  console.log('BREVO_API_KEY=your-api-key-here');
  console.log('BREVO_SENDER_EMAIL=noreply@yourdomain.com');
  console.log('BREVO_SENDER_NAME=Hospital Management System');
  process.exit(1);
}

// Test functions
async function runTests() {
  console.log('🚀 Starting Email Tests...\n');
  
  let passedTests = 0;
  let totalTests = 0;

  // Test 1: Welcome Email
  console.log('Test 1: Sending Welcome Email...');
  totalTests++;
  try {
    await emailService.sendWelcomeEmail({
      email: TEST_EMAIL,
      name: 'Test User',
      accountId: 'test123'
    });
    console.log('✅ Welcome email sent successfully!\n');
    passedTests++;
  } catch (error) {
    console.error(`❌ Failed: ${error.message}\n`);
  }

  // Test 2: Appointment Confirmation
  console.log('Test 2: Sending Appointment Confirmation...');
  totalTests++;
  try {
    await emailService.sendAppointmentConfirmation({
      email: TEST_EMAIL,
      patientName: 'Test User',
      doctorName: 'Dr. Sarah Johnson',
      date: 'January 25, 2024',
      time: '10:00 AM',
      hospital: 'City General Hospital - Building A, Room 201'
    });
    console.log('✅ Appointment confirmation sent successfully!\n');
    passedTests++;
  } catch (error) {
    console.error(`❌ Failed: ${error.message}\n`);
  }

  // Test 3: Appointment Reminder
  console.log('Test 3: Sending Appointment Reminder...');
  totalTests++;
  try {
    await emailService.sendAppointmentReminder({
      email: TEST_EMAIL,
      patientName: 'Test User',
      doctorName: 'Dr. Sarah Johnson',
      date: 'January 25, 2024',
      time: '10:00 AM',
      hospital: 'City General Hospital - Building A, Room 201'
    });
    console.log('✅ Appointment reminder sent successfully!\n');
    passedTests++;
  } catch (error) {
    console.error(`❌ Failed: ${error.message}\n`);
  }

  // Test 4: Password Reset Email
  console.log('Test 4: Sending Password Reset Email...');
  totalTests++;
  try {
    await emailService.sendPasswordResetEmail({
      email: TEST_EMAIL,
      name: 'Test User',
      resetToken: 'TEST123456',
      resetUrl: 'https://hospital.com/reset-password?token=test-token-123456'
    });
    console.log('✅ Password reset email sent successfully!\n');
    passedTests++;
  } catch (error) {
    console.error(`❌ Failed: ${error.message}\n`);
  }

  // Test 5: Lab Results Notification
  console.log('Test 5: Sending Lab Results Notification...');
  totalTests++;
  try {
    await emailService.sendLabResultsNotification({
      email: TEST_EMAIL,
      patientName: 'Test User',
      testName: 'Complete Blood Count (CBC)',
      date: 'January 25, 2024',
      portalLink: 'https://hospital.com/portal/lab-results'
    });
    console.log('✅ Lab results notification sent successfully!\n');
    passedTests++;
  } catch (error) {
    console.error(`❌ Failed: ${error.message}\n`);
  }

  // Summary
  console.log('\n📊 Test Summary');
  console.log('===============\n');
  console.log(`Total Tests: ${totalTests}`);
  console.log(`Passed: ${passedTests} ✅`);
  console.log(`Failed: ${totalTests - passedTests} ❌`);
  console.log(`Success Rate: ${((passedTests / totalTests) * 100).toFixed(1)}%\n`);

  if (passedTests === totalTests) {
    console.log('🎉 All tests passed! Email service is working correctly.\n');
    console.log(`📧 Check your inbox at: ${TEST_EMAIL}\n`);
    console.log('Note: Emails might take a few minutes to arrive.');
    console.log('Check your spam folder if you don\'t see them.\n');
  } else {
    console.log('⚠️ Some tests failed. Please check your Brevo configuration.\n');
    console.log('Common issues:');
    console.log('1. Invalid API key');
    console.log('2. Sender email not verified in Brevo');
    console.log('3. API rate limits reached');
    console.log('4. Network connectivity issues\n');
  }

  process.exit(passedTests === totalTests ? 0 : 1);
}

// Run the tests
runTests().catch((error) => {
  console.error('\n❌ Fatal Error:', error.message);
  console.error('\nStack trace:', error.stack);
  process.exit(1);
});

