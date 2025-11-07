# Items API

Backend REST API for managing items with MongoDB.

## What It Does

- Stores items in MongoDB database
- Validates phone numbers via Phone Service
- Provides CRUD operations (Create, Read, Update, Delete)
- Handles errors and validation

## Quick Start

```bash
# Install dependencies
npm install

# Configure .env file (see below)

# Start the server
node server.js
```

Server runs on: `http://localhost:5000`

## Configuration

Create `.env` file:

```env
PORT=5000
MONGO_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/mern_items?retryWrites=true&w=majority
PHONE_SERVICE_URL=http://localhost:4000/validate
```

## API Endpoints

- `GET /` - Health check
- `GET /api/items` - Get all items
- `POST /api/items` - Create item
- `PUT /api/items/:id` - Update item
- `DELETE /api/items/:id` - Delete item

See `API_DOCUMENTATION.md` for details.

## Testing

```bash
npm test
```

**Note:** Tests require MongoDB to be running.

## Dependencies

- `express` - Web framework
- `mongoose` - MongoDB driver
- `axios` - HTTP client (for phone service)
- `cors` - Cross-origin requests
- `dotenv` - Environment variables

## For Beginners

This service:
1. Receives requests from React app
2. Validates data
3. Saves to MongoDB database
4. Returns responses

Think of it as the "brain" that stores and manages your data.

