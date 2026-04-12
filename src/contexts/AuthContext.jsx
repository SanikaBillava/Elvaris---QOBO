import React, { createContext, useContext, useState, useEffect } from 'react';
import { api } from '../lib/api';

const AuthContext = createContext();

export function useAuth() {
  return useContext(AuthContext);
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if user is logged in on app start
    const token = localStorage.getItem('authToken');
    if (token) {
      // Validate token or fetch user data
      // For now, assume we store user in localStorage
      const storedUser = localStorage.getItem('user');
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      }
    }
    setLoading(false);
  }, []);

  async function login(email, password) {
    try {
      const response = await api.auth.login({ email, password });
      if (response.success) {
        const userData = response.data;
        setUser(userData);
        localStorage.setItem('authToken', response.token || 'dummy-token');
        localStorage.setItem('user', JSON.stringify(userData));
        return { success: true };
      } else {
        return { success: false, error: response.error };
      }
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  async function register(name, email, password) {
    try {
      const response = await api.auth.register({ name, email, password });
      if (response.success) {
        const userData = response.data;
        setUser(userData);
        localStorage.setItem('authToken', response.token || 'dummy-token');
        localStorage.setItem('user', JSON.stringify(userData));
        return { success: true };
      } else {
        return { success: false, error: response.error };
      }
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  function logout() {
    setUser(null);
    localStorage.removeItem('authToken');
    localStorage.removeItem('user');
  }

  const value = {
    user,
    login,
    register,
    logout,
    loading,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
