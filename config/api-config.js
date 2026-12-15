/**
 * API Configuration
 * Centralized API endpoint management for the disclaimer management system
 */

// Base GraphQL endpoint
const GRAPHQL_BASE = 'https://publish-p233649-e2378578.adobeaemcloud.com/graphql/execute.json/merkle-highmark';

// API Endpoints
export const API_ENDPOINTS = {
  // Disclaimer endpoints
  GET_DISCLAIMER: `${GRAPHQL_BASE}/getDisclaimer`,
  SEARCH: `${GRAPHQL_BASE}/search`,
  FILTER: `${GRAPHQL_BASE}/filter`,
  FILTER_SEARCH: `${GRAPHQL_BASE}/filter-search`,
  
  // Additional endpoints
  LOB: `${GRAPHQL_BASE}/lob`,
  STATE_REGIONS: `${GRAPHQL_BASE}/state-regions`,
};

// API Configuration Constants
export const API_CONFIG = {
  INITIAL_LIMIT: 101, // Fetch 101 records on first call to check if more exist
  SUBSEQUENT_LIMIT: 100, // Fetch 100 records on subsequent calls
  PAGE_SIZE: 10, // Display 10 items per page
  MAX_VISIBLE_PAGES: 5, // Maximum number of visible pagination buttons
};

// Export individual endpoints for backward compatibility
export const API_BASE_URL = API_ENDPOINTS.GET_DISCLAIMER;
export const API_BASE_URL_SEARCH = API_ENDPOINTS.SEARCH;
export const API_BASE_URL_WITH_STATE = API_ENDPOINTS.FILTER;
export const API_BASE_URL_SEARCH_STATE = API_ENDPOINTS.FILTER_SEARCH;
export const LOB_API_URL = API_ENDPOINTS.LOB;
export const STATE_REGIONS_API_URL = API_ENDPOINTS.STATE_REGIONS;

export default API_ENDPOINTS;
