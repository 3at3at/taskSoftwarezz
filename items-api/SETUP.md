# Items API Setup Guide

## Prerequisites

1. **MongoDB** must be running locally
   - Default connection: `mongodb://127.0.0.1:27017/mern_items`
   - If using Docker: `docker run -d -p 27017:27017 mongo`
   - Or install MongoDB locally

2. **Phone Service** must be running on port 4000
   - Start it: `cd phone-service && node server.js`

## Starting the Items API

1. **Install dependencies** (if not already done):
```bash
cd items-api
npm install
```

2. **Check MongoDB is running**:
```bash
# On Windows PowerShell:
Get-Process -Name mongod

# Or test connection:
mongosh mongodb://127.0.0.1:27017
```

3. **Start the server**:
```bash
node server.js
```

You should see:
```
MongoDB connected
Items API listening on http://localhost:5000
```

## Troubleshooting

### MongoDB Connection Error

**Error**: `MongooseServerSelectionError: connect ECONNREFUSED 127.0.0.1:27017`

**Solutions**:
1. **Start MongoDB**:
   - Windows: Check if MongoDB service is running in Services
   - Or start manually: `mongod --dbpath <your-data-path>`
   - Docker: `docker run -d -p 27017:27017 --name mongodb mongo`

2. **Check MongoDB is listening on port 27017**:
   ```bash
   netstat -ano | findstr :27017
   ```

3. **Update MONGO_URI in .env** if using different connection:
   ```
   MONGO_URI=mongodb://127.0.0.1:27017/mern_items
   ```

### CORS Errors

If you see CORS errors in the browser console:
- The CORS is configured to allow `http://localhost:3000`
- Make sure React app is running on port 3000
- Check browser console for specific CORS error messages

### Phone Service Connection Error

**Error**: Cannot connect to phone service

**Solution**:
- Make sure phone-service is running: `cd phone-service && node server.js`
- Check it's on port 4000: `http://localhost:4000`

## Testing the API

1. **Health check**:
```bash
curl http://localhost:5000
```

2. **Get all items**:
```bash
curl http://localhost:5000/api/items
```

3. **Create an item**:
```bash
curl -X POST http://localhost:5000/api/items \
  -H "Content-Type: application/json" \
  -d '{"name":"Test Item","description":"Test","mobileNumber":"+96170666632"}'
```

Or use the test script:
```bash
node test-api.js
```

## Environment Variables

The `.env` file should contain:
```
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/mern_items
PHONE_SERVICE_URL=http://localhost:4000/validate
```

## Required Services

For the full stack to work, you need:

1. ✅ **MongoDB** - Database (port 27017)
2. ✅ **Phone Service** - Phone validation (port 4000)
3. ✅ **Items API** - Backend API (port 5000)
4. ✅ **React Client** - Frontend (port 3000)

