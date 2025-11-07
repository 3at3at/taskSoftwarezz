# Quick Start Guide

## Issue: "Failed to fetch items" or "Failed to create"

This usually means the **Items API server is not running**. Follow these steps:

## Step-by-Step Fix

### 1. Start MongoDB (if not running)

**Check if MongoDB is running**:
```powershell
Get-Process -Name mongod
```

**If not running, start MongoDB**:

**Option A - Using Docker** (easiest):
```bash
docker run -d -p 27017:27017 --name mongodb mongo
```

**Option B - Windows Service**:
- Open Services (Win+R, type `services.msc`)
- Find "MongoDB" service
- Right-click → Start

**Option C - Manual start**:
```bash
mongod --dbpath C:\data\db
```

### 2. Start Phone Service

Open a terminal and run:
```bash
cd phone-service
node server.js
```

You should see: `Phone validation service running on http://localhost:4000`

### 3. Start Items API

Open a **NEW terminal** (keep phone-service running) and run:
```bash
cd items-api
node server.js
```

You should see:
```
MongoDB connected
Items API listening on http://localhost:5000
```

**If you see MongoDB connection error**, MongoDB is not running (go back to step 1).

### 4. Start React Client

Open a **NEW terminal** (keep both services running) and run:
```bash
cd items-client
npm install  # Only needed first time
npm start
```

The app will open at `http://localhost:3000`

## Verify Everything is Running

You should have **3 terminals** running:

1. **Terminal 1**: Phone Service (port 4000)
2. **Terminal 2**: Items API (port 5000)  
3. **Terminal 3**: React App (port 3000)

## Quick Test

Test the Items API directly:
```powershell
Invoke-RestMethod -Uri http://localhost:5000 -Method GET
```

Should return: `{ "message": "Items API running" }`

## Common Issues

### MongoDB Connection Refused
- MongoDB is not running
- Solution: Start MongoDB (see step 1)

### Items API not responding
- Items API server is not running
- Solution: Start Items API (see step 3)

### CORS errors
- Items API CORS is configured for `http://localhost:3000`
- Make sure React app is on port 3000
- Solution: Restart both Items API and React app

## Need Help?

Check the detailed guides:
- `items-api/SETUP.md` - Items API setup
- `items-client/TROUBLESHOOTING.md` - Client troubleshooting

