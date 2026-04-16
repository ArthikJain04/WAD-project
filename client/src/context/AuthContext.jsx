import { createContext, useContext, useState, useEffect } from 'react';
import API from '../utils/api';

const AuthContext = createContext(null);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Load user from localStorage on mount
  useEffect(() => {
    const loadUser = async () => {
      const token = localStorage.getItem('ecoquest_token');
      const savedUser = localStorage.getItem('ecoquest_user');

      if (token && savedUser) {
        try {
          setUser(JSON.parse(savedUser));
          // Refresh user data from server
          const { data } = await API.get('/auth/me');
          setUser(data);
          localStorage.setItem('ecoquest_user', JSON.stringify(data));
        } catch (error) {
          console.error('Failed to load user:', error);
          localStorage.removeItem('ecoquest_token');
          localStorage.removeItem('ecoquest_user');
          setUser(null);
        }
      }
      setLoading(false);
    };

    loadUser();
  }, []);

  const login = async (email, password) => {
    const { data } = await API.post('/auth/login', { email, password });
    localStorage.setItem('ecoquest_token', data.token);
    localStorage.setItem('ecoquest_user', JSON.stringify(data));
    setUser(data);
    return data;
  };

  const register = async (userData) => {
    const { data } = await API.post('/auth/register', userData);
    localStorage.setItem('ecoquest_token', data.token);
    localStorage.setItem('ecoquest_user', JSON.stringify(data));
    setUser(data);
    return data;
  };

  const logout = () => {
    localStorage.removeItem('ecoquest_token');
    localStorage.removeItem('ecoquest_user');
    setUser(null);
  };

  const refreshUser = async () => {
    try {
      const { data } = await API.get('/auth/me');
      setUser(data);
      localStorage.setItem('ecoquest_user', JSON.stringify(data));
    } catch (error) {
      console.error('Failed to refresh user:', error);
    }
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout, refreshUser }}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContext;
