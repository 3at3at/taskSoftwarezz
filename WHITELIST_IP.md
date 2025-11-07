# How to Whitelist Your IP Address in MongoDB Atlas

## ✅ Good News!

I can see that **Step 1 "Set up connection security"** is already completed (green checkmark). This means your IP was likely already whitelisted during setup!

However, let's verify and add it if needed.

## Method 1: Check Network Access (Recommended)

### Step 1: Open Network Access
1. In the **left sidebar**, find the **"SECURITY"** section (it's collapsed)
2. Click on **"SECURITY"** to expand it
3. Click on **"Network Access"**

### Step 2: Check Your IP
- You should see a list of IP addresses
- Look for your current IP address
- If you see `0.0.0.0/0`, that means all IPs are allowed (good for development)

### Step 3: Add Your IP (If Not Listed)
1. Click the **"Add IP Address"** button (green button, usually top right)
2. You'll see options:
   - **"Add Current IP Address"** - Click this! (easiest)
   - **"Allow Access from Anywhere"** - Use `0.0.0.0/0` (less secure but easier for development)
3. Click **"Confirm"**

---

## Method 2: During Connection Setup

If you want to add it during the connection process:

1. Click on **"Drivers"** card (the one with binary code icon)
2. In the next step, you might see network access options
3. If prompted, click **"Add Current IP Address"**

---

## Quick Check: What's Your Current IP?

You can check your current IP address:

**In PowerShell:**
```powershell
(Invoke-WebRequest -Uri "https://api.ipify.org").Content
```

Or visit: https://whatismyipaddress.com/

---

## For Development: Allow All IPs (Easier)

If you're just developing locally and want to avoid IP issues:

1. Go to **Network Access**
2. Click **"Add IP Address"**
3. Enter: `0.0.0.0/0`
4. Add a comment: "Development - Allow all IPs"
5. Click **"Confirm"**

**⚠️ Warning**: This is less secure but fine for development. For production, use specific IPs.

---

## Verify It's Working

After whitelisting your IP:

1. Try connecting your app:
   ```powershell
   cd "C:\Users\user\Desktop\Softwarezz Task\items-api"
   node server.js
   ```

2. If you see `MongoDB connected` ✅ - You're good!

3. If you see connection errors:
   - Wait 1-2 minutes (IP changes can take time to propagate)
   - Double-check the IP address
   - Try using `0.0.0.0/0` for development

---

## Common Issues

### "IP not whitelisted" Error
- Make sure you clicked "Confirm" after adding IP
- Wait 1-2 minutes for changes to take effect
- Check that you're using the correct IP address

### IP Changed (Dynamic IP)
- If your IP changes frequently, use `0.0.0.0/0` for development
- Or add your new IP each time it changes

### Still Can't Connect
- Verify the connection string is correct
- Check username and password
- Make sure the cluster is fully deployed (not still configuring)

---

## Next Steps

Once your IP is whitelisted:

1. ✅ Get your connection string (click "Drivers" → "Node.js")
2. ✅ Update `items-api/.env` file
3. ✅ Start your Items API server
4. ✅ You should see "MongoDB connected"!

