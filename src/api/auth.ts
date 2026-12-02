import axios from 'axios';

import type { Tokens } from '@/storage/tokenStorage';

import { authApi } from './authClient';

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
    expiresInMins: 60,
  });
  const { accessToken, refreshToken, id, username, email, firstName, lastName, image } = data;
  return {
    user: { id, username, email, firstName, lastName, image },
    tokens: { accessToken, refreshToken },
  };
}

export async function fetchMe(accessToken: string): Promise<AuthUser> {
  const { data } = await authApi.get<AuthUser>('/auth/me', {
    headers: { Authorization: `Bearer ${accessToken}` },
  });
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
