// Auth token storage utilities
// Using localStorage for persistence (consider httpOnly cookies for production)

const ACCESS_TOKEN_KEY = "mn_crm_access_token";
const REFRESH_TOKEN_KEY = "mn_crm_refresh_token";
const USER_KEY = "mn_crm_user";

export interface AuthUser {
  id?: number;
  username?: string;
  displayName?: string;
  companyId?: string;
  companyName?: string;
  role?: string;
}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

// Check if we're in browser environment
const isBrowser = typeof window !== "undefined";

export const authStorage = {
  getAccessToken: (): string | null => {
    if (!isBrowser) return null;
    return localStorage.getItem(ACCESS_TOKEN_KEY);
  },

  getRefreshToken: (): string | null => {
    if (!isBrowser) return null;
    return localStorage.getItem(REFRESH_TOKEN_KEY);
  },

  getUser: (): AuthUser | null => {
    if (!isBrowser) return null;
    const userStr = localStorage.getItem(USER_KEY);
    if (!userStr) return null;
    try {
      return JSON.parse(userStr);
    } catch {
      return null;
    }
  },

  setTokens: (tokens: AuthTokens): void => {
    if (!isBrowser) return;
    localStorage.setItem(ACCESS_TOKEN_KEY, tokens.accessToken);
    localStorage.setItem(REFRESH_TOKEN_KEY, tokens.refreshToken);
  },

  setUser: (user: AuthUser): void => {
    if (!isBrowser) return;
    localStorage.setItem(USER_KEY, JSON.stringify(user));
  },

  clearAll: (): void => {
    if (!isBrowser) return;
    localStorage.removeItem(ACCESS_TOKEN_KEY);
    localStorage.removeItem(REFRESH_TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
  },

  isAuthenticated: (): boolean => {
    return !!authStorage.getAccessToken();
  },
};
