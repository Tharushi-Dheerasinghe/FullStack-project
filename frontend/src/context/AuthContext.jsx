/**
 * AuthContext.jsx
 * ------------------------------------------------------------------
 * Manages user authentication state for the Electro Card frontend.
 *
 * HOW IT WORKS:
 *   • Calls real backend API (POST /api/auth/login, /api/auth/register)
 *   • Saves JWT token to localStorage → every axios request auto-sends it
 *   • Falls back to demo mode (no server) so UI still works during dev
 *
 * Your backend teammate needs to return:
 *   { success: true, token: "eyJ...", user: { id, name, email, role } }
 * ------------------------------------------------------------------
 */
import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { loginUser, registerUser, logoutUser } from '../api/authApi';

const AuthContext = createContext();

// ── Demo user (used when backend is not running) ──────────────────
const DEMO_USER = {
  id: 'demo-usr-01',
  name: 'Tharushi Perera',
  email: 'tharushi@electrocard.lk',
  phone: '+94 77 123 4567',
  role: 'customer',
  avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
  tier: 'Maker Club Member',
  joinedDate: '2024-03-10',
};

// ── Helper: extract friendly error message ────────────────────────
const getErrorMessage = (error) => {
  if (error.response?.data?.message) return error.response.data.message;
  if (error.response?.status === 400) return 'Invalid request. Please check your details.';
  if (error.response?.status === 401) return 'Incorrect email or password.';
  if (error.response?.status === 409) return 'An account with this email already exists.';
  if (error.response?.status === 422) return 'Please fill all required fields correctly.';
  if (error.code === 'ECONNREFUSED' || error.code === 'ERR_NETWORK')
    return 'Cannot reach server. Please try again later.';
  return error.message || 'Something went wrong. Please try again.';
};

// ── Provider ──────────────────────────────────────────────────────
export const AuthProvider = ({ children }) => {
  const [user, setUser]       = useState(null);
  const [token, setToken]     = useState(null);
  const [loading, setLoading] = useState(true); // initial session check

  // ── Restore session from localStorage on app load ─────────────
  useEffect(() => {
    try {
      const savedToken = localStorage.getItem('electro_token');
      const savedUser  = localStorage.getItem('electro_user');
      if (savedToken && savedUser) {
        setToken(savedToken);
        setUser(JSON.parse(savedUser));
      }
    } catch {
      localStorage.removeItem('electro_token');
      localStorage.removeItem('electro_user');
    } finally {
      setLoading(false);
    }
  }, []);

  // ── Save / clear session in localStorage ─────────────────────
  const persistSession = useCallback((userData, jwtToken) => {
    setUser(userData);
    setToken(jwtToken);
    localStorage.setItem('electro_token', jwtToken);
    localStorage.setItem('electro_user', JSON.stringify(userData));
  }, []);

  const clearSession = useCallback(() => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('electro_token');
    localStorage.removeItem('electro_user');
  }, []);

  // ── LOGIN ─────────────────────────────────────────────────────
  const login = async (email, password) => {
    try {
      const data = await loginUser({ email, password });
      // Backend success response: { success: true, token: "...", user: {...} }
      persistSession(data.user, data.token);
      return { success: true, user: data.user };
    } catch (error) {
      // ── DEMO FALLBACK: if server unreachable, allow demo login ──
      if (error.code === 'ERR_NETWORK' || error.code === 'ECONNREFUSED') {
        const demoUser = { ...DEMO_USER, email };
        persistSession(demoUser, 'demo-token-no-server');
        return { success: true, user: demoUser, demo: true };
      }
      return { success: false, message: getErrorMessage(error) };
    }
  };

  // ── REGISTER ──────────────────────────────────────────────────
  const register = async ({ name, email, phone, password }) => {
    try {
      const data = await registerUser({ name, email, phone, password });
      // After successful registration, auto-login
      persistSession(data.user, data.token);
      return { success: true, user: data.user };
    } catch (error) {
      return { success: false, message: getErrorMessage(error) };
    }
  };

  // ── LOGOUT ────────────────────────────────────────────────────
  const logout = async () => {
    await logoutUser();
    clearSession();
  };

  // ── DEMO QUICK LOGIN (for presentation / development) ─────────
  const quickLogin = () => {
    persistSession(DEMO_USER, 'demo-token-no-server');
  };

  const isAuthenticated = Boolean(user && token);
  const isAdmin = user?.role === 'admin';

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        loading,
        isAuthenticated,
        isAdmin,
        login,
        register,
        logout,
        quickLogin,
        demoUser: DEMO_USER,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
};
