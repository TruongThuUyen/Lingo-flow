'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { loginAction } from '@/app/_actions/auth';
import { loginSchema, type LoginFormValues } from '@/validations/auth';
import { ArrowRightIcon } from '@/app/_components/icons';
import { FormAlert } from './form-alert';
import { TextField } from './text-field';

type LoginFormProps = {
  registered?: boolean;
  next?: string;
};

export function LoginForm({ registered = false, next }: LoginFormProps) {
  const [formError, setFormError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(
    registered ? 'Your account is ready. Sign in to start learning.' : null,
  );

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: '', password: '' },
    mode: 'onTouched',
  });

  const onSubmit = handleSubmit(async (values) => {
    setFormError(null);
    setNotice(null);

    // The action stores the token in an HttpOnly cookie and redirects on success,
    // so it only returns when the credentials were rejected.
    const result = await loginAction({ ...values, next });

    if (result?.error) {
      setFormError(result.error);
    }
  });

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5">
      {notice && <FormAlert tone="info">{notice}</FormAlert>}
      {formError && <FormAlert>{formError}</FormAlert>}

      <TextField
        label="Email"
        type="email"
        placeholder="you@example.com"
        autoComplete="email"
        error={errors.email?.message}
        disabled={isSubmitting}
        {...register('email')}
      />

      <TextField
        label="Password"
        type="password"
        placeholder="Enter your password"
        autoComplete="current-password"
        error={errors.password?.message}
        disabled={isSubmitting}
        {...register('password')}
      />

      <button
        type="submit"
        disabled={isSubmitting}
        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3.5 text-[15px] font-semibold text-white shadow-primary transition-colors hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-70"
      >
        {isSubmitting ? (
          <>
            <span className="size-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
            Signing in…
          </>
        ) : (
          <>
            Sign in
            <ArrowRightIcon />
          </>
        )}
      </button>
    </form>
  );
}
