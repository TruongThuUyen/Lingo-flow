'use client';

import { useId, useState } from 'react';
import type { ComponentProps } from 'react';
import { EyeIcon, EyeOffIcon } from '@/app/_components/icons';

type TextFieldProps = Omit<ComponentProps<'input'>, 'id'> & {
  label: string;
  error?: string;
  id?: string;
};

export function TextField({
  label,
  error,
  type = 'text',
  id,
  ...inputProps
}: TextFieldProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const errorId = `${inputId}-error`;
  const [showPassword, setShowPassword] = useState(false);

  const isPassword = type === 'password';
  const inputType = isPassword && showPassword ? 'text' : type;

  return (
    <div>
      <label htmlFor={inputId} className="text-[14px] font-medium text-text">
        {label}
      </label>

      <div className="relative mt-2">
        <input
          id={inputId}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
          {...inputProps}
          type={inputType}
          className={`w-full rounded-xl border bg-surface px-4 py-3 text-[15px] text-text outline-none transition-colors placeholder:text-text-tertiary focus:ring-4 disabled:cursor-not-allowed disabled:bg-surface-muted ${isPassword ? 'pr-12' : ''
            } ${error
              ? 'border-danger focus:border-danger focus:ring-danger/10'
              : 'border-border focus:border-primary focus:ring-primary/10'
            }`}
        />

        {isPassword && (
          <button
            type="button"
            onClick={() => setShowPassword((current) => !current)}
            aria-label={showPassword ? 'Hide password' : 'Show password'}
            className="absolute right-2 top-1/2 flex size-9 -translate-y-1/2 items-center justify-center rounded-lg text-text-tertiary transition-colors hover:bg-surface-muted hover:text-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            {showPassword ? (
              <EyeOffIcon className="size-4.5" />
            ) : (
              <EyeIcon className="size-4.5" />
            )}
          </button>
        )}
      </div>

      <p
        id={errorId}
        role={error ? 'alert' : undefined}
        className="mt-1.5 min-h-5 text-[13px] leading-5 text-danger"
      >
        {error}
      </p>
    </div>
  );
}
