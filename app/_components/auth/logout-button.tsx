'use client';

import { useTransition } from 'react';
import { logoutAction } from '@/app/_actions/auth';

export function LogoutButton() {
  const [isPending, startTransition] = useTransition();

  const handleLogout = () => {
    startTransition(() => {
      void logoutAction();
    });
  };

  return (
    <button
      type="button"
      onClick={handleLogout}
      disabled={isPending}
      className="inline-flex items-center justify-center rounded-xl border border-border px-4 py-2 text-sm font-semibold text-text transition-colors hover:bg-surface-muted hover:cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-70"
    >
      Log out
    </button>
  );
}

