// Test script for phone validation service
const axios = require('axios');

const BASE_URL = 'http://localhost:4000';

async function testPhoneValidation() {
  console.log('🧪 Testing Phone Validation Service\n');
  console.log('=' .repeat(50));

  const testCases = [
    // Valid numbers from different countries
    {
      name: 'Lebanon number',
      data: { mobile: '+96170666632' },
      expectedStatus: 200
    },
    {
      name: 'India number',
      data: { mobile: '+919876543210' },
      expectedStatus: 200
    },
    {
      name: 'United States number',
      data: { mobile: '+12025551234' },
      expectedStatus: 200
    },
    {
      name: 'United Kingdom number',
      data: { mobile: '+447911123456' },
      expectedStatus: 200
    },
    {
      name: 'Germany number',
      data: { mobile: '+4915123456789' },
      expectedStatus: 200
    },
    {
      name: 'France number',
      data: { mobile: '+33612345678' },
      expectedStatus: 200
    },
    {
      name: 'Australia number',
      data: { mobile: '+61412345678' },
      expectedStatus: 200
    },
    {
      name: 'Japan number',
      data: { mobile: '+81901234567' },
      expectedStatus: 200
    },
    {
      name: 'China number',
      data: { mobile: '+8613800138000' },
      expectedStatus: 200
    },
    {
      name: 'Brazil number',
      data: { mobile: '+5511987654321' },
      expectedStatus: 200
    },
    {
      name: 'Saudi Arabia number',
      data: { mobile: '+966501234567' },
      expectedStatus: 200
    },
    {
      name: 'South Africa number',
      data: { mobile: '+27821234567' },
      expectedStatus: 200
    },
    {
      name: 'Number with spaces',
      data: { mobile: '+961 70 666 632' },
      expectedStatus: 200
    },
    {
      name: 'Number with dashes',
      data: { mobile: '+1-202-555-1234' },
      expectedStatus: 200
    },
    // Invalid numbers
    {
      name: 'Invalid - too short',
      data: { mobile: '+123' },
      expectedStatus: 400
    },
    {
      name: 'Invalid - no plus sign',
      data: { mobile: '96170666632' },
      expectedStatus: 400
    },
    {
      name: 'Invalid - malformed',
      data: { mobile: '+12345' },
      expectedStatus: 400
    },
    {
      name: 'Missing mobile field',
      data: {},
      expectedStatus: 400
    },
    {
      name: 'Empty mobile field',
      data: { mobile: '' },
      expectedStatus: 400
    }
  ];

  let passed = 0;
  let failed = 0;

  for (const testCase of testCases) {
    try {
      console.log(`\n📱 Test: ${testCase.name}`);
      console.log(`   Request: ${JSON.stringify(testCase.data)}`);
      
      const response = await axios.post(`${BASE_URL}/validate`, testCase.data, {
        validateStatus: () => true // Don't throw on any status
      });

      console.log(`   Status: ${response.status}`);
      console.log(`   Response: ${JSON.stringify(response.data, null, 2)}`);

      if (response.status === testCase.expectedStatus) {
        console.log(`   ✅ PASSED`);
        passed++;
      } else {
        console.log(`   ❌ FAILED - Expected status ${testCase.expectedStatus}, got ${response.status}`);
        failed++;
      }
    } catch (error) {
      if (error.code === 'ECONNREFUSED') {
        console.log(`   ❌ ERROR: Connection refused - Server is not running!`);
        console.log(`   Make sure the server is running on http://localhost:4000`);
      } else if (error.response) {
        console.log(`   Status: ${error.response.status}`);
        console.log(`   Response: ${JSON.stringify(error.response.data)}`);
        if (error.response.status === testCase.expectedStatus) {
          console.log(`   ✅ PASSED`);
          passed++;
        } else {
          console.log(`   ❌ FAILED - Expected status ${testCase.expectedStatus}, got ${error.response.status}`);
          failed++;
        }
      } else {
        console.log(`   ❌ ERROR: ${error.message}`);
        console.log(`   Code: ${error.code}`);
      }
      if (!error.response) {
        failed++;
      }
    }
  }

  console.log('\n' + '='.repeat(50));
  console.log(`\n📊 Test Results:`);
  console.log(`   ✅ Passed: ${passed}`);
  console.log(`   ❌ Failed: ${failed}`);
  console.log(`   📈 Total: ${passed + failed}`);
  console.log(`   Success Rate: ${((passed / (passed + failed)) * 100).toFixed(1)}%\n`);
}

// Run tests
testPhoneValidation().catch(error => {
  console.error('Test execution failed:', error.message);
  if (error.code === 'ECONNREFUSED') {
    console.error('\n❌ Error: Could not connect to the server.');
    console.error('   Make sure the server is running on http://localhost:4000');
  }
  process.exit(1);
});

