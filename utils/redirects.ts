const SAFE_ORIGIN = 'https://app.invalid';

/**
 * Resolves a user-supplied `next` value into a same-origin path.
 * Anything that escapes the origin (absolute URLs, `//host`, `/\host`) falls back,
 * which closes the open-redirect hole that a string prefix check misses.
 */
export function getSafeRedirectPath(next: string | null | undefined, fallback: string) {
  if (!next) {
    return fallback;
  }

  try {
    const url = new URL(next, SAFE_ORIGIN);

    if (url.origin !== SAFE_ORIGIN) {
      return fallback;
    }

    return `${url.pathname}${url.search}${url.hash}`;
  } catch {
    return fallback;
  }
}
