import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { ROUTES } from "@/routes";
import {
  ArrowDownIcon,
  ArrowRightIcon,
  ArrowUpRightIcon,
  BookIcon,
  ChartIcon,
  WaveformIcon,
  WritingIcon,
} from "@/app/_components/icons";

export const metadata: Metadata = {
  title: "LingoLoop — Improve your English, one mistake at a time",
  description:
    "Practice English, understand your mistakes, and build skills through personalized exercises powered by AI.",
};

const steps = [
  {
    title: "Practice",
    description: "Answer short writing prompts that match your current level.",
  },
  {
    title: "Analyze",
    description: "Get instant AI feedback on grammar, word choice and clarity.",
  },
  {
    title: "Improve",
    description: "Review the mistakes you keep making, then run the loop again.",
  },
];

export default function LandingPage() {
  return (
    <div className="flex min-h-dvh flex-col bg-surface-muted">
      <header className="sticky top-0 z-30 border-b border-border bg-surface-muted/85 backdrop-blur">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-5 py-3 sm:px-8">
          <Link href="/" className="flex items-center gap-2.5">
            <span className="flex size-10 items-center justify-center rounded-xl bg-primary text-white shadow-[0_4px_12px_-2px_rgba(118,87,232,0.45)]">
              <WaveformIcon />
            </span>
            <span className="text-[19px] font-semibold tracking-tight text-text">LingoLoop</span>
          </Link>

          <nav className="flex items-center gap-6 text-[15px] text-text-secondary sm:gap-8">
            <a href="#features" className="transition-colors hover:text-text">
              Features
            </a>
            <a href="#how-it-works" className="transition-colors hover:text-text">
              How it works
            </a>
            <a href="#about" className="transition-colors hover:text-text">
              About
            </a>
            <Link
              href={ROUTES.LOGIN}
              className="rounded-xl border border-border bg-surface px-4 py-2 text-[14px] font-semibold text-text transition-colors hover:border-border-strong"
            >
              Sign in
            </Link>
          </nav>
        </div>
      </header>

      <main className="flex-1">
        <section className="px-5 pb-12 pt-12 sm:px-8 sm:pb-16 sm:pt-16">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center rounded-full bg-primary-light px-3.5 py-1.5 text-[13px] font-medium text-primary">
              AI-powered English learning
            </span>

            <h1 className="mt-6 text-[30px] font-semibold leading-[1.15] tracking-[-0.02em] text-text sm:text-[38px] lg:text-[42px]">
              Improve your English, one mistake at a time.
            </h1>

            <p className="mx-auto mt-5 max-w-152 text-[15px] leading-7 text-text-secondary sm:text-[17px] sm:leading-8">
              Practice English, understand your mistakes, and build skills through personalized
              exercises powered by AI.
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                href={ROUTES.ONBOARDING}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3.5 text-[15px] font-semibold text-white shadow-primary transition-colors hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:w-auto"
              >
                Start Learning
                <ArrowRightIcon />
              </Link>
              <a
                href="#features"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-border bg-surface px-6 py-3.5 text-[15px] font-semibold text-text transition-colors hover:border-border-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:w-auto"
              >
                Explore Features
              </a>
            </div>

            <div
              id="features"
              className="mx-auto mt-12 w-full max-w-113 scroll-mt-24 overflow-hidden rounded-2xl border border-border bg-surface text-left shadow-card sm:mt-14"
            >
              <FeatureRow
                icon={<WritingIcon />}
                tone="bg-primary-light text-primary"
                title="Writing Practice"
                description="Write naturally. Learn from your mistakes."
              />
              <FeatureRow
                icon={<BookIcon />}
                tone="bg-success-light text-success"
                title="Personalized Learning"
                description="Practice grammar and vocabulary based on your needs."
              />
              <FeatureRow
                icon={<ChartIcon />}
                tone="bg-info-light text-info"
                title="Track Your Progress"
                description="Discover weaknesses and see your improvement."
              />
            </div>

            <div className="mt-8 flex flex-col items-center">
              <a
                href="#how-it-works"
                aria-label="See how the learning loop works"
                className="flex size-11 items-center justify-center rounded-full border border-border bg-surface text-text-secondary shadow-float transition-colors hover:text-primary"
              >
                <ArrowDownIcon />
              </a>
              <p className="mt-3 text-[13px] text-text-secondary">
                A simple learning loop: Practice → Analyze → Improve
              </p>
            </div>
          </div>
        </section>

        <section
          id="how-it-works"
          className="scroll-mt-20 border-t border-border bg-surface px-5 py-16 sm:px-8 sm:py-20"
        >
          <div className="mx-auto w-full max-w-5xl">
            <div className="text-center">
              <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-primary">
                How it works
              </p>
              <h2 className="mt-3 text-2xl font-semibold tracking-tight text-text sm:text-[30px]">
                A simple learning loop
              </h2>
            </div>

            <ol className="mt-10 grid gap-4 sm:grid-cols-3">
              {steps.map((step, index) => (
                <li
                  key={step.title}
                  className="rounded-2xl border border-border bg-surface-subtle p-5"
                >
                  <span className="flex size-7 items-center justify-center rounded-full bg-primary-light text-[13px] font-semibold text-primary">
                    {index + 1}
                  </span>
                  <h3 className="mt-3 text-[15px] font-semibold text-text">{step.title}</h3>
                  <p className="mt-1.5 text-[14px] leading-6 text-text-secondary">
                    {step.description}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      </main>

      <footer id="about" className="scroll-mt-20 border-t border-border px-5 py-14 sm:px-8">
        <div className="mx-auto w-full max-w-5xl">
          <div className="max-w-xl">
            <h2 className="text-[15px] font-semibold text-text">About LingoLoop</h2>
            <p className="mt-2 text-[14px] leading-6 text-text-secondary">
              LingoLoop is an AI-powered English practice space. Instead of memorizing rules, you
              write, get specific feedback on what went wrong, and turn every mistake into the next
              exercise.
            </p>
          </div>

          <div className="mt-10 flex flex-col gap-2 border-t border-border pt-6 text-[13px] text-text-secondary sm:flex-row sm:items-center sm:justify-between">
            <span>© LingoLoop</span>
            <span>Practice → Analyze → Improve</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

function FeatureRow({
  icon,
  tone,
  title,
  description,
}: {
  icon: ReactNode;
  tone: string;
  title: string;
  description: string;
}) {
  return (
    <div className="flex items-start gap-4 border-b border-border px-5 py-5 last:border-b-0">
      <span className={`flex size-11 shrink-0 items-center justify-center rounded-xl ${tone}`}>
        {icon}
      </span>
      <div className="min-w-0 flex-1">
        <h3 className="text-[15px] font-semibold text-text">{title}</h3>
        <p className="mt-1 text-[13px] leading-5 text-text-secondary">{description}</p>
      </div>
      <ArrowUpRightIcon className="mt-1 size-4 shrink-0 text-text-secondary" />
    </div>
  );
}
