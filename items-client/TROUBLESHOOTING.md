# Troubleshooting Guide

## Common Issues

### 1. "Failed to fetch items" or "Cannot connect to server"

**Cause**: Items API server is not running

**Solution**:
1. Open a new terminal
2. Navigate to items-api: `cd items-api`
3. Start the server: `node server.js`
4. You should see: `Items API listening on http://localhost:5000`
5. Refresh the React app

### 2. "MongoDB connection error" in Items API

**Cause**: MongoDB is not running

**Solution**:
1. **Check if MongoDB is running**:
   ```bash
   # Windows PowerShell:
   Get-Process -Name mongod
   ```

2. **Start MongoDB**:
   - **Windows**: Start MongoDB service from Services
   - **Docker**: `docker run -d -p 27017:27017 --name mongodb mongo`
   - **Manual**: `mongod --dbpath <your-data-path>`

3. **Verify connection**:
   ```bash
   mongosh mongodb://127.0.0.1:27017
   ```

### 3. CORS Errors in Browser Console

**Error**: `Access to XMLHttpRequest blocked by CORS policy`

**Solution**:
- Make sure Items API is running
- Check that CORS is enabled in `items-api/server.js`
- Verify React app is on `http://localhost:3000`
- Clear browser cache and refresh

### 4. "Invalid mobile number" when creating item

**Cause**: Phone validation service is not running or number format is wrong

**Solution**:
1. **Check Phone Service is running**:
   - Should be on `http://localhost:4000`
   - Start it: `cd phone-service && node server.js`

2. **Check mobile number format**:
   - Must start with `+` (e.g., `+96170666632`)
   - Include country code
   - Examples: `+1`, `+44`, `+961`, `+91`

### 5. Items not saving/updating

**Cause**: MongoDB connection issue

**Solution**:
1. Check Items API console for MongoDB errors
2. Verify MongoDB is running (see issue #2)
3. Check `.env` file has correct `MONGO_URI`
4. Restart Items API server

### 6. React App won't start

**Error**: `Cannot find module` or dependency errors

**Solution**:
1. **Install dependencies**:
   ```bash
   cd items-client
   npm install
   ```

2. **Clear cache and reinstall**:
   ```bash
   rm -rf node_modules package-lock.json
   npm install
   ```

3. **Check Node.js version**:
   ```bash
   node --version  # Should be v14 or higher
   ```

## Quick Health Check

Run these commands to verify everything is working:

1. **Phone Service**:
   ```bash
   curl http://localhost:4000/validate -X POST -H "Content-Type: application/json" -d '{"mobile":"+96170666632"}'
   ```

2. **Items API**:
   ```bash
   curl http://localhost:5000
   ```

3. **MongoDB**:
   ```bash
   mongosh mongodb://127.0.0.1:27017
   ```

## Required Services Checklist

Before using the React app, ensure:

- [ ] MongoDB is running (port 27017)
- [ ] Phone Service is running (port 4000)
- [ ] Items API is running (port 5000)
- [ ] React app is running (port 3000)

## Getting Help

1. **Check browser console** (F12) for detailed error messages
2. **Check terminal** where servers are running for error logs
3. **Verify all services** are running on correct ports
4. **Check network tab** in browser DevTools to see API requests/responses

