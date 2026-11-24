import { AuthResponse, LoginPayload, RegisterPayload } from '@/type/auth';
import { getAuthToken } from '@/utils/auth_cookie';
import { getUserIdFromToken } from '@/utils/jwt';
import { cache } from 'react';
import END_POINT from './endpoint';
import { UserProfile } from '@/type/user-learning';

const BACKEND_URL = (process.env.API_URL ?? '').replace(/\/+$/, '');

type ErrorBody = {
  message?: string | string[];
  error?: string;
};

export type ServerApiResult<T> =
  | { ok: true; data: T; headerToken?: string }
  | { ok: false; status: number; message?: string };

const extractBearerToken = (value: string | null) =>
  (value ?? '').replace(/^Bearer\s+/i, '').trim() || undefined;

const callBackend = async <T>(path: string, init: RequestInit): Promise<ServerApiResult<T>> => {
  if (!BACKEND_URL) {
    return { ok: false, status: 0, message: 'API_URL is not configured.' };
  }

  const headers = new Headers(init.headers);
  headers.set('accept', 'application/json');

  let response: Response;

  try {
    response = await fetch(`${BACKEND_URL}/api${path}`, { ...init, headers, cache: 'no-store' });
  } catch {
    return { ok: false, status: 0 };
  }

  const payload = (await response.json().catch(() => null)) as (T & ErrorBody) | null;

  if (!response.ok) {
    const rawMessage = payload?.message ?? payload?.error;

    return {
      ok: false,
      status: response.status,
      message: Array.isArray(rawMessage) ? rawMessage[0] : rawMessage,
    };
  }

  return {
    ok: true,
    data: (payload ?? {}) as T,
    headerToken: extractBearerToken(response.headers.get('authorization')),
  };
};

const postJson = <T>(path: string, body: unknown) =>
  callBackend<T>(path, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(body),
  });

export const loginRequest = (payload: LoginPayload) =>
  postJson<AuthResponse>(END_POINT.AUTH.LOGIN, payload);

export const registerRequest = (payload: RegisterPayload) =>
  postJson<AuthResponse>(END_POINT.AUTH.REGISTER, payload);

/** Best effort: a backend without a logout endpoint must not block signing out. */
export const logoutRequest = (token: string) =>
  callBackend<unknown>(END_POINT.AUTH.LOGOUT, {
    method: 'POST',
    headers: { authorization: `Bearer ${token}` },
  });

export const pickAuthToken = (response?: AuthResponse | null) =>
  response?.accessToken ??
  response?.access_token ??
  response?.token ??
  response?.data?.accessToken ??
  response?.data?.access_token ??
  response?.data?.token ??
  '';

/** GET /users/profile/:id answers with the user nested under `profile`. */
export type ProfileResponse = UserProfile | null;

export const getCurrentUser = cache(async (userId?: string | null): Promise<UserProfile | null> => {
  const token = await getAuthToken();

  if (!token) {
    return null;
  }

  const id = userId || getUserIdFromToken(token);

  if (!id) {
    return null;
  }

  const result = await callBackend<ProfileResponse>(END_POINT.AUTH.PROFILE.replace(':id', id), {
    method: 'GET',
    headers: { authorization: `Bearer ${token}` },
  });

  if (result.ok) {
    return result.data ?? null;
  }

  throw new Error(result.message ?? 'Cannot reach the server. Please try again.');
});
