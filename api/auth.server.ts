import { cache } from 'react';
import { getAuthToken } from '@/utils/auth_cookie';
import END_POINT from './endpoint';

const BACKEND_URL = (process.env.API_URL ?? '').replace(/\/+$/, '');

export type AuthUser = {
  id?: string;
  name?: string;
  username?: string;
  email?: string;
};

export type AuthResponse = {
  accessToken?: string;
  access_token?: string;
  token?: string;
  user?: AuthUser;
  data?: {
    accessToken?: string;
    access_token?: string;
    token?: string;
    user?: AuthUser;
  };
};

export type LoginPayload = {
  email: string;
  password: string;
};

export type RegisterPayload = {
  name: string;
  email: string;
  password: string;
};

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

const pickString = (...values: unknown[]) =>
  values.find((value): value is string => typeof value === 'string' && value.length > 0);

/** The profile endpoint may answer with the user at the root or nested under `user`/`data`. */
export const pickAuthUser = (response?: unknown): AuthUser | undefined => {
  if (!response || typeof response !== 'object') {
    return undefined;
  }

  const body = response as Record<string, unknown>;
  const root =
    body.user && typeof body.user === 'object'
      ? (body.user as Record<string, unknown>)
      : body.data && typeof body.data === 'object' && !Array.isArray(body.data)
        ? (body.data as Record<string, unknown>)
        : body;

  const user: AuthUser = {
    id: pickString(root.id, root._id, root.userId),
    name: pickString(root.name, root.fullName, root.displayName),
    username: pickString(root.username),
    email: pickString(root.email),
  };

  return Object.values(user).some(Boolean) ? user : undefined;
};

export const getCurrentUser = cache(async (): Promise<AuthUser | null> => {
  const token = await getAuthToken();

  if (!token) {
    return null;
  }

  const result = await callBackend<unknown>(END_POINT.AUTH.PROFILE, {
    method: 'GET',
    headers: { authorization: `Bearer ${token}` },
  });

  return result.ok ? (pickAuthUser(result.data) ?? null) : null;
});
