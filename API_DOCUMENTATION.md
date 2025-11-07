# Complete API Documentation

## Overview

This application has two main APIs:
1. **Phone Service API** - Validates phone numbers
2. **Items API** - Manages items (CRUD operations)

---

## Phone Service API

**Base URL:** `http://localhost:4000`

### POST /validate

Validates a phone number and returns country information.

#### Request

**Endpoint:** `POST http://localhost:4000/validate`

**Headers:**
```
Content-Type: application/json
```

**Body:**
```json
{
  "mobile": "+96170666632"
}
```

#### Response

**Success (200 OK):**
```json
{
  "countryCode": "+961",
  "countryName": "Lebanon",
  "operatorName": "Mobile Network (Lebanon)",
  "isValid": true,
  "numberType": "MOBILE",
  "formattedNumber": "+961 70 666 632"
}
```

**Error (400 Bad Request):**
```json
{
  "message": "invalid number"
}
```

#### Example Usage

**cURL:**
```bash
curl -X POST http://localhost:4000/validate \
  -H "Content-Type: application/json" \
  -d '{"mobile": "+96170666632"}'
```

**JavaScript (fetch):**
```javascript
const response = await fetch('http://localhost:4000/validate', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ mobile: '+96170666632' })
});
const data = await response.json();
```

**JavaScript (axios):**
```javascript
const axios = require('axios');
const response = await axios.post('http://localhost:4000/validate', {
  mobile: '+96170666632'
});
```

#### Supported Phone Formats

- With spaces: `+961 70 666 632`
- With dashes: `+1-202-555-1234`
- Clean format: `+96170666632`

#### Supported Countries

All countries worldwide (200+ countries) including:
- Lebanon (+961)
- India (+91)
- United States (+1)
- United Kingdom (+44)
- And many more...

---

## Items API

**Base URL:** `http://localhost:5000`

### Category Endpoints

#### GET /api/categories

Get all categories.

**Response:**
```json
[
  {
    "_id": "507f1f77bcf86cd799439011",
    "name": "Electronics",
    "createdAt": "2024-01-01T00:00:00.000Z",
    "updatedAt": "2024-01-01T00:00:00.000Z"
  }
]
```

#### POST /api/categories

Create a new category.

**Request:**
```json
{
  "name": "Electronics"
}
```

**Response (201 Created):**
```json
{
  "_id": "507f1f77bcf86cd799439011",
  "name": "Electronics",
  "createdAt": "2024-01-01T00:00:00.000Z",
  "updatedAt": "2024-01-01T00:00:00.000Z"
}
```

#### PUT /api/categories/:id

Update a category.

**Request:**
```json
{
  "name": "Updated Category Name"
}
```

#### DELETE /api/categories/:id

Delete a category (only if no items are using it).

**Response:**
```json
{
  "message": "Category deleted successfully",
  "category": { ... }
}
```

### GET /

Health check endpoint.

#### Request

**Endpoint:** `GET http://localhost:5000/`

#### Response

**Success (200 OK):**
```json
{
  "message": "Items API running"
}
```

---

### GET /api/items

Retrieves all items from the database.

#### Request

**Endpoint:** `GET http://localhost:5000/api/items`

**Query Parameters:** None (currently)

#### Response

**Success (200 OK):**
```json
[
  {
    "_id": "507f1f77bcf86cd799439011",
    "name": "Item Name",
    "description": "Item description",
    "mobileNumber": "+96170666632",
    "createdAt": "2024-01-01T00:00:00.000Z",
    "updatedAt": "2024-01-01T00:00:00.000Z"
  },
  {
    "_id": "507f1f77bcf86cd799439012",
    "name": "Another Item",
    "description": "Another description",
    "createdAt": "2024-01-02T00:00:00.000Z",
    "updatedAt": "2024-01-02T00:00:00.000Z"
  }
]
```

**Empty (200 OK):**
```json
[]
```

#### Example Usage

**cURL:**
```bash
curl http://localhost:5000/api/items
```

**JavaScript:**
```javascript
const response = await fetch('http://localhost:5000/api/items');
const items = await response.json();
```

---

### POST /api/items

Creates a new item. If a mobile number is provided, it will be validated.

#### Request

**Endpoint:** `POST http://localhost:5000/api/items`

**Headers:**
```
Content-Type: application/json
```

**Body:**
```json
{
  "name": "Item Name",
  "description": "Optional description",
  "mobileNumber": "+96170666632"
}
```

**Field Descriptions:**
- `name` (required): Item name, string
- `description` (optional): Item description, string
- `mobileNumber` (optional): Phone number with country code, string (will be validated)

#### Response

**Success (201 Created):**
```json
{
  "_id": "507f1f77bcf86cd799439011",
  "name": "Item Name",
  "description": "Optional description",
  "mobileNumber": "+96170666632",
  "createdAt": "2024-01-01T00:00:00.000Z",
  "updatedAt": "2024-01-01T00:00:00.000Z"
}
```

**Error - Missing Name (400 Bad Request):**
```json
{
  "message": "Name is required"
}
```

**Error - Invalid Mobile (400 Bad Request):**
```json
{
  "message": "Invalid mobile number"
}
```

#### Example Usage

**cURL:**
```bash
curl -X POST http://localhost:5000/api/items \
  -H "Content-Type: application/json" \
  -d '{
    "name": "My Item",
    "description": "Item description",
    "mobileNumber": "+96170666632"
  }'
```

**JavaScript:**
```javascript
const response = await fetch('http://localhost:5000/api/items', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    name: 'My Item',
    description: 'Item description',
    mobileNumber: '+96170666632'
  })
});
const item = await response.json();
```

---

### PUT /api/items/:id

Updates an existing item.

#### Request

