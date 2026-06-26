// The ONLY place the DummyJSON base URL is configured and the ONLY module that
// talks to the network directly. Every feature module imports from here rather
// than using axios directly.
import axios from 'axios';

export const BASE_URL = 'https://dummyjson.com';

const apiClient = axios.create({
  baseURL: BASE_URL,
  timeout: 15000,
  headers: {'Content-Type': 'application/json'},
});

// Auth token lives in Redux only (in memory). The store wires this setter on
// login/logout so requests can carry the demo bearer token without apiClient
// importing the store (avoids a circular dependency).
let authToken = null;

export function setAuthToken(token) {
  authToken = token || null;
}

apiClient.interceptors.request.use(config => {
  if (authToken) {
    config.headers = config.headers || {};
    config.headers.Authorization = `Bearer ${authToken}`;
  }
  return config;
});

// Normalize axios errors into a short, user-facing message for screens.
export function toErrorMessage(error) {
  if (error?.response) {
    return (
      error.response.data?.message ||
      `Request failed (${error.response.status}).`
    );
  }
  if (error?.request) {
    return 'Network error — check your connection and try again.';
  }
  return error?.message || 'Something went wrong.';
}

export default apiClient;
