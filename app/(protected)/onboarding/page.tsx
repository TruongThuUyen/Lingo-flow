import type { Metadata } from "next";
import { getCurrentUser } from "@/api/auth.server";
import { ROUTES } from "@/routes";
import { redirect } from "next/navigation";
import { OnboardingForm } from "./_components/onboarding-form";
import { ScrollCue } from "./_components/scroll-cue";

export const metadata: Metadata = {
  title: "Onboarding — LingoLoop",
  description:
    "Tell us your goal, English level and daily study time so we can build a learning plan that fits you.",
};

export const instant = false;

export default async function OnboardingPage() {
  const user = await getCurrentUser();

  if (!user?.id) {
    redirect(ROUTES.LOGIN);
  }

  const profile = user.learningProfile;
  if (profile?.englishLevel) {
    redirect(profile.onboardingCompletedAt ? ROUTES.DASHBOARD : ROUTES.ONBOARDING_ASSESSMENT);
  }

  return (
    <div className="flex flex-1 flex-col bg-background">
      <main className="mx-auto w-full max-w-4xl flex-1 px-5 py-10 sm:px-8 sm:py-14">
        <OnboardingForm userId={user.id} />
      </main>
      <ScrollCue />
    </div>
  );
}
