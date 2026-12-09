/**
 * authApi.js
 * ------------------------------------------------------------------
 * All authentication-related API calls.
 * 
 * Expected backend endpoints (tell your backend teammate):
 *   POST /api/auth/register  → { name, email, phone, password }
 *   POST /api/auth/login     → { email, password }
 *   POST /api/auth/logout    → (needs Authorization header)
 *   GET  /api/auth/me        → returns current user (needs token)
 *
 * Backend should respond with:
 *   Success: { success: true, token: "jwt...", user: { id, name, email, role } }
 *   Error:   { success: false, message: "Error description" }
 * ------------------------------------------------------------------
 */
import api from './axiosInstance';

// ── Register a new customer ───────────────────────────────────────
export const registerUser = async ({ name, email, phone, password }) => {
  const response = await api.post('/auth/register', {
    name,
    email,
    phone,
    password,
  });
  return response.data; // { success, token, user }
};

// ── Login existing user ───────────────────────────────────────────
export const loginUser = async ({ email, password }) => {
  const response = await api.post('/auth/login', {
    email,
    password,
  });
  return response.data; // { success, token, user }
};

// ── Logout (invalidate token on server) ──────────────────────────
export const logoutUser = async () => {
  try {
    await api.post('/auth/logout');
  } catch {
    // Even if server fails, we clear local session
  }
};

// ── Get current logged-in user profile ───────────────────────────
export const getCurrentUser = async () => {
  const response = await api.get('/auth/me');
  return response.data; // { success, user }
};
