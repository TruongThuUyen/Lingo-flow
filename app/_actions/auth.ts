'use server';

import { redirect } from 'next/navigation';
import { loginRequest, logoutRequest, pickAuthToken, registerRequest } from '@/api/auth.server';
import { ROUTES } from '@/routes';
import { clearAuthTokenCookie, getAuthToken, setAuthTokenCookie } from '@/utils/auth_cookie';
import { getSafeRedirectPath } from '@/utils/redirects';
import { loginSchema, registerSchema } from '@/validations/auth';

export type AuthActionState = { error: string } | undefined;

const LOGIN_FALLBACK = 'Unable to sign in. Please try again.';
const REGISTER_FALLBACK = 'Unable to create your account. Please try again.';

function toErrorMessage(status: number, message: string | undefined, fallback: string) {
  if (message) {
    return message;
  }

  if (status === 0) {
    return 'Cannot reach the server. Please check your connection and try again.';
  }

  if (status === 401) {
    return 'Invalid email or password.';
  }

  if (status === 409) {
    return 'This email or username is already in use.';
  }

  return fallback;
}

export async function loginAction(input: {
  email: string;
  password: string;
  next?: string;
}): Promise<AuthActionState> {
  const parsed = loginSchema.safeParse({ email: input.email, password: input.password });

  if (!parsed.success) {
    return { error: 'Please check your details and try again.' };
  }

  const result = await loginRequest(parsed.data);
  if (!result.ok) {
    return { error: toErrorMessage(result.status, result.message, LOGIN_FALLBACK) };
  }

  const token = pickAuthToken(result.data) || result.headerToken;

  if (!token) {
    return { error: 'Login succeeded but no access token was returned by the server.' };
  }

  await setAuthTokenCookie(token);
  redirect(getSafeRedirectPath(input.next, ROUTES.DASHBOARD));
}

export async function registerAction(input: {
  name: string;
  email: string;
  password: string;
}): Promise<AuthActionState> {
  const parsed = registerSchema.safeParse(input);

  if (!parsed.success) {
    return { error: 'Please check your details and try again.' };
  }

  const result = await registerRequest(parsed.data);

  if (!result.ok) {
    return { error: toErrorMessage(result.status, result.message, REGISTER_FALLBACK) };
  }

  const token = pickAuthToken(result.data) || result.headerToken;

  if (token) {
    await setAuthTokenCookie(token);
    redirect(ROUTES.ONBOARDING);
  }

  redirect(`${ROUTES.LOGIN}?registered=1`);
}

export async function logoutAction(next?: string): Promise<void> {
  const token = await getAuthToken();

  // Revoke server-side first so a copied token stops working; failures must not block logout.
  if (token) {
    await logoutRequest(token);
  }

  await clearAuthTokenCookie();

  const target = getSafeRedirectPath(next, '');

  redirect(target ? `${ROUTES.LOGIN}?next=${encodeURIComponent(target)}` : ROUTES.LOGIN);
}
