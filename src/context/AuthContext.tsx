"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from "react";
import api from "@/lib/axios";

/* =====================
   Types
===================== */

interface User {
  id: string;
  email: string;
  role?: string;
}

interface LoginCredentials {
  email: string;
  password: string;
}

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (credentials: LoginCredentials) => Promise<void>;
  logout: () => Promise<void>;
  refreshUser: () => Promise<void>;
}

interface AuthProviderProps {
  children: ReactNode;
}

/* =====================
   Context
===================== */

const AuthContext = createContext<AuthContextType | null>(null);

/* =====================
   Provider
===================== */

export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  const fetchMe = async () => {
    try {
      const res = await api.get<User>("/api/aria/user/me");
      setUser(res.data);
    } catch {
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  // useEffect(() => {
  //   fetchMe();
  // }, []);

  const refreshUser = async () => {
  await fetchMe();
};

  const login = async (credentials: LoginCredentials) => {
    await api.post("/api/aria/auth/login", credentials);
    await fetchMe();
  };

  const logout = async () => {
    await api.post("/api/aria/auth/logout");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout, refreshUser }}>
      {children}
    </AuthContext.Provider>
  );
}

/* =====================
   Hook
===================== */

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }

  return context;
};
