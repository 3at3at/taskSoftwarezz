# MERN Stack Items Management Application

A full-stack web application for managing items with phone number validation, built with MongoDB, Express, React, and Node.js.

## 📋 Table of Contents

- [Overview](#overview)
- [Project Structure](#project-structure)
- [Features](#features)
- [Prerequisites](#prerequisites)
- [Quick Start](#quick-start)
- [Detailed Setup](#detailed-setup)
- [API Documentation](#api-documentation)
- [Running Tests](#running-tests)
- [Code Quality & Performance](#code-quality--performance)
- [Troubleshooting](#troubleshooting)

## 🎯 Overview

This application consists of three main services:

1. **Phone Service** - Validates phone numbers from all countries worldwide
2. **Items API** - Backend REST API for managing items with MongoDB
3. **React Client** - Frontend user interface for managing items

## 📁 Project Structure

```
Softwarezz Task/
├── docker-compose.yml      # Docker orchestration
├── .env                    # Environment variables (create this)
│
├── phone-service/          # Phone validation microservice
│   ├── Dockerfile         # Docker configuration
│   ├── server.js          # Main server file
│   ├── package.json       # Dependencies
│   └── server.test.js     # Tests
│
├── items-api/              # Backend API
│   ├── Dockerfile         # Docker configuration
│   ├── server.js          # Express server
│   ├── models/            # MongoDB models
│   │   ├── Item.js       # Item schema
│   │   └── Category.js   # Category schema
│   ├── .env               # Environment variables
│   └── server.test.js     # Tests
│
└── items-client/           # React frontend
    ├── Dockerfile         # Docker configuration (multi-stage)
    ├── nginx.conf         # Nginx config for production
    ├── src/
    │   ├── App.js         # Main component
    │   ├── components/    # React components
    │   └── services/      # API service
    └── package.json
```

## ✨ Features

- ✅ Create, read, update, and delete items
- ✅ **Category management** - Organize items by categories
- ✅ Phone number validation for all countries
- ✅ Real-time form validation
- ✅ Responsive UI design
- ✅ Comprehensive error handling
- ✅ Automated testing suite
- ✅ **Docker support** - Full containerization with docker-compose

## 🔧 Prerequisites

Before you begin, make sure you have:

1. **Node.js** (v14 or higher) - OR **Docker** (for containerized deployment)
   - Node.js: https://nodejs.org/
   - Docker: https://www.docker.com/products/docker-desktop
   - Verify: `node --version` or `docker --version`

2. **npm** (comes with Node.js)
   - Verify: `npm --version`

3. **MongoDB** (choose one):
   - **Option A**: MongoDB Atlas (Cloud - Free) - Recommended for beginners
   - **Option B**: MongoDB Community Edition (Local installation)
   - **Option C**: Docker with MongoDB

4. **Code Editor** (optional but recommended)
   - Visual Studio Code: https://code.visualstudio.com/

## 🚀 Quick Start

### 🐳 Option A: Docker Deployment (Recommended)

**Fastest way to get started - all services in containers:**

```bash
# 1. Create .env file in root directory
echo "MONGO_URI=your-mongodb-connection-string" > .env

# 2. Start all services
docker-compose up --build

# 3. Open http://localhost:3000
```

**See:** [Docker Quick Start Guide](./DOCKER_QUICK_START.md) for detailed instructions.

---

### 📦 Option B: Manual Setup

### Step 1: Clone/Download the Project

Make sure you have all the project files in a folder.

### Step 2: Set Up MongoDB

**Easiest Option - MongoDB Atlas (Cloud):**
1. Sign up at: https://www.mongodb.com/cloud/atlas/register
2. Create a free cluster
3. Get your connection string
4. See `MONGODB_SETUP.md` for detailed instructions

### Step 3: Install Dependencies

Open three separate terminals:

**Terminal 1 - Phone Service:**
```bash
cd phone-service
npm install
```

**Terminal 2 - Items API:**
```bash
cd items-api
npm install
```

**Terminal 3 - React Client:**
```bash
cd items-client
npm install
```

### Step 4: Configure Environment

Edit `items-api/.env`:
```env
PORT=5000
MONGO_URI=your-mongodb-connection-string-here
PHONE_SERVICE_URL=http://localhost:4000/validate
```

### Step 5: Start All Services

**Terminal 1 - Start Phone Service:**
```bash
cd phone-service
node server.js
```
You should see: `Phone validation service running on http://localhost:4000`

**Terminal 2 - Start Items API:**
```bash
cd items-api
node server.js
```
You should see: `MongoDB connected` and `Items API listening on http://localhost:5000`

**Terminal 3 - Start React App:**
```bash
cd items-client
npm start
```
The browser will open automatically at `http://localhost:3000`

### Step 6: Use the Application

1. Open `http://localhost:3000` in your browser
2. **Create a category** (optional):
   - In the "Categories" section, click "+ Add Category"
   - Enter a name (e.g., "Electronics")
   - Click "Create"
3. **Create an item**:
   - Fill in the form on the left
   - Name: "Test Item" (required)
   - Description: "My first item" (optional)
   - Category: Select from dropdown (optional)
   - Mobile Number: "+96170666632" (optional, will be validated)
   - Click "Add Item"
4. **Verify**:
   - Item appears in the list on the right
   - Category is displayed on item card (if assigned)
   - Mobile number shows validation (if provided)
5. **Test other features**:
   - Click "✏️ Edit" to edit an item
   - Click "🗑️ Delete" to delete an item
   - Manage categories (create, edit, delete)
   - Try different phone numbers from different countries

## 📚 Detailed Setup

See these guides for step-by-step instructions:

- **🐳 Docker Deployment**: [Docker Quick Start](./DOCKER_QUICK_START.md) | [Full Docker Guide](./DOCKER_DEPLOYMENT.md)
- **MongoDB Setup**: `MONGODB_SETUP.md` or `INSTALL_MONGODB.md`
- **Starting Services**: `HOW_TO_START.md` or `START_SERVICES.md`
- **Troubleshooting**: `items-client/TROUBLESHOOTING.md`

## 📖 API Documentation

### Phone Service API

**Base URL:** `http://localhost:4000`

#### POST /validate

Validates a phone number and returns country information.

**Request:**
```json
{
  "mobile": "+96170666632"
}
```

**Response (200 OK):**
```json
{
  "countryCode": "+961",
  "countryName": "Lebanon",
  "operatorName": "Mobile Network (Lebanon)",
  "isValid": true,
  "numberType": "MOBILE",
  "formattedNumber": "+961 70 666 632"
}
```

**Error Response (400 Bad Request):**
```json
{
  "message": "invalid number"
}
```

### Items API

**Base URL:** `http://localhost:5000`

#### GET /

Health check endpoint.

**Response:**
```json
{
  "message": "Items API running"
}
```

#### GET /api/items

Get all items.

**Response:**
```json
[
  {
    "_id": "507f1f77bcf86cd799439011",
    "name": "Item Name",
    "description": "Item description",
    "mobileNumber": "+96170666632",
    "createdAt": "2024-01-01T00:00:00.000Z",
    "updatedAt": "2024-01-01T00:00:00.000Z"
  }
]
```

#### POST /api/items

Create a new item.

**Request:**
```json
{
  "name": "Item Name",
  "description": "Optional description",
  "mobileNumber": "+96170666632"
}
```

**Response (201 Created):**
```json
{
  "_id": "507f1f77bcf86cd799439011",
  "name": "Item Name",
  "description": "Optional description",
  "mobileNumber": "+96170666632",
  "createdAt": "2024-01-01T00:00:00.000Z",
  "updatedAt": "2024-01-01T00:00:00.000Z"
}
```

#### PUT /api/items/:id

Update an existing item.

**Request:**
```json
{
  "name": "Updated Name",
  "description": "Updated description",
  "mobileNumber": "+919876543210"
}
```

**Response (200 OK):**
```json
{
  "_id": "507f1f77bcf86cd799439011",
  "name": "Updated Name",
  "description": "Updated description",
  "mobileNumber": "+919876543210",
  "createdAt": "2024-01-01T00:00:00.000Z",
  "updatedAt": "2024-01-01T01:00:00.000Z"
}
```

#### DELETE /api/items/:id

Delete an item.

**Response (200 OK):**
```json
{
  "message": "Item deleted successfully",
  "item": { ... }
}
```

**See `items-api/API_DOCUMENTATION.md` for complete API documentation.**

## 🧪 Running Tests

### Phone Service Tests
```bash
cd phone-service
npm test
```

### Items API Tests
```bash
cd items-api
npm test
```

### React Component Tests
```bash
cd items-client
npm test
```

**See `TESTING_GUIDE.md` for detailed testing documentation.**

## 💡 Code Quality & Performance

### ⚡ Highly Efficient Parts

1. **Phone Validation Library**
   - Uses `libphonenumber-js` (Google's algorithm)
   - Supports 200+ countries
   - Fast validation without external API calls

2. **MongoDB Indexing**
   - Automatic indexing on `_id` and `createdAt`
   - Efficient queries with `.sort({ createdAt: -1 })`

3. **React Component Structure**
   - Separated concerns (components, services, styles)
   - Reusable components (ItemCard, ItemForm)
   - Efficient state management

4. **Error Handling**
   - Comprehensive try-catch blocks
   - Proper HTTP status codes
   - User-friendly error messages

### 🔧 Areas for Improvement

See `CODE_REVIEW.md` for detailed analysis.

**High Priority:**
1. Add input sanitization and validation
2. Implement rate limiting for API
3. Add authentication/authorization
4. Improve error logging

**Medium Priority:**
1. Add pagination for items list
2. Implement caching for phone validation
3. Add request validation middleware
4. Improve database connection handling

**Low Priority:**
1. Add API versioning
2. Implement WebSocket for real-time updates
3. Add search/filter functionality
4. Improve mobile responsiveness

## 🐛 Troubleshooting

### Common Issues

**"Cannot connect to server"**
- Make sure all services are running
- Check ports: 4000 (Phone), 5000 (API), 3000 (React)

**"MongoDB connection error"**
- Verify MongoDB is running
- Check connection string in `.env`
- See `MONGODB_SETUP.md`

**"Invalid mobile number"**
- Make sure Phone Service is running
- Check number format (must start with +)

**See `QUICK_START.md` or `items-client/TROUBLESHOOTING.md` for more help.**

## 📝 For New Developers

### Understanding the Code Flow

1. **User creates item** → React form submits to Items API
2. **Items API validates** → Calls Phone Service if mobile number provided
3. **Phone Service validates** → Returns country information
4. **Items API saves** → Stores in MongoDB
5. **React updates UI** → Shows new item in list

### Key Files to Understand

- `phone-service/server.js` - Phone validation logic
- `items-api/server.js` - API endpoints and database operations
- `items-api/models/Item.js` - Database schema
- `items-client/src/App.js` - Main React component
- `items-client/src/services/api.js` - API communication

### Learning Resources

- **Express.js**: https://expressjs.com/
- **React**: https://react.dev/
- **MongoDB**: https://www.mongodb.com/docs/
- **Node.js**: https://nodejs.org/docs/

## 📄 License

ISC

## 👥 Contributing

This is a learning project. Feel free to:
- Add new features
- Improve existing code
- Fix bugs
- Add more tests

## 📞 Support

If you encounter issues:
1. Check the troubleshooting guides
2. Review error messages in terminal
3. Check browser console (F12)
4. Verify all services are running

---

**Happy Coding! 🚀**

