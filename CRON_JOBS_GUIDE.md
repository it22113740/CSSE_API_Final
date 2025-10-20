# ⏰ Cron Jobs Guide

## Overview

This system includes automated cron jobs to handle recurring tasks and prevent Render free tier from spinning down due to inactivity.

---

## 🚀 Quick Start

### 1. Enable Keep-Alive (Prevent Render Spin-Down)

Add to your `.env` file:
```env
# App URL for self-ping (replace with your Render URL)
APP_URL=https://your-app.onrender.com

# Enable keep-alive job (default: true in production)
ENABLE_KEEP_ALIVE=true
```

### 2. Start Your Server

```bash
npm start
```

The cron jobs will start automatically!

---

## 📋 Available Cron Jobs

### 1. **Keep-Alive Job** 🔄

**Purpose:** Prevents Render free tier from spinning down  
**Schedule:** Every 14 minutes  
**Status:** Enabled by default in production

**How it works:**
- Pings your server's `/health` endpoint every 14 minutes
- Render spins down after 15 minutes of inactivity
- This keeps your service active 24/7

**Configuration:**
```env
ENABLE_KEEP_ALIVE=true
APP_URL=https://your-app.onrender.com
```

**Note:** Only runs in production environment (`NODE_ENV=production`)

---

### 2. **Appointment Reminders** 📧

**Purpose:** Sends email reminders 24 hours before appointments  
**Schedule:** Every hour  
**Status:** Disabled by default (opt-in)

**How it works:**
- Runs every hour to check for tomorrow's appointments
- Sends email reminders to patients
- Only sends for appointments that haven't been cancelled

**Configuration:**
```env
ENABLE_APPOINTMENT_REMINDERS=true

# Email service must be configured
BREVO_API_KEY=your-key
BREVO_SENDER_EMAIL=noreply@hospital.com
BREVO_SENDER_NAME=Hospital System
```

**Enable:**
```env
ENABLE_APPOINTMENT_REMINDERS=true
```

---

### 3. **Cleanup Old Registrations** 🧹

**Purpose:** Removes incomplete registrations older than 7 days  
**Schedule:** Daily at 2:00 AM  
**Status:** Disabled by default (opt-in)

**How it works:**
- Runs daily at 2 AM
- Deletes registration records that:
  - Were never completed
  - Are older than 7 days
- Keeps database clean

**Enable:**
```env
ENABLE_CLEANUP=true
```

---

### 4. **Daily Statistics** 📊

**Purpose:** Logs system statistics daily  
**Schedule:** Daily at 8:00 AM  
**Status:** Disabled by default (opt-in)

**How it works:**
- Counts total users, patients, doctors
- Counts today's appointments
- Logs statistics to console/logs

**Enable:**
```env
ENABLE_DAILY_STATS=true
```

---

## 🔧 Configuration

### Complete .env Configuration

```env
# Node Environment
NODE_ENV=production

# Server Configuration
PORT=5000
APP_URL=https://your-app.onrender.com

# MongoDB
MONGODB_URI=your-mongodb-connection-string

# JWT
JWT_SECRET=your-jwt-secret
JWT_EXPIRE=7d

# CORS
CORS_ORIGIN=https://your-frontend.com

# Brevo Email Service (required for reminders)
BREVO_API_KEY=your-brevo-api-key
BREVO_SENDER_EMAIL=noreply@hospital.com
BREVO_SENDER_NAME=Hospital Management System

# Cron Jobs Configuration
ENABLE_KEEP_ALIVE=true              # Prevent Render spin-down
ENABLE_APPOINTMENT_REMINDERS=true   # Send email reminders
ENABLE_CLEANUP=true                 # Clean old data
ENABLE_DAILY_STATS=true             # Log statistics
```

---

## 🎯 Render Deployment Setup

### Step 1: Deploy to Render

1. Go to https://render.com
2. Create new Web Service
3. Connect your GitHub repository
4. Configure:
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
   - **Environment:** `Node`

### Step 2: Set Environment Variables

In Render Dashboard → Environment:

