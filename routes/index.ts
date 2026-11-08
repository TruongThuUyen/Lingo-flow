export const ROUTES = {
  HOME: '/',
  LOGIN: '/login',
  REGISTER: '/register',
  DASHBOARD: '/dashboard',
  ONBOARDING: '/onboarding',
  ONBOARDING_ASSESSMENT: '/onboarding/assessment',
} as const;

export const PROTECTED_ROUTES: readonly string[] = [ROUTES.DASHBOARD, ROUTES.ONBOARDING];

export const AUTH_ROUTES: readonly string[] = [ROUTES.LOGIN, ROUTES.REGISTER];

const matchesRoute = (pathname: string, route: string) =>
  pathname === route || pathname.startsWith(`${route}/`);

export function isProtectedRoute(pathname: string) {
  return PROTECTED_ROUTES.some((route) => matchesRoute(pathname, route));
}

export function isAuthRoute(pathname: string) {
  return AUTH_ROUTES.some((route) => matchesRoute(pathname, route));
}
