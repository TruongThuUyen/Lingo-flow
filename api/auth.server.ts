import { AuthResponse, LoginPayload, RegisterPayload } from '@/type/auth';
import { UserProfile } from '@/type/user-learning';
import { getAuthToken } from '@/utils/auth_cookie';
import { getUserIdFromToken } from '@/utils/jwt';
import { cache } from 'react';
import { apiGet, callBackend } from '.';
import END_POINT from './endpoint';
import { SERVER_ERROR_MESSAGES } from '@/app/(protected)/onboarding/_data/error_message';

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
  const result = await apiGet<ProfileResponse>(END_POINT.AUTH.PROFILE.replace(':id', id));

  if (result.ok) {
    return result.data ?? null;
  }

  throw new Error(result.message ?? SERVER_ERROR_MESSAGES.NETWORK_ERROR);
});
