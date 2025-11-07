import React from 'react';
import './ItemCard.css';
import { getCountryFlagSimple } from '../utils/countryFlags';

const ItemCard = ({ item, onEdit, onDelete, loading }) => {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="item-card">
      <div className="item-header">
        <h3 className="item-name">{item.name}</h3>
        <div className="item-actions">
          <button
            className="edit-btn"
            onClick={() => onEdit(item)}
            disabled={loading}
            title="Edit item"
          >
            ✏️ Edit
          </button>
          <button
            className="delete-btn"
            onClick={() => onDelete(item._id)}
            disabled={loading}
            title="Delete item"
          >
            🗑️ Delete
          </button>
        </div>
      </div>

      {item.description && (
        <p className="item-description">{item.description}</p>
      )}

      {item.categoryId && (
        <div className="item-category">
          <span className="category-label">📁 Category:</span>
          <span className="category-name">
            {item.categoryId.name || item.categoryId}
          </span>
        </div>
      )}

      {item.mobileNumber && (
        <div className="item-mobile">
          <span className="mobile-label">📱 Mobile:</span>
          <span className="mobile-number">
            {item.countryISO ? (
              <span className="country-flag" title={item.countryISO}>
                {getCountryFlagSimple(item.countryISO)}
              </span>
            ) : null}
            <span className="mobile-value">{item.mobileNumber}</span>
          </span>
        </div>
      )}

      <div className="item-footer">
        <span className="item-date">
          Created: {formatDate(item.createdAt)}
        </span>
        {item.updatedAt !== item.createdAt && (
          <span className="item-date">
            Updated: {formatDate(item.updatedAt)}
          </span>
        )}
      </div>
    </div>
  );
};

export default ItemCard;

