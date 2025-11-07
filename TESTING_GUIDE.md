# Automated Testing Guide

## Overview

This project includes comprehensive automated tests covering:
- ✅ Phone Service API tests
- ✅ Items API endpoint tests
- ✅ React component tests
- ✅ Integration tests

## Test Structure

```
phone-service/
  ├── server.test.js          # Phone validation API tests
  └── jest.config.js

items-api/
  ├── server.test.js          # Items API endpoint tests
  ├── jest.config.js
  └── jest.setup.js

items-client/
  └── src/
      ├── App.test.js         # Main app component tests
      └── components/
          ├── ItemForm.test.js
          ├── ItemCard.test.js
          └── ItemList.test.js
```

## Running Tests

### Phone Service Tests

```bash
cd phone-service
npm test
```

**Test Coverage:**
- Valid phone numbers from multiple countries
- Invalid phone number formats
- Number formatting (spaces, dashes)
- Missing/empty fields
- Error handling

### Items API Tests

```bash
cd items-api
npm test
```

**Test Coverage:**
- GET /api/items - Fetch all items
- POST /api/items - Create item (with/without mobile validation)
- PUT /api/items/:id - Update item
- DELETE /api/items/:id - Delete item
- Error handling (404, 400, 500)
- Full CRUD integration flow

**Note:** These tests use your actual MongoDB connection. Make sure MongoDB is running or use a test database.

### React Component Tests

```bash
cd items-client
npm test
```

**Test Coverage:**
- App component rendering
- ItemForm component (create/edit modes)
- ItemCard component
- ItemList component
- User interactions
- Form validation
- Error states

## Test Scenarios Covered

### Phone Service (server.test.js)

1. **Valid Phone Numbers**
   - ✅ Lebanon (+961)
   - ✅ India (+91)
   - ✅ United States (+1)
   - ✅ United Kingdom (+44)
   - ✅ Multiple other countries

2. **Format Handling**
   - ✅ Numbers with spaces
   - ✅ Numbers with dashes
   - ✅ Clean formatting

3. **Invalid Inputs**
   - ✅ Too short numbers
   - ✅ Missing plus sign
   - ✅ Missing mobile field
   - ✅ Empty mobile field
   - ✅ Non-string input

4. **Response Format**
   - ✅ Returns country code
   - ✅ Returns country name
   - ✅ Returns formatted number
   - ✅ Returns number type

### Items API (server.test.js)

1. **GET Endpoints**
   - ✅ Health check endpoint
   - ✅ Get all items (empty)
   - ✅ Get all items (with data)
   - ✅ Items sorted by date

2. **POST /api/items**
   - ✅ Create item without mobile
   - ✅ Create item with valid mobile (validates via phone service)
   - ✅ Reject item with invalid mobile
   - ✅ Reject item without name
   - ✅ Create item with all fields

3. **PUT /api/items/:id**
   - ✅ Update existing item
   - ✅ Update with new valid mobile
   - ✅ Skip validation if mobile unchanged
   - ✅ Return 404 for non-existent item
   - ✅ Return 400 for invalid ID

4. **DELETE /api/items/:id**
   - ✅ Delete existing item
   - ✅ Return 404 for non-existent item
   - ✅ Return 400 for invalid ID
   - ✅ Verify item is actually deleted

5. **Integration Tests**
   - ✅ Full CRUD flow (Create → Read → Update → Delete)

### React Components

1. **App Component**
   - ✅ Renders header and subtitle
   - ✅ Displays loading state
   - ✅ Displays items list
   - ✅ Displays empty state
   - ✅ Handles error states

2. **ItemForm Component**
   - ✅ Renders all form fields
   - ✅ Shows "Update" mode when editing
   - ✅ Pre-fills form when editing
   - ✅ Validates required fields
   - ✅ Submits form with valid data
   - ✅ Clears form after submission
   - ✅ Handles cancel action
   - ✅ Disables form when loading

3. **ItemCard Component**
   - ✅ Displays item information
   - ✅ Shows mobile number when provided
   - ✅ Handles edit action
   - ✅ Handles delete action with confirmation
   - ✅ Displays formatted dates
   - ✅ Disables buttons when loading

4. **ItemList Component**
   - ✅ Displays empty state
   - ✅ Renders all items
   - ✅ Passes props correctly

## Running All Tests

### Run all tests from root:

```bash
# Phone Service
cd phone-service && npm test && cd ..

# Items API
cd items-api && npm test && cd ..

# React Client
cd items-client && npm test && cd ..
```

### Watch Mode (for development)

```bash
# Phone Service
cd phone-service
npm run test:watch

# Items API
cd items-api
npm run test:watch

# React Client
cd items-client
npm test  # Already in watch mode
```

### Coverage Reports

```bash
# Phone Service
cd phone-service
npm run test:coverage

# Items API
cd items-api
npm run test:coverage
```

Coverage reports will be generated in `coverage/` directory.

## Test Configuration

### Jest Configuration

- **Phone Service**: `phone-service/jest.config.js`
- **Items API**: `items-api/jest.config.js`
- **React Client**: Uses Create React App's built-in Jest config

### Test Environment

- **Phone Service**: Node.js environment
- **Items API**: Node.js environment (requires MongoDB)
- **React Client**: jsdom environment (simulated browser)

## Continuous Integration

These tests can be integrated into CI/CD pipelines:

```yaml
# Example GitHub Actions
- name: Test Phone Service
  run: cd phone-service && npm test

- name: Test Items API
  run: cd items-api && npm test

- name: Test React Client
  run: cd items-client && npm test
```

## Best Practices

1. **Run tests before committing**
   ```bash
   npm test
   ```

2. **Write tests for new features**
   - Add tests when adding new endpoints
   - Add tests when adding new components
   - Test error cases, not just happy paths

3. **Keep tests independent**
   - Each test should work in isolation
   - Clean up test data after each test

4. **Use descriptive test names**
   - Test names should describe what they test
   - Use "should" or "it" format

## Troubleshooting

### Tests failing with MongoDB connection error
- Make sure MongoDB is running
- Or use a test database URI in `.env.test`

### React tests not finding components
- Make sure `@testing-library/react` is installed
- Check import paths

### Phone service tests failing
- Make sure `libphonenumber-js` is installed
- Check that phone number formats are correct

## Test Statistics

- **Phone Service**: ~15 test cases
- **Items API**: ~20 test cases
- **React Components**: ~25 test cases
- **Total**: ~60 automated test scenarios

## Next Steps

- Add E2E tests with Cypress or Playwright
- Add performance tests
- Add load testing for API endpoints
- Add visual regression tests for React components

