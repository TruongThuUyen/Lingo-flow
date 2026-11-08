import type { Metadata } from "next";
import { OnboardingForm } from "./_components/onboarding-form";
import { ScrollCue } from "./_components/scroll-cue";

export const metadata: Metadata = {
  title: "Onboarding — LingoLoop",
  description:
    "Tell us your goal, English level and daily study time so we can build a learning plan that fits you.",
};

export default function OnboardingPage() {
  return (
    <div className="flex min-h-dvh flex-col bg-background">
      <main className="mx-auto w-full max-w-4xl flex-1 px-5 py-10 sm:px-8 sm:py-14">
        <OnboardingForm />
      </main>
      <ScrollCue />
    </div>
  );
}
