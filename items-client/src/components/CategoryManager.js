import React, { useState } from 'react';
import './CategoryManager.css';
import { createCategory, updateCategory, deleteCategory } from '../services/api';

const CategoryManager = ({ categories, onCategoryChange, loading }) => {
  const [showForm, setShowForm] = useState(false);
  const [editingCategory, setEditingCategory] = useState(null);
  const [categoryName, setCategoryName] = useState('');
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    if (!categoryName.trim()) {
      setError('Category name is required');
      return;
    }

    try {
      if (editingCategory) {
        await updateCategory(editingCategory._id, { name: categoryName.trim() });
      } else {
        await createCategory({ name: categoryName.trim() });
      }
      
      setCategoryName('');
      setShowForm(false);
      setEditingCategory(null);
      onCategoryChange(); // Refresh categories
    } catch (err) {
      const errorMessage = err.response?.data?.message || 'Failed to save category';
      setError(errorMessage);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this category?')) {
      return;
    }

    try {
      await deleteCategory(id);
      onCategoryChange(); // Refresh categories
    } catch (err) {
      const errorMessage = err.response?.data?.message || 'Failed to delete category';
      alert(errorMessage);
    }
  };

  const handleEdit = (category) => {
    setEditingCategory(category);
    setCategoryName(category.name);
    setShowForm(true);
    setError(null);
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingCategory(null);
    setCategoryName('');
    setError(null);
  };

  return (
    <div className="category-manager">
      <div className="category-header">
        <h3>Categories</h3>
        <button 
          className="add-category-btn"
          onClick={() => {
            setShowForm(!showForm);
            if (showForm) handleCancel();
          }}
          disabled={loading}
        >
          {showForm ? '✕ Cancel' : '+ Add Category'}
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="category-form">
          {error && <div className="category-error">{error}</div>}
          <div className="category-form-group">
            <input
              type="text"
              value={categoryName}
              onChange={(e) => setCategoryName(e.target.value)}
              placeholder="Category name"
              disabled={loading}
              autoFocus
            />
            <div className="category-form-actions">
              <button type="submit" disabled={loading}>
                {editingCategory ? 'Update' : 'Create'}
              </button>
              <button type="button" onClick={handleCancel} disabled={loading}>
                Cancel
              </button>
            </div>
          </div>
        </form>
      )}

      <div className="categories-list">
        {categories.length === 0 ? (
          <p className="no-categories">No categories yet. Create one above!</p>
        ) : (
          categories.map(category => (
            <div key={category._id} className="category-item">
              <span className="category-item-name">{category.name}</span>
              <div className="category-item-actions">
                <button 
                  className="edit-category-btn"
                  onClick={() => handleEdit(category)}
                  disabled={loading}
                  title="Edit category"
                >
                  ✏️
                </button>
                <button 
                  className="delete-category-btn"
                  onClick={() => handleDelete(category._id)}
                  disabled={loading}
                  title="Delete category"
                >
                  🗑️
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default CategoryManager;