**Endpoint:** `PUT http://localhost:5000/api/items/:id`

**URL Parameters:**
- `id` (required): MongoDB ObjectId of the item

**Headers:**
```
Content-Type: application/json
```

**Body:**
```json
{
  "name": "Updated Name",
  "description": "Updated description",
  "mobileNumber": "+919876543210"
}
```

**Note:** All fields are optional. Only provided fields will be updated.

#### Response

**Success (200 OK):**
```json
{
  "_id": "507f1f77bcf86cd799439011",
  "name": "Updated Name",
  "description": "Updated description",
  "mobileNumber": "+919876543210",
  "createdAt": "2024-01-01T00:00:00.000Z",
  "updatedAt": "2024-01-01T01:00:00.000Z"
}
```

**Error - Item Not Found (404 Not Found):**
```json
{
  "message": "Item not found"
}
```

**Error - Invalid ID (400 Bad Request):**
```json
{
  "message": "Invalid item ID"
}
```

**Error - Invalid Mobile (400 Bad Request):**
```json
{
  "message": "Invalid mobile number"
}
```

#### Example Usage

**cURL:**
```bash
curl -X PUT http://localhost:5000/api/items/507f1f77bcf86cd799439011 \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Updated Name",
    "description": "New description"
  }'
```

**JavaScript:**
```javascript
const itemId = '507f1f77bcf86cd799439011';
const response = await fetch(`http://localhost:5000/api/items/${itemId}`, {
  method: 'PUT',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    name: 'Updated Name',
    description: 'New description'
  })
});
const updatedItem = await response.json();
```

---

### DELETE /api/items/:id

Deletes an item from the database.

#### Request

**Endpoint:** `DELETE http://localhost:5000/api/items/:id`

**URL Parameters:**
- `id` (required): MongoDB ObjectId of the item

#### Response

**Success (200 OK):**
```json
{
  "message": "Item deleted successfully",
  "item": {
    "_id": "507f1f77bcf86cd799439011",
    "name": "Item Name",
    "description": "Item description",
    "mobileNumber": "+96170666632",
    "createdAt": "2024-01-01T00:00:00.000Z",
    "updatedAt": "2024-01-01T00:00:00.000Z"
  }
}
```

**Error - Item Not Found (404 Not Found):**
```json
{
  "message": "Item not found"
}
```

**Error - Invalid ID (400 Bad Request):**
```json
{
  "message": "Invalid item ID"
}
```

#### Example Usage

**cURL:**
```bash
curl -X DELETE http://localhost:5000/api/items/507f1f77bcf86cd799439011
```

**JavaScript:**
```javascript
const itemId = '507f1f77bcf86cd799439011';
const response = await fetch(`http://localhost:5000/api/items/${itemId}`, {
  method: 'DELETE'
});
const result = await response.json();
```

---

## Error Responses

All endpoints may return these error responses:

### 400 Bad Request
Invalid input or validation error.
```json
{
  "message": "Error description"
}
```

### 404 Not Found
Resource not found.
```json
{
  "message": "Item not found"
}
```

### 500 Internal Server Error
Server error.
```json
{
  "message": "Error description",
  "error": "Detailed error message"
}
```

---

## Rate Limiting

**Current Status:** No rate limiting implemented.

**Recommended:** Implement rate limiting for production (see `CODE_REVIEW.md`).

---

## Authentication

**Current Status:** No authentication required.

**Recommended:** Add JWT authentication for production (see `CODE_REVIEW.md`).

---

## CORS

CORS is enabled for `http://localhost:3000` (React app).

To allow other origins, update `items-api/server.js`:
```javascript
app.use(cors({
  origin: 'http://localhost:3000', // Add more origins here
  credentials: true
}));
```

---

## Testing the API

### Using cURL

```bash
# Health check
curl http://localhost:5000

# Get all items
curl http://localhost:5000/api/items

# Create item
curl -X POST http://localhost:5000/api/items \
  -H "Content-Type: application/json" \
  -d '{"name": "Test", "description": "Test desc"}'

# Update item (replace ID)
curl -X PUT http://localhost:5000/api/items/ITEM_ID \
  -H "Content-Type: application/json" \
  -d '{"name": "Updated"}'

# Delete item (replace ID)
curl -X DELETE http://localhost:5000/api/items/ITEM_ID
```

### Using Postman

1. Import the API endpoints
2. Set base URL: `http://localhost:5000`
3. Test each endpoint

### Using Browser

Open browser console (F12) and run:
```javascript
// Get all items
fetch('http://localhost:5000/api/items')
  .then(res => res.json())
  .then(data => console.log(data));

// Create item
fetch('http://localhost:5000/api/items', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ name: 'Test Item' })
})
  .then(res => res.json())
  .then(data => console.log(data));
```

---

## Data Models

#### Item Model

```javascript
{
  _id: ObjectId,           // Auto-generated by MongoDB
  name: String,            // Required
  description: String,     // Optional
  mobileNumber: String,    // Optional (validated if provided)
  categoryId: ObjectId,    // Optional - Reference to Category
  createdAt: Date,        // Auto-generated
  updatedAt: Date          // Auto-updated
}
```

#### Category Model

```javascript
{
  _id: ObjectId,           // Auto-generated by MongoDB
  name: String,            // Required, unique
  createdAt: Date,        // Auto-generated
  updatedAt: Date          // Auto-updated
}
```

---

## Best Practices

1. **Always include Content-Type header** for POST/PUT requests
2. **Handle errors** in your client code
3. **Validate data** before sending to API
4. **Use HTTPS** in production
5. **Implement authentication** for production use

---

## Version History

- **v1.0** - Initial API with CRUD operations
- Phone validation integration
- Basic error handling

---

For code improvements, see `CODE_REVIEW.md`.