```
NODE_ENV=production
APP_URL=https://YOUR-APP-NAME.onrender.com
ENABLE_KEEP_ALIVE=true
MONGODB_URI=your-mongodb-connection
JWT_SECRET=your-secret
BREVO_API_KEY=your-key
```

### Step 3: Get Your Render URL

After deployment, copy your Render URL:
```
https://csse-backend.onrender.com
```

Update `APP_URL` in environment variables with this URL.

### Step 4: Verify

Check your Render logs for:
```
✓ Keep-alive job started (runs every 14 minutes)
✓ Keep-alive ping successful
```

---

## 📊 Monitoring

### Check Logs

**Local Development:**
```bash
npm run dev
```

Look for:
```
[info]: Starting cron jobs...
[info]: ✓ Keep-alive job started (runs every 14 minutes)
[info]: ✓ Keep-alive ping successful
```

**Render Dashboard:**
- Go to your service
- Click "Logs" tab
- Look for cron job messages

---

## 🧪 Testing Cron Jobs Locally

### Test Keep-Alive

```bash
# Start server
npm run dev

# In another terminal, check logs
# You should see keep-alive pings every 14 minutes
```

### Manually Trigger Keep-Alive

Create a test script `test-keepalive.js`:
```javascript
const axios = require('axios');

axios.get('http://localhost:5000/health')
  .then(response => {
    console.log('✅ Health check successful:', response.data);
  })
  .catch(error => {
    console.error('❌ Health check failed:', error.message);
  });
```

Run:
```bash
node test-keepalive.js
```

### Test Appointment Reminders

1. Create an appointment for tomorrow
2. Wait for the next hour (or modify cron schedule to run more frequently for testing)
3. Check logs for reminder emails sent

**Quick test (modify schedule temporarily):**

Edit `server/src/jobs/cronJobs.js`:
```javascript
// Change from:
const appointmentRemindersJob = cron.schedule('0 * * * *', async () => {

// To (runs every minute for testing):
const appointmentRemindersJob = cron.schedule('* * * * *', async () => {
```

---

## 🔍 Troubleshooting

### Keep-Alive Not Working

**Issue:** Server still spinning down

**Solutions:**

1. **Check APP_URL:**
   ```env
   # Must match your actual Render URL
   APP_URL=https://your-app.onrender.com
   ```

2. **Check NODE_ENV:**
   ```env
   # Keep-alive only runs in production
   NODE_ENV=production
   ```

3. **Check logs:**
   ```
   [info]: ✓ Keep-alive job started (runs every 14 minutes)
   [info]: ✓ Keep-alive ping successful
   ```

4. **Verify ENABLE_KEEP_ALIVE:**
   ```env
   ENABLE_KEEP_ALIVE=true
   ```

---

### Reminder Emails Not Sending

**Issue:** Appointment reminders not being sent

**Solutions:**

1. **Enable the job:**
   ```env
   ENABLE_APPOINTMENT_REMINDERS=true
   ```

2. **Configure Brevo:**
   ```env
   BREVO_API_KEY=your-key
   BREVO_SENDER_EMAIL=noreply@hospital.com
   ```

3. **Check appointments exist:**
   - Must be scheduled for tomorrow
   - Must not be cancelled

4. **Check logs:**
   ```
   [info]: Running appointment reminders job...
   [info]: Reminder sent for appointment: 123abc
   [info]: Sent 3 reminders
   ```

---

### Cron Jobs Not Starting

**Issue:** No cron job logs appear

**Solutions:**

1. **Check file exists:**
   ```bash
   ls server/src/jobs/cronJobs.js
   ```

2. **Check dependencies installed:**
   ```bash
   npm install node-cron axios
   ```

3. **Check server.js imports:**
   ```javascript
   const { startCronJobs } = require('./jobs/cronJobs');
   ```

4. **Restart server:**
   ```bash
   npm run dev
   ```

---

## 📈 Performance Impact

### Resource Usage

**Keep-Alive Job:**
- CPU: Minimal (< 1%)
- Memory: ~1MB
- Network: ~1KB per ping
- Cost: FREE (prevents spin-down)

