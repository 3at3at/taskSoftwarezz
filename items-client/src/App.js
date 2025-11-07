import React, { useState, useEffect } from 'react';
import './App.css';
import ItemList from './components/ItemList';
import ItemForm from './components/ItemForm';
import CategoryManager from './components/CategoryManager';
import { getItems, createItem, updateItem, deleteItem, getCategories } from './services/api';

function App() {
  const [items, setItems] = useState([]);
  const [categories, setCategories] = useState([]);
  const [editingItem, setEditingItem] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Fetch all items and categories on component mount
  useEffect(() => {
    fetchItems();
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      const data = await getCategories();
      setCategories(data);
    } catch (err) {
      console.error('Error fetching categories:', err);
      // Don't show error for categories - it's optional
    }
  };

  const fetchItems = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getItems();
      setItems(data);
    } catch (err) {
      const errorMessage = err.message || 'Failed to fetch items. Please try again.';
      setError(errorMessage);
      console.error('Error fetching items:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateItem = async (itemData) => {
    setLoading(true);
    setError(null);
    try {
      const newItem = await createItem(itemData);
      setItems([newItem, ...items]);
      return true;
    } catch (err) {
      const errorMessage = err.response?.data?.message || 'Failed to create item. Please try again.';
      setError(errorMessage);
      console.error('Error creating item:', err);
      return false;
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateItem = async (id, itemData) => {
    setLoading(true);
    setError(null);
    try {
      // Ensure ID is a string and log for debugging
      const itemId = String(id);
      console.log('Updating item with ID:', itemId);
      
      const updatedItem = await updateItem(itemId, itemData);
      setItems(items.map(item => String(item._id) === itemId ? updatedItem : item));
      setEditingItem(null);
      return true;
    } catch (err) {
      const errorMessage = err.response?.data?.message || err.response?.data?.error || 'Failed to update item. Please try again.';
      setError(errorMessage);
      console.error('Error updating item:', err);
      console.error('Error response:', err.response?.data);
      return false;
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteItem = async (id) => {
    if (!window.confirm('Are you sure you want to delete this item?')) {
      return;
    }

    setLoading(true);
    setError(null);
    try {
      await deleteItem(id);
      setItems(items.filter(item => item._id !== id));
    } catch (err) {
      setError('Failed to delete item. Please try again.');
      console.error('Error deleting item:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleEditClick = (item) => {
    setEditingItem(item);
    setError(null);
  };

  const handleCancelEdit = () => {
    setEditingItem(null);
    setError(null);
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>Items Management</h1>
        <p className="subtitle">Manage your items with phone number validation</p>
      </header>

      <main className="App-main">
        {error && (
          <div className="error-message">
            {error}
            <button onClick={() => setError(null)} className="close-error">×</button>
          </div>
        )}

        <div className="container">
          <div className="form-section">
            <CategoryManager
              categories={categories}
              onCategoryChange={fetchCategories}
              loading={loading}
            />
            
            <h2>{editingItem ? 'Edit Item' : 'Add New Item'}</h2>
            <ItemForm
              item={editingItem}
              onSubmit={editingItem ? 
                (data) => {
                  // Ensure we have a valid ID
                  const itemId = editingItem._id || editingItem.id;
                  if (!itemId) {
                    setError('Item ID is missing. Please refresh and try again.');
                    return false;
                  }
                  return handleUpdateItem(itemId, data);
                } : 
                handleCreateItem
              }
              onCancel={editingItem ? handleCancelEdit : null}
              loading={loading}
              categories={categories}
            />
          </div>

          <div className="list-section">
            <div className="list-header">
              <h2>Items List</h2>
              <button 
                onClick={fetchItems} 
                className="refresh-btn"
                disabled={loading}
              >
                {loading ? 'Loading...' : '🔄 Refresh'}
              </button>
            </div>
            {loading && !items.length ? (
              <div className="loading">Loading items...</div>
            ) : (
              <ItemList
                items={items}
                onEdit={handleEditClick}
                onDelete={handleDeleteItem}
                loading={loading}
              />
            )}
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;

