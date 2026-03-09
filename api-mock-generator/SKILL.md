# API Mock Generator Skill

## Skill Metadata

- **name**: api-mock-generator
- **displayName**: API Mock Generator
- **description**: Generate mock API responses based on OpenAPI/Swagger specifications
- **author**: kuloud
- **tags**: api, mock, openapi, swagger, development
- **version**: 1.0.0
- **skillType**: tool
- **repository**: https://github.com/kuloud/skills/tree/main/api-mock-generator
- **license**: MIT

## How to Use

### Inputs

The skill accepts the following inputs:

1. **spec**: The OpenAPI/Swagger specification (YAML or JSON)
2. **endpoint**: The specific endpoint to generate mock for (optional)
3. **method**: The HTTP method (GET, POST, PUT, DELETE, etc.) (optional)
4. **responseCode**: The HTTP response code to generate (optional, default: 200)

### Outputs

The skill returns:

1. **mockResponse**: The generated mock response based on the specification
2. **statusCode**: The HTTP status code for the response
3. **headers**: The HTTP headers for the response

### Example Usage

```bash
# Generate mock for all endpoints
skills run api-mock-generator --spec ./openapi.yaml

# Generate mock for a specific endpoint
skills run api-mock-generator --spec ./openapi.yaml --endpoint /users --method GET
```

## Implementation

The skill uses the following libraries:

- **openapi-types**: For type definitions
- **openapi-mock**: For generating mock responses
- **js-yaml**: For parsing YAML specifications

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run the skill:
   ```bash
   skills run api-mock-generator
   ```

## Testing

To test the skill:

1. Create a test OpenAPI specification
2. Run the skill with the test specification
3. Verify the generated mock response

## Contributing

Feel free to contribute to this skill by:

1. Adding support for more OpenAPI features
2. Improving the mock generation logic
3. Adding more test cases
4. Fixing any bugs