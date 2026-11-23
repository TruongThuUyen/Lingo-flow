import type { Metadata } from 'next';
import { ROUTES } from '@/routes';
import { AuthShell } from '@/app/_components/auth/auth-shell';
import { RegisterForm } from '@/app/_components/auth/register-form';

export const metadata: Metadata = {
  title: 'Create account — LingoLoop',
  description: 'Create your LingoLoop account and start learning English with AI feedback.',
};

export default function RegisterPage() {
  return (
    <AuthShell
      title="Create your account"
      subtitle="Start practicing with personalized exercises in less than a minute."
      footerText="Already have an account?"
      footerLinkLabel="Sign in"
      footerLinkHref={ROUTES.LOGIN}
    >
      <RegisterForm />
    </AuthShell>
  );
}
