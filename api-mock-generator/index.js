const fs = require('fs');
const yaml = require('js-yaml');
const OpenAPIMock = require('openapi-mock');

/**
 * Generate mock API response based on OpenAPI/Swagger specification
 * @param {Object} inputs - The input parameters
 * @param {string} inputs.spec - The OpenAPI/Swagger specification (YAML or JSON)
 * @param {string} [inputs.endpoint] - The specific endpoint to generate mock for
 * @param {string} [inputs.method] - The HTTP method (GET, POST, PUT, DELETE, etc.)
 * @param {number} [inputs.responseCode=200] - The HTTP response code to generate
 * @returns {Object} - The generated mock response
 */
function generateMockResponse(inputs) {
  try {
    // Parse the specification
    let spec;
    if (fs.existsSync(inputs.spec)) {
      // Read from file
      const content = fs.readFileSync(inputs.spec, 'utf8');
      spec = yaml.load(content);
    } else {
      // Parse from string
      spec = typeof inputs.spec === 'object' ? inputs.spec : yaml.load(inputs.spec);
    }

    // Create OpenAPI mock instance
    const mock = new OpenAPIMock(spec);

    // Generate mock response
    let response;
    if (inputs.endpoint && inputs.method) {
      // Generate mock for specific endpoint and method
      response = mock.responseFor(inputs.method, inputs.endpoint);
    } else {
      // Generate mock for the first available endpoint
      const paths = Object.keys(spec.paths || {});
      if (paths.length === 0) {
        throw new Error('No paths found in the specification');
      }
      const firstPath = paths[0];
      const methods = Object.keys(spec.paths[firstPath]);
      if (methods.length === 0) {
        throw new Error('No methods found for the first path');
      }
      const firstMethod = methods[0];
      response = mock.responseFor(firstMethod, firstPath);
    }

    // Return the response
    return {
      mockResponse: response.body,
      statusCode: inputs.responseCode || 200,
      headers: response.headers
    };
  } catch (error) {
    console.error('Error generating mock response:', error);
    throw error;
  }
}

// Export the function
module.exports = generateMockResponse;

// If run directly, generate mock from command line arguments
if (require.main === module) {
  const args = process.argv.slice(2);
  const input = {
    spec: args[0] || './openapi.yaml',
    endpoint: args[1],
    method: args[2],
    responseCode: args[3] ? parseInt(args[3]) : 200
  };

  try {
    const result = generateMockResponse(input);
    console.log('Generated mock response:');
    console.log(JSON.stringify(result, null, 2));
  } catch (error) {
    console.error('Error:', error.message);
    process.exit(1);
  }
}