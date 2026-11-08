import { NextResponse, type NextRequest } from 'next/server';
import { STORAGE_KEY } from '@/contants/storagre';
import { ROUTES, isAuthRoute, isProtectedRoute } from '@/routes';

export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const token = request.cookies.get(STORAGE_KEY.USER_TOKEN)?.value;

  /** When user not signin. */
  if (!token && isProtectedRoute(pathname)) {
    const loginUrl = new URL(ROUTES.LOGIN, request.url);
    loginUrl.searchParams.set('next', `${pathname}${search}`);
    return NextResponse.redirect(loginUrl);
  }

  if (token && isAuthRoute(pathname)) {
    return NextResponse.redirect(new URL(ROUTES.DASHBOARD, request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/((?!api|_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico|css|js|map|woff|woff2|ttf)$).*)',
  ],
};
