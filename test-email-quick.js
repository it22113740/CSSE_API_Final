/**
 * Quick Email Test Script
 * Sends a single test email to verify Brevo is working
 */

require('dotenv').config();
const emailService = require('./server/src/utils/email');

const TEST_EMAIL = 'siritharsanthosh@gmail.com';
const TEST_NAME = 'Sirithar Santhosh';

console.log('📧 Quick Email Test\n');
console.log(`Sending test email to: ${TEST_EMAIL}\n`);

emailService.sendWelcomeEmail({
  email: TEST_EMAIL,
  name: TEST_NAME,
  accountId: 'test-account-123'
})
  .then(() => {
    console.log('✅ Email sent successfully!');
    console.log('\n📬 Check your inbox at: ' + TEST_EMAIL);
    console.log('(Check spam folder if you don\'t see it)\n');
    process.exit(0);
  })
  .catch((error) => {
    console.error('❌ Failed to send email:', error.message);
    console.error('\nPossible issues:');
    console.error('1. Check your BREVO_API_KEY in .env');
    console.error('2. Verify sender email in Brevo dashboard');
    console.error('3. Check network connection\n');
    process.exit(1);
  });

