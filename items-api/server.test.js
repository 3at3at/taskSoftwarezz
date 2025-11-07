// items-api/server.test.js
const request = require('supertest');
const mongoose = require('mongoose');
const Item = require('./models/Item');
const { createTestApp } = require('./test-helper');

// Mock axios for phone service
jest.mock('axios');
const axios = require('axios');

let app;

beforeAll(async () => {
  // Connect to test database (use your actual MONGO_URI or test database)
  const mongoUri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/mern_items_test';
  
  // Only connect if not already connected
  if (mongoose.connection.readyState === 0) {
    await mongoose.connect(mongoUri);
  }
  
  process.env.PHONE_SERVICE_URL = 'http://localhost:4000/validate';
  app = createTestApp();
});

afterAll(async () => {
  // Clean up: delete test database
  await Item.deleteMany({});
  await mongoose.connection.close();
});

beforeEach(async () => {
  // Clear database before each test
  await Item.deleteMany({});
  
  // Reset axios mocks
  axios.post.mockReset();
});

describe('Items API', () => {
  describe('GET /', () => {
    test('should return API status', async () => {
      const response = await request(app)
        .get('/')
        .expect(200);
      
      expect(response.body).toHaveProperty('message');
      expect(response.body.message).toBe('Items API running');
    });
  });

  describe('GET /api/items', () => {
    test('should return empty array when no items exist', async () => {
      const response = await request(app)
        .get('/api/items')
        .expect(200);
      
      expect(response.body).toEqual([]);
    });

    test('should return all items', async () => {
      // Create test items
      const item1 = await Item.create({ name: 'Item 1', description: 'Test 1' });
      const item2 = await Item.create({ name: 'Item 2', description: 'Test 2' });
      
      const response = await request(app)
        .get('/api/items')
        .expect(200);
      
      expect(response.body).toHaveLength(2);
      expect(response.body[0].name).toBe('Item 2'); // Newest first
      expect(response.body[1].name).toBe('Item 1');
    });
  });

  describe('POST /api/items', () => {
    test('should create a new item without mobile number', async () => {
      const newItem = {
        name: 'Test Item',
        description: 'Test Description'
      };
      
      const response = await request(app)
        .post('/api/items')
        .send(newItem)
        .expect(201);
      
      expect(response.body).toHaveProperty('_id');
      expect(response.body.name).toBe('Test Item');
      expect(response.body.description).toBe('Test Description');
      expect(response.body.mobileNumber).toBeUndefined();
    });

    test('should create a new item with valid mobile number', async () => {
      // Mock phone service response
      axios.post.mockResolvedValue({
        data: {
          countryCode: '+961',
          countryName: 'Lebanon',
          operatorName: 'Mobile Network (Lebanon)',
          isValid: true
        }
      });
      
      const newItem = {
        name: 'Test Item',
        description: 'Test Description',
        mobileNumber: '+96170666632'
      };
      
      const response = await request(app)
        .post('/api/items')
        .send(newItem)
        .expect(201);
      
      expect(response.body.name).toBe('Test Item');
      expect(response.body.mobileNumber).toBe('+96170666632');
      expect(axios.post).toHaveBeenCalledWith(
        'http://localhost:4000/validate',
        { mobile: '+96170666632' }
      );
    });

    test('should reject item with invalid mobile number', async () => {
      // Mock phone service error
      axios.post.mockRejectedValue({
        response: { status: 400, data: { message: 'invalid number' } }
      });
      
      const newItem = {
        name: 'Test Item',
        mobileNumber: '+123'
      };
      
      const response = await request(app)
        .post('/api/items')
        .send(newItem)
        .expect(400);
      
      expect(response.body.message).toContain('Invalid mobile number');
    });

    test('should reject item without name', async () => {
      const newItem = {
        description: 'Test Description'
      };
      
      const response = await request(app)
        .post('/api/items')
        .send(newItem)
        .expect(400);
      
      expect(response.body.message).toBe('Name is required');
    });

    test('should create item with all fields', async () => {
      axios.post.mockResolvedValue({
        data: { countryCode: '+1', countryName: 'United States', isValid: true }
      });
      
      const newItem = {
        name: 'Complete Item',
        description: 'Full description',
        mobileNumber: '+12025551234'
      };
      
      const response = await request(app)
        .post('/api/items')
        .send(newItem)
        .expect(201);
      
      expect(response.body.name).toBe('Complete Item');
      expect(response.body.description).toBe('Full description');
      expect(response.body.mobileNumber).toBe('+12025551234');
    });
  });

  describe('PUT /api/items/:id', () => {
    test('should update an existing item', async () => {
      const item = await Item.create({ name: 'Original', description: 'Original desc' });
      
      const updateData = {
        name: 'Updated',
        description: 'Updated desc'
      };
      
      const response = await request(app)
        .put(`/api/items/${item._id}`)
        .send(updateData)
        .expect(200);
      
      expect(response.body.name).toBe('Updated');
      expect(response.body.description).toBe('Updated desc');
    });

    test('should update item with valid mobile number', async () => {
      const item = await Item.create({ name: 'Test', mobileNumber: '+96170666632' });
      
      axios.post.mockResolvedValue({
        data: { countryCode: '+1', countryName: 'United States', isValid: true }
      });
      
      const response = await request(app)
        .put(`/api/items/${item._id}`)
        .send({ mobileNumber: '+12025551234' })
        .expect(200);
      
      expect(response.body.mobileNumber).toBe('+12025551234');
    });

    test('should not validate mobile if unchanged', async () => {
      const item = await Item.create({ name: 'Test', mobileNumber: '+96170666632' });
      
      const response = await request(app)
        .put(`/api/items/${item._id}`)
        .send({ name: 'Updated', mobileNumber: '+96170666632' })
        .expect(200);
      
      expect(axios.post).not.toHaveBeenCalled();
    });

    test('should return 404 for non-existent item', async () => {
      const fakeId = new mongoose.Types.ObjectId();
      
      const response = await request(app)
        .put(`/api/items/${fakeId}`)
        .send({ name: 'Updated' })
        .expect(404);
      
      expect(response.body.message).toBe('Item not found');
    });

    test('should return 400 for invalid item ID', async () => {
      const response = await request(app)
        .put('/api/items/invalid-id')
        .send({ name: 'Updated' })
        .expect(400);
      
      expect(response.body.message).toBe('Invalid item ID');
    });
  });

  describe('DELETE /api/items/:id', () => {
    test('should delete an existing item', async () => {
      const item = await Item.create({ name: 'To Delete', description: 'Delete me' });
      
      const response = await request(app)
        .delete(`/api/items/${item._id}`)
        .expect(200);
      
      expect(response.body.message).toBe('Item deleted successfully');
      expect(response.body.item.name).toBe('To Delete');
      
      // Verify item is deleted
      const deletedItem = await Item.findById(item._id);
      expect(deletedItem).toBeNull();
    });

    test('should return 404 for non-existent item', async () => {
      const fakeId = new mongoose.Types.ObjectId();
      
      const response = await request(app)
        .delete(`/api/items/${fakeId}`)
        .expect(404);
      
      expect(response.body.message).toBe('Item not found');
    });

    test('should return 400 for invalid item ID', async () => {
      const response = await request(app)
        .delete('/api/items/invalid-id')
        .expect(400);
      
      expect(response.body.message).toBe('Invalid item ID');
    });
  });

  describe('Integration: Full CRUD flow', () => {
    test('should complete full CRUD operations', async () => {
      // Create
      axios.post.mockResolvedValue({
        data: { countryCode: '+961', countryName: 'Lebanon', isValid: true }
      });
      
      const createResponse = await request(app)
        .post('/api/items')
        .send({ name: 'CRUD Test', mobileNumber: '+96170666632' })
        .expect(201);
      
      const itemId = createResponse.body._id;
      
      // Read
      const readResponse = await request(app)
        .get('/api/items')
        .expect(200);
      
      expect(readResponse.body.some(item => item._id.toString() === itemId)).toBe(true);
      
      // Update
      const updateResponse = await request(app)
        .put(`/api/items/${itemId}`)
        .send({ name: 'Updated CRUD Test' })
        .expect(200);
      
      expect(updateResponse.body.name).toBe('Updated CRUD Test');
      
      // Delete
      await request(app)
        .delete(`/api/items/${itemId}`)
        .expect(200);
      
      // Verify deleted
      const verifyResponse = await request(app)
        .get('/api/items')
        .expect(200);
      
      expect(verifyResponse.body.some(item => item._id.toString() === itemId)).toBe(false);
    });
  });
});

