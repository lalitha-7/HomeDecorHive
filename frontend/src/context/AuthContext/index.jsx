
import { createContext, useContext, useState } from 'react';
import {
  apiFetch,
  getAccessToken,
  getRefreshToken,
  saveTokens,
  clearTokens,
} from '../../api.js';

const AuthContext = createContext(null);

const getUserTypeFromToken = () => {
  try {
    const token = getAccessToken();

    if (!token) return null;

    const payload = token.split('.')[1];
    const decoded = JSON.parse(
      atob(payload.replace(/-/g, '+').replace(/_/g, '/'))
    );

    return decoded.user_type || null;
  } catch {
    return null;
  }
};

export const AuthProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(
    Boolean(getAccessToken())
  );

  const [userType, setUserType] = useState(getUserTypeFromToken);

  const login = async (username, password) => {
    const response = await apiFetch('/api/users/login/', {
      method: 'POST',
      body: JSON.stringify({ username, password }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.detail || 'Invalid username or password.');
    }

    saveTokens(data.access, data.refresh);
    setIsAuthenticated(true);
    setUserType(data.user_type);

    return data;
  };

  const register = async (username, email, password, userType) => {
    const response = await apiFetch('/api/users/register/', {
      method: 'POST',
      body: JSON.stringify({
        username,
        email,
        password,
        user_type: userType,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      const errors = Object.values(data).flat();
      throw new Error(errors.join(' ') || 'Registration failed.');
    }

    return data;
  };

  const logout = async () => {
    const refresh = getRefreshToken();

    try {
      if (refresh) {
        await apiFetch('/api/users/logout/', {
          method: 'POST',
          body: JSON.stringify({ refresh }),
        });
      }
    } finally {
      clearTokens();
      setIsAuthenticated(false);
      setUserType(null);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        isAuthenticated,
        userType,
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
