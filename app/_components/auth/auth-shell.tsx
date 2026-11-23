import type { ReactNode } from 'react';
import Link from 'next/link';
import { ROUTES } from '@/routes';
import { WaveformIcon } from '@/app/_components/icons';

type AuthShellProps = {
  title: string;
  subtitle: string;
  children: ReactNode;
  footerText: string;
  footerLinkLabel: string;
  footerLinkHref: string;
};

export function AuthShell({
  title,
  subtitle,
  children,
  footerText,
  footerLinkLabel,
  footerLinkHref,
}: AuthShellProps) {
  return (
    <div className="relative flex min-h-dvh flex-col items-center justify-center overflow-hidden bg-surface-muted px-5 py-12 sm:px-8">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 size-[560px] -translate-x-1/2 rounded-full bg-primary-light opacity-80 blur-3xl"
      />

      <div className="relative w-full max-w-md">
        <Link href={ROUTES.HOME} className="mb-6 flex items-center justify-center gap-2.5">
          <span className="flex size-10 items-center justify-center rounded-xl bg-primary text-white shadow-[0_4px_12px_-2px_rgba(118,87,232,0.45)]">
            <WaveformIcon />
          </span>
          <span className="text-[19px] font-semibold tracking-tight text-text">LingoLoop</span>
        </Link>

        <div className="rounded-2xl border border-border bg-surface p-6 shadow-card sm:p-8">
          <h1 className="text-[26px] font-bold leading-tight tracking-tight text-text">{title}</h1>
          <p className="mt-2 text-[15px] leading-6 text-text-secondary">{subtitle}</p>

          <div className="mt-6">{children}</div>
        </div>

        <p className="mt-6 text-center text-[14px] text-text-secondary">
          {footerText}{' '}
          <Link
            href={footerLinkHref}
            className="font-semibold text-primary transition-colors hover:text-primary-hover"
          >
            {footerLinkLabel}
          </Link>
        </p>
      </div>
    </div>
  );
}
