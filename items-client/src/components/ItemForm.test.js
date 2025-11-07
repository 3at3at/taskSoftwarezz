// items-client/src/components/ItemForm.test.js
import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import userEvent from '@testing-library/user-event';
import ItemForm from './ItemForm';

describe('ItemForm Component', () => {
  const mockOnSubmit = jest.fn();
  const mockOnCancel = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('renders form fields', () => {
    render(<ItemForm onSubmit={mockOnSubmit} />);
    
    expect(screen.getByLabelText(/name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/description/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/mobile number/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /add item/i })).toBeInTheDocument();
  });

  test('shows "Update Item" when editing', () => {
    const item = {
      _id: '1',
      name: 'Existing Item',
      description: 'Existing Description',
      mobileNumber: '+96170666632'
    };
    
    render(<ItemForm item={item} onSubmit={mockOnSubmit} onCancel={mockOnCancel} />);
    
    expect(screen.getByRole('button', { name: /update item/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /cancel/i })).toBeInTheDocument();
  });

  test('pre-fills form when editing', () => {
    const item = {
      _id: '1',
      name: 'Existing Item',
      description: 'Existing Description',
      mobileNumber: '+96170666632'
    };
    
    render(<ItemForm item={item} onSubmit={mockOnSubmit} onCancel={mockOnCancel} />);
    
    expect(screen.getByDisplayValue('Existing Item')).toBeInTheDocument();
    expect(screen.getByDisplayValue('Existing Description')).toBeInTheDocument();
    expect(screen.getByDisplayValue('+96170666632')).toBeInTheDocument();
  });

  test('validates required name field', async () => {
    const user = userEvent.setup();
    render(<ItemForm onSubmit={mockOnSubmit} />);
    
    const submitButton = screen.getByRole('button', { name: /add item/i });
    await user.click(submitButton);
    
    await waitFor(() => {
      expect(screen.getByText(/name is required/i)).toBeInTheDocument();
    });
    
    expect(mockOnSubmit).not.toHaveBeenCalled();
  });

  test('submits form with valid data', async () => {
    const user = userEvent.setup();
    mockOnSubmit.mockResolvedValue(true);
    
    render(<ItemForm onSubmit={mockOnSubmit} />);
    
    await user.type(screen.getByLabelText(/name/i), 'Test Item');
    await user.type(screen.getByLabelText(/description/i), 'Test Description');
    await user.type(screen.getByLabelText(/mobile number/i), '+96170666632');
    
    const submitButton = screen.getByRole('button', { name: /add item/i });
    await user.click(submitButton);
    
    await waitFor(() => {
      expect(mockOnSubmit).toHaveBeenCalledWith({
        name: 'Test Item',
        description: 'Test Description',
        mobileNumber: '+96170666632'
      });
    });
  });

  test('clears form after successful submission', async () => {
    const user = userEvent.setup();
    mockOnSubmit.mockResolvedValue(true);
    
    render(<ItemForm onSubmit={mockOnSubmit} />);
    
    const nameInput = screen.getByLabelText(/name/i);
    await user.type(nameInput, 'Test Item');
    
    const submitButton = screen.getByRole('button', { name: /add item/i });
    await user.click(submitButton);
    
    await waitFor(() => {
      expect(nameInput).toHaveValue('');
    });
  });

  test('calls onCancel when cancel button is clicked', async () => {
    const user = userEvent.setup();
    const item = { _id: '1', name: 'Test' };
    
    render(<ItemForm item={item} onSubmit={mockOnSubmit} onCancel={mockOnCancel} />);
    
    const cancelButton = screen.getByRole('button', { name: /cancel/i });
    await user.click(cancelButton);
    
    expect(mockOnCancel).toHaveBeenCalled();
  });

  test('disables form when loading', () => {
    render(<ItemForm onSubmit={mockOnSubmit} loading={true} />);
    
    expect(screen.getByLabelText(/name/i)).toBeDisabled();
    expect(screen.getByRole('button', { name: /processing/i })).toBeDisabled();
  });

  test('shows help text for mobile number', () => {
    render(<ItemForm onSubmit={mockOnSubmit} />);
    
    expect(screen.getByText(/include country code/i)).toBeInTheDocument();
  });
});

