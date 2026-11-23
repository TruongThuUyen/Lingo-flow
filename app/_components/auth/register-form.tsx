'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { registerAction } from '@/app/_actions/auth';
import { registerSchema, type RegisterFormValues } from '@/validations/auth';
import { ArrowRightIcon } from '@/app/_components/icons';
import { FormAlert } from './form-alert';
import { TextField } from './text-field';

export function RegisterForm() {
  const [formError, setFormError] = useState<string | null>(null);

  const {
    register: registerField,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: { name: '', email: '', password: '' },
    mode: 'onTouched',
  });

  const onSubmit = handleSubmit(async (values) => {
    setFormError(null);
    const result = await registerAction(values);

    if (result?.error) {
      setFormError(result.error);
    }
  });

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5">
      {formError && <FormAlert>{formError}</FormAlert>}

      <TextField
        label="Username"
        placeholder="lingo_learner"
        autoComplete="name"
        error={errors.name?.message}
        disabled={isSubmitting}
        {...registerField('name')}
      />

      <TextField
        label="Email"
        type="email"
        placeholder="you@example.com"
        autoComplete="email"
        error={errors.email?.message}
        disabled={isSubmitting}
        {...registerField('email')}
      />

      <TextField
        label="Password"
        type="password"
        placeholder="At least 8 characters"
        autoComplete="new-password"
        error={errors.password?.message}
        disabled={isSubmitting}
        {...registerField('password')}
      />

      <button
        type="submit"
        disabled={isSubmitting}
        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3.5 text-[15px] font-semibold text-white shadow-primary transition-colors hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-70"
      >
        {isSubmitting ? (
          <>
            <span className="size-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
            Creating account…
          </>
        ) : (
          <>
            Create account
            <ArrowRightIcon />
          </>
        )}
      </button>

      <p className="text-center text-[13px] leading-5 text-text-tertiary">
        By creating an account you agree to our terms of service and privacy policy.
      </p>
    </form>
  );
}
