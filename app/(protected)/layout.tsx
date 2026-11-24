import { LogoutButton } from '@/app/_components/auth/logout-button';
import { ToastProvider } from '@/app/_components/notify/ToastProvider';
import { ROUTES } from '@/routes';
import Link from 'next/link';
import { Suspense } from 'react';
import { getCurrentUserAction } from '../_actions/auth';

async function UserBadge() {
  const user = await getCurrentUserAction();
  if (!user) {
    return null;
  }

  const label = user.name ?? user.username ?? user.email ?? 'Learner';
  const initials = label
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');

  return (
    <div className="flex items-center gap-2.5">
      <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-primary-light text-sm font-semibold text-primary">
        {initials || '?'}
      </span>
      <span className="hidden flex-col leading-tight sm:flex">
        <span className="text-sm font-semibold text-text">{label}</span>
        {user.email && user.email !== label && (
          <span className="text-[12px] text-text-tertiary">{user.email}</span>
        )}
      </span>
    </div>
  );
}

export default function ProtectedLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col bg-background">
      <ToastProvider />
      <header className="sticky top-0 z-40 border-b border-border bg-background">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-5 py-3 sm:px-8">
          <Link
            href={ROUTES.DASHBOARD}
            className="text-[15px] font-semibold tracking-tight text-text transition-colors hover:text-primary"
          >
            LingoLoop
          </Link>

          <div className="flex items-center gap-3">
            <Suspense
              fallback={<span className="h-9 w-28 animate-pulse rounded-full bg-surface-muted" />}
            >
              <UserBadge />
            </Suspense>
            <LogoutButton />
          </div>
        </div>
      </header>

      <div className="flex flex-1 flex-col">{children}</div>
    </div>
  );
}

