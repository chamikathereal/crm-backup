"use client";

import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
} from "react";
import { useRouter } from "next/navigation";
import { authStorage, AuthUser } from "@/lib/auth-storage";
import {
  useLogin as useLoginMutation,
  useRefreshToken,
} from "@/lib/api/auth-resource/auth-resource";

interface AuthContextType {
  user: AuthUser | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (
    companyId: string,
    username: string,
    password: string,
  ) => Promise<void>;
  logout: () => void;
  refreshAuth: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  const loginMutation = useLoginMutation();
  const refreshMutation = useRefreshToken();

  // Initialize auth state from storage
  useEffect(() => {
    const initializeAuth = () => {
      const storedUser = authStorage.getUser();
      const isAuth = authStorage.isAuthenticated();

      if (isAuth && storedUser) {
        setUser(storedUser);
      } else {
        // Clear any partial state
        authStorage.clearAll();
        setUser(null);
      }
      setIsLoading(false);
    };

    initializeAuth();
  }, []);

  const login = useCallback(
    async (companyId: string, username: string, password: string) => {
      try {
        const response = (await loginMutation.mutateAsync({
          data: { companyId: Number(companyId), username, password },
        })) as any; // eslint-disable-line @typescript-eslint/no-explicit-any

        // Store tokens
        if (response.accessToken && response.refreshToken) {
          authStorage.setTokens({
            accessToken: response.accessToken,
            refreshToken: response.refreshToken,
          });
        }

        // Store user info
        const authUser: AuthUser = {
          id: response.id,
          username: response.username,
          displayName: response.displayName,
          companyId: String(response.companyId),
          companyName: response.companyName,
          role: response.role,
        };
        authStorage.setUser(authUser);
        setUser(authUser);

        // Redirect to dashboard
        router.push("/dashboard");
      } catch (error) {
        throw error;
      }
    },
    [loginMutation, router],
  );

  const logout = useCallback(() => {
    authStorage.clearAll();
    setUser(null);
    router.push("/");
  }, [router]);

  const refreshAuth = useCallback(async () => {
    const refreshToken = authStorage.getRefreshToken();
    if (!refreshToken) {
      logout();
      return;
    }

    try {
      const response = await refreshMutation.mutateAsync({
        data: { refreshToken },
      });

      if (response.accessToken) {
        authStorage.setTokens({
          accessToken: response.accessToken,
          refreshToken: response.refreshToken || refreshToken,
        });
      }
    } catch {
      logout();
    }
  }, [refreshMutation, logout]);

  const value: AuthContextType = {
    user,
    isAuthenticated: !!user,
    isLoading,
    login,
    logout,
    refreshAuth,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
