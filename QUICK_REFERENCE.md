# Quick Reference Guide

## 🚀 Start Everything

```bash
# Terminal 1
cd phone-service && node server.js

# Terminal 2
cd items-api && node server.js

# Terminal 3
cd items-client && npm start
```

## 📍 Important URLs

- **React App:** http://localhost:3000
- **Items API:** http://localhost:5000
- **Phone Service:** http://localhost:4000

## 🔧 Common Commands

### Install Dependencies
```bash
npm install
```

### Run Tests
```bash
npm test
```

### Check if Services are Running
```bash
# Windows
netstat -ano | findstr :3000
netstat -ano | findstr :4000
netstat -ano | findstr :5000
```

## 📁 Key Files

| File | Purpose |
|------|---------|
| `phone-service/server.js` | Phone validation service |
| `items-api/server.js` | Backend API |
| `items-api/.env` | Configuration (MongoDB connection) |
| `items-client/src/App.js` | Main React component |
| `items-client/src/services/api.js` | API communication |

## 🐛 Quick Fixes

**"Cannot connect to server"**
→ Check if Items API is running (port 5000)

**"MongoDB connection error"**
→ Check `.env` file, verify MongoDB is running

**"Port already in use"**
→ Close other programs or change port

**"Module not found"**
→ Run `npm install` in that folder

## 📚 Documentation Files

- `README.md` - Main overview
- `SETUP_FOR_BEGINNERS.md` - Step-by-step setup
- `API_DOCUMENTATION.md` - Complete API reference
- `CODE_REVIEW.md` - Code analysis
- `DEVELOPER_HANDOFF.md` - For new developers

## 🎯 API Quick Test

```bash
# Health check
curl http://localhost:5000

# Get items
curl http://localhost:5000/api/items

# Create item
curl -X POST http://localhost:5000/api/items \
  -H "Content-Type: application/json" \
  -d '{"name": "Test"}'
```

## ⚡ Efficient Code

- Phone validation (libphonenumber-js) - ⭐⭐⭐⭐⭐
- Component structure - ⭐⭐⭐⭐⭐
- Error handling - ⭐⭐⭐⭐

## 🔧 Needs Improvement

- Input validation - 🔴 Critical
- Authentication - 🔴 Critical
- Rate limiting - 🔴 High
- Pagination - 🟡 Medium

See `CODE_REVIEW.md` for details.

