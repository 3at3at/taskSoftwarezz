# How to Start Everything - Simple Guide


## What You Need to Do

### Step 1: Start MongoDB

**If you have MongoDB installed locally:**

1. Open **Services** (Win+R, type `services.msc`)
2. Find **"MongoDB"** service
3. Right-click → **Start**

**OR use Command Prompt as Administrator:**
```bash
net start MongoDB
```

**OR if MongoDB is not installed, use Docker:**
```bash
docker run -d -p 27017:27017 --name mongodb mongo
```

### Step 2: Start Phone Service

Open a **new terminal** and run:
```bash
cd "C:\Users\user\Desktop\Softwarezz Task\phone-service"
node server.js
```

Keep this terminal open! You should see:
```
Phone validation service running on http://localhost:4000
```

### Step 3: Start Items API

Open **another new terminal** and run:
```bash
cd "C:\Users\user\Desktop\Softwarezz Task\items-api"
node server.js
```

You should see:
```
MongoDB connected
Items API listening on http://localhost:5000
```

**If you see "Mongo error"**, MongoDB is not running - go back to Step 1!

### Step 4: React App

Already running! ✅ Just refresh your browser.

## Quick Way: Use the Batch File

I created `start-services.bat` for you. Just:

1. **First, make sure MongoDB is running** (Step 1 above)
2. Double-click `start-services.bat`
3. It will open 2 windows (Phone Service + Items API)

## Verify Everything Works

After starting all services, test:

```powershell
# Test Phone Service
Invoke-RestMethod -Uri http://localhost:4000/validate -Method POST -ContentType "application/json" -Body '{"mobile":"+96170666632"}'

# Test Items API
Invoke-RestMethod -Uri http://localhost:5000
```

Both should return JSON responses.

## Summary

You need **3 things running**:

1. ✅ **MongoDB** (port 27017) - Database
2. ✅ **Phone Service** (port 4000) - Phone validation
3. ✅ **Items API** (port 5000) - Backend API
4. ✅ **React App** (port 3000) - Frontend (already running)

**XAMPP is NOT needed!** This is a Node.js project, not PHP.

