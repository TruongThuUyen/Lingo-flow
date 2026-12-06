import type { Metadata } from "next";
import Link from "next/link";
import { ROUTES } from "@/routes";
import { AssessmentQuiz } from "./_components/assessment-quiz";
import { AssessmentTestLoader } from "./_components/assessment-test-loader";

export const metadata: Metadata = {
  title: "English check — LingoLoop",
  description: "Five quick questions to find your English starting level.",
};

export default function AssessmentPage() {
  return (
    <div className="flex flex-1 flex-col bg-background">
      <AssessmentTestLoader />
      <main className="mx-auto w-full max-w-3xl flex-1 px-5 py-10 sm:px-8 sm:py-14">
        <AssessmentQuiz />

        <p className="mt-5 text-center text-[13px] text-text-secondary">
          Not in the mood?{" "}
          <Link href={ROUTES.DASHBOARD} className="font-medium text-primary hover:underline">
            Skip for now
          </Link>
        </p>
      </main>
    </div>
  );
}
