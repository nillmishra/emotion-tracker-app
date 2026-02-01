import { createContext, useContext, useEffect, useState } from 'react';
import api, { setAuthToken } from '../services/api';
import { auth } from '../services/auth';

const AuthContext = createContext();
export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // on load, if token exists try fetch /auth/me
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) setAuthToken(token);
    (async () => {
      try {
        if (token) {
          const me = await auth.me();
          setUser(me.user);
        }
      } catch (_) {
        setAuthToken(null);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const login = async (email, password) => {
    try {
      setLoading(true);
      const res = await auth.login(email, password);
      setUser(res.user);
      return { success: true };
    } catch (e) {
      return { success: false, error: e.response?.data?.message || 'Login failed' };
    } finally {
      setLoading(false);
    }
  };

  const register = async (data) => {
    try {
      setLoading(true);
      const res = await auth.register(data);
      setUser(res.user);
      return { success: true };
    } catch (e) {
      return { success: false, error: e.response?.data?.message || 'Registration failed' };
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    await auth.logout();
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};