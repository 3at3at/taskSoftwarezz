# Docker Deployment Guide

Complete guide to containerize and deploy the MERN Stack Items Management Application using Docker.

## 📋 Table of Contents

- [Prerequisites](#prerequisites)
- [Quick Start](#quick-start)
- [Docker Architecture](#docker-architecture)
- [Detailed Setup](#detailed-setup)
- [Environment Variables](#environment-variables)
- [Building Images](#building-images)
- [Running with Docker Compose](#running-with-docker-compose)
- [Individual Service Deployment](#individual-service-deployment)
- [Production Deployment](#production-deployment)
- [Troubleshooting](#troubleshooting)

## 🔧 Prerequisites

Before you begin, ensure you have:

1. **Docker** installed (version 20.10+)
   - Download: https://www.docker.com/products/docker-desktop
   - Verify: `docker --version`

2. **Docker Compose** installed (version 2.0+)
   - Usually included with Docker Desktop
   - Verify: `docker-compose --version`

3. **MongoDB Atlas** account (or local MongoDB)
   - Get connection string ready
   - See: `MONGODB_SETUP.md` for details

4. **Git** (optional, for cloning)

## 🚀 Quick Start

### Step 1: Set Environment Variables

Create a `.env` file in the root directory:

```bash
# .env (root directory)
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/mern_items?retryWrites=true&w=majority
```

**Important:** Replace with your actual MongoDB Atlas connection string.

### Step 2: Build and Run All Services

```bash
# Build and start all services
docker-compose up --build

# Or run in detached mode (background)
docker-compose up -d --build
```

### Step 3: Access the Application

- **React Client**: http://localhost:3000
- **Items API**: http://localhost:5000
- **Phone Service**: http://localhost:4000

### Step 4: Stop Services

```bash
# Stop all services
docker-compose down

# Stop and remove volumes
docker-compose down -v
```

## 🏗️ Docker Architecture

```
┌─────────────────────────────────────────────────────────┐
│                    Docker Network                        │
│                  (app-network)                          │
│                                                          │
│  ┌──────────────┐    ┌──────────────┐   ┌────────────┐│
│  │   React      │    │   Items API  │   │   Phone    ││
│  │   Client     │───▶│   (Node.js)  │───▶│  Service   ││
│  │  (Nginx)     │    │              │   │  (Node.js) ││
│  │  Port: 3000  │    │  Port: 5000  │   │ Port: 4000 ││
│  └──────────────┘    └──────────────┘   └────────────┘│
│         │                    │                          │
│         │                    │                          │
│         └────────────────────┘                          │
│                    │                                    │
│                    ▼                                    │
│         ┌──────────────────────┐                       │
│         │   MongoDB Atlas      │                       │
│         │   (External)         │                       │
│         └──────────────────────┘                       │
└─────────────────────────────────────────────────────────┘
```

## 📝 Detailed Setup

### Project Structure

```
Softwarezz Task/
├── docker-compose.yml          # Orchestrates all services
├── .env                        # Environment variables (create this)
│
├── phone-service/
│   ├── Dockerfile              # Phone service container
│   ├── .dockerignore
│   ├── server.js
│   └── package.json
│
├── items-api/
│   ├── Dockerfile              # Items API container
│   ├── .dockerignore
│   ├── server.js
│   ├── models/
│   └── package.json
│
└── items-client/
    ├── Dockerfile              # React client container (multi-stage)
    ├── .dockerignore
    ├── nginx.conf              # Nginx configuration
    ├── src/
    └── package.json
```

### Environment Variables

#### Root `.env` File

Create `.env` in the root directory:

```env
# MongoDB Connection String
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/mern_items?retryWrites=true&w=majority
```

**Note:** The `docker-compose.yml` automatically passes `MONGO_URI` to the items-api service.

#### Service-Specific Variables

The `docker-compose.yml` sets these automatically:

- **phone-service**: No additional env vars needed
- **items-api**: 
  - `PHONE_SERVICE_URL=http://phone-service:4000/validate` (internal Docker network)
  - `MONGO_URI` (from root .env)
- **items-client**:
  - `REACT_APP_API_URL=http://localhost:5000` (for browser access)

## 🔨 Building Images

### Build All Images

```bash
docker-compose build
```

### Build Specific Service

```bash
# Build phone service only
docker-compose build phone-service

# Build items API only
docker-compose build items-api

# Build React client only
docker-compose build items-client
```

### Build with No Cache

```bash
docker-compose build --no-cache
```

## 🐳 Running with Docker Compose

### Start All Services

```bash
# Foreground (see logs)
docker-compose up

# Background (detached)
docker-compose up -d

# Build and start
docker-compose up --build
```

### View Logs

```bash
# All services
docker-compose logs

# Specific service
docker-compose logs items-api
docker-compose logs phone-service
docker-compose logs items-client

# Follow logs (live)
docker-compose logs -f items-api
```

### Stop Services

```bash
# Stop (keeps containers)
docker-compose stop

# Stop and remove containers
docker-compose down

# Stop, remove containers and volumes
docker-compose down -v
```

### Restart Services

```bash
# Restart all
docker-compose restart

# Restart specific service
docker-compose restart items-api
```

### Check Service Status

```bash
# List running containers
docker-compose ps

# Check health
docker ps
```

## 🔧 Individual Service Deployment

### Phone Service Only

```bash
cd phone-service

# Build
docker build -t phone-service:latest .

# Run
docker run -d -p 4000:4000 --name phone-service phone-service:latest

# Test
curl http://localhost:4000/
```

### Items API Only

```bash
cd items-api

# Build
docker build -t items-api:latest .

# Run (with environment variables)
docker run -d \
  -p 5000:5000 \
  -e MONGO_URI="your-mongodb-uri" \
  -e PHONE_SERVICE_URL="http://phone-service:4000/validate" \
  --name items-api \
  items-api:latest
```

### React Client Only

```bash
cd items-client

# Build
docker build -t items-client:latest .

# Run
docker run -d -p 3000:80 --name items-client items-client:latest
```

## 🚀 Production Deployment

### Production Considerations

1. **Environment Variables**: Use Docker secrets or external config management
2. **HTTPS**: Add reverse proxy (nginx/traefik) with SSL certificates
3. **Database**: Use managed MongoDB (Atlas) or dedicated MongoDB container
4. **Monitoring**: Add health checks and logging
5. **Scaling**: Use Docker Swarm or Kubernetes for multiple instances

### Production docker-compose.yml Example

```yaml
version: '3.8'

services:
  phone-service:
    build: ./phone-service
    restart: always
    networks:
      - app-network
    deploy:
      replicas: 2
      resources:
        limits:
          cpus: '0.5'
          memory: 512M

  items-api:
    build: ./items-api
    restart: always
    environment:
      - NODE_ENV=production
      - MONGO_URI=${MONGO_URI}
    networks:
      - app-network
    deploy:
      replicas: 2
      resources:
        limits:
          cpus: '1'
          memory: 1G

  items-client:
    build: ./items-client
    restart: always
    networks:
      - app-network
    deploy:
      replicas: 2
```

### Deploy to Cloud Platforms

#### AWS ECS / Fargate
- Push images to ECR
- Create task definitions
- Deploy to ECS cluster

#### Google Cloud Run
- Build and push to GCR
- Deploy each service separately
- Set environment variables

#### Azure Container Instances
- Push to Azure Container Registry
- Deploy using Azure CLI or portal

#### DigitalOcean App Platform
- Connect GitHub repository
- Configure buildpacks
- Set environment variables

## 🔍 Troubleshooting

### Common Issues

#### 1. MongoDB Connection Error

**Error:** `MongooseServerSelectionError`

**Solution:**
- Verify `MONGO_URI` in `.env` file
- Ensure MongoDB Atlas IP whitelist includes your IP
- Check network connectivity

```bash
# Test MongoDB connection
docker-compose exec items-api node -e "require('mongoose').connect(process.env.MONGO_URI).then(() => console.log('Connected')).catch(e => console.error(e))"
```

#### 2. Services Can't Communicate

**Error:** `ECONNREFUSED` or `Network Error`

**Solution:**
- Ensure all services are on the same Docker network
- Use service names (not localhost) for internal communication
- Check `docker-compose.yml` network configuration

#### 3. Port Already in Use

**Error:** `Bind for 0.0.0.0:5000 failed: port is already allocated`

**Solution:**
```bash
# Find process using port
netstat -ano | findstr :5000  # Windows
lsof -i :5000                 # Linux/Mac

# Stop conflicting service or change port in docker-compose.yml
```

#### 4. Build Fails

**Error:** `npm ERR!` during build

**Solution:**
```bash
# Clean build
docker-compose build --no-cache

# Check Dockerfile syntax
docker build -t test ./phone-service
```

#### 5. React App Can't Connect to API

**Error:** `Cannot connect to server`

**Solution:**
- Verify `REACT_APP_API_URL` in docker-compose.yml
- Check CORS settings in items-api
- Ensure items-api is running: `docker-compose ps`

#### 6. Container Exits Immediately

**Error:** Container status shows "Exited"

**Solution:**
```bash
# Check logs
docker-compose logs items-api

# Check container status
docker ps -a

# Restart
docker-compose restart items-api
```

### Debugging Commands

```bash
# Enter running container
docker-compose exec items-api sh
docker-compose exec phone-service sh

# Check network
docker network ls
docker network inspect softwarezz-task_app-network

# View container details
docker inspect items-api

# Check resource usage
docker stats

# Clean up
docker-compose down -v
docker system prune -a
```

## 📊 Health Checks

All services include health checks:

```bash
# Check health status
docker ps

# Manual health check
curl http://localhost:4000/          # Phone service
curl http://localhost:5000/          # Items API
curl http://localhost:3000/health    # React client
```

## 🔐 Security Best Practices

1. **Never commit `.env` files** - Add to `.gitignore`
2. **Use Docker secrets** for sensitive data in production
3. **Keep images updated** - Regularly rebuild with latest base images
4. **Limit resources** - Set CPU/memory limits in production
5. **Use HTTPS** - Add reverse proxy with SSL certificates
6. **Network isolation** - Use Docker networks to isolate services

## 📚 Additional Resources

- [Docker Documentation](https://docs.docker.com/)
- [Docker Compose Documentation](https://docs.docker.com/compose/)
- [Docker Best Practices](https://docs.docker.com/develop/dev-best-practices/)
- [MongoDB Atlas Setup](./MONGODB_SETUP.md)

## ✅ Verification Checklist

After deployment, verify:

- [ ] All containers are running: `docker-compose ps`
- [ ] Phone service responds: `curl http://localhost:4000/`
- [ ] Items API responds: `curl http://localhost:5000/`
- [ ] React app loads: http://localhost:3000
- [ ] Can create an item in the UI
- [ ] Phone validation works
- [ ] MongoDB connection is successful
- [ ] Categories feature works

---

**🎉 Your application is now containerized and ready to deploy!**

For questions or issues, check the troubleshooting section or review the logs.

