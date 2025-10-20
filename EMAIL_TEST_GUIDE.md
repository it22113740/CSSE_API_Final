# 📧 Email Testing Guide

## Overview

I've created test scripts to verify that your Brevo email service is working correctly. These scripts will send test emails to **siritharsanthosh@gmail.com**.

---

## 🚀 Quick Start

### Option 1: Quick Test (Single Email)

Sends one welcome email to test basic functionality:

```bash
npm run test:email:quick
```

**What it does:**
- ✅ Checks Brevo configuration
- ✅ Sends a welcome email
- ✅ Provides quick feedback

**Expected output:**
```
📧 Quick Email Test

Sending test email to: siritharsanthosh@gmail.com

✅ Email sent successfully!

📬 Check your inbox at: siritharsanthosh@gmail.com
(Check spam folder if you don't see it)
```

---

### Option 2: Full Test Suite (All Email Types)

Tests all 5 email templates:

```bash
npm run test:email
```

**What it tests:**
1. ✅ Welcome Email
2. ✅ Appointment Confirmation
3. ✅ Appointment Reminder
4. ✅ Password Reset
5. ✅ Lab Results Notification

**Expected output:**
```
🧪 Email Service Test

====================

📋 Checking Configuration...

BREVO_API_KEY: ✅ Set
BREVO_SENDER_EMAIL: noreply@hospital.com
BREVO_SENDER_NAME: Hospital Management System


🚀 Starting Email Tests...

Test 1: Sending Welcome Email...
✅ Welcome email sent successfully!

Test 2: Sending Appointment Confirmation...
✅ Appointment confirmation sent successfully!

Test 3: Sending Appointment Reminder...
✅ Appointment reminder sent successfully!

Test 4: Sending Password Reset Email...
✅ Password reset email sent successfully!

Test 5: Sending Lab Results Notification...
✅ Lab results notification sent successfully!


📊 Test Summary
===============

Total Tests: 5
Passed: 5 ✅
Failed: 0 ❌
Success Rate: 100.0%

🎉 All tests passed! Email service is working correctly.

📧 Check your inbox at: siritharsanthosh@gmail.com

Note: Emails might take a few minutes to arrive.
Check your spam folder if you don't see them.
```

---

## 📋 Prerequisites

### 1. Brevo Account Setup

You need:
- ✅ Brevo account (free tier works)
- ✅ API key from Brevo dashboard
- ✅ Verified sender email

**Get your API key:**
1. Go to https://app.brevo.com
2. Navigate to **SMTP & API** → **API Keys**
3. Create a new API key
4. Copy the key

### 2. Environment Variables

Make sure your `.env` file has these variables:

```env
# Brevo Email Service
BREVO_API_KEY=your-actual-api-key-here
BREVO_SENDER_EMAIL=noreply@yourdomain.com
BREVO_SENDER_NAME=Hospital Management System
```

**Example:**
```env
BREVO_API_KEY=xkeysib-abc123def456ghi789jkl012mno345pqr678stu901vwx234yz
BREVO_SENDER_EMAIL=noreply@hospital.com
BREVO_SENDER_NAME=City General Hospital
```

---

## 🧪 Running the Tests

### Method 1: Using npm scripts (Recommended)

**Quick Test:**
```bash
npm run test:email:quick
```

**Full Test:**
```bash
npm run test:email
```

### Method 2: Direct Node execution

**Quick Test:**
```bash
node test-email-quick.js
```

**Full Test:**
```bash
node test-email.js
```

---

## 📧 What Emails Will Be Sent

### 1. Welcome Email
**Subject:** Welcome to Hospital Management System  
**Content:** Welcome message with account details

### 2. Appointment Confirmation
**Subject:** Appointment Confirmed - January 25, 2024  
**Content:** Appointment details with doctor, time, and location

### 3. Appointment Reminder
**Subject:** Reminder: Upcoming Appointment Tomorrow  
**Content:** Reminder about tomorrow's appointment

### 4. Password Reset
**Subject:** Reset Your Password  
**Content:** Password reset link (test link)

### 5. Lab Results Notification
**Subject:** Your Lab Results Are Ready  
**Content:** Notification that lab results are available

---

## ✅ Verifying Success

After running the tests:

### 1. Check Console Output
Look for ✅ success messages for each test

### 2. Check Email Inbox
- **Primary inbox:** siritharsanthosh@gmail.com
- **Spam folder:** Check if emails went to spam
- **Time:** Emails should arrive within 1-5 minutes

