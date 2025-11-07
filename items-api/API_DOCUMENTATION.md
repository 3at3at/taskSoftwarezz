# Items API Documentation

## Base URL
```
http://localhost:5000
```

## Endpoints

### 1. Health Check
**GET** `/`

Returns the API status.

**Response:**
```json
{
  "message": "Items API running"
}
```

---

### 2. Get All Items
**GET** `/api/items`

Retrieves all items from the database, sorted by creation date (newest first).

**Response:**
```json
[
  {
    "_id": "507f1f77bcf86cd799439011",
    "name": "Item Name",
    "description": "Item description",
    "mobileNumber": "+96170666632",
    "createdAt": "2024-01-01T00:00:00.000Z",
    "updatedAt": "2024-01-01T00:00:00.000Z"
  }
]
```

---

### 3. Create Item
**POST** `/api/items`

Creates a new item. If a mobile number is provided, it will be validated by calling the phone validation service.

**Request Body:**
```json
{
  "name": "Item Name",           // Required
  "description": "Description",  // Optional
  "mobileNumber": "+96170666632" // Optional (will be validated if provided)
}
```

**Success Response (201):**
```json
{
  "_id": "507f1f77bcf86cd799439011",
  "name": "Item Name",
  "description": "Description",
  "mobileNumber": "+96170666632",
  "createdAt": "2024-01-01T00:00:00.000Z",
  "updatedAt": "2024-01-01T00:00:00.000Z"
}
```

**Error Responses:**
- `400` - Missing name or invalid mobile number
- `500` - Server error

---

### 4. Update Item
**PUT** `/api/items/:id`

Updates an existing item. If a new mobile number is provided, it will be validated.

**URL Parameters:**
- `id` - Item ID (MongoDB ObjectId)

**Request Body:**
```json
{
  "name": "Updated Name",        // Optional
  "description": "Updated desc", // Optional
  "mobileNumber": "+919876543210" // Optional (will be validated if changed)
}
```

**Success Response (200):**
```json
{
  "_id": "507f1f77bcf86cd799439011",
  "name": "Updated Name",
  "description": "Updated desc",
  "mobileNumber": "+919876543210",
  "createdAt": "2024-01-01T00:00:00.000Z",
  "updatedAt": "2024-01-01T00:00:00.000Z"
}
```

**Error Responses:**
- `400` - Invalid item ID or invalid mobile number
- `404` - Item not found
- `500` - Server error

---

### 5. Delete Item
**DELETE** `/api/items/:id`

Deletes an item from the database.

**URL Parameters:**
- `id` - Item ID (MongoDB ObjectId)

**Success Response (200):**
```json
{
  "message": "Item deleted successfully",
  "item": {
    "_id": "507f1f77bcf86cd799439011",
    "name": "Item Name",
    "description": "Description",
    "mobileNumber": "+96170666632",
    "createdAt": "2024-01-01T00:00:00.000Z",
    "updatedAt": "2024-01-01T00:00:00.000Z"
  }
}
```

**Error Responses:**
- `400` - Invalid item ID
- `404` - Item not found
- `500` - Server error

---

## Mobile Number Validation

When creating or updating an item with a `mobileNumber`, the API automatically calls the phone validation service at `http://localhost:4000/validate` to verify the number.

- **Valid numbers**: Item is created/updated successfully
- **Invalid numbers**: Returns `400` error with message "Invalid mobile number"

The phone validation service supports **all countries worldwide** using the `libphonenumber-js` library.

---

## Example Usage

### Create an item with mobile number:
```bash
curl -X POST http://localhost:5000/api/items \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "description": "Contact person",
    "mobileNumber": "+96170666632"
  }'
```

### Get all items:
```bash
curl http://localhost:5000/api/items
```

### Update an item:
```bash
curl -X PUT http://localhost:5000/api/items/507f1f77bcf86cd799439011 \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Updated Name",
    "description": "New description"
  }'
```

### Delete an item:
```bash
curl -X DELETE http://localhost:5000/api/items/507f1f77bcf86cd799439011
```

---

## Testing

Run the test script:
```bash
cd items-api
node test-api.js
```

---

## Requirements

- **Node.js** server running on port 5000
- **MongoDB** running on `mongodb://127.0.0.1:27017/mern_items`
- **Phone Service** running on `http://localhost:4000` (for mobile validation)

