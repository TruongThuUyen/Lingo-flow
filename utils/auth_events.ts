/** Bắn ra khi phiên đăng nhập hết hiệu lực (401) và cần đưa user về /login. */
export const AUTH_UNAUTHORIZED_EVENT = 'auth:unauthorized';

export function emitUnauthorized() {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new Event(AUTH_UNAUTHORIZED_EVENT));
  }
}
