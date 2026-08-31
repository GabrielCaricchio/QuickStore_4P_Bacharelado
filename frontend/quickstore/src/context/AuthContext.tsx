import React, { createContext, useContext, useState, useEffect } from "react";
import { api, type LoginPayload, type RegisterPayload } from "../services/api";

interface User {
  name: string;
  email?: string;
}

interface AuthContextType {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (payload: LoginPayload) => Promise<void>;
  register: (payload: RegisterPayload) => Promise<void>;
  logout: () => void;
  checkAuthStatus: () => Promise<boolean>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    const savedToken = localStorage.getItem("quickstore_token");
    const savedUser = localStorage.getItem("quickstore_user");

    if (savedToken && savedUser) {
      try {
        setToken(savedToken);
        setUser(JSON.parse(savedUser));
      } catch {
        localStorage.removeItem("quickstore_token");
        localStorage.removeItem("quickstore_user");
      }
    }
    setIsLoading(false);
  }, []);

  const login = async (payload: LoginPayload) => {
    setIsLoading(true);
    try {
      const data = await api.login(payload);
      const loggedUser = { name: data.name, email: payload.email };
      setToken(data.token);
      setUser(loggedUser);
      localStorage.setItem("quickstore_token", data.token);
      localStorage.setItem("quickstore_user", JSON.stringify(loggedUser));
    } finally {
      setIsLoading(false);
    }
  };

  const register = async (payload: RegisterPayload) => {
    setIsLoading(true);
    try {
      const data = await api.register(payload);
      const registeredUser = { name: data.name, email: payload.email };
      setToken(data.token);
      setUser(registeredUser);
      localStorage.setItem("quickstore_token", data.token);
      localStorage.setItem("quickstore_user", JSON.stringify(registeredUser));
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem("quickstore_token");
    localStorage.removeItem("quickstore_user");
  };

  const checkAuthStatus = async (): Promise<boolean> => {
    if (!token) return false;
    try {
      const profile = await api.getUserProfile(token);
      if (profile.name) {
        setUser(prev => ({ ...prev, name: profile.name, email: profile.email || prev?.email }));
        return true;
      }
      return false;
    } catch {
      logout();
      return false;
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isAuthenticated: !!token,
        isLoading,
        login,
        register,
        logout,
        checkAuthStatus,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
