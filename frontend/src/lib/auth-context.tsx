"use client";

import { createContext, useContext, useState, useEffect, useCallback, type ReactNode } from "react";
import { apiFetch, authApi, type UserResponse, type TokenResponse, ApiError } from "@/lib/api";

interface AuthContextType {
  user: UserResponse | null;
  token: string | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string, fullName?: string) => Promise<void>;
  logout: () => void;
  error: string | null;
  clearError: () => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<UserResponse | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const clearError = useCallback(() => setError(null), []);

  const loadUser = useCallback(async (accessToken: string) => {
    try {
      const me = await apiFetch<UserResponse>("/api/auth/me", { token: accessToken });
      setUser(me);
    } catch {
      setToken(null);
      setUser(null);
      if (typeof window !== "undefined") localStorage.removeItem("transitops_token");
    }
  }, []);

  useEffect(() => {
    const saved = typeof window !== "undefined" ? localStorage.getItem("transitops_token") : null;
    if (saved) {
      setToken(saved);
      loadUser(saved).finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, [loadUser]);

  const login = useCallback(async (email: string, password: string) => {
    clearError();
    try {
      const data: TokenResponse = await authApi.login({ email, password });
      setToken(data.access_token);
      localStorage.setItem("transitops_token", data.access_token);
      await loadUser(data.access_token);
    } catch (err) {
      if (err instanceof ApiError) {
        setError(err.detail || "Invalid credentials");
      } else {
        setError("Network error. Please try again.");
      }
      throw err;
    }
  }, [loadUser, clearError]);

  const register = useCallback(async (email: string, password: string, fullName?: string) => {
    clearError();
    try {
      await authApi.register({ email, password, full_name: fullName });
      await login(email, password);
    } catch (err) {
      if (err instanceof ApiError) {
        setError(err.detail || "Registration failed");
      } else {
        setError("Network error. Please try again.");
      }
      throw err;
    }
  }, [login, clearError]);

  const logout = useCallback(() => {
    setToken(null);
    setUser(null);
    if (typeof window !== "undefined") localStorage.removeItem("transitops_token");
  }, []);

  return (
    <AuthContext.Provider value={{ user, token, loading, login, register, logout, error, clearError }}>
      {children}
    </AuthContext.Provider>
  );
}