### 3. Email Content
Each email should:
- ✅ Have proper HTML formatting
- ✅ Display correctly on mobile and desktop
- ✅ Have working links (where applicable)
- ✅ Show correct sender name and email

---

## 🔧 Troubleshooting

### Error: "BREVO_API_KEY is not set"

**Solution:**
```bash
# Add to .env file
BREVO_API_KEY=your-key-here
BREVO_SENDER_EMAIL=noreply@yourdomain.com
BREVO_SENDER_NAME=Hospital System
```

### Error: "Failed to send email"

**Possible causes:**
1. **Invalid API key**
   - Verify key in Brevo dashboard
   - Make sure no extra spaces in .env

2. **Sender email not verified**
   - Go to Brevo dashboard → Senders
   - Verify your sender email address

3. **Rate limit exceeded**
   - Free tier: 300 emails/day
   - Wait and try again later

4. **Network issues**
   - Check internet connection
   - Try again

### Emails Not Arriving

**Checklist:**
- [ ] Check spam/junk folder
- [ ] Wait 5-10 minutes (delays can happen)
- [ ] Verify recipient email is correct
- [ ] Check Brevo dashboard for send logs
- [ ] Ensure daily sending limit not exceeded

### Error: "Cannot find module"

**Solution:**
```bash
# Install dependencies
npm install

# Then run test again
npm run test:email:quick
```

---

## 📊 Brevo Dashboard

After sending emails, check your Brevo dashboard:

**URL:** https://app.brevo.com/statistics/email

**What to check:**
- ✅ Sent count increased
- ✅ Delivery status (delivered/bounced)
- ✅ Open rates
- ✅ Click rates (for links in emails)

---

## 🎯 Testing Different Scenarios

### Test with Different Email Address

Edit the scripts to change recipient:

**test-email-quick.js:**
```javascript
const TEST_EMAIL = 'your-email@example.com';
```

**test-email.js:**
```javascript
const TEST_EMAIL = 'your-email@example.com';
```

Then run:
```bash
npm run test:email:quick
```

### Test Individual Email Types

You can modify `test-email-quick.js` to test specific types:

```javascript
// Test appointment confirmation
emailService.sendAppointmentConfirmation(
  'siritharsanthosh@gmail.com',
  'Sirithar Santhosh',
  {
    date: new Date('2024-01-25T10:00:00Z'),
    time: '10:00 AM',
    doctorName: 'Dr. Sarah Johnson',
    department: 'Cardiology',
    location: 'City General Hospital'
  }
);
```

---

## 📝 Files Created

1. **`test-email.js`** - Full test suite (all 5 email types)
2. **`test-email-quick.js`** - Quick single email test
3. **`EMAIL_TEST_GUIDE.md`** - This guide
4. **Updated `package.json`** - Added test scripts

---

## 🚀 Next Steps

After confirming emails work:

1. **Test in Production Flow:**
   - Register a new user
   - Book an appointment
   - Request password reset
   - Verify emails are sent automatically

2. **Customize Email Templates:**
   - Edit `server/src/utils/email.js`
   - Update HTML templates
   - Add your branding

3. **Monitor Email Delivery:**
   - Check Brevo dashboard regularly
   - Monitor bounce rates
   - Track open rates

---

## 📞 Support

**Brevo Support:**
- Documentation: https://developers.brevo.com/
- Support: https://help.brevo.com/

**Common Limits (Free Tier):**
- 300 emails per day
- Unlimited contacts
- API access included

**Upgrade if needed:**
- https://www.brevo.com/pricing/

---

## ✅ Quick Checklist

Before running tests:
- [ ] Brevo account created
- [ ] API key obtained
- [ ] Sender email verified in Brevo
- [ ] `.env` file configured
- [ ] Dependencies installed (`npm install`)

Run tests:
- [ ] Quick test passed (`npm run test:email:quick`)
- [ ] Full test passed (`npm run test:email`)
- [ ] Emails received in inbox
- [ ] Emails display correctly

---

## 🎉 Success Criteria

Your email service is working correctly if:
- ✅ All tests pass (5/5)
- ✅ Emails arrive in inbox
- ✅ HTML formatting looks good
- ✅ Links work (where applicable)
- ✅ No errors in console
- ✅ Brevo dashboard shows successful sends

---

**Ready to test? Run:**
```bash
npm run test:email:quick
```

**Then check:** siritharsanthosh@gmail.com 📧

