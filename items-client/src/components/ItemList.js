import React from 'react';
import './ItemList.css';
import ItemCard from './ItemCard';

const ItemList = ({ items, onEdit, onDelete, loading }) => {
  if (items.length === 0) {
    return (
      <div className="empty-state">
        <p>📋 No items yet</p>
        <p className="empty-subtitle">Add your first item using the form on the left!</p>
      </div>
    );
  }

  return (
    <div className="item-list">
      {items.map(item => (
        <ItemCard
          key={item._id}
          item={item}
          onEdit={onEdit}
          onDelete={onDelete}
          loading={loading}
        />
      ))}
    </div>
  );
};

export default ItemList;

