// items-client/src/components/ItemCard.test.js
import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import ItemCard from './ItemCard';

describe('ItemCard Component', () => {
  const mockItem = {
    _id: '1',
    name: 'Test Item',
    description: 'Test Description',
    mobileNumber: '+96170666632',
    createdAt: '2024-01-01T00:00:00.000Z',
    updatedAt: '2024-01-01T00:00:00.000Z'
  };

  const mockOnEdit = jest.fn();
  const mockOnDelete = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
    // Mock window.confirm
    window.confirm = jest.fn(() => true);
  });

  test('renders item name', () => {
    render(<ItemCard item={mockItem} onEdit={mockOnEdit} onDelete={mockOnDelete} />);
    
    expect(screen.getByText('Test Item')).toBeInTheDocument();
  });

  test('renders item description', () => {
    render(<ItemCard item={mockItem} onEdit={mockOnEdit} onDelete={mockOnDelete} />);
    
    expect(screen.getByText('Test Description')).toBeInTheDocument();
  });

  test('renders mobile number when provided', () => {
    render(<ItemCard item={mockItem} onEdit={mockOnEdit} onDelete={mockOnDelete} />);
    
    expect(screen.getByText('+96170666632')).toBeInTheDocument();
  });

  test('does not render mobile section when mobile number is missing', () => {
    const itemWithoutMobile = { ...mockItem, mobileNumber: null };
    render(<ItemCard item={itemWithoutMobile} onEdit={mockOnEdit} onDelete={mockOnDelete} />);
    
    expect(screen.queryByText(/mobile/i)).not.toBeInTheDocument();
  });

  test('calls onEdit when edit button is clicked', () => {
    render(<ItemCard item={mockItem} onEdit={mockOnEdit} onDelete={mockOnDelete} />);
    
    const editButton = screen.getByRole('button', { name: /edit/i });
    fireEvent.click(editButton);
    
    expect(mockOnEdit).toHaveBeenCalledWith(mockItem);
  });

  test('calls onDelete when delete button is clicked', () => {
    render(<ItemCard item={mockItem} onEdit={mockOnEdit} onDelete={mockOnDelete} />);
    
    const deleteButton = screen.getByRole('button', { name: /delete/i });
    fireEvent.click(deleteButton);
    
    expect(window.confirm).toHaveBeenCalled();
    expect(mockOnDelete).toHaveBeenCalledWith('1');
  });

  test('does not call onDelete if user cancels confirmation', () => {
    window.confirm = jest.fn(() => false);
    
    render(<ItemCard item={mockItem} onEdit={mockOnEdit} onDelete={mockOnDelete} />);
    
    const deleteButton = screen.getByRole('button', { name: /delete/i });
    fireEvent.click(deleteButton);
    
    expect(mockOnDelete).not.toHaveBeenCalled();
  });

  test('displays formatted date', () => {
    render(<ItemCard item={mockItem} onEdit={mockOnEdit} onDelete={mockOnDelete} />);
    
    expect(screen.getByText(/created:/i)).toBeInTheDocument();
  });

  test('displays updated date when different from created date', () => {
    const updatedItem = {
      ...mockItem,
      updatedAt: '2024-01-02T00:00:00.000Z'
    };
    
    render(<ItemCard item={updatedItem} onEdit={mockOnEdit} onDelete={mockOnDelete} />);
    
    expect(screen.getByText(/updated:/i)).toBeInTheDocument();
  });

  test('disables buttons when loading', () => {
    render(<ItemCard item={mockItem} onEdit={mockOnEdit} onDelete={mockOnDelete} loading={true} />);
    
    const editButton = screen.getByRole('button', { name: /edit/i });
    const deleteButton = screen.getByRole('button', { name: /delete/i });
    
    expect(editButton).toBeDisabled();
    expect(deleteButton).toBeDisabled();
  });
});

