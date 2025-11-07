# MongoDB Atlas Setup Guide - Step by Step

## Onboarding Questions - How to Answer

### Question 1: "What is your primary goal?"
**Select:** `Build a project I have in mind`

### Question 2: "What programming language are you primarily building on MongoDB with?"
**Select:** `JavaScript` or `Node.js`

### Question 3: "What type(s) of data will your project use?"
**Select any that apply:**
- `User data` (if you'll have users)
- `Application data` (for your items)
- `Product data` (if items are products)
- Or just select `Other` if none fit perfectly

**Note:** You can select multiple options. For your items management app, "Application data" is most relevant.

---

## After Answering Questions

### Step 1: Create Your First Cluster

1. Click **"Build a Database"** or **"Create"** button
2. Choose deployment option:
   - **M0 FREE** (Free Forever) - Select this! ✅
   - This gives you 512 MB storage - perfect for development

3. Select Cloud Provider:
   - Choose any (AWS, Google Cloud, or Azure)
   - All work the same for your project

4. Select Region:
   - Choose the region closest to you for best performance
   - Example: If you're in the US, choose a US region

5. Click **"Create"** or **"Create Cluster"**
   - This takes 3-5 minutes

---

### Step 2: Create Database User

While cluster is creating, you'll be asked to create a database user:

1. **Username**: Create a username (e.g., `mernuser`)
2. **Password**: Create a strong password
   - **IMPORTANT**: Save this password! You'll need it for the connection string
3. Click **"Create User"**

---

### Step 3: Network Access (Whitelist IP)

1. You'll see "Where would you like to connect from?"
2. Choose **"My Local Environment"**
3. Click **"Add My Current IP Address"**
   - This allows your local computer to connect

**Alternative**: For development, you can use `0.0.0.0/0` (allows all IPs) - less secure but easier

---

### Step 4: Get Your Connection String

1. After cluster is created, click **"Connect"** button
2. Choose **"Connect your application"**
3. Select **"Node.js"** as driver
4. Copy the connection string - it looks like:
   ```
   mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
   ```

---

### Step 5: Update Your .env File

1. Open `items-api/.env` in your project
2. Replace the MONGO_URI line:

**Before:**
```env
MONGO_URI=mongodb://127.0.0.1:27017/mern_items
```

**After:**
```env
MONGO_URI=mongodb+srv://your-username:your-password@cluster0.xxxxx.mongodb.net/mern_items?retryWrites=true&w=majority
```

**Important:**
- Replace `your-username` with the username you created
- Replace `your-password` with the password you created
- Replace `cluster0.xxxxx.mongodb.net` with your actual cluster address
- Add `/mern_items` before the `?` - this is your database name

**Example:**
```env
MONGO_URI=mongodb+srv://mernuser:MyPassword123@cluster0.abc123.mongodb.net/mern_items?retryWrites=true&w=majority
```

---

### Step 6: Test the Connection

1. Start your Items API:
   ```powershell
   cd "C:\Users\user\Desktop\Softwarezz Task\items-api"
   node server.js
   ```

2. You should see: `MongoDB connected` ✅

If you see an error, check:
- Username and password are correct
- IP address is whitelisted
- Connection string format is correct

---

## Quick Checklist

- [ ] Answer onboarding questions
- [ ] Create M0 FREE cluster
- [ ] Create database user (save password!)
- [ ] Whitelist your IP address
- [ ] Get connection string
- [ ] Update `.env` file
- [ ] Test connection

---

## Troubleshooting

### "Authentication failed"
- Check username and password in connection string
- Make sure you created the database user

### "IP not whitelisted"
- Go to Network Access in Atlas
- Add your current IP address

### "Connection timeout"
- Check your internet connection
- Verify the cluster is fully created (not still provisioning)

---

## You're Almost Done! 🎉

Once you complete these steps, your app will work without needing to install MongoDB locally!

