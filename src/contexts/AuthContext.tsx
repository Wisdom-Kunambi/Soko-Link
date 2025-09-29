import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, AuthCheckResponse } from '@/lib/auth-api';
import { apiClient } from '@/lib/api';

interface AuthContextType {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  isValidating: boolean;
  login: (user: User, token: string) => void;
  logout: () => void;
  updateUser: (userData: Partial<User>) => void;
  getToken: () => string | null;
  validateAuth: () => Promise<boolean>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isValidating, setIsValidating] = useState(false);

  const isAuthenticated = !!(user && token);

  // Validate authentication with the server
  const validateAuth = async (): Promise<boolean> => {
    const storedToken = localStorage.getItem('auth_token');
    if (!storedToken) return false;

    setIsValidating(true);
    try {
      const response = await apiClient.get<AuthCheckResponse>('/is_auth');
      
      if (response.data?.status && response.data?.data?.authenticated) {
        // Update user data if provided
        if (response.data.data.user) {
          setUser(response.data.data.user);
          localStorage.setItem('user', JSON.stringify(response.data.data.user));
        }
        setToken(storedToken);
        return true;
      } else {
        // Auth check failed
        logout();
        return false;
      }
    } catch (error) {
      console.error('Auth validation failed:', error);
      logout();
      return false;
    } finally {
      setIsValidating(false);
    }
  };

  // Initialize auth state on app start
  useEffect(() => {
    const initAuth = async () => {
      const storedToken = localStorage.getItem('auth_token');
      const storedUser = localStorage.getItem('user');

      if (storedToken && storedUser) {
        try {
          // First set the stored data
          const parsedUser = JSON.parse(storedUser);
          setUser(parsedUser);
          setToken(storedToken);

          // Then validate with server (but don't await to avoid blocking)
          validateAuth();
        } catch (error) {
          console.error('Error parsing stored auth data:', error);
          logout();
        }
      }

      setIsLoading(false);
    };

    initAuth();
  }, []);

  const login = (userData: User, authToken: string) => {
    console.log('Logging in user:', userData);

    if (!authToken || !userData) {
      console.error('❌ Invalid login data:', { userData, authToken });
      return;
    }

    setUser(userData);
    setToken(authToken);

    try {
      localStorage.setItem('auth_token', authToken);
      localStorage.setItem('user', JSON.stringify(userData));
    } catch (error) {
      console.error('❌ Failed to save to localStorage:', error);
    }
  };

  const logout = () => {
    console.log('Logging out user');
    setUser(null);
    setToken(null);

    // Clear all authentication-related data from localStorage
    try {
      localStorage.removeItem('auth_token');
      localStorage.removeItem('user');
      // Clear any other auth-related data if needed
      localStorage.removeItem('remember_me');
    } catch (error) {
      console.error('Failed to clear localStorage:', error);
    }

    // Optional: Clear any query cache or other state
    // This ensures a clean logout state
  };

  const updateUser = (userData: Partial<User>) => {
    if (user) {
      const updatedUser = { ...user, ...userData };
      setUser(updatedUser);
      localStorage.setItem('user', JSON.stringify(updatedUser));
    }
  };

  const getToken = () => {
    return token || localStorage.getItem('auth_token');
  };

  return (
    <AuthContext.Provider value={{
      user,
      token,
      isAuthenticated,
      isLoading,
      isValidating,
      login,
      logout,
      updateUser,
      getToken,
      validateAuth,
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}