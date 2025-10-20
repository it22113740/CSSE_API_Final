# Brevo Email Service Setup Guide

This guide will help you set up Brevo (formerly Sendinblue) email service for your Hospital Management System.

## What is Brevo?

Brevo is a powerful email service provider that offers:
- ✅ 300 free emails per day
- ✅ Professional email templates
- ✅ Email tracking and analytics
- ✅ High deliverability rates
- ✅ Easy-to-use API

## Step 1: Create Brevo Account

1. Go to [https://www.brevo.com](https://www.brevo.com)
2. Click **"Sign up free"**
3. Fill in your details:
   - Email address
   - Password
   - Company name (e.g., "Hospital Management System")
4. Verify your email address
5. Complete the onboarding process

## Step 2: Get Your API Key

1. **Log in** to your Brevo account
2. Click on your **name** in the top-right corner
3. Select **"SMTP & API"** from the dropdown
4. Navigate to the **"API Keys"** tab
5. Click **"Generate a new API key"**
6. Give it a name: `Hospital Backend`
7. **Copy the API key** (you won't be able to see it again!)

**Your API key looks like:**
```
xkeysib-xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx-xxxxxxxx
```
(Replace with your actual key)

## Step 3: Set Up Sender Email

### Option A: Use Brevo's Default Sender (Quick Start)

Brevo provides a default sender email like `contact@your-domain.brevo.com`

### Option B: Use Your Own Domain (Recommended)

1. In Brevo dashboard, go to **"Senders & IP"**
2. Click **"Senders"**
3. Click **"Add a sender"**
4. Enter your email: `noreply@yourdomain.com`
5. Verify the email (Brevo will send a verification link)

**For production**, you should:
1. Add your domain to Brevo
2. Configure SPF and DKIM records
3. This ensures better email deliverability

## Step 4: Configure Your Backend

1. **Open** your `.env` file
2. **Add** these lines:

```env
# Brevo Email Service Configuration
BREVO_API_KEY=xkeysib-your-actual-api-key-here
BREVO_SENDER_EMAIL=noreply@yourdomain.com
BREVO_SENDER_NAME=Hospital Management System
```

### Example Configuration:

```env
# Complete example
NODE_ENV=development
PORT=5000

MONGODB_URI=mongodb://localhost:27017/hospital_management

JWT_SECRET=my-secret-key-12345
JWT_EXPIRE=7d

CLOUDINARY_CLOUD_NAME=my-cloud
CLOUDINARY_API_KEY=123456789012345
CLOUDINARY_API_SECRET=abcdefghijklmnop

# Brevo Configuration
BREVO_API_KEY=xkeysib-your-actual-brevo-api-key-goes-here
BREVO_SENDER_EMAIL=noreply@hospital.com
BREVO_SENDER_NAME=Hospital Management System

CORS_ORIGIN=http://localhost:3000
```

## Step 5: Install Dependencies

```bash
npm install
```

This will install the `@sendinblue/client` package (Brevo's SDK).

## Step 6: Test Email Service

### Method 1: Using the API

1. **Start your server:**
   ```bash
   npm run dev
   ```

2. **Register a new user** (this sends a welcome email):
   ```bash
   curl -X POST http://localhost:5000/api/auth/register \
     -H "Content-Type: application/json" \
     -d '{
       "name": "Test User",
       "email": "your-email@example.com",
       "password": "Password@123",
       "role": "patient"
     }'
   ```

3. **Check your email inbox** - you should receive a welcome email!

### Method 2: Create a Test Script

Create `test-email.js`:

```javascript
require('dotenv').config();
const { sendEmail } = require('./server/src/utils/email');

sendEmail({
  to: 'your-email@example.com',
  subject: 'Test Email from Hospital System',
  text: 'This is a test email',
  html: '<h1>Test Email</h1><p>If you receive this, Brevo is working!</p>',
  toName: 'Test User'
})
  .then(() => {
    console.log('✅ Email sent successfully!');
    process.exit(0);
  })
  .catch((error) => {
    console.error('❌ Error sending email:', error);
    process.exit(1);
  });
```

Run it:
```bash
node test-email.js
```

## Step 7: Verify in Brevo Dashboard

1. Go to **"Statistics"** in Brevo dashboard
2. Check **"Email"** → **"Statistics"**
3. You should see your sent emails
4. Check delivery status, opens, clicks, etc.

## Email Templates Included

Your backend now sends beautiful HTML emails for:

1. **🎉 Welcome Email** - When users register
2. **✓ Appointment Confirmation** - When appointment is booked
3. **⏰ Appointment Reminder** - Before appointment
4. **🔐 Password Reset** - When password reset is requested
5. **📋 Lab Results** - When lab results are ready

All emails are:
- Professionally designed
- Mobile-responsive
- Include your branding
- Have proper fallback text

## Troubleshooting

### Error: "Invalid API key"

**Solution:**
- Check your API key is correct in `.env`
- Make sure there are no extra spaces
- Verify the key is active in Brevo dashboard

### Error: "Sender email not verified"

**Solution:**
- Go to Brevo dashboard → Senders
- Verify your sender email
- Use a verified email in `BREVO_SENDER_EMAIL`

### Emails not being received

**Solutions:**
1. **Check spam folder**
2. **Verify sender email** in Brevo dashboard
3. **Check Brevo statistics** for delivery status
4. **Test with different email providers** (Gmail, Outlook, etc.)

### Error: "Daily sending limit exceeded"

**Solution:**
- Free plan: 300 emails/day
- Upgrade your Brevo plan if needed
- Or wait until the next day

## Brevo Features You Can Use

### 1. Email Templates

Create reusable templates in Brevo dashboard:
- Go to **"Campaigns"** → **"Templates"**
- Design your template
- Use template ID in your code

### 2. Contact Lists

Manage your users:
- Go to **"Contacts"**
- Import/export contacts
- Create segments

### 3. Email Analytics

Track performance:
- **"Statistics"** → **"Email"**
- View opens, clicks, bounces
- See delivery rates

### 4. Transactional Email Logs

View all sent emails:
- **"Transactional"** → **"Logs"**
- Filter by date, status
- Debug delivery issues

## Production Recommendations

### 1. Domain Authentication

Set up SPF, DKIM, and DMARC:
```
SPF: v=spf1 include:spf.sendinblue.com ~all
DKIM: Add provided keys to DNS
DMARC: v=DMARC1; p=none; rua=mailto:admin@yourdomain.com
```

### 2. Use Custom Domain

Instead of `@brevo.com`, use:
- `noreply@yourhospital.com`
- `appointments@yourhospital.com`

### 3. Monitor Deliverability

- Check bounce rates
- Monitor spam complaints
- Keep sender reputation high

### 4. Handle Unsubscribes

Add unsubscribe links (Brevo does this automatically):
- Users can opt-out
- Comply with email regulations

## API Limits

### Free Plan
- 300 emails/day
- Unlimited contacts
- Email support

### Starter Plan ($25/month)
- 20,000 emails/month
- No daily limit
- Premium support

## Security Best Practices

1. **Never commit** API keys to Git
2. **Use environment variables** for all secrets
3. **Rotate API keys** periodically
4. **Enable** two-factor authentication on Brevo
5. **Monitor** email logs for suspicious activity

## Need Help?

- **Brevo Documentation:** https://developers.brevo.com
- **Support:** help@brevo.com
- **Status Page:** https://status.brevo.com

## Quick Reference

### Environment Variables
```env
BREVO_API_KEY=xkeysib-your-key-here
BREVO_SENDER_EMAIL=noreply@yourdomain.com
BREVO_SENDER_NAME=Hospital Management System
```

### Test Email Function
```javascript
const { sendEmail } = require('./server/src/utils/email');

await sendEmail({
  to: 'user@example.com',
  subject: 'Test',
  html: '<p>Test email</p>',
  toName: 'User Name'
});
```

---

**🎉 You're all set! Your hospital management system now has professional email notifications powered by Brevo!**

