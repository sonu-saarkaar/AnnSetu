import React, { createContext, useContext, useState, useEffect } from 'react';
import { api, ApiUser, clearTokens, tokens } from '../services/api';

export type UserRole = 'admin' | 'donor' | 'volunteer' | 'warehouse' | 'receiver' | null;

interface AuthContextType {
  user: ApiUser | null;
  isAuthenticated: boolean;
  loading: boolean;
  login: (phone: string, otp: string) => Promise<{ success: boolean; isNewUser: boolean }>;
  selectRole: (role: UserRole) => Promise<void>;
  logout: () => Promise<void>;
  sendOTP: (phone: string) => Promise<boolean | string>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);
const USER_KEY = 'annSetu_user';

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<ApiUser | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  // Bootstrap: Check if user is already authenticated
  useEffect(() => {
    const bootstrap = async () => {
      try {
        const { access } = tokens;
        if (access) {
          const result = await api.getMe();
          setUser(result.user);
          setIsAuthenticated(true);
        }
      } catch {
        clearTokens();
        setUser(null);
        setIsAuthenticated(false);
      } finally {
        setLoading(false);
      }
    };
    bootstrap();
  }, []);

  const sendOTP = async (phone: string): Promise<boolean | string> => {
    const res = await api.sendOtp(phone);
    return res?.devOtp || true;
  };

  const login = async (phone: string, otp: string): Promise<{ success: boolean; isNewUser: boolean }> => {
    const result = await api.verifyOtp(phone, otp);
    setUser(result.user);
    setIsAuthenticated(true);
    // Don't store user in localStorage - get from /me endpoint instead
    return { success: true, isNewUser: result.isNewUser };
  };

  const selectRole = async (role: UserRole): Promise<void> => {
    if (!user?.phone || !role) return;
    const response = await api.selectRole(user.phone, role as ApiUser['role'], user.name);
    setUser(response.user);
    setIsAuthenticated(true);
    // User data is fetched from server on app load
  };

  const logout = async () => {
    try {
      await api.logout();
    } catch (_) {
      // ignore logout errors
    }
    clearTokens();
    setUser(null);
    setIsAuthenticated(false);
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated, loading, login, selectRole, logout, sendOTP }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
