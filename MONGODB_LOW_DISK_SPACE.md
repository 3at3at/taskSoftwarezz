# MongoDB Installation - Low Disk Space Solution

## ❌ Problem: Not Enough Disk Space

Your C: drive has:
- **Available**: 2,458 MB (2.4 GB)
- **Required**: 2,817 MB (2.8 GB)
- **Need**: ~360 MB more space

## ✅ Best Solution: Use MongoDB Atlas (Cloud - FREE)

**No installation needed!** Use MongoDB in the cloud instead.

### Step 1: Sign Up for MongoDB Atlas (Free)

1. Go to: https://www.mongodb.com/cloud/atlas/register
2. Sign up with your email (it's free)
3. Create a free account

### Step 2: Create a Free Cluster

1. After signing up, click **"Build a Database"**
2. Choose **"M0 FREE"** tier (Free Forever)
3. Select a cloud provider (AWS, Google Cloud, or Azure)
4. Choose a region closest to you
5. Click **"Create"** (takes 3-5 minutes)

### Step 3: Get Your Connection String

1. Once cluster is created, click **"Connect"**
2. Choose **"Connect your application"**
3. Copy the connection string (looks like):
   ```
   mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
   ```

### Step 4: Update Your .env File

Open `items-api/.env` and replace the MONGO_URI:

```env
PORT=5000
MONGO_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/mern_items?retryWrites=true&w=majority
PHONE_SERVICE_URL=http://localhost:4000/validate
```

**Important**: 
- Replace `username` and `password` with your MongoDB Atlas credentials
- Add `/mern_items` before the `?` to specify the database name

### Step 5: Whitelist Your IP

1. In MongoDB Atlas, go to **"Network Access"**
2. Click **"Add IP Address"**
3. Click **"Add Current IP Address"** (or use `0.0.0.0/0` for all IPs - less secure but easier for development)

### Step 6: Start Your Services

Now you can start everything without installing MongoDB locally!

```powershell
# Terminal 1: Phone Service
cd "C:\Users\user\Desktop\Softwarezz Task\phone-service"
node server.js

# Terminal 2: Items API
cd "C:\Users\user\Desktop\Softwarezz Task\items-api"
node server.js
```

You should see: `MongoDB connected` ✅

---

## Alternative: Free Up Disk Space

If you prefer to install MongoDB locally, free up ~500 MB:

### Quick Ways to Free Space:

1. **Empty Recycle Bin**
   - Right-click Recycle Bin → Empty Recycle Bin

2. **Clear Downloads Folder**
   - You have 101 items in Downloads
   - Delete old/unused files
   - The MongoDB installer (577 MB) can be deleted after installation

3. **Disk Cleanup**
   - Press `Win + R`, type: `cleanmgr`
   - Select C: drive
   - Check all boxes and click "OK"

4. **Clear Temp Files**
   ```powershell
   # Run in PowerShell as Administrator
   Remove-Item -Path "$env:TEMP\*" -Recurse -Force -ErrorAction SilentlyContinue
   ```

5. **Uninstall Unused Programs**
   - Settings → Apps → Uninstall unused programs

---

## Recommendation

**Use MongoDB Atlas** - It's:
- ✅ FREE forever (M0 tier)
- ✅ No installation needed
- ✅ No disk space required
- ✅ Works from anywhere
- ✅ Automatically backed up
- ✅ Perfect for development

You can always install MongoDB locally later when you have more disk space!

---

## Quick Start with Atlas

1. Sign up: https://www.mongodb.com/cloud/atlas/register (2 minutes)
2. Create free cluster (3-5 minutes)
3. Get connection string (1 minute)
4. Update `.env` file (1 minute)
5. Start your services!

**Total time: ~10 minutes, no disk space needed!** 🎉

