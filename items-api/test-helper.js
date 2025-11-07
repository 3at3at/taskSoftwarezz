// items-api/test-helper.js
// Helper to create test app instance
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const Item = require('./models/Item');

// Mock axios
jest.mock('axios');
const axios = require('axios');

function createTestApp() {
  const app = express();
  app.use(cors());
  app.use(express.json());

  // Mock validateMobileNumber function
  async function validateMobileNumber(mobile) {
    if (!mobile) return { ok: true };
    
    try {
      const resp = await axios.post(process.env.PHONE_SERVICE_URL || 'http://localhost:4000/validate', { mobile });
      return { ok: true, data: resp.data };
    } catch (err) {
      return { ok: false, error: 'Invalid mobile number' };
    }
  }

  // Routes
  app.get('/', (req, res) => {
    res.json({ message: 'Items API running' });
  });

  app.get('/api/items', async (req, res) => {
    try {
      const items = await Item.find().sort({ createdAt: -1 });
      res.json(items);
    } catch (error) {
      res.status(500).json({ message: 'Error fetching items', error: error.message });
    }
  });

  app.post('/api/items', async (req, res) => {
    try {
      const { name, description, mobileNumber } = req.body;
      
      if (!name) {
        return res.status(400).json({ message: 'Name is required' });
      }
      
      if (mobileNumber) {
        const validation = await validateMobileNumber(mobileNumber);
        if (!validation.ok) {
          return res.status(400).json({ 
            message: validation.error || 'Invalid mobile number'
          });
        }
      }
      
      const item = new Item({ name, description, mobileNumber });
      const savedItem = await item.save();
      res.status(201).json(savedItem);
    } catch (error) {
      res.status(500).json({ message: 'Error creating item', error: error.message });
    }
  });

  app.put('/api/items/:id', async (req, res) => {
    try {
      const { id } = req.params;
      const { name, description, mobileNumber } = req.body;
      
      const existingItem = await Item.findById(id);
      if (!existingItem) {
        return res.status(404).json({ message: 'Item not found' });
      }
      
      if (mobileNumber && mobileNumber !== existingItem.mobileNumber) {
        const validation = await validateMobileNumber(mobileNumber);
        if (!validation.ok) {
          return res.status(400).json({ 
            message: validation.error || 'Invalid mobile number'
          });
        }
      }
      
      const updatedItem = await Item.findByIdAndUpdate(
        id,
        { name, description, mobileNumber },
        { new: true, runValidators: true }
      );
      
      res.json(updatedItem);
    } catch (error) {
      if (error.name === 'CastError') {
        return res.status(400).json({ message: 'Invalid item ID' });
      }
      res.status(500).json({ message: 'Error updating item', error: error.message });
    }
  });

  app.delete('/api/items/:id', async (req, res) => {
    try {
      const { id } = req.params;
      const deletedItem = await Item.findByIdAndDelete(id);
      if (!deletedItem) {
        return res.status(404).json({ message: 'Item not found' });
      }
      res.json({ message: 'Item deleted successfully', item: deletedItem });
    } catch (error) {
      if (error.name === 'CastError') {
        return res.status(400).json({ message: 'Invalid item ID' });
      }
      res.status(500).json({ message: 'Error deleting item', error: error.message });
    }
  });

  return app;
}

module.exports = { createTestApp };

