require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const axios = require('axios');

const Item = require('./models/Item');
const Category = require('./models/Category');

const app = express();
// CORS configuration - allow requests from React app
app.use(cors({
  origin: 'http://localhost:3000',
  credentials: true
}));
app.use(express.json());

const PORT = process.env.PORT || 5000;

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB connected'))
  .catch((err) => console.error('Mongo error', err));

async function validateMobileNumber(mobile) {
  if (!mobile) {
    // optional field -> no need to validate
    return { ok: true };
  }

  try {
    const resp = await axios.post(process.env.PHONE_SERVICE_URL, {
      mobile,
    });
    return { ok: true, data: resp.data };
  } catch (err) {
    // microservice returns 400 for invalid number
    const errorMessage = err.response?.data?.message || err.response?.data?.error || err.message || 'Invalid mobile number';
    console.error('Phone validation error:', errorMessage);
    return { 
      ok: false, 
      error: errorMessage,
      details: err.response?.data 
    };
  }
}

app.get('/', (req, res) => {
  res.json({ message: 'Items API running' });
});

app.get('/api/items', async (req, res) => {
  try {
    const items = await Item.find()
      .populate('categoryId', 'name _id') // Include category info
      .sort({ createdAt: -1 });
    
    // Update items that have phone numbers but no countryISO
    // This is a one-time migration for existing items
    for (const item of items) {
      if (item.mobileNumber && !item.countryISO) {
        try {
          const validation = await validateMobileNumber(item.mobileNumber);
          if (validation.ok && validation.data && validation.data.countryISO) {
            await Item.findByIdAndUpdate(item._id, {
              countryISO: validation.data.countryISO
            });
            item.countryISO = validation.data.countryISO; // Update the response
          }
        } catch (err) {
          // Silently fail - don't break the response if validation fails
          console.log(`Could not update countryISO for item ${item._id}:`, err.message);
        }
      }
    }
    
    res.json(items);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching items', error: error.message });
  }
});

app.post('/api/items', async (req, res) => {
  try {
    const { name, description, mobileNumber, categoryId } = req.body;

    if (!name) {
      return res.status(400).json({ message: 'Name is required' });
    }

    // Validate category if provided
    if (categoryId) {
      const category = await Category.findById(categoryId);
      if (!category) {
        return res.status(400).json({ message: 'Invalid category ID' });
      }
    }

    let countryISO = null;
    if (mobileNumber) {
      const validation = await validateMobileNumber(mobileNumber);
      if (!validation.ok) {
        return res.status(400).json({ 
          message: validation.error || 'Invalid mobile number',
          validationData: validation.data 
        });
      }
      // Store country ISO code for flag display
      if (validation.data && validation.data.countryISO) {
        countryISO = validation.data.countryISO;
      }
    }

    const item = new Item({
      name,
      description,
      mobileNumber,
      countryISO: countryISO,
      categoryId: categoryId || null,
    });

    const savedItem = await item.save();
    const populatedItem = await Item.findById(savedItem._id)
      .populate('categoryId', 'name _id');
    res.status(201).json(populatedItem);
  } catch (error) {
    res.status(500).json({ message: 'Error creating item', error: error.message });
  }
});

