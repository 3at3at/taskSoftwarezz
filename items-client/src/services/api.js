// API service for communicating with items-api backend
import axios from 'axios';

// Use environment variable for API URL (defaults to localhost for development)
const API_BASE_URL = process.env.REACT_APP_API_URL 
  ? `${process.env.REACT_APP_API_URL}/api`
  : 'http://localhost:5000/api';

// Create axios instance with default config
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000, // 10 second timeout
});

// Add response interceptor for better error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.code === 'ECONNABORTED') {
      error.message = 'Request timeout - server is taking too long to respond';
    } else if (error.code === 'ERR_NETWORK' || error.message.includes('Network Error')) {
      error.message = 'Cannot connect to server. Make sure Items API is running on http://localhost:5000';
    } else if (error.response) {
      // Server responded with error status
      error.message = error.response.data?.message || error.message;
    }
    return Promise.reject(error);
  }
);

// Get all items
export const getItems = async () => {
  const response = await api.get('/items');
  return response.data;
};

// Create a new item
export const createItem = async (itemData) => {
  const response = await api.post('/items', itemData);
  return response.data;
};

// Update an existing item
export const updateItem = async (id, itemData) => {
  const response = await api.put(`/items/${id}`, itemData);
  return response.data;
};

// Delete an item
export const deleteItem = async (id) => {
  const response = await api.delete(`/items/${id}`);
  return response.data;
};

// ==================== CATEGORY API ====================

// Get all categories
export const getCategories = async () => {
  const response = await api.get('/categories');
  return response.data;
};

// Create a new category
export const createCategory = async (categoryData) => {
  const response = await api.post('/categories', categoryData);
  return response.data;
};

// Update a category
export const updateCategory = async (id, categoryData) => {
  const response = await api.put(`/categories/${id}`, categoryData);
  return response.data;
};

// Delete a category
export const deleteCategory = async (id) => {
  const response = await api.delete(`/categories/${id}`);
  return response.data;
};

