# Complete Setup Guide for Beginners

## 👋 Welcome!

This guide is written for developers who are new to Node.js, React, or MongoDB. We'll explain everything step by step.

## 📚 What You Need to Know First

### What is Node.js?
Node.js lets you run JavaScript on your computer (not just in browsers). It's what runs our backend servers.

### What is npm?
npm (Node Package Manager) is a tool that installs libraries (code written by others) that our project needs.

### What is MongoDB?
MongoDB is a database - a place to store data (like our items). Think of it like an Excel spreadsheet, but for applications.

### What is React?
React is a library for building user interfaces (the part users see and interact with).

## 🛠️ Step-by-Step Setup

### Step 1: Install Node.js

1. **Go to:** https://nodejs.org/
2. **Download** the "LTS" version (Long Term Support - most stable)
3. **Run the installer** - just click "Next" through everything
4. **Verify installation:**
   - Open Command Prompt (Windows) or Terminal (Mac/Linux)
   - Type: `node --version`
   - You should see something like: `v20.17.0`
   - Type: `npm --version`
   - You should see something like: `10.2.3`

**✅ If you see version numbers, Node.js is installed correctly!**

---

### Step 2: Set Up MongoDB

You have two options:

#### Option A: MongoDB Atlas (Cloud - Easiest) ⭐ Recommended

**Why:** No installation needed, works immediately, free forever.

1. **Go to:** https://www.mongodb.com/cloud/atlas/register
2. **Sign up** with your email
3. **Create a free cluster:**
   - Click "Build a Database"
   - Choose "M0 FREE" (Free Forever)
   - Select a region (choose closest to you)
   - Click "Create"
4. **Create a database user:**
   - Username: `mernuser` (or any name)
   - Password: `mern123` (or any password - **save it!**)
   - Click "Create User"
5. **Whitelist your IP:**
   - Click "Network Access"
   - Click "Add IP Address"
   - Click "Add Current IP Address"
6. **Get connection string:**
   - Go to "Clusters" → Click "Connect"
   - Choose "Connect your application"
   - Select "Node.js"
   - Copy the connection string
   - It looks like: `mongodb+srv://mernuser:mern123@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority`

**✅ You now have MongoDB! No installation needed.**

#### Option B: Install MongoDB Locally

1. **Go to:** https://www.mongodb.com/try/download/community
2. **Download** for your operating system
3. **Install** MongoDB (follow installer instructions)
4. **Start MongoDB:**
   - Windows: MongoDB should start automatically as a service
   - Mac/Linux: Run `mongod` in terminal

**✅ MongoDB is now running on your computer.**

---

### Step 3: Get the Project Files

Make sure you have all the project files:
- `phone-service/` folder
- `items-api/` folder
- `items-client/` folder

---

### Step 4: Install Project Dependencies

Think of dependencies as "ingredients" needed to make the project work.

**Open 3 separate Command Prompt/Terminal windows:**

#### Terminal 1 - Phone Service

```bash
# Navigate to phone-service folder
cd "C:\Users\user\Desktop\Softwarezz Task\phone-service"

# Install dependencies (this downloads all needed libraries)
npm install

# Wait for it to finish (takes 1-2 minutes)
```

**What this does:** Downloads Express, CORS, and phone validation library.

#### Terminal 2 - Items API

```bash
# Navigate to items-api folder
cd "C:\Users\user\Desktop\Softwarezz Task\items-api"

# Install dependencies
npm install

# Wait for it to finish
```

**What this does:** Downloads Express, MongoDB driver, and other backend libraries.

#### Terminal 3 - React Client

```bash
# Navigate to items-client folder
cd "C:\Users\user\Desktop\Softwarezz Task\items-client"

# Install dependencies
npm install

# Wait for it to finish (takes 3-5 minutes - React has many dependencies)
```

**What this does:** Downloads React, React DOM, and all frontend libraries.

**✅ All dependencies installed!**

---

### Step 5: Configure the Backend

You need to tell the Items API where to find MongoDB.

1. **Open** `items-api/.env` file in a text editor
2. **Edit** the `MONGO_URI` line:

**If using MongoDB Atlas (Option A):**
```env
PORT=5000
MONGO_URI=mongodb+srv://mernuser:mern123@cluster0.xxxxx.mongodb.net/mern_items?retryWrites=true&w=majority
PHONE_SERVICE_URL=http://localhost:4000/validate
```

**Replace:**
- `mernuser` with your Atlas username
- `mern123` with your Atlas password
- `cluster0.xxxxx.mongodb.net` with your actual cluster address
- **Important:** Add `/mern_items` before the `?` (this is your database name)

**If using Local MongoDB (Option B):**
```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/mern_items
PHONE_SERVICE_URL=http://localhost:4000/validate
```

3. **Save** the file

**✅ Configuration complete!**

---

### Step 6: Start All Services

You need to run 3 services at the same time. Keep all 3 terminals open!

#### Terminal 1 - Start Phone Service

```bash
# Make sure you're in phone-service folder
cd "C:\Users\user\Desktop\Softwarezz Task\phone-service"

# Start the server
node server.js
```

**You should see:**
```
Phone validation service running on http://localhost:4000
```

