import { NextResponse, type NextRequest } from 'next/server';
import { STORAGE_KEY } from '@/contants/storagre';
import { ROUTES, isAuthRoute, isProtectedRoute } from '@/routes';
import { inspectSessionToken, isSessionUsable } from '@/utils/jwt';

const API_PREFIX = '/api';
const AUTH_API_PREFIX = '/api/auth';

const isApiRoute = (pathname: string) =>
  pathname === API_PREFIX || pathname.startsWith(`${API_PREFIX}/`);

export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const token = request.cookies.get(STORAGE_KEY.USER_TOKEN)?.value;
  const signedIn = token ? isSessionUsable(inspectSessionToken(token)) : false;

  /**
   * The token is HttpOnly, so the browser cannot build the Authorization header itself.
   * It is attached here, on the server, before the request reaches the backend.
   */
  if (isApiRoute(pathname)) {
    if (!signedIn || pathname.startsWith(AUTH_API_PREFIX)) {
      return NextResponse.next();
    }

    const headers = new Headers(request.headers);
    headers.set('authorization', `Bearer ${token}`);

    return NextResponse.next({ request: { headers } });
  }

  if (!signedIn) {
    if (!isProtectedRoute(pathname)) {
      return NextResponse.next();
    }

    const loginUrl = new URL(ROUTES.LOGIN, request.url);
    loginUrl.searchParams.set('next', `${pathname}${search}`);

    const response = NextResponse.redirect(loginUrl);

    // A token that is present but expired/tampered must not stay in the browser.
    if (token) {
      response.cookies.delete(STORAGE_KEY.USER_TOKEN);
    }

    return response;
  }

  if (isAuthRoute(pathname)) {
    return NextResponse.redirect(new URL(ROUTES.ONBOARDING, request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico|css|js|map|woff|woff2|ttf)$).*)',
  ],
};

