import React, { createContext, useContext, useState, useEffect } from 'react';
import type { User, LoginRequest, RegisterRequest } from '../types';
import { authService } from '../services/authService';
import { cartService } from '../services/cartService';
import { favoriteService } from '../services/favoriteService';

interface AuthContextType {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  cartCount: number;
  favoritesCount: number;
  login: (credentials: LoginRequest) => Promise<void>;
  register: (data: RegisterRequest) => Promise<void>;
  logout: () => void;
  refreshCartCount: () => Promise<void>;
  refreshFavoritesCount: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(() => {
    const stored = localStorage.getItem('quickstore_user');
    return stored ? JSON.parse(stored) : null;
  });

  const [token, setToken] = useState<string | null>(() => {
    return localStorage.getItem('quickstore_token');
  });

  const [cartCount, setCartCount] = useState<number>(0);
  const [favoritesCount, setFavoritesCount] = useState<number>(0);

  const refreshCartCount = async () => {
    if (!user) {
      setCartCount(0);
      return;
    }
    try {
      const cart = await cartService.getCart();
      setCartCount(cart.totalItems || 0);
    } catch {
      // Ignora em caso de não autenticado
    }
  };

  const refreshFavoritesCount = async () => {
    if (!user) {
      setFavoritesCount(0);
      return;
    }
    try {
      const favs = await favoriteService.getFavorites();
      setFavoritesCount(favs.length || 0);
    } catch {
      // Ignora em caso de não autenticado
    }
  };

  useEffect(() => {
    if (user) {
      refreshCartCount();
      refreshFavoritesCount();
    } else {
      setCartCount(0);
      setFavoritesCount(0);
    }
  }, [user]);

  const login = async (credentials: LoginRequest) => {
    const data = await authService.login(credentials);
    setUser(data.user);
    setToken(data.token);
    localStorage.setItem('quickstore_user', JSON.stringify(data.user));
    localStorage.setItem('quickstore_token', data.token);
  };

  const register = async (registerData: RegisterRequest) => {
    const data = await authService.register(registerData);
    setUser(data.user);
    setToken(data.token);
    localStorage.setItem('quickstore_user', JSON.stringify(data.user));
    localStorage.setItem('quickstore_token', data.token);
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    setCartCount(0);
    setFavoritesCount(0);
    localStorage.removeItem('quickstore_user');
    localStorage.removeItem('quickstore_token');
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isAuthenticated: !!user,
        cartCount,
        favoritesCount,
        login,
        register,
        logout,
        refreshCartCount,
        refreshFavoritesCount,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth deve ser usado dentro de um AuthProvider');
  }
  return context;
};
