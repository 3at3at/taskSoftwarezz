import React, { useState, useEffect } from 'react';
import './ItemForm.css';
import { getCountryFlagSimple } from '../utils/countryFlags';
import { getCountryISOFromPhone } from '../utils/countryCodeToISO';

const ItemForm = ({ item, onSubmit, onCancel, loading, categories = [] }) => {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    mobileNumber: '',
    categoryId: '',
  });
  const [errors, setErrors] = useState({});
  const [detectedCountryISO, setDetectedCountryISO] = useState(null);

  useEffect(() => {
    if (item) {
      setFormData({
        name: item.name || '',
        description: item.description || '',
        mobileNumber: item.mobileNumber || '',
        categoryId: item.categoryId?._id || item.categoryId || '',
      });
      // Set detected country from existing item
      if (item.mobileNumber) {
        const countryISO = getCountryISOFromPhone(item.mobileNumber) || item.countryISO;
        setDetectedCountryISO(countryISO);
      } else {
        setDetectedCountryISO(item.countryISO || null);
      }
    } else {
      setFormData({
        name: '',
        description: '',
        mobileNumber: '',
        categoryId: '',
      });
      setDetectedCountryISO(null);
    }
    setErrors({});
  }, [item]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Detect country from phone number prefix in real-time
    if (name === 'mobileNumber') {
      if (value && value.trim()) {
        const countryISO = getCountryISOFromPhone(value);
        setDetectedCountryISO(countryISO);
      } else {
        // Clear flag if phone number is empty
        setDetectedCountryISO(null);
      }
    }
    
    // Clear error for this field when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validate = () => {
    const newErrors = {};
    
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validate()) {
      return;
    }

    const success = await onSubmit(formData);
    if (success) {
      // Reset form only if creating new item (not editing)
      if (!item) {
        setFormData({
          name: '',
          description: '',
          mobileNumber: '',
          categoryId: '',
        });
      }
      setErrors({});
    }
  };

  return (
    <form onSubmit={handleSubmit} className="item-form">
      <div className="form-group">
        <label htmlFor="name">
          Name <span className="required">*</span>
        </label>
        <input
          type="text"
          id="name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          className={errors.name ? 'error' : ''}
          placeholder="Enter item name"
          disabled={loading}
        />
        {errors.name && <span className="error-message">{errors.name}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="description">Description</label>
        <textarea
          id="description"
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="Enter item description (optional)"
          rows="3"
          disabled={loading}
        />
      </div>

      <div className="form-group">
        <label htmlFor="categoryId">Category</label>
        <select
          id="categoryId"
          name="categoryId"
          value={formData.categoryId}
          onChange={handleChange}
          disabled={loading}
          className="form-select"
        >
          <option value="">No Category</option>
          {categories.map(category => (
            <option key={category._id} value={category._id}>
              {category.name}
            </option>
          ))}
        </select>
        <small className="help-text">
          Select a category for this item (optional)
        </small>
      </div>

      <div className="form-group">
        <label htmlFor="mobileNumber">Mobile Number</label>
        <div className="mobile-input-wrapper">
          <input
            type="text"
            id="mobileNumber"
            name="mobileNumber"
            value={formData.mobileNumber}
            onChange={handleChange}
            placeholder="+1234567890 (optional, will be validated)"
            disabled={loading}
            className="mobile-input"
          />
          {(detectedCountryISO || (item && item.countryISO)) && (
            <span className="flag-preview" title={detectedCountryISO || item?.countryISO}>
              {getCountryFlagSimple(detectedCountryISO || item?.countryISO)}
            </span>
          )}
        </div>
        <small className="help-text">
          Include country code (e.g., +961, +1, +44). Will be validated automatically.
        </small>
      </div>

      <div className="form-actions">
        <button
          type="submit"
          className="submit-btn"
          disabled={loading}
        >
          {loading ? 'Processing...' : (item ? 'Update Item' : 'Add Item')}
        </button>
        {onCancel && (
          <button
            type="button"
            className="cancel-btn"
            onClick={onCancel}
            disabled={loading}
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
};

export default ItemForm;

