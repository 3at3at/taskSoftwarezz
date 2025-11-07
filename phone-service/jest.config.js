// phone-service/jest.config.js
module.exports = {
  testEnvironment: 'node',
  testMatch: ['**/*.test.js'],
  collectCoverageFrom: [
    'server.js',
    '!node_modules/**'
  ],
  coverageDirectory: 'coverage',
  verbose: true
};

