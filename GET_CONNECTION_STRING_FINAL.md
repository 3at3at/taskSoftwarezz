# Get Your Connection String - Final Steps

## ✅ You Have a Database User!

I can see you have a database user: `mstfatwi_db_user`

## Step 1: Go Back to Connect Dialog

1. In the **left sidebar**, click **"Clusters"** (under DATABASE section)
2. Find **"Cluster0"** 
3. Click the **"Connect"** button

## Step 2: Choose Connection Method

1. You'll see the connection dialog again
2. Click on **"Drivers"** (the card with binary code icon: 1011 / 1011)

## Step 3: Select Node.js

1. Select **"Node.js"** as the driver
2. Select the latest version (usually 6.0 or higher)

## Step 4: Copy Connection String

You'll see a connection string like:
```
mongodb+srv://mstfatwi_db_user:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
```

**Important**: 
- The `<password>` part needs to be replaced with the password you set when creating the user `mstfatwi_db_user`
- If you don't remember the password, you can:
  - Click "EDIT" next to the user in Database Users page
  - Reset the password
  - Save the new password!

**Click "Copy"** to copy the connection string.

## Step 5: Update Your .env File

1. Open `items-api/.env` in your project
2. Replace the `MONGO_URI` line

**Before:**
```env
MONGO_URI=mongodb://127.0.0.1:27017/mern_items
```

**After (with your actual connection string):**
```env
MONGO_URI=mongodb+srv://mstfatwi_db_user:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/mern_items?retryWrites=true&w=majority
```

**Important Notes:**
- Replace `YOUR_PASSWORD` with the actual password for `mstfatwi_db_user`
- Replace `cluster0.xxxxx.mongodb.net` with your actual cluster address
- **Add `/mern_items` before the `?`** - this is your database name
- Make sure there are NO spaces in the connection string

### Example:
```env
PORT=5000
MONGO_URI=mongodb+srv://mstfatwi_db_user:MyPassword123@cluster0.abc123.mongodb.net/mern_items?retryWrites=true&w=majority
PHONE_SERVICE_URL=http://localhost:4000/validate
```

## Step 6: Verify Network Access

Before testing, make sure your IP is whitelisted:

1. In the left sidebar, expand **"SECURITY"**
2. Click **"Network Access"**
3. Check if your IP (`78.40.180.67`) is listed
4. If not, click **"Add IP Address"** → **"Add Current IP Address"**

Or for development, add `0.0.0.0/0` to allow all IPs.

## Step 7: Test the Connection

1. Open a terminal
2. Navigate to items-api:
   ```powershell
   cd "C:\Users\user\Desktop\Softwarezz Task\items-api"
   ```
3. Start the server:
   ```powershell
   node server.js
   ```

**Success!** You should see:
```
MongoDB connected
Items API listening on http://localhost:5000
```

## If You Don't Remember the Password

1. Go back to **"Database Users"** page
2. Click **"EDIT"** button next to `mstfatwi_db_user`
3. Click **"Edit Password"** or **"Reset Password"**
4. Enter a new password (save it!)
5. Click **"Update User"**

Then use the new password in your connection string.

## Troubleshooting

### "Authentication failed"
- Make sure the password in connection string matches the user's password
- Try resetting the password in Database Users page

### "IP not whitelisted"
- Go to Network Access and add your IP
- Or use `0.0.0.0/0` for development

### Connection works but can't save data
- Make sure you added `/mern_items` to the connection string
- The database will be created automatically when you first save an item

---

## Quick Checklist

- [ ] Go to Clusters → Click "Connect" on Cluster0
- [ ] Click "Drivers" → Select "Node.js"
- [ ] Copy the connection string
- [ ] Remember/reset password for `mstfatwi_db_user`
- [ ] Update `.env` file with connection string + `/mern_items`
- [ ] Verify Network Access (IP whitelisted)
- [ ] Test connection: `node server.js`
- [ ] See "MongoDB connected" ✅

Once you see "MongoDB connected", you're ready to use your app! 🎉

