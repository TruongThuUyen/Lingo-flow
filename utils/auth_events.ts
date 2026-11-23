/** Fired when the session is no longer valid. */
export const AUTH_UNAUTHORIZED_EVENT = 'auth:unauthorized';

export function emitUnauthorized() {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new Event(AUTH_UNAUTHORIZED_EVENT));
  }
}
