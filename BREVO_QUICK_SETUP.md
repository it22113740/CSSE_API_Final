# ⚡ Brevo Quick Setup (2 Minutes)

Your backend is now configured to use **Brevo** email service! Here's how to get it working:

## 📋 Step 1: Get Brevo Credentials

### Option A: Use Existing Brevo Account
If you already have Brevo credentials, skip to Step 2.

### Option B: Create New Account (2 minutes)
1. Go to https://www.brevo.com
2. Sign up (free - 300 emails/day)
3. Verify your email
4. Get your API key from: Dashboard → SMTP & API → API Keys

## 🔧 Step 2: Update Your .env File

Create or update your `.env` file with these values:

```env
# Server
NODE_ENV=development
PORT=5000

# MongoDB
MONGODB_URI=mongodb://localhost:27017/hospital_management

# JWT
JWT_SECRET=your-secret-key-here
JWT_EXPIRE=7d

# Cloudinary
CLOUDINARY_CLOUD_NAME=your-cloud-name
CLOUDINARY_API_KEY=your-api-key
CLOUDINARY_API_SECRET=your-api-secret

# Brevo Email Service (NEW!)
BREVO_API_KEY=xkeysib-YOUR-ACTUAL-API-KEY-HERE
BREVO_SENDER_EMAIL=noreply@yourdomain.com
BREVO_SENDER_NAME=Hospital Management System

# CORS
CORS_ORIGIN=http://localhost:3000
```

### Where to find your Brevo values:

**BREVO_API_KEY:**
- Login to Brevo
- Click your name (top right) → "SMTP & API"
- Go to "API Keys" tab
- Copy your key (starts with `xkeysib-`)

**BREVO_SENDER_EMAIL:**
- Use any verified email from your Brevo account
- Default: Your Brevo account email
- Or add a custom sender in: Dashboard → Senders & IP

**BREVO_SENDER_NAME:**
- This appears as the "From" name in emails
- Example: "Hospital Management System"

## 📦 Step 3: Install Dependencies

```bash
npm install
```

This installs the Brevo SDK (`@sendinblue/client`).

## 🚀 Step 4: Start Your Server

```bash
npm run dev
```

You should see:
```
✓ Brevo email service configured
✓ Server running on port 5000
```

## ✅ Step 5: Test It!

### Quick Test - Register a User

```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "YOUR-EMAIL@example.com",
    "password": "Password@123",
    "role": "patient"
  }'
```

**Check your email!** You should receive a welcome email. 🎉

## 🎨 Email Templates Included

Your system now sends:
- ✉️ Welcome emails (on registration)
- 📅 Appointment confirmations
- ⏰ Appointment reminders
- 🔑 Password reset emails
- 📋 Lab results notifications

All with beautiful HTML templates!

## 🆘 Troubleshooting

### "Brevo email service not configured"
**Fix:** Make sure your `.env` file has all three Brevo variables set.

### "Invalid API key"
**Fix:** 
- Check your API key in Brevo dashboard
- Make sure it's copied correctly (no extra spaces)
- Ensure it starts with `xkeysib-`

### Emails not received
**Fix:**
1. Check spam folder
2. Verify sender email in Brevo dashboard
3. Check Brevo logs: Dashboard → Transactional → Logs

### "Daily limit exceeded"
**Fix:** Free plan has 300 emails/day. Upgrade or wait until tomorrow.

## 📊 Monitor Your Emails

Check Brevo Dashboard:
- **Statistics → Email** - See sent/delivered/opened
- **Transactional → Logs** - View all sent emails
- **Contacts** - Manage recipients

## 🔒 Security Reminder

- ⚠️ Never commit your `.env` file to Git
- ⚠️ Keep your API key secret
- ⚠️ Rotate keys periodically

## 📚 Full Documentation

See **BREVO_SETUP_GUIDE.md** for:
- Detailed setup instructions
- Domain authentication
- Production recommendations
- Advanced features
- API limits and pricing

---

**That's it! You're ready to send emails! 🚀**

Need help? Check the full guide: `BREVO_SETUP_GUIDE.md`

