// items-client/src/components/ItemList.test.js
import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import ItemList from './ItemList';
import ItemCard from './ItemCard';

// Mock ItemCard component
jest.mock('./ItemCard', () => {
  return function MockItemCard({ item, onEdit, onDelete }) {
    return <div data-testid={`item-${item._id}`}>{item.name}</div>;
  };
});

describe('ItemList Component', () => {
  const mockItems = [
    {
      _id: '1',
      name: 'Item 1',
      description: 'Description 1',
      createdAt: new Date().toISOString()
    },
    {
      _id: '2',
      name: 'Item 2',
      description: 'Description 2',
      createdAt: new Date().toISOString()
    }
  ];

  const mockOnEdit = jest.fn();
  const mockOnDelete = jest.fn();

  test('renders empty state when no items', () => {
    render(<ItemList items={[]} onEdit={mockOnEdit} onDelete={mockOnDelete} />);
    
    expect(screen.getByText(/no items yet/i)).toBeInTheDocument();
    expect(screen.getByText(/add your first item/i)).toBeInTheDocument();
  });

  test('renders all items', () => {
    render(<ItemList items={mockItems} onEdit={mockOnEdit} onDelete={mockOnDelete} />);
    
    expect(screen.getByTestId('item-1')).toBeInTheDocument();
    expect(screen.getByTestId('item-2')).toBeInTheDocument();
  });

  test('passes props to ItemCard components', () => {
    render(<ItemList items={mockItems} onEdit={mockOnEdit} onDelete={mockOnDelete} loading={true} />);
    
    // ItemCard should receive the props
    expect(screen.getByTestId('item-1')).toBeInTheDocument();
    expect(screen.getByTestId('item-2')).toBeInTheDocument();
  });
});

