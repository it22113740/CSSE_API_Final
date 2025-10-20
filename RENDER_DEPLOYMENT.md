# 🚀 Render Deployment Guide

## Quick Deploy to Render (Free Tier)

This guide will help you deploy your Hospital Management API to Render with automatic keep-alive to prevent spin-down.

---

## 📋 Prerequisites

- ✅ GitHub account
- ✅ Render account (free: https://render.com)
- ✅ MongoDB Atlas account (free: https://mongodb.com/cloud/atlas)
- ✅ Brevo account (free: https://brevo.com)

---

## 🎯 Step-by-Step Deployment

### Step 1: Push Code to GitHub

```bash
# Initialize git (if not already done)
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit - Hospital Management API"

# Create GitHub repo and push
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO.git
git branch -M main
git push -u origin main
```

---

### Step 2: Set Up MongoDB Atlas

1. Go to https://mongodb.com/cloud/atlas
2. Create free account / Log in
3. Create new cluster (Free tier - M0)
4. Click "Connect" → "Connect your application"
5. Copy connection string:
   ```
   mongodb+srv://username:<password>@cluster0.xxxxx.mongodb.net/hospital_db
   ```
6. Save this for later

---

### Step 3: Deploy to Render

#### 3.1 Create New Web Service

1. Go to https://dashboard.render.com
2. Click "New +"
3. Select "Web Service"
4. Connect your GitHub repository
5. Configure service:

**Basic Info:**
- **Name:** `csse-backend` (or your choice)
- **Region:** Choose nearest
- **Branch:** `main`
- **Runtime:** `Node`

**Build & Deploy:**
- **Build Command:** `npm install`
- **Start Command:** `npm start`

**Instance:**
- **Instance Type:** `Free`

#### 3.2 Set Environment Variables

Click "Advanced" → "Add Environment Variable"

Add these one by one:

```env
NODE_ENV=production

MONGODB_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/hospital_db

JWT_SECRET=your-super-secure-random-string-minimum-32-characters-long

JWT_EXPIRE=7d

BREVO_API_KEY=your-brevo-api-key

BREVO_SENDER_EMAIL=noreply@yourdomain.com

BREVO_SENDER_NAME=Hospital Management System

CORS_ORIGIN=https://your-frontend-url.com

ENABLE_KEEP_ALIVE=true

ENABLE_APPOINTMENT_REMINDERS=true

CLOUDINARY_CLOUD_NAME=your-cloud-name

CLOUDINARY_API_KEY=your-key

CLOUDINARY_API_SECRET=your-secret
```

#### 3.3 Deploy

1. Click "Create Web Service"
2. Wait for deployment (3-5 minutes)
3. Copy your Render URL: `https://csse-backend.onrender.com`

#### 3.4 Update APP_URL

1. Go back to Environment variables
2. Add or update:
   ```
   APP_URL=https://your-app.onrender.com
   ```
3. Save (service will redeploy)

---

### Step 4: Verify Deployment

#### Check Logs

In Render Dashboard:
1. Click your service
2. Click "Logs" tab
3. Look for:
   ```
   ✓ MongoDB Connected
   ✓ Server running on port 10000
   ✓ Keep-alive job started (runs every 14 minutes)
   ✓ Keep-alive ping successful
   ```

#### Test API

```bash
# Health check
curl https://your-app.onrender.com/health

# Should return:
{
  "success": true,
  "message": "Server is running",
  "timestamp": "2024-01-20T...",
  "environment": "production"
}
```

#### Test Swagger UI

Open in browser:
```
https://your-app.onrender.com/api-docs
```

---

## ⚡ Preventing Spin-Down

### What Happens on Free Tier

- Server spins down after 15 minutes of inactivity
- Cold starts take 30-60 seconds
- First request after spin-down is slow

### Our Solution: Keep-Alive Cron Job

✅ **Automatically pings server every 14 minutes**
✅ **Runs only in production**
✅ **No external services needed**
✅ **Zero configuration required**

**How it works:**
```javascript
// Runs every 14 minutes automatically
GET https://your-app.onrender.com/health
```

**Logs you'll see:**
```
[info]: ✓ Keep-alive job started (runs every 14 minutes)
[info]: ✓ Keep-alive ping successful
```

---

## 🔍 Monitoring

### Render Dashboard

- **Logs:** Real-time logs
- **Metrics:** CPU, Memory, Bandwidth
- **Events:** Deployments, restarts
- **Health Checks:** Automatic

### Check Keep-Alive Status

In logs, look for every 14 minutes:
```
[info]: ✓ Keep-alive ping successful
```

If you see this regularly, your server won't spin down! 🎉

---

## 🎛️ Optional Features

### Enable Appointment Reminders

```env
ENABLE_APPOINTMENT_REMINDERS=true
```

Sends emails 24 hours before appointments.

### Enable Database Cleanup

```env
ENABLE_CLEANUP=true
```

Removes old incomplete registrations daily at 2 AM.

### Enable Daily Stats

```env
ENABLE_DAILY_STATS=true
```

Logs system statistics daily at 8 AM.

---

## 🔧 Troubleshooting

### Server Still Spinning Down

**Check:**
1. ✅ `NODE_ENV=production` set
2. ✅ `APP_URL` matches your Render URL exactly
3. ✅ `ENABLE_KEEP_ALIVE=true` set
4. ✅ Logs show keep-alive pings

**Solution:**
Redeploy with correct environment variables.

### Database Connection Fails

**Check:**
1. MongoDB Atlas IP whitelist (allow 0.0.0.0/0)
2. Connection string is correct
3. Password has no special characters (or URL encoded)

### Email Service Not Working

**Check:**
1. Brevo API key is valid
2. Sender email is verified in Brevo
3. `ENABLE_APPOINTMENT_REMINDERS=true` if needed

---

## 💰 Cost Breakdown

### Free Tier Limits

**Render Free:**
- ✅ 750 hours/month (always on with keep-alive)
- ✅ 512 MB RAM
- ✅ 0.1 CPU
- ✅ SSL included
- ⚠️ Spins down after 15 min (solved with keep-alive)

**MongoDB Atlas Free:**
- ✅ 512 MB storage
- ✅ Shared RAM
- ✅ Good for testing/small apps

**Brevo Free:**
- ✅ 300 emails/day
- ✅ Unlimited contacts

**Total Monthly Cost: $0** 🎉

---

## 🚀 Going to Production

### Upgrade When Needed

**Render Starter ($7/month):**
- No spin-down
- Better performance
- More resources

**MongoDB Atlas Shared ($9/month):**
- 2-5 GB storage
- Dedicated resources

**Brevo Paid Plans:**
- More emails
- Advanced features

---

## 📝 Deployment Checklist

### Pre-Deployment
- [ ] Code pushed to GitHub
- [ ] MongoDB Atlas cluster created
- [ ] Connection string saved
- [ ] Brevo account set up
- [ ] API key obtained

### Render Setup
- [ ] Web service created
- [ ] GitHub repo connected
- [ ] Build/Start commands set
- [ ] All environment variables added
- [ ] Service deployed successfully

### Post-Deployment
- [ ] Health endpoint working
- [ ] Swagger UI accessible
- [ ] Logs show no errors
- [ ] Keep-alive pings working
- [ ] Database connected
- [ ] Test API endpoints

### Optional
- [ ] Custom domain configured
- [ ] Appointment reminders enabled
- [ ] Monitoring set up
- [ ] Backups configured

---

## 🎉 Success!

Your API is now deployed and will stay active 24/7 on Render free tier!

**Your API:**
```
https://your-app.onrender.com
```

**Swagger Docs:**
```
https://your-app.onrender.com/api-docs
```

**Health Check:**
```
https://your-app.onrender.com/health
```

---

## 📚 Additional Resources

- **Render Docs:** https://render.com/docs
- **MongoDB Atlas:** https://docs.atlas.mongodb.com
- **Brevo API:** https://developers.brevo.com
- **Cron Jobs Guide:** See `CRON_JOBS_GUIDE.md`

---

## 🆘 Need Help?

**Common Issues:**
- Server spinning down → Check keep-alive logs
- Database errors → Verify connection string
- Email not sending → Check Brevo config

**Check Logs:**
```
Render Dashboard → Your Service → Logs
```

**Test Locally First:**
```bash
npm run dev
```

---

**You're all set! Your Hospital Management API is live and won't sleep! 🚀**

