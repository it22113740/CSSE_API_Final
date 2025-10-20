# Quick Start Guide

Get your Hospital Management System backend up and running in minutes!

## Prerequisites Check

Before starting, ensure you have:
- ✅ Node.js installed (v14+) - Check with `node --version`
- ✅ MongoDB installed or Atlas account
- ✅ Git installed
- ✅ Text editor (VS Code recommended)

## Step-by-Step Setup

### 1. Install Dependencies (1 minute)

```bash
cd /Users/siritharsanthosh/Desktop/CSSE_backend
npm install
```

Wait for all packages to install...

### 2. Configure Environment Variables (2 minutes)

Create a `.env` file in the root directory:

```bash
# Copy the example file
cp .env.example .env
```

Open `.env` and update these MINIMUM required values:

```env
# Required - MongoDB Connection
MONGODB_URI=mongodb://localhost:27017/hospital_management

# Required - JWT Secret (use any random string for development)
JWT_SECRET=my-super-secret-key-for-development-only

# Optional but Recommended - Cloudinary (for file uploads)
CLOUDINARY_CLOUD_NAME=your-cloud-name
CLOUDINARY_API_KEY=your-api-key
CLOUDINARY_API_SECRET=your-api-secret

# Optional - Email (for notifications)
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=your-app-password
```

**Note:** You can start without Cloudinary and Email - file uploads and email notifications just won't work until configured.

### 3. Start MongoDB (1 minute)

**Option A - Local MongoDB:**
```bash
# macOS (if installed via Homebrew)
brew services start mongodb-community

# Or using mongod directly
mongod --dbpath ~/data/db
```

**Option B - MongoDB Atlas:**
Update `MONGODB_URI` in `.env` with your Atlas connection string:
```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/hospital_management
```

### 4. Start the Server (10 seconds)

```bash
npm run dev
```

You should see:
```
Server running in development mode on port 5000
API Documentation available at http://localhost:5000/api-docs
Health check available at http://localhost:5000/health
MongoDB Connected: localhost
```

### 5. Test the API (30 seconds)

**Method 1: Browser**
- Open: http://localhost:5000/health
- Should see: `{"success": true, "message": "Server is running", ...}`

**Method 2: Swagger UI**
- Open: http://localhost:5000/api-docs
- Explore all available endpoints interactively

**Method 3: curl**
```bash
curl http://localhost:5000/health
```

## Your First API Calls

### 1. Register a User

```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "Password@123",
    "role": "patient"
  }'
```

Save the token from the response!

### 2. Login

```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "Password@123"
  }'
```

### 3. Get Hospitals (using your token)

```bash
curl http://localhost:5000/api/hospitals \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

## Common Issues & Solutions

### Issue: "MongoDB connection error"
**Solution:** 
- Check MongoDB is running: `brew services list` (macOS)
- Verify MONGODB_URI in `.env`
- For Atlas, check your IP is whitelisted

### Issue: "Port 5000 already in use"
**Solution:** 
- Change PORT in `.env` to 5001 or another available port
- Or kill the process using port 5000

### Issue: "JWT secret error"
**Solution:** 
- Ensure JWT_SECRET is set in `.env`
- Must be a non-empty string

### Issue: "Cannot find module"
**Solution:** 
- Run `npm install` again
- Delete `node_modules` and `package-lock.json`, then run `npm install`

## Next Steps

### 1. Create Sample Data

Use the Swagger UI (http://localhost:5000/api-docs) to:
1. Create a hospital (requires admin token)
2. Create a department
3. Create a doctor
4. Create appointments

### 2. Explore the API

- Read [API_DOCUMENTATION.md](./API_DOCUMENTATION.md) for detailed endpoint documentation
- Use Swagger UI to test endpoints interactively
- Check [README.md](./README.md) for architecture details

### 3. Set Up Optional Services

**Cloudinary (for file uploads):**
1. Sign up at https://cloudinary.com
2. Get your credentials from dashboard
3. Update `.env` with your credentials

**Email (for notifications):**
1. Enable "App Passwords" in Gmail settings
2. Create an app password
3. Update EMAIL_USER and EMAIL_PASSWORD in `.env`

## Development Workflow

### Starting Development
```bash
npm run dev  # Auto-restarts on file changes
```

### Checking Logs
```bash
# View error logs
tail -f logs/error.log

# View all logs
tail -f logs/combined.log
```

### Testing an Endpoint
1. Open Swagger UI: http://localhost:5000/api-docs
2. Find your endpoint
3. Click "Try it out"
4. Fill in parameters
5. Execute and see response

## Project Structure Quick Reference

```
server/src/
├── models/         → Database schemas (Mongoose)
├── controllers/    → Business logic
├── routes/         → API endpoints
├── middleware/     → Auth, validation, error handling
├── utils/          → Helper functions
├── schemas/        → Request validation (Joi)
└── config/         → Configuration files
```

## Useful Commands

```bash
# Start server (development)
npm run dev

# Start server (production)
npm start

# View logs in real-time
tail -f logs/combined.log

# Check MongoDB connection
mongo hospital_management --eval "db.stats()"

# Test health endpoint
curl http://localhost:5000/health
```

## Default Credentials

After first registration, you can create admin users through the database or API.

**Sample Admin Creation (in MongoDB shell):**
```javascript
use hospital_management

// First create a user via API, then update role to admin
db.users.updateOne(
  {email: "admin@hospital.com"},
  {$set: {role: "admin"}}
)
```

## Support

- 📖 Full API Docs: [API_DOCUMENTATION.md](./API_DOCUMENTATION.md)
- 🔍 Interactive API: http://localhost:5000/api-docs
- 📚 Architecture: [README.md](./README.md)

## Success Checklist

- ✅ Dependencies installed
- ✅ `.env` file configured
- ✅ MongoDB running
- ✅ Server started successfully
- ✅ Health check returns success
- ✅ Swagger UI accessible
- ✅ First user registered
- ✅ First login successful

**You're all set! Happy coding! 🚀**

---

**Having issues?** Double-check:
1. Node.js version (should be v14+)
2. MongoDB is running
3. `.env` file exists and has correct values
4. Port 5000 is available
5. No typos in environment variables

