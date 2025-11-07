# Get Your MongoDB Atlas Connection String

## ✅ Your Cluster is Ready!

I can see "Cluster0" is created. Now let's get your connection string.

## Step 1: Click "Connect" Button

On the Cluster0 card, click the **"Connect"** button.

## Step 2: Choose Connection Method

You'll see several options. Choose:
**"Connect your application"** (or "Drivers")

## Step 3: Select Driver

1. Select **"Node.js"** as the driver
2. Select the latest version (usually 6.0 or higher)

## Step 4: Copy Connection String

You'll see a connection string that looks like:
```
mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
```

**Click "Copy"** to copy it to your clipboard.

## Step 5: Update Your .env File

1. Open `items-api/.env` in your project
2. Find the line: `MONGO_URI=mongodb://127.0.0.1:27017/mern_items`
3. Replace it with your Atlas connection string
4. **IMPORTANT**: Add `/mern_items` before the `?`

### Example:

**Before:**
```env
MONGO_URI=mongodb://127.0.0.1:27017/mern_items
```

**After (with your actual connection string):**
```env
MONGO_URI=mongodb+srv://your-username:your-password@cluster0.xxxxx.mongodb.net/mern_items?retryWrites=true&w=majority
```

**Important Notes:**
- Replace `<username>` with your MongoDB Atlas username
- Replace `<password>` with your MongoDB Atlas password
- The `/mern_items` part is your database name - keep it!
- Make sure there are NO spaces in the connection string

## Step 6: Make Sure IP is Whitelisted

Before connecting, make sure your IP address is whitelisted:

1. In the "Connect" dialog, you might see "Network Access"
2. Or go to **"Network Access"** in the left sidebar
3. Click **"Add IP Address"**
4. Click **"Add Current IP Address"**
5. Click **"Confirm"**

**For development**, you can also use `0.0.0.0/0` (allows all IPs) - less secure but easier.

## Step 7: Test the Connection

1. Open a terminal
2. Navigate to your items-api folder:
   ```powershell
   cd "C:\Users\user\Desktop\Softwarezz Task\items-api"
   ```
3. Start the server:
   ```powershell
   node server.js
   ```

You should see:
```
MongoDB connected
Items API listening on http://localhost:5000
```

✅ **Success!** Your app is now connected to MongoDB Atlas!

## Troubleshooting

### "Authentication failed"
- Check that username and password in connection string match your Atlas user
- Make sure you created a database user (not just your Atlas account)

### "IP not whitelisted"
- Go to Network Access in Atlas
- Add your current IP address
- Wait a minute for changes to propagate

### "Connection timeout"
- Check your internet connection
- Verify the cluster is fully deployed (not still configuring)
- Wait for the "Loading sample dataset" to finish if it's still running

## Note About Sample Data

I see "Loading sample dataset" - if you added sample data, that's fine! It won't interfere with your app. Your app will use the `mern_items` database, which will be created automatically when you first save an item.

---

## Quick Checklist

- [ ] Click "Connect" on Cluster0
- [ ] Choose "Connect your application"
- [ ] Select "Node.js" driver
- [ ] Copy the connection string
- [ ] Update `.env` file with connection string + `/mern_items`
- [ ] Whitelist your IP address
- [ ] Test connection by starting Items API

Once you see "MongoDB connected", you're all set! 🎉

