import axios from 'axios';

function resolveApiBaseUrl(): string {
  // Always use same-origin /api proxy in deployed browsers so different ISPs/networks
  // never get blocked or slowed down by direct cross-origin requests to *.vercel.app.
  if (typeof window !== 'undefined') {
    const host = window.location.hostname;
    const isLocal = host === 'localhost' || host === '127.0.0.1';
    if (!isLocal) {
      return '/api';
    }
  }

  let rawUrl = (process.env.NEXT_PUBLIC_API_URL || '/api')
    .trim()
    .replace(/\/+$/, '');

  if (rawUrl !== '/api' && !rawUrl.endsWith('/api')) {
    rawUrl += '/api';
  }
  return rawUrl;
}

const API_BASE_URL = resolveApiBaseUrl();

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 20000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Auto-attach JWT Token from localStorage
api.interceptors.request.use(
  (config) => {
    if (typeof window !== 'undefined') {
      try {
        const token = localStorage.getItem('barwaaqo_token');
        if (token && config.headers) {
          config.headers.Authorization = `Bearer ${token}`;
        }
      } catch {
        // Storage restricted
      }
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response error handler
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      if (typeof window !== 'undefined' && !window.location.pathname.includes('/login')) {
        // Optionally clear storage on unauthorized
      }
    }
    return Promise.reject(error);
  }
);

export default api;
