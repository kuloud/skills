const fs = require('fs');
const generateMockResponse = require('./index');

// Sample OpenAPI specification for testing
const sampleSpec = {
  openapi: '3.0.0',
  info: {
    title: 'Test API',
    version: '1.0.0'
  },
  paths: {
    '/users': {
      get: {
        responses: {
          '200': {
            description: 'A list of users',
            content: {
              'application/json': {
                schema: {
                  type: 'array',
                  items: {
                    type: 'object',
                    properties: {
                      id: {
                        type: 'integer',
                        format: 'int64'
                      },
                      name: {
                        type: 'string'
                      },
                      email: {
                        type: 'string',
                        format: 'email'
                      }
                    },
                    required: ['id', 'name', 'email']
                  }
                }
              }
            }
          }
        }
      }
    }
  }
};

// Write sample spec to file for testing
fs.writeFileSync('./test-openapi.yaml', `
openapi: '3.0.0'
info:
  title: 'Test API'
  version: '1.0.0'
paths:
  /users:
    get:
      responses:
        '200':
          description: 'A list of users'
          content:
            application/json:
              schema:
                type: 'array'
                items:
                  type: 'object'
                  properties:
                    id:
                      type: 'integer'
                      format: 'int64'
                    name:
                      type: 'string'
                    email:
                      type: 'string'
                      format: 'email'
                  required: ['id', 'name', 'email']
`);

console.log('Testing API Mock Generator...');

// Test 1: Generate mock from file
console.log('\nTest 1: Generate mock from file');
try {
  const result1 = generateMockResponse({
    spec: './test-openapi.yaml'
  });
  console.log('✓ Success');
  console.log('Mock response:', JSON.stringify(result1.mockResponse, null, 2));
} catch (error) {
  console.log('✗ Failed:', error.message);
}

// Test 2: Generate mock from object
console.log('\nTest 2: Generate mock from object');
try {
  const result2 = generateMockResponse({
    spec: sampleSpec
  });
  console.log('✓ Success');
  console.log('Mock response:', JSON.stringify(result2.mockResponse, null, 2));
} catch (error) {
  console.log('✗ Failed:', error.message);
}

// Test 3: Generate mock for specific endpoint and method
console.log('\nTest 3: Generate mock for specific endpoint and method');
try {
  const result3 = generateMockResponse({
    spec: sampleSpec,
    endpoint: '/users',
    method: 'get'
  });
  console.log('✓ Success');
  console.log('Mock response:', JSON.stringify(result3.mockResponse, null, 2));
} catch (error) {
  console.log('✗ Failed:', error.message);
}

// Clean up
fs.unlinkSync('./test-openapi.yaml');

console.log('\nAll tests completed!');