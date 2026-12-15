# Configuration Directory

This directory contains centralized configuration files for the application.

## API Configuration (`api-config.js`)

This file centralizes all API endpoints and configuration constants for easier management and maintenance.

### Structure

```javascript
// Base GraphQL endpoint
const GRAPHQL_BASE = 'https://publish-p233649-e2378578.adobeaemcloud.com/graphql/execute.json/merkle-highmark';

// All API endpoints
export const API_ENDPOINTS = {
  GET_DISCLAIMER: `${GRAPHQL_BASE}/getDisclaimer`,
  SEARCH: `${GRAPHQL_BASE}/search`,
  FILTER: `${GRAPHQL_BASE}/filter`,
  FILTER_SEARCH: `${GRAPHQL_BASE}/filter-search`,
  LOB: `${GRAPHQL_BASE}/lob`,
  STATE_REGIONS: `${GRAPHQL_BASE}/state-regions`,
};

// API configuration constants
export const API_CONFIG = {
  INITIAL_LIMIT: 101,
  SUBSEQUENT_LIMIT: 100,
  PAGE_SIZE: 10,
  MAX_VISIBLE_PAGES: 5,
};
```

### Benefits

1. **Single Source of Truth**: All API URLs are defined in one place
2. **Easy Updates**: Change the base URL or endpoints without searching through code
3. **Environment Management**: Easy to switch between dev, staging, and production environments
4. **Type Safety**: Centralized exports make it easier to catch typos
5. **Maintainability**: Clear organization of all API-related configurations

### Usage

Import the needed endpoints and configurations in your files:

```javascript
import {
    API_BASE_URL,
    API_BASE_URL_SEARCH,
    LOB_API_URL,
    API_CONFIG,
} from '../../config/api-config.js';

// Use the imported values
const response = await fetch(API_BASE_URL);
const limit = API_CONFIG.INITIAL_LIMIT;
```

### Updating API Endpoints

To update API endpoints:

1. Open `config/api-config.js`
2. Modify the `GRAPHQL_BASE` constant to change the base URL for all endpoints
3. Or modify individual endpoints in the `API_ENDPOINTS` object
4. Save the file - all files importing from this config will automatically use the new URLs

### Environment-Specific Configuration

For different environments (dev, staging, production), you can:

1. Use environment variables:
```javascript
const GRAPHQL_BASE = process.env.API_BASE_URL || 'https://default-url.com';
```

2. Or create environment-specific config files:
   - `api-config.dev.js`
   - `api-config.staging.js`
   - `api-config.prod.js`