**✅ Phone Service is running! Keep this terminal open.**

#### Terminal 2 - Start Items API

```bash
# Make sure you're in items-api folder
cd "C:\Users\user\Desktop\Softwarezz Task\items-api"

# Start the server
node server.js
```

**You should see:**
```
MongoDB connected
Items API listening on http://localhost:5000
```

**If you see "Mongo error":**
- Check your `.env` file
- Make sure MongoDB is running (Atlas or local)
- See `MONGODB_SETUP.md` for help

**✅ Items API is running! Keep this terminal open.**

#### Terminal 3 - Start React App

```bash
# Make sure you're in items-client folder
cd "C:\Users\user\Desktop\Softwarezz Task\items-client"

# Start the React app
npm start
```

**What happens:**
- React will compile (takes 30-60 seconds)
- Your browser will open automatically
- You'll see: `http://localhost:3000`

**✅ React App is running!**

---

### Step 7: Use the Application

1. **Browser should open** to `http://localhost:3000`
2. **You'll see:**
   - Form on the left (to create items)
   - Empty list on the right (items will appear here)

3. **Create your first item:**
   - Name: "My First Item"
   - Description: "Testing the app"
   - Mobile Number: "+96170666632" (optional)
   - Click "Add Item"

4. **See your item appear** in the list on the right!

5. **Try other features:**
   - Click "✏️ Edit" to modify an item
   - Click "🗑️ Delete" to remove an item
   - Try different phone numbers from different countries

**✅ Everything is working!**

---

## 🐛 Troubleshooting

### "node: command not found"
**Problem:** Node.js is not installed or not in PATH
**Solution:** Reinstall Node.js from https://nodejs.org/

### "npm: command not found"
**Problem:** npm didn't install with Node.js
**Solution:** Reinstall Node.js (npm comes with it)

### "Cannot find module"
**Problem:** Dependencies not installed
**Solution:** Run `npm install` in that folder

### "MongoDB connection error"
**Problem:** MongoDB not running or wrong connection string
**Solution:** 
- Check `.env` file
- Verify MongoDB Atlas cluster is running
- Or start local MongoDB

### "Port already in use"
**Problem:** Another program is using the port
**Solution:** 
- Close other programs using ports 3000, 4000, or 5000
- Or change ports in `.env` and `package.json`

### "Cannot connect to server" in browser
**Problem:** Items API not running
**Solution:** Make sure Terminal 2 (Items API) is running

---

## 📖 Understanding the Project Structure

```
Softwarezz Task/
│
├── phone-service/          # Service 1: Phone validation
│   ├── server.js          # Main code file
│   ├── package.json       # List of dependencies
│   └── node_modules/      # Installed libraries (don't edit)
│
├── items-api/              # Service 2: Backend API
│   ├── server.js          # Main code file
│   ├── models/            # Database schemas
│   │   └── Item.js       # What an "Item" looks like
│   ├── .env               # Configuration (MongoDB connection)
│   └── node_modules/      # Installed libraries
│
└── items-client/           # Service 3: Frontend (what users see)
    ├── src/               # Source code
    │   ├── App.js         # Main React component
    │   ├── components/    # Reusable UI pieces
    │   └── services/      # Code to talk to backend
    └── node_modules/      # Installed libraries
```

---

## 🎓 Learning Path

### Week 1: Understanding the Basics
1. Learn what each file does
2. Try changing text in React components
3. Add console.log() to see what's happening

### Week 2: Making Changes
1. Add a new field to items (like "category")
2. Change the UI colors
3. Add validation rules

### Week 3: Adding Features
1. Add search functionality
2. Add item categories
3. Improve the UI

---

## 📚 Helpful Commands

### Check if something is running:
```bash
# Windows
netstat -ano | findstr :4000
netstat -ano | findstr :5000
netstat -ano | findstr :3000

# Mac/Linux
lsof -i :4000
lsof -i :5000
lsof -i :3000
```

### Stop a running server:
- Press `Ctrl + C` in the terminal where it's running

### Clear npm cache (if install fails):
```bash
npm cache clean --force
```

### Reinstall everything:
```bash
# Delete node_modules folder
# Then run: npm install
```

---

## ✅ Checklist

Before asking for help, make sure:

- [ ] Node.js is installed (`node --version` works)
- [ ] npm is installed (`npm --version` works)
- [ ] MongoDB is set up (Atlas or local)
- [ ] `.env` file is configured correctly
- [ ] All dependencies installed (`npm install` in all 3 folders)
- [ ] All 3 services are running (3 terminals open)
- [ ] No error messages in terminals
- [ ] Browser console (F12) shows no errors

---

## 🆘 Getting Help

1. **Read error messages carefully** - they usually tell you what's wrong
2. **Check the terminal** where the service is running
3. **Check browser console** (Press F12 → Console tab)
4. **Read the troubleshooting guides:**
   - `QUICK_START.md`
   - `TROUBLESHOOTING.md`
   - `MONGODB_SETUP.md`

---

## 🎉 You're Ready!

Once everything is running, you can:
- Create, edit, and delete items
- Validate phone numbers from any country
- See your data stored in MongoDB
- Modify the code to add new features

**Happy coding! 🚀**

