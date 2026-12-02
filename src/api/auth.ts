import axios from 'axios';

import type { Tokens } from '@/storage/tokenStorage';

import { authApi } from './authClient';

// Vida del access token en minutos. Para probar el refresh, bájalo a 1 temporalmente.
export const ACCESS_TOKEN_MINUTES = 60;

export interface AuthUser {
  id: number;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  image: string;
}

export interface LoginCredentials {
  username: string;
  password: string;
}

interface LoginResponse extends AuthUser, Tokens {}

export async function loginRequest(
  credentials: LoginCredentials,
): Promise<{ user: AuthUser; tokens: Tokens }> {
  const { data } = await authApi.post<LoginResponse>('/auth/login', {
    ...credentials,
    expiresInMins: ACCESS_TOKEN_MINUTES,
  });
  const { accessToken, refreshToken, id, username, email, firstName, lastName, image } = data;
  return {
    user: { id, username, email, firstName, lastName, image },
    tokens: { accessToken, refreshToken },
  };
}

export async function refreshRequest(refreshToken: string): Promise<Tokens> {
  const { data } = await authApi.post<Tokens>('/auth/refresh', {
    refreshToken,
    expiresInMins: ACCESS_TOKEN_MINUTES,
  });
  return { accessToken: data.accessToken, refreshToken: data.refreshToken };
}

// El interceptor de authApi agrega el token y lo renueva si expiró.
export async function fetchMe(): Promise<AuthUser> {
  const { data } = await authApi.get<AuthUser>('/auth/me');
  const { id, username, email, firstName, lastName, image } = data;
  return { id, username, email, firstName, lastName, image };
}

export function getAuthErrorMessage(error: unknown): string {
  if (axios.isAxiosError(error)) {
    if (!error.response) {
      return 'Sin conexión. Revisa tu internet e intenta de nuevo.';
    }
    if (error.response.status === 400 || error.response.status === 401) {
      return 'Usuario o contraseña incorrectos.';
    }
  }
  return 'No pudimos iniciar sesión. Intenta de nuevo.';
}
