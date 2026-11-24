import { createHmac, timingSafeEqual } from 'node:crypto';

export type SessionStatus = 'valid' | 'unsigned' | 'expired' | 'invalid';

const base64UrlToBuffer = (value: string) =>
  Buffer.from(value.replace(/-/g, '+').replace(/_/g, '/'), 'base64');

const parseJson = (value: string) => {
  try {
    return JSON.parse(base64UrlToBuffer(value).toString('utf8'));
  } catch {
    return null;
  }
};

export function inspectSessionToken(
  token: string,
  secret = process.env.JWT_SECRET ?? '',
): SessionStatus {
  const parts = token.split('.');

  if (parts.length !== 3 || !parts[0] || !parts[1] || !parts[2]) {
    return 'invalid';
  }

  const payload = parseJson(parts[1]);

  if (!payload || typeof payload !== 'object') {
    return 'invalid';
  }

  const { exp } = payload as { exp?: unknown };

  if (typeof exp === 'number' && Date.now() >= exp * 1000) {
    return 'expired';
  }

  if (!secret) {
    return 'unsigned';
  }

  const header = parseJson(parts[0]) as { alg?: unknown } | null;

  if (header?.alg !== 'HS256') {
    return 'invalid';
  }

  const expected = createHmac('sha256', secret).update(`${parts[0]}.${parts[1]}`).digest();
  const actual = base64UrlToBuffer(parts[2]);

  if (actual.length !== expected.length) {
    return 'invalid';
  }

  return timingSafeEqual(expected, actual) ? 'valid' : 'invalid';
}

/** Reads the claims without verifying them; callers must check `inspectSessionToken` first. */
export function decodeTokenPayload(token: string): Record<string, unknown> | null {
  const part = token.split('.')[1];

  if (!part) {
    return null;
  }

  const payload = parseJson(part);

  return payload && typeof payload === 'object' ? (payload as Record<string, unknown>) : null;
}

/** The user id carried by the token, so the profile can be fetched without storing it. */
export function getUserIdFromToken(token: string): string | null {
  const payload = decodeTokenPayload(token);

  if (!payload) {
    return null;
  }

  for (const key of ['sub', 'userId', 'id']) {
    const value = payload[key];

    if (typeof value === 'string' && value) {
      return value;
    }
  }

  return null;
}

export const isSessionUsable = (status: SessionStatus) =>
  status === 'valid' || status === 'unsigned';
