# MongoDB is Not Installed - Quick Fix

## ✅ Result: MongoDB is NOT installed on your system

## Easiest Solution: Use Docker (Recommended)

If you have Docker Desktop installed:

```powershell
docker run -d -p 27017:27017 --name mongodb mongo
```

**Check if Docker is installed:**
```powershell
docker --version
```

If Docker is installed, you'll see a version number. If not, you'll get an error.

---

## Alternative: Install MongoDB Community Edition

### Quick Install Steps:

1. **Download MongoDB**:
   - Go to: https://www.mongodb.com/try/download/community
   - Select:
     - Version: Latest (7.0 or 6.0)
     - Platform: Windows
     - Package: MSI
   - Click "Download"

2. **Run the Installer**:
   - Double-click the downloaded `.msi` file
   - Click "Next" through the setup
   - **IMPORTANT**: Check ✅ "Install MongoDB as a Service"
   - **IMPORTANT**: Check ✅ "Install MongoDB Compass" (optional but helpful)
   - Click "Install"

3. **Verify Installation**:
   ```powershell
   Get-Service -Name MongoDB*
   ```

4. **Start MongoDB Service**:
   ```powershell
   Start-Service MongoDB
   ```

---

## After MongoDB is Running

Once MongoDB is installed and running, you can start your services:

### 1. Start Phone Service
```powershell
cd "C:\Users\user\Desktop\Softwarezz Task\phone-service"
node server.js
```

### 2. Start Items API
```powershell
cd "C:\Users\user\Desktop\Softwarezz Task\items-api"
node server.js
```

You should see: `MongoDB connected` ✅

---

## Quick Decision Guide

**Choose one option:**

### Option A: Docker (Fastest - 2 minutes)
- ✅ If you have Docker Desktop installed
- Run: `docker run -d -p 27017:27017 --name mongodb mongo`
- Done!

### Option B: Install MongoDB (10-15 minutes)
- Download and install MongoDB Community Edition
- Follow steps above
- More permanent solution

### Option C: Use MongoDB Atlas (Cloud - Free)
- Sign up at: https://www.mongodb.com/cloud/atlas
- Get free cluster
- Update `.env` file with connection string
- No installation needed!

---

## Which Option Should You Choose?

**If you have Docker**: Use Option A (fastest)

**If you don't have Docker**: Use Option B (install MongoDB)

**If you want cloud solution**: Use Option C (MongoDB Atlas)

---

## Next Steps

1. Choose an option above
2. Get MongoDB running
3. Start Phone Service
4. Start Items API
5. Refresh your React app

Everything should work! 🎉

