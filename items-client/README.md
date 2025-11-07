# Items Management Client

React frontend application for managing items.

## What It Does

- Beautiful user interface for managing items
- Create, edit, and delete items
- Real-time phone number validation
- Responsive design

## Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm start
```

App opens at: `http://localhost:3000`

## Features

- ✅ Create items with name, description, and phone number
- ✅ View all items in a card layout
- ✅ Edit existing items
- ✅ Delete items with confirmation
- ✅ Automatic phone validation
- ✅ Error handling and loading states

## Project Structure

```
src/
├── App.js              # Main component
├── components/         # Reusable components
│   ├── ItemForm.js    # Create/edit form
│   ├── ItemCard.js    # Item display card
│   └── ItemList.js    # Items list container
└── services/          # API communication
    └── api.js         # API service functions
```

## Testing

```bash
npm test
```

## Dependencies

- `react` - UI library
- `react-dom` - React DOM renderer
- `axios` - HTTP client

## For Beginners

This is the "face" of the application - what users see and interact with.

The app:
1. Shows a form to create items
2. Displays all items in a list
3. Sends requests to Items API
4. Updates the UI when data changes
