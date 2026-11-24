import type { Metadata } from 'next';
import { ROUTES } from '@/routes';
import { AuthShell } from '@/app/_components/auth/auth-shell';
import { LoginForm } from '@/app/_components/auth/login-form';

export const metadata: Metadata = {
  title: 'Sign in — LingoLoop',
  description: 'Sign in to your LingoLoop account and continue improving your English.',
};

// Reads searchParams at request time, so this route is allowed to block instead of prerendering.
export const instant = false;

type LoginPageProps = PageProps<'/login'>;

export default async function LoginPage({ searchParams }: LoginPageProps) {
  const { registered, next } = await searchParams;

  return (
    <AuthShell
      title="Welcome back"
      subtitle="Sign in to pick up your practice where you left off."
      footerText="New to LingoLoop?"
      footerLinkLabel="Create an account"
      footerLinkHref={ROUTES.REGISTER}
    >
      <LoginForm registered={registered === '1'} next={typeof next === 'string' ? next : undefined} />
    </AuthShell>
  );
}
