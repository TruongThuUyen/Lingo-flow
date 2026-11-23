import type { ReactNode } from 'react';
import { AlertIcon } from '@/app/_components/icons';

type FormAlertProps = {
  tone?: 'error' | 'info';
  children: ReactNode;
};

export function FormAlert({ tone = 'error', children }: FormAlertProps) {
  const toneClass =
    tone === 'error'
      ? 'border-danger/30 bg-danger-light text-danger'
      : 'border-success/30 bg-success-light text-success';

  return (
    <div
      role={tone === 'error' ? 'alert' : 'status'}
      className={`flex items-start gap-2.5 rounded-xl border px-3.5 py-3 text-[14px] leading-5 ${toneClass}`}
    >
      <AlertIcon className="mt-0.5 size-4.5 shrink-0" />
      <span>{children}</span>
    </div>
  );
}
