// Test script for Items API
const axios = require('axios');

const BASE_URL = 'http://localhost:5000';

async function testItemsAPI() {
  console.log('🧪 Testing Items API\n');
  console.log('='.repeat(50));

  let createdItemId = null;
  let passed = 0;
  let failed = 0;

  const testCases = [
    {
      name: 'Health check - GET /',
      method: 'GET',
      url: '/',
      expectedStatus: 200
    },
    {
      name: 'Get all items (empty) - GET /api/items',
      method: 'GET',
      url: '/api/items',
      expectedStatus: 200
    },
    {
      name: 'Create item without mobile - POST /api/items',
      method: 'POST',
      url: '/api/items',
      data: {
        name: 'Test Item 1',
        description: 'This is a test item without mobile number'
      },
      expectedStatus: 201,
      saveId: true
    },
    {
      name: 'Create item with valid mobile - POST /api/items',
      method: 'POST',
      url: '/api/items',
      data: {
        name: 'Test Item 2',
        description: 'Item with valid Lebanon mobile',
        mobileNumber: '+96170666632'
      },
      expectedStatus: 201,
      saveId: true
    },
    {
      name: 'Create item with invalid mobile - POST /api/items',
      method: 'POST',
      url: '/api/items',
      data: {
        name: 'Test Item 3',
        mobileNumber: '+123'
      },
      expectedStatus: 400
    },
    {
      name: 'Create item without name - POST /api/items',
      method: 'POST',
      url: '/api/items',
      data: {
        description: 'Missing name field'
      },
      expectedStatus: 400
    },
    {
      name: 'Get all items - GET /api/items',
      method: 'GET',
      url: '/api/items',
      expectedStatus: 200
    },
    {
      name: 'Update item - PUT /api/items/:id',
      method: 'PUT',
      url: null, // Will be set dynamically
      data: {
        name: 'Updated Item Name',
        description: 'Updated description'
      },
      expectedStatus: 200,
      requiresId: true
    },
    {
      name: 'Update item with valid mobile - PUT /api/items/:id',
      method: 'PUT',
      url: null,
      data: {
        name: 'Updated Item with Mobile',
        mobileNumber: '+919876543210'
      },
      expectedStatus: 200,
      requiresId: true
    },
    {
      name: 'Update item with invalid mobile - PUT /api/items/:id',
      method: 'PUT',
      url: null,
      data: {
        mobileNumber: 'invalid'
      },
      expectedStatus: 400,
      requiresId: true
    },
    {
      name: 'Update non-existent item - PUT /api/items/:id',
      method: 'PUT',
      url: '/api/items/507f1f77bcf86cd799439011',
      data: {
        name: 'Non-existent'
      },
      expectedStatus: 404
    },
    {
      name: 'Delete item - DELETE /api/items/:id',
      method: 'DELETE',
      url: null,
      expectedStatus: 200,
      requiresId: true
    },
    {
      name: 'Delete non-existent item - DELETE /api/items/:id',
      method: 'DELETE',
      url: '/api/items/507f1f77bcf86cd799439011',
      expectedStatus: 404
    }
  ];

  for (const testCase of testCases) {
    try {
      console.log(`\n📋 Test: ${testCase.name}`);
      
      let url = testCase.url;
      if (testCase.requiresId && createdItemId) {
        url = `/api/items/${createdItemId}`;
      } else if (testCase.url === null) {
        continue; // Skip if we don't have an ID yet
      }

      const config = {
        method: testCase.method,
        url: `${BASE_URL}${url}`,
        validateStatus: () => true // Don't throw on any status
      };

      if (testCase.data) {
        config.data = testCase.data;
      }

      console.log(`   ${testCase.method} ${url}`);
      if (testCase.data) {
        console.log(`   Body: ${JSON.stringify(testCase.data)}`);
      }

      const response = await axios(config);

      console.log(`   Status: ${response.status}`);
      if (response.data) {
        const responseStr = JSON.stringify(response.data, null, 2);
        if (responseStr.length > 200) {
          console.log(`   Response: ${responseStr.substring(0, 200)}...`);
        } else {
          console.log(`   Response: ${responseStr}`);
        }
      }

      if (response.status === testCase.expectedStatus) {
        console.log(`   ✅ PASSED`);
        passed++;

        // Save the ID if this test creates an item
        if (testCase.saveId && response.data && response.data._id) {
          createdItemId = response.data._id;
          console.log(`   💾 Saved item ID: ${createdItemId}`);
        }
      } else {
        console.log(`   ❌ FAILED - Expected ${testCase.expectedStatus}, got ${response.status}`);
        failed++;
      }
    } catch (error) {
      if (error.code === 'ECONNREFUSED') {
        console.log(`   ❌ ERROR: Connection refused - Server is not running!`);
        console.log(`   Make sure the server is running on http://localhost:5000`);
      } else {
        console.log(`   ❌ ERROR: ${error.message}`);
      }
      failed++;
    }
  }

  console.log('\n' + '='.repeat(50));
  console.log(`\n📊 Test Results:`);
  console.log(`   ✅ Passed: ${passed}`);
  console.log(`   ❌ Failed: ${failed}`);
  console.log(`   📈 Total: ${passed + failed}`);
  if (passed + failed > 0) {
    console.log(`   Success Rate: ${((passed / (passed + failed)) * 100).toFixed(1)}%\n`);
  }
}

// Run tests
testItemsAPI().catch(error => {
  console.error('Test execution failed:', error.message);
  if (error.code === 'ECONNREFUSED') {
    console.error('\n❌ Error: Could not connect to the server.');
    console.error('   Make sure the server is running on http://localhost:5000');
    console.error('   Make sure MongoDB is running on mongodb://127.0.0.1:27017');
  }
  process.exit(1);
});

