export function getSessionStorage(key: string) {
  if (typeof window !== 'undefined') {
    return sessionStorage.getItem(key);
  }
  return null;
}

export function setSessionStorage(key: string, value: string) {
  if (typeof window !== 'undefined') {
    return sessionStorage.setItem(key, value);
  }
}

export function removeSessionStorage(key: string) {
  if (typeof window !== 'undefined') {
    return sessionStorage.removeItem(key);
  }
}

/**
 * Cookie helper: Proxy runs on the server and can only access cookies,
 * not sessionStorage. Therefore, the token must be stored in a cookie.
 */
export function getCookie(key: string) {
  if (typeof document === 'undefined') {
    return null;
  }

  const escapedKey = key.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const match = document.cookie.match(new RegExp(`(?:^|;\\s*)${escapedKey}=([^;]*)`));

  return match ? decodeURIComponent(match[1]) : null;
}

export function setCookie(key: string, value: string, maxAgeSeconds = 60 * 60 * 24 * 7) {
  if (typeof document === 'undefined') {
    return;
  }

  document.cookie = `${key}=${encodeURIComponent(value)}; path=/; max-age=${maxAgeSeconds}; samesite=lax`;
}

export function removeCookie(key: string) {
  if (typeof document === 'undefined') {
    return;
  }

  document.cookie = `${key}=; path=/; max-age=0; samesite=lax`;
}
