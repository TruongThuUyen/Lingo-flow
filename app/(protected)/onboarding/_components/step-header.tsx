import { GraduationCapIcon } from "@/app/_components/icons";

type StepHeaderProps = {
  step: number;
  totalSteps: number;
  title: string;
  description: string;
};

export function StepHeader({ step, totalSteps, title, description }: StepHeaderProps) {
  const progressPercent = Math.round((step / totalSteps) * 100);

  return (
    <header className="px-6 pt-6 sm:px-8">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-[12px] font-medium uppercase tracking-[0.12em] text-text-tertiary">
            Step {step} of {totalSteps}
          </p>
          <h1 className="mt-1.5 text-[26px] font-bold leading-tight tracking-tight text-text">
            {title}
          </h1>
        </div>
        <GraduationCapIcon className="mt-1 size-7 shrink-0 text-primary" />
      </div>

      <div
        role="progressbar"
        aria-label="Onboarding progress"
        aria-valuemin={0}
        aria-valuemax={totalSteps}
        aria-valuenow={step}
        className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-border"
      >
        <div className="h-full rounded-full bg-primary" style={{ width: `${progressPercent}%` }} />
      </div>

      <p className="mt-4 text-[15px] leading-6 text-text-secondary">{description}</p>
    </header>
  );
}
