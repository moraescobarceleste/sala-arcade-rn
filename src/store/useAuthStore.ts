import axios from 'axios';
import { create } from 'zustand';

import { fetchMe, loginRequest } from '@/api/auth';
import type { AuthUser, LoginCredentials } from '@/api/auth';
import { setSessionExpiredHandler } from '@/api/authInterceptors';
import { clearTokens, getTokens, saveTokens } from '@/storage/tokenStorage';

interface AuthState {
  user: AuthUser | null;
  isAuthenticated: boolean;
  isRestoring: boolean;
  login: (credentials: LoginCredentials) => Promise<void>;
  logout: () => Promise<void>;
  restoreSession: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isAuthenticated: false,
  isRestoring: true,

  login: async (credentials) => {
    const { user, tokens } = await loginRequest(credentials);
    await saveTokens(tokens);
    set({ user, isAuthenticated: true });
  },

  logout: async () => {
    await clearTokens();
    set({ user: null, isAuthenticated: false });
  },

  restoreSession: async () => {
    try {
      const tokens = await getTokens();
      if (tokens) {
        const user = await fetchMe();
        set({ user, isAuthenticated: true });
      }
    } catch (error) {
      // Solo se borran los tokens si el servidor los rechazó; si no hay red se conservan.
      if (axios.isAxiosError(error) && error.response) {
        await clearTokens();
      }
    } finally {
      set({ isRestoring: false });
    }
  },
}));

// Si el refresh falla, el interceptor ya borró los tokens: aquí solo se cierra la sesión.
setSessionExpiredHandler(() => {
  useAuthStore.setState({ user: null, isAuthenticated: false });
});
