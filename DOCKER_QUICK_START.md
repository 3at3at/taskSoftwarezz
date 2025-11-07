# Docker Quick Start Guide

**Fastest way to get the application running with Docker.**

## ⚡ 5-Minute Setup

### 1. Prerequisites Check

```bash
# Check Docker is installed
docker --version
docker-compose --version
```

If not installed: https://www.docker.com/products/docker-desktop

### 2. Set MongoDB Connection

Create `.env` file in root directory:

```bash
# .env
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/mern_items?retryWrites=true&w=majority
```

**Replace with your actual MongoDB Atlas connection string.**

### 3. Start Everything

```bash
# Build and start all services
docker-compose up --build
```

Wait for: `Items API listening on http://localhost:5000`

### 4. Open Application

- **React App**: http://localhost:3000
- **API**: http://localhost:5000
- **Phone Service**: http://localhost:4000

### 5. Test It Works

1. Open http://localhost:3000
2. Create a category (optional)
3. Create an item with phone number: `+96170666632`
4. Verify it appears in the list

## 🛑 Stop Services

```bash
# Stop all services
docker-compose down
```

## 🔄 Restart Services

```bash
# Restart
docker-compose restart

# Or rebuild and restart
docker-compose up --build
```

## 📋 Common Commands

```bash
# View logs
docker-compose logs -f

# Check status
docker-compose ps

# Rebuild specific service
docker-compose build items-api

# Stop and clean
docker-compose down -v
```

## ❌ Troubleshooting

**MongoDB connection error?**
- Check `.env` file has correct `MONGO_URI`
- Verify MongoDB Atlas IP whitelist includes your IP

**Port already in use?**
- Stop other services using ports 3000, 4000, or 5000
- Or change ports in `docker-compose.yml`

**Build fails?**
```bash
docker-compose build --no-cache
```

**See full guide:** `DOCKER_DEPLOYMENT.md`

---

**That's it! Your app is running in Docker containers.** 🐳

