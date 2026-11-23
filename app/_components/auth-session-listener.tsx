'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { logoutAction } from '@/app/_actions/auth';
import { ROUTES } from '@/routes';
import { AUTH_UNAUTHORIZED_EVENT } from '@/utils/auth_events';

export default function AuthSessionListener() {
  const pathname = usePathname();

  useEffect(() => {
    const handleUnauthorized = () => {
      if (pathname === ROUTES.LOGIN) {
        return;
      }

      const next = `${pathname}${window.location.search}`;
      logoutAction(next);
    };

    window.addEventListener(AUTH_UNAUTHORIZED_EVENT, handleUnauthorized);

    return () => window.removeEventListener(AUTH_UNAUTHORIZED_EVENT, handleUnauthorized);
  }, [pathname]);

  return null;
}

