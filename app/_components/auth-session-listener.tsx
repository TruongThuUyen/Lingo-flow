'use client';

import { useEffect } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { ROUTES } from '@/routes';
import { AUTH_UNAUTHORIZED_EVENT } from '@/utils/auth_events';

export default function AuthSessionListener() {
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const handleUnauthorized = () => {
      if (pathname === ROUTES.LOGIN) {
        return;
      }

      const next = `${pathname}${window.location.search}`;
      router.replace(`${ROUTES.LOGIN}?next=${encodeURIComponent(next)}`);
    };

    window.addEventListener(AUTH_UNAUTHORIZED_EVENT, handleUnauthorized);

    return () => window.removeEventListener(AUTH_UNAUTHORIZED_EVENT, handleUnauthorized);
  }, [pathname, router]);

  return null;
}
