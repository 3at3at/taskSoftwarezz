# Start Everything - Complete Guide

## ✅ MongoDB Connected!

Now let's start all services and test your complete application.

## Step 1: Start Phone Service

Open a **NEW terminal** (keep Items API running) and run:

```powershell
cd "C:\Users\user\Desktop\Softwarezz Task\phone-service"
node server.js
```

You should see:
```
Phone validation service running on http://localhost:4000
```

**Keep this terminal open!**

## Step 2: Verify Items API is Running

In the terminal where you started Items API, you should see:
```
MongoDB connected
Items API listening on http://localhost:5000
```

If it's not running, start it:
```powershell
cd "C:\Users\user\Desktop\Softwarezz Task\items-api"
node server.js
```

## Step 3: Start React App (If Not Running)

Open **another NEW terminal** and run:

```powershell
cd "C:\Users\user\Desktop\Softwarezz Task\items-client"
npm start
```

The React app will open automatically at `http://localhost:3000`

**Keep this terminal open!**

## Step 4: Test Your Application

### In the Browser (React App):

1. **Open**: `http://localhost:3000`
2. **Create an item**:
   - Fill in the form on the left
   - Name: "Test Item"
   - Description: "My first item"
   - Mobile Number: "+96170666632" (optional, will be validated)
   - Click "Add Item"

3. **Verify**:
   - Item should appear in the list on the right
   - If you added a mobile number, it should show with validation

4. **Test other features**:
   - Click "✏️ Edit" to edit an item
   - Click "🗑️ Delete" to delete an item
   - Try adding items with different mobile numbers from different countries

## Quick Test Checklist

- [ ] Phone Service running on port 4000
- [ ] Items API running on port 5000
- [ ] MongoDB connected ✅
- [ ] React app running on port 3000
- [ ] Can create items in the browser
- [ ] Can see items in the list
- [ ] Can edit items
- [ ] Can delete items
- [ ] Mobile number validation works

## What You Should Have Running

You need **3 terminals** open:

1. **Terminal 1**: Phone Service (port 4000)
2. **Terminal 2**: Items API (port 5000) - MongoDB connected ✅
3. **Terminal 3**: React App (port 3000)

## Test Mobile Number Validation

Try creating items with different mobile numbers:

- `+96170666632` (Lebanon)
- `+919876543210` (India)
- `+12025551234` (United States)
- `+447911123456` (United Kingdom)

All should be validated automatically!

## Troubleshooting

### "Cannot connect to server" in React app
- Make sure Items API is running on port 5000
- Check browser console (F12) for errors

### "Invalid mobile number" error
- Make sure Phone Service is running on port 4000
- Check mobile number format (must start with +)

### Items not saving
- Check Items API terminal for errors
- Verify MongoDB is still connected
- Check browser console for API errors

## Success! 🎉

If everything works, you have a complete MERN stack application running:
- ✅ MongoDB Atlas (Cloud Database)
- ✅ Phone Service (Microservice)
- ✅ Items API (Backend)
- ✅ React App (Frontend)

Enjoy your working application!

