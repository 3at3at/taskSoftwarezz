# MongoDB Setup Guide

## You're in Command Prompt (CMD), not PowerShell

The `Get-Service` command only works in **PowerShell**, not in regular CMD.

## Quick Check: Is MongoDB Running?

### Option 1: Use the Batch File
Double-click `check-mongodb.bat` - it will check if MongoDB is running.

### Option 2: Manual Check in CMD
```cmd
REM Check if MongoDB process is running
tasklist | findstr mongod

REM Check if port 27017 is in use
netstat -ano | findstr :27017
```

## How to Start MongoDB

### Method 1: Windows Service (If MongoDB is Installed)

1. **Open Services**:
   - Press `Win + R`
   - Type: `services.msc`
   - Press Enter

2. **Find MongoDB**:
   - Look for "MongoDB" in the list
   - Right-click → **Start**

### Method 2: Command Line (If MongoDB is Installed)

**In CMD (as Administrator)**:
```cmd
net start MongoDB
```

**Or if service has different name**:
```cmd
net start | findstr -i mongo
```

### Method 3: Manual Start (If MongoDB is Installed)

```cmd
mongod --dbpath C:\data\db
```

**Note**: You need to create the data directory first:
```cmd
mkdir C:\data\db
mongod --dbpath C:\data\db
```

### Method 4: Using Docker (Easiest if Docker is installed)

```cmd
docker run -d -p 27017:27017 --name mongodb mongo
```

Check if it's running:
```cmd
docker ps
```

## Is MongoDB Installed?

### Check in CMD:
```cmd
where mongod
```

If you see a path, MongoDB is installed. If you see "INFO: Could not find files", MongoDB is not installed.

### Check Installation Location:
```cmd
dir "C:\Program Files\MongoDB" 2>nul
dir "C:\Program Files (x86)\MongoDB" 2>nul
```

## Install MongoDB (If Not Installed)

### Option A: Download MongoDB Community Edition
1. Go to: https://www.mongodb.com/try/download/community
2. Download Windows installer
3. Run installer
4. Choose "Complete" installation
5. **Important**: Check "Install MongoDB as a Service" during installation

### Option B: Use Docker (Recommended - No Installation Needed)
1. Install Docker Desktop: https://www.docker.com/products/docker-desktop
2. Run: `docker run -d -p 27017:27017 --name mongodb mongo`

## Verify MongoDB is Running

After starting MongoDB, verify it's working:

```cmd
REM Check process
tasklist | findstr mongod

REM Check port
netstat -ano | findstr :27017

REM Test connection (if mongosh is installed)
mongosh mongodb://127.0.0.1:27017
```

## Quick Test

Once MongoDB is running, start Items API:
```cmd
cd "C:\Users\user\Desktop\Softwarezz Task\items-api"
node server.js
```

You should see: `MongoDB connected` ✅

If you see: `Mongo error` ❌ - MongoDB is not running or not accessible.

## Summary

1. **Check if MongoDB is installed**: `where mongod`
2. **Check if it's running**: `tasklist | findstr mongod`
3. **Start MongoDB**:
   - Service: `services.msc` → Find MongoDB → Start
   - Or: `net start MongoDB` (as Admin)
   - Or: `mongod --dbpath C:\data\db`
   - Or: Docker (if installed)

