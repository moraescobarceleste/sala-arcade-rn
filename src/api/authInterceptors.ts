import axios from 'axios';
import type { InternalAxiosRequestConfig } from 'axios';

import { clearTokens, getTokens, saveTokens } from '@/storage/tokenStorage';

import { refreshRequest } from './auth';
import { authApi } from './authClient';

type RetriableConfig = InternalAxiosRequestConfig & { _retry?: boolean };

const PUBLIC_PATHS = ['/auth/login', '/auth/refresh'];

let sessionExpiredHandler: (() => void) | null = null;
let refreshPromise: Promise<string> | null = null;

const isPublicPath = (url?: string): boolean =>
  PUBLIC_PATHS.some((path) => url?.includes(path));

export function setSessionExpiredHandler(handler: () => void): void {
  sessionExpiredHandler = handler;
}

async function refreshAccessToken(): Promise<string> {
  const tokens = await getTokens();
  if (!tokens) {
    throw new Error('No hay refresh token guardado');
  }
  const fresh = await refreshRequest(tokens.refreshToken);
  await saveTokens(fresh);
  return fresh.accessToken;
}

authApi.interceptors.request.use(async (config) => {
  if (!isPublicPath(config.url)) {
    const tokens = await getTokens();
    if (tokens) {
      config.headers.set('Authorization', `Bearer ${tokens.accessToken}`);
    }
  }
  return config;
});

authApi.interceptors.response.use(
  (response) => response,
  async (error: unknown) => {
    if (!axios.isAxiosError(error) || !error.config) {
      throw error;
    }
    const original = error.config as RetriableConfig;
    if (error.response?.status !== 401 || original._retry || isPublicPath(original.url)) {
      throw error;
    }
    original._retry = true;

    try {
      // Si varias peticiones fallan a la vez, todas esperan el mismo refresh.
      refreshPromise ??= refreshAccessToken().finally(() => {
        refreshPromise = null;
      });
      const accessToken = await refreshPromise;
      original.headers.set('Authorization', `Bearer ${accessToken}`);
      return await authApi(original);
    } catch (refreshError) {
      await clearTokens();
      sessionExpiredHandler?.();
      throw refreshError;
    }
  },
);
