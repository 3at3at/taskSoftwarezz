# Update Your .env File - Quick Guide

## Your Credentials

- **Username**: `mstfatwi_db_user`
- **Password**: `atwimongoatwi`

## Step 1: Get Your Cluster Address

You need your cluster connection string. To get it:

1. In MongoDB Atlas, go to **"Clusters"** (left sidebar)
2. Click **"Connect"** on Cluster0
3. Choose **"Connect your application"** → **"Drivers"**
4. Select **"Node.js"**
5. Copy the connection string (it will look like):
   ```
   mongodb+srv://mstfatwi_db_user:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
   ```

## Step 2: Update Your .env File

Open `items-api/.env` and make sure it looks like this:

```env
PORT=5000
MONGO_URI=mongodb+srv://mstfatwi_db_user:atwimongoatwi@cluster0.xxxxx.mongodb.net/mern_items?retryWrites=true&w=majority
PHONE_SERVICE_URL=http://localhost:4000/validate
```

**Important:**
- Replace `cluster0.xxxxx.mongodb.net` with your actual cluster address from Atlas
- The password is: `atwimongoatwi`
- Make sure `/mern_items` is before the `?`
- No spaces anywhere!

## Step 3: Example .env File

Here's what your complete `.env` should look like (replace the cluster address):

```env
PORT=5000
MONGO_URI=mongodb+srv://mstfatwi_db_user:atwimongoatwi@cluster0.abc123.mongodb.net/mern_items?retryWrites=true&w=majority
PHONE_SERVICE_URL=http://localhost:4000/validate
```

## Step 4: Test Connection

After updating `.env`:

```powershell
cd "C:\Users\user\Desktop\Softwarezz Task\items-api"
node server.js
```

You should see:
```
MongoDB connected
Items API listening on http://localhost:5000
```

## Quick Checklist

- [ ] Get cluster address from Atlas Connect dialog
- [ ] Update `.env` with username: `mstfatwi_db_user`
- [ ] Update `.env` with password: `atwimongoatwi`
- [ ] Add `/mern_items` before the `?`
- [ ] Test connection
- [ ] See "MongoDB connected" ✅

