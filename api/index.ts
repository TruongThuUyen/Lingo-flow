import { getAuthToken } from '@/utils/auth_cookie';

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

export const callBackend = async <T>(
  path: string,
  init: RequestInit,
): Promise<ServerApiResult<T>> => {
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
export type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

type ApiRequestOptions = {
  method: HttpMethod;
  body?: unknown;
  headers?: HeadersInit;
};

export const apiRequest = async <T>(
  url: string,
  options: ApiRequestOptions,
): Promise<ServerApiResult<T>> => {
  const token = await getAuthToken();

  if (!token) {
    return {
      ok: false,
      status: 401,
      message: 'Unauthorized',
    };
  }

  const headers = new Headers(options.headers);
  headers.set('Authorization', `Bearer ${token}`);

  if (options.body !== undefined) {
    headers.set('Content-Type', 'application/json');
  }

  return callBackend<T>(url, {
    method: options.method,
    headers,
    ...(options.body !== undefined && {
      body: JSON.stringify(options.body),
    }),
  });
};

// GET
export const apiGet = <T>(url: string) => apiRequest<T>(url, { method: 'GET' });

// POST
export const apiPost = <T>(url: string, body?: unknown) =>
  apiRequest<T>(url, { method: 'POST', body });

// PUT
export const apiPut = <T>(url: string, body?: unknown) =>
  apiRequest<T>(url, { method: 'PUT', body });

// PATCH
export const apiPatch = <T>(url: string, body?: unknown) =>
  apiRequest<T>(url, { method: 'PATCH', body });

// DELETE
export const apiDelete = <T>(url: string, body?: unknown) =>
  apiRequest<T>(url, { method: 'DELETE', body });