**Appointment Reminders:**
- CPU: Low (depends on appointment count)
- Memory: ~5-10MB during execution
- Network: ~5KB per email
- Runs: Hourly

**Cleanup Job:**
- CPU: Low
- Memory: ~5MB
- Runs: Daily at 2 AM

---

## 🎛️ Advanced Configuration

### Custom Schedule

Edit `server/src/jobs/cronJobs.js`:

```javascript
// Keep-alive every 10 minutes instead of 14
const keepAliveJob = cron.schedule('*/10 * * * *', async () => {
  // ...
});

// Reminders every 30 minutes
const appointmentRemindersJob = cron.schedule('*/30 * * * *', async () => {
  // ...
});
```

### Cron Schedule Format

```
 * * * * *
 │ │ │ │ │
 │ │ │ │ └─── Day of week (0-7, 0 and 7 = Sunday)
 │ │ │ └───── Month (1-12)
 │ │ └─────── Day of month (1-31)
 │ └───────── Hour (0-23)
 └─────────── Minute (0-59)
```

**Examples:**
- `*/14 * * * *` - Every 14 minutes
- `0 * * * *` - Every hour at minute 0
- `0 2 * * *` - Daily at 2:00 AM
- `0 8 * * *` - Daily at 8:00 AM
- `0 0 * * 0` - Weekly on Sunday at midnight

---

## 🚀 Alternative: External Cron Services

Instead of self-ping, you can use external services (may be more reliable):

### Option 1: Cron-Job.org (Free)

1. Go to https://cron-job.org
2. Create free account
3. Add new cron job:
   - **URL:** `https://your-app.onrender.com/health`
   - **Interval:** Every 14 minutes
   - **Enable:** Yes

### Option 2: UptimeRobot (Free)

1. Go to https://uptimerobot.com
2. Create free account
3. Add new monitor:
   - **Type:** HTTP(s)
   - **URL:** `https://your-app.onrender.com/health`
   - **Interval:** 5 minutes (free tier)

### Option 3: EasyCron (Free Tier)

1. Go to https://www.easycron.com
2. Create free account
3. Add cron job:
   - **URL:** `https://your-app.onrender.com/health`
   - **Schedule:** */14 * * * *

**Benefits:**
- More reliable (external service)
- Email alerts if server is down
- Monitoring dashboard
- No server resources used

---

## ✅ Checklist

### Local Development
- [ ] Dependencies installed (`node-cron`, `axios`)
- [ ] Cron jobs file created
- [ ] Server.js updated
- [ ] Server starts without errors
- [ ] See "Starting cron jobs" in logs

### Production (Render)
- [ ] `NODE_ENV=production` set
- [ ] `APP_URL` matches Render URL
- [ ] `ENABLE_KEEP_ALIVE=true` set
- [ ] Server deployed successfully
- [ ] Check logs for keep-alive pings
- [ ] Verify server doesn't spin down

### Optional Features
- [ ] `ENABLE_APPOINTMENT_REMINDERS` (if needed)
- [ ] `ENABLE_CLEANUP` (if needed)
- [ ] `ENABLE_DAILY_STATS` (if needed)
- [ ] Brevo configured (for reminders)

---

## 📚 Files Created

1. **`server/src/jobs/cronJobs.js`** - Cron jobs implementation
2. **`server/src/server.js`** - Updated with cron job integration
3. **`CRON_JOBS_GUIDE.md`** - This guide
4. **Updated `package.json`** - Added dependencies

---

## 🎉 Summary

**What You Get:**
- ✅ Automatic keep-alive pings (no more spin-down!)
- ✅ Appointment reminder emails (optional)
- ✅ Database cleanup (optional)
- ✅ Daily statistics (optional)
- ✅ Easy configuration via .env
- ✅ Production-ready

**Next Steps:**
1. Update `.env` with `APP_URL`
2. Set `ENABLE_KEEP_ALIVE=true`
3. Deploy to Render
4. Check logs to verify it's working

Your server will now stay active 24/7 on Render free tier! 🚀

