# How to Start All Services


This project uses:
- **MongoDB** (not MySQL from XAMPP)
- **Node.js** (not PHP from XAMPP)

## What You Need to Start

### 1. MongoDB (Database)

**Option A - Using Docker** (Recommended - easiest):
```bash
docker run -d -p 27017:27017 --name mongodb mongo
```

**Option B - If MongoDB is installed locally**:
```bash
# Check if MongoDB service exists
Get-Service -Name MongoDB* 

# Start MongoDB service
Start-Service MongoDB
```

**Option C - Manual start** (if MongoDB is installed):
```bash
mongod --dbpath C:\data\db
```

### 2. Phone Service (Port 4000)

Open **Terminal 1**:
```bash
cd "C:\Users\user\Desktop\Softwarezz Task\phone-service"
node server.js
```

You should see: `Phone validation service running on http://localhost:4000`

### 3. Items API (Port 5000)

Open **Terminal 2** (keep Terminal 1 running):
```bash
cd "C:\Users\user\Desktop\Softwarezz Task\items-api"
node server.js
```

You should see:
```
MongoDB connected
Items API listening on http://localhost:5000
```

### 4. React App (Port 3000)

Already running! ✅

## Quick Start Script

You can create a batch file to start everything:

**start-all.bat**:
```batch
@echo off
echo Starting all services...

start "Phone Service" cmd /k "cd phone-service && node server.js"
timeout /t 2
start "Items API" cmd /k "cd items-api && node server.js"

echo Services starting...
echo Phone Service: http://localhost:4000
echo Items API: http://localhost:5000
echo React App: http://localhost:3000
```

## Verify Everything is Running

Check ports:
```powershell
netstat -ano | findstr ":27017"  # MongoDB
netstat -ano | findstr ":4000"    # Phone Service
netstat -ano | findstr ":5000"    # Items API
netstat -ano | findstr ":3000"    # React App
```

## Troubleshooting

### MongoDB Connection Error

If Items API shows: `Mongo error MongooseServerSelectionError`

**Solution**: Start MongoDB first (see step 1 above)

### Port Already in Use

If you see "port already in use":
- Close the terminal running that service
- Or change the port in `.env` file

