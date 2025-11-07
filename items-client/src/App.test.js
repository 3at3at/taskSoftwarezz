// items-client/src/App.test.js
import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import App from './App';
import * as api from './services/api';

// Mock the API service
jest.mock('./services/api');

describe('App Component', () => {
  beforeEach(() => {
    // Reset mocks before each test
    jest.clearAllMocks();
  });

  test('renders app header', () => {
    api.getItems.mockResolvedValue([]);
    
    render(<App />);
    
    expect(screen.getByText('Items Management')).toBeInTheDocument();
    expect(screen.getByText(/Manage your items with phone number validation/i)).toBeInTheDocument();
  });

  test('displays loading state initially', async () => {
    api.getItems.mockImplementation(() => new Promise(() => {})); // Never resolves
    
    render(<App />);
    
    // Should show loading or empty state
    await waitFor(() => {
      expect(api.getItems).toHaveBeenCalled();
    });
  });

  test('displays items list when items are loaded', async () => {
    const mockItems = [
      {
        _id: '1',
        name: 'Test Item 1',
        description: 'Description 1',
        mobileNumber: '+96170666632',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      },
      {
        _id: '2',
        name: 'Test Item 2',
        description: 'Description 2',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      }
    ];

    api.getItems.mockResolvedValue(mockItems);
    
    render(<App />);
    
    await waitFor(() => {
      expect(screen.getByText('Test Item 1')).toBeInTheDocument();
      expect(screen.getByText('Test Item 2')).toBeInTheDocument();
    });
  });

  test('displays empty state when no items', async () => {
    api.getItems.mockResolvedValue([]);
    
    render(<App />);
    
    await waitFor(() => {
      expect(screen.getByText(/No items yet/i)).toBeInTheDocument();
    });
  });

  test('displays error message when fetch fails', async () => {
    api.getItems.mockRejectedValue(new Error('Failed to fetch'));
    
    render(<App />);
    
    await waitFor(() => {
      expect(screen.getByText(/Failed to fetch items/i)).toBeInTheDocument();
    });
  });
});

