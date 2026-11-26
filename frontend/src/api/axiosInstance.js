/**
 * axiosInstance.js
 * ------------------------------------------------------------------
 * Centralised Axios HTTP client for Electro Card frontend.
 * 
 * HOW TO CONNECT TO YOUR BACKEND (tell your backend teammate):
 *   • Set VITE_API_URL in frontend/.env:
 *       VITE_API_URL=http://localhost:8080/api
 *   • If not set, defaults to http://localhost:8080/api
 *
 * Every request automatically:
 *   - Sends JSON Content-Type
 *   - Attaches the JWT token from localStorage (if logged in)
 *   - Redirects to /login on 401 Unauthorized
 * ------------------------------------------------------------------
 */
import axios from 'axios';

// ── Base URL ─────────────────────────────────────────────────────
// Backend team: change this in .env file → VITE_API_URL=http://your-server/api
const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080/api';

// ── Create instance ───────────────────────────────────────────────
const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000, // 10 seconds
});

// ── Request interceptor: attach JWT token ─────────────────────────
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('electro_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// ── Response interceptor: handle 401 (session expired) ───────────
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Token expired or invalid — clear session and redirect to login
      localStorage.removeItem('electro_token');
      localStorage.removeItem('electro_user');
      if (window.location.pathname !== '/login') {
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  }
);

export default api;