app.put('/api/items/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { name, description, mobileNumber, categoryId } = req.body;

    // Debug logging
    console.log('Update request - ID:', id, 'Type:', typeof id);
    console.log('Update request - Body:', { name, description, mobileNumber, categoryId });

    // Validate ID format first
    if (!id) {
      return res.status(400).json({ message: 'Item ID is required' });
    }
    
    if (!mongoose.Types.ObjectId.isValid(id)) {
      console.error('Invalid ID format:', id);
      return res.status(400).json({ 
        message: 'Invalid item ID format',
        receivedId: id 
      });
    }

    const existingItem = await Item.findById(id);
    if (!existingItem) {
      return res.status(404).json({ message: 'Item not found' });
    }

    // Validate category if provided
    if (categoryId && categoryId !== '') {
      if (!mongoose.Types.ObjectId.isValid(categoryId)) {
        return res.status(400).json({ message: 'Invalid category ID format' });
      }
      const category = await Category.findById(categoryId);
      if (!category) {
        return res.status(400).json({ message: 'Category not found' });
      }
    }

    let countryISO = existingItem.countryISO; // Keep existing if not updating
    if (mobileNumber && mobileNumber !== existingItem.mobileNumber) {
      try {
        console.log('Validating mobile number:', mobileNumber);
        const validation = await validateMobileNumber(mobileNumber);
        console.log('Validation result:', validation);
        
        if (!validation.ok) {
          console.error('Validation failed:', validation.error);
          return res.status(400).json({ 
            message: validation.error || 'Invalid mobile number',
            validationData: validation.details || validation.data 
          });
        }
        
        // Update country ISO code if phone number changed
        if (validation.data && validation.data.countryISO) {
          countryISO = validation.data.countryISO;
          console.log('Country ISO updated to:', countryISO);
        } else {
          console.warn('No countryISO in validation response:', validation.data);
        }
      } catch (validationError) {
        // Handle validation service errors
        console.error('Phone validation exception:', validationError);
        return res.status(400).json({ 
          message: 'Failed to validate phone number. Please check the number format.',
          error: validationError.message,
          details: validationError.response?.data 
        });
      }
    } else if (mobileNumber === '' || mobileNumber === null || mobileNumber === undefined) {
      // If mobile number is cleared, clear country ISO too
      countryISO = null;
    }

    // Prepare update data
    const updateData = {
      name: name !== undefined ? name : existingItem.name,
      description: description !== undefined ? description : existingItem.description,
      mobileNumber: mobileNumber !== undefined ? mobileNumber : existingItem.mobileNumber,
      countryISO: countryISO,
      categoryId: categoryId !== undefined ? (categoryId === '' ? null : categoryId) : existingItem.categoryId
    };

    const updatedItem = await Item.findByIdAndUpdate(
      id,
      updateData,
      { new: true, runValidators: true }
    ).populate('categoryId', 'name _id');

    if (!updatedItem) {
      return res.status(404).json({ message: 'Item not found after update' });
    }

    res.json(updatedItem);
  } catch (error) {
    console.error('Update item error:', error);
    if (error.name === 'CastError') {
      return res.status(400).json({ 
        message: 'Invalid item ID',
        error: error.message 
      });
    }
    if (error.name === 'ValidationError') {
      return res.status(400).json({ 
        message: 'Validation error',
        error: error.message 
      });
    }
    res.status(500).json({ 
      message: 'Error updating item', 
      error: error.message 
    });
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

// ==================== CATEGORY ENDPOINTS ====================

// GET /api/categories - Get all categories
app.get('/api/categories', async (req, res) => {
  try {
    const categories = await Category.find().sort({ name: 1 });
    res.json(categories);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching categories', error: error.message });
  }
});

// POST /api/categories - Create a new category
app.post('/api/categories', async (req, res) => {
  try {
    const { name } = req.body;

    if (!name || !name.trim()) {
      return res.status(400).json({ message: 'Category name is required' });
    }

    // Check if category already exists
    const existingCategory = await Category.findOne({ name: name.trim() });
    if (existingCategory) {
      return res.status(400).json({ message: 'Category with this name already exists' });
    }

    const category = new Category({ name: name.trim() });
    const savedCategory = await category.save();
    res.status(201).json(savedCategory);
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({ message: 'Category with this name already exists' });
    }
    res.status(500).json({ message: 'Error creating category', error: error.message });
  }
});

// PUT /api/categories/:id - Update a category
app.put('/api/categories/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { name } = req.body;

    if (!name || !name.trim()) {
      return res.status(400).json({ message: 'Category name is required' });
    }

    const existingCategory = await Category.findById(id);
    if (!existingCategory) {
      return res.status(404).json({ message: 'Category not found' });
    }

    // Check if another category with same name exists
    const duplicateCategory = await Category.findOne({ 
      name: name.trim(), 
      _id: { $ne: id } 
    });
    if (duplicateCategory) {
      return res.status(400).json({ message: 'Category with this name already exists' });
    }

    const updatedCategory = await Category.findByIdAndUpdate(
      id,
      { name: name.trim() },
      { new: true, runValidators: true }
    );

    res.json(updatedCategory);
  } catch (error) {
    if (error.name === 'CastError') {
      return res.status(400).json({ message: 'Invalid category ID' });
    }
    if (error.code === 11000) {
      return res.status(400).json({ message: 'Category with this name already exists' });
    }
    res.status(500).json({ message: 'Error updating category', error: error.message });
  }
});

// DELETE /api/categories/:id - Delete a category
app.delete('/api/categories/:id', async (req, res) => {
  try {
    const { id } = req.params;

    // Check if category is used by any items
    const itemsWithCategory = await Item.findOne({ categoryId: id });
    if (itemsWithCategory) {
      return res.status(400).json({ 
        message: 'Cannot delete category. Items are using this category. Please remove items from this category first.' 
      });
    }

    const deletedCategory = await Category.findByIdAndDelete(id);
    if (!deletedCategory) {
      return res.status(404).json({ message: 'Category not found' });
    }

    res.json({ message: 'Category deleted successfully', category: deletedCategory });
  } catch (error) {
    if (error.name === 'CastError') {
      return res.status(400).json({ message: 'Invalid category ID' });
    }
    res.status(500).json({ message: 'Error deleting category', error: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`Items API listening on http://localhost:${PORT}`);
});

