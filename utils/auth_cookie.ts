import { cookies } from 'next/headers';
import { STORAGE_KEY } from '@/contants/storagre';

const MAX_AGE_SECONDS = 60 * 60 * 24 * 7;

const COOKIE_OPTIONS = {
  httpOnly: true,
  secure: process.env.NODE_ENV === 'production',
  sameSite: 'lax',
  path: '/',
} as const;

/** The auth token never reaches client JS: it lives in an HttpOnly cookie set by the server. */
export async function getAuthToken() {
  const cookieStore = await cookies();

  return cookieStore.get(STORAGE_KEY.USER_TOKEN)?.value ?? '';
}

export async function setAuthTokenCookie(token: string) {
  const cookieStore = await cookies();

  cookieStore.set(STORAGE_KEY.USER_TOKEN, token, {
    ...COOKIE_OPTIONS,
    maxAge: MAX_AGE_SECONDS,
  });
}

export async function clearAuthTokenCookie() {
  const cookieStore = await cookies();

  // Overwrites instead of deleting so the attributes (Secure/Path) match the original cookie.
  cookieStore.set(STORAGE_KEY.USER_TOKEN, '', {
    ...COOKIE_OPTIONS,
    maxAge: 0,
  });
}
