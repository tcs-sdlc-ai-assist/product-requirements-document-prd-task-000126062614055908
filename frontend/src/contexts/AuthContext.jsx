import { createContext, useContext, useState, useCallback, useEffect, useMemo } from 'react';
import PropTypes from 'prop-types';
import api from '../services/api';

const AuthContext = createContext(undefined);

/**
 * Decode the payload section of a JWT (base64url) without a library.
 * Returns the parsed JSON payload or null on failure.
 * @param {string} token
 * @returns {{ id: number, email: string } | null}
 */
function decodeTokenPayload(token) {
  try {
    const base64Url = token.split('.')[1];
    if (!base64Url) return null;
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    const jsonPayload = decodeURIComponent(
      atob(base64)
        .split('')
        .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
        .join(''),
    );
    const payload = JSON.parse(jsonPayload);
    if (payload.id && payload.email) {
      return { id: payload.id, email: payload.email };
    }
    return null;
  } catch {
    return null;
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedToken = sessionStorage.getItem('authToken');
    if (storedToken) {
      const decoded = decodeTokenPayload(storedToken);
      if (decoded) {
        setToken(storedToken);
        setUser(decoded);
      } else {
        sessionStorage.removeItem('authToken');
      }
    }
    setLoading(false);
  }, []);

  const login = useCallback(async (email, password) => {
    const response = await api.post('/api/auth/login', { email, password });
    const { token: newToken, user: newUser } = response.data;
    sessionStorage.setItem('authToken', newToken);
    setToken(newToken);
    setUser({ id: newUser.id, email: newUser.email });
  }, []);

  const register = useCallback(async (email, password) => {
    const response = await api.post('/api/auth/register', { email, password });
    return response.data;
  }, []);

  const logout = useCallback(() => {
    sessionStorage.removeItem('authToken');
    setToken(null);
    setUser(null);
  }, []);

  const value = useMemo(
    () => ({ user, token, login, register, logout, loading }),
    [user, token, login, register, logout, loading],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

AuthProvider.propTypes = {
  children: PropTypes.node.isRequired,
};

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
