import React, { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(localStorage.getItem('airsense_token') || null);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (token) {
      axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
      fetchUserProfile();
    } else {
      delete axios.defaults.headers.common['Authorization'];
      setUser(null);
      setLoading(false);
    }
  }, [token]);

  const fetchUserProfile = async () => {
    try {
      const res = await axios.get('/api/users/me');
      setUser(res.data);
    } catch (err) {
      console.error('Failed to load profile:', err);
      logout();
    } finally {
      setLoading(false);
    }
  };

  const login = async (email, password) => {
    const res = await axios.post('/api/auth/login', { email, password });
    const authToken = res.data.access_token;
    localStorage.setItem('airsense_token', authToken);
    setToken(authToken);
    return res.data;
  };

  const register = async (name, email, password, sensitivity_category = 'General') => {
    const res = await axios.post('/api/auth/register', { name, email, password, sensitivity_category });
    const authToken = res.data.access_token;
    localStorage.setItem('airsense_token', authToken);
    setToken(authToken);
    return res.data;
  };

  const logout = () => {
    localStorage.removeItem('airsense_token');
    setToken(null);
    setUser(null);
  };

  const updateUserProfile = async (updatedData) => {
    const res = await axios.put('/api/users/me', updatedData);
    setUser(res.data);
    return res.data;
  };

  return (
    <AuthContext.Provider value={{ token, user, loading, login, register, logout, updateUserProfile, fetchUserProfile }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
