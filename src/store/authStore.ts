import { create } from 'zustand';
import { api } from '../lib/api';
import { User } from '../types';

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  checkAuth: (force?: boolean) => Promise<void>;
  setUser: (user: User | null) => void;
  logout: () => Promise<void>;
}

function safeGetToken(): string | null {
  if (typeof window === 'undefined') return null;
  try {
    return localStorage.getItem('auth_token');
  } catch {
    return null;
  }
}

function safeRemoveToken(): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.removeItem('auth_token');
  } catch {
    // Ignore storage restriction errors
  }
}

export const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  isAuthenticated: false,
  isLoading: true,

  checkAuth: async (force = false) => {
    const hasToken = Boolean(safeGetToken());
    const alreadyAuthenticated = get().isAuthenticated && Boolean(get().user);

    // Avoid noisy 401 calls on public pages for anonymous visitors,
    // while still allowing cookie-only verification on protected pages (force = true).
    if (typeof window !== 'undefined' && !hasToken && !alreadyAuthenticated && !force) {
      set({ user: null, isAuthenticated: false, isLoading: false });
      return;
    }

    try {
      if (!alreadyAuthenticated) {
        set({ isLoading: true });
      }
      const res = await api.get('/auth/me');
      if (res.data?.success && res.data.data?.user) {
        set({ user: res.data.data.user, isAuthenticated: true, isLoading: false });
      } else {
        safeRemoveToken();
        set({ user: null, isAuthenticated: false, isLoading: false });
      }
    } catch (error: any) {
      const status = error?.response?.status;
      if (status === 401 || status === 403) {
        safeRemoveToken();
        set({ user: null, isAuthenticated: false, isLoading: false });
      } else {
        // Keep existing authenticated state on transient network / 5xx hiccups
        set({ isLoading: false });
      }
    }
  },

  setUser: (user) => {
    set({ user, isAuthenticated: !!user, isLoading: false });
  },

  logout: async () => {
    try {
      await api.post('/auth/logout');
    } catch (error) {
      // Ignore
    } finally {
      safeRemoveToken();
      set({ user: null, isAuthenticated: false, isLoading: false });
    }
  },
}));
