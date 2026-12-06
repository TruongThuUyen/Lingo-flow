import { getCurrentUserAction } from '@/app/_actions/auth';
import { ROUTES } from '@/routes';
import { redirect } from 'next/navigation';

export const instant = false;

const DashBoard = async () => {
  const user = await getCurrentUserAction();
  const profile = user?.learningProfile;
  if (!profile?.englishLevel) {
    redirect(ROUTES.ONBOARDING);
  }

  if (!profile.onboardingCompletedAt) {
    redirect(ROUTES.ONBOARDING_ASSESSMENT);
  }

  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-5 py-10 sm:px-8 sm:py-14">
      <h1 className="text-[26px] font-semibold tracking-tight text-text">Dashboasrd</h1>
      <p className="mt-2 text-[15px] leading-6 text-text-secondary">
        Your learning overview will appear here.
      </p>
    </main>
  );
};

export default DashBoard;
