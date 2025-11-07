# How to Update .env for MongoDB Atlas

## After You Get Your MongoDB Atlas Connection String

1. **Open** `items-api/.env` file

2. **Replace** the MONGO_URI line with your Atlas connection string

### Current (Local MongoDB):
```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/mern_items
PHONE_SERVICE_URL=http://localhost:4000/validate
```

### Updated (MongoDB Atlas):
```env
PORT=5000
MONGO_URI=mongodb+srv://your-username:your-password@cluster0.xxxxx.mongodb.net/mern_items?retryWrites=true&w=majority
PHONE_SERVICE_URL=http://localhost:4000/validate
```

**Important Notes:**
- Replace `your-username` with your MongoDB Atlas username
- Replace `your-password` with your MongoDB Atlas password
- Replace `cluster0.xxxxx.mongodb.net` with your actual cluster address
- Keep `/mern_items` before the `?` - this is your database name
- Make sure there are NO spaces in the connection string

### Example:
```env
PORT=5000
MONGO_URI=mongodb+srv://myuser:mypassword123@cluster0.abc123.mongodb.net/mern_items?retryWrites=true&w=majority
PHONE_SERVICE_URL=http://localhost:4000/validate
```

## After Updating .env

1. **Save** the file
2. **Restart** Items API server
3. You should see: `MongoDB connected` ✅

## Security Note

The `.env` file is already in `.gitignore`, so your password won't be committed to git. But make sure:
- Never share your `.env` file
- Never commit it to version control
- Use a strong password for MongoDB Atlas

