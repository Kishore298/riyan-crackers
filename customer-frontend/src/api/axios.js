import axios from 'axios';

const API = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:5000/api',
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
  },
});

const OVERRIDE_METHODS = new Set(['put', 'delete', 'patch']);

API.interceptors.request.use((config) => {
  // Tunnel PUT/DELETE/PATCH over POST to avoid 403 blocks from upstream proxies/WAFs
  const method = config.method?.toLowerCase();
  if (OVERRIDE_METHODS.has(method)) {
    config.headers['X-HTTP-Method-Override'] = method.toUpperCase();
    config.method = 'post';
  }

  return config;
});

// Response interceptor for error handling
API.interceptors.response.use(
  (response) => response,
  (error) => {
    const message = error.response?.data?.message || error.message || 'Something went wrong';
    console.error('API Error:', message);
    return Promise.reject(error);
  }
);

export default API;
