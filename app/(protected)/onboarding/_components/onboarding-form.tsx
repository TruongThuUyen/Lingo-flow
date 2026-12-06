"use client";

import { ArrowRightIcon } from "@/app/_components/icons";
import { ROUTES } from "@/routes";
import { DailyGoal, EnglishLevel, LearningGoal } from "@/type/user-learning";
import { useRouter } from "next/navigation";
import type { FormEvent } from "react";
import { useState } from "react";
import {
  DAILY_GOAL_OPTIONS,
  GOAL_OPTIONS,
  LEVEL_OPTIONS,
  TOTAL_ONBOARDING_STEPS,
} from "../_data/onboarding";
import { ChoiceCard } from "./choice-card";
import { FormSection } from "./form-section";
import { SegmentedOption } from "./segmented-option";
import { StepHeader } from "./step-header";
import { useLearningProfileStore } from "@/storage/learning-profile-storage";
import { addLearningPath } from "@/app/_actions/learning";
import { notification } from "@/app/_components/notify/useNotify";
import { SERVER_ERROR_MESSAGES } from "../_data/error_message";

type OnboardingFormProps = {
  userId: string;
};

type OnboardingAnswers = {
  goal: LearningGoal | null;
  level: EnglishLevel | null;
  dailyGoal: DailyGoal | null;
};

const EMPTY_ANSWERS: OnboardingAnswers = {
  goal: null,
  level: null,
  dailyGoal: null,
};

export function OnboardingForm({ userId }: OnboardingFormProps) {
  const router = useRouter();
  const [answers, setAnswers] = useState<OnboardingAnswers>(EMPTY_ANSWERS);
  const [loading, setLoading] = useState(false);

  const isComplete =
    answers.goal !== null && answers.level !== null && answers.dailyGoal !== null;

  function updateAnswer<Key extends keyof OnboardingAnswers>(
    key: Key,
    value: OnboardingAnswers[Key],
  ) {
    setAnswers((current) => ({ ...current, [key]: value }));
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!isComplete || loading) return;

    setLoading(true);
    try {
      useLearningProfileStore.setState({
        userPath: {
          userId,
          learningGoal: answers.goal!,
          englishLevel: answers.level!,
          dailyGoalMinutes: answers.dailyGoal!,
        },
      });

      const result = await addLearningPath({
        learningGoal: answers.goal!,
        englishLevel: answers.level!,
        dailyGoalMinutes: answers.dailyGoal!,
      });

      if (result.error) {
        notification({ status: "error", message: result.error });
        return;
      }

      router.replace(ROUTES.ONBOARDING_ASSESSMENT);
    } catch {
      notification({ status: "error", message: SERVER_ERROR_MESSAGES.UNEXPECTED_ERROR });
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="overflow-hidden rounded-xl border border-border bg-surface shadow-card"
    >
      <StepHeader
        step={1}
        totalSteps={TOTAL_ONBOARDING_STEPS}
        title="Let's personalize your learning"
        description="Tell us a little about your goals, so we can create a learning plan that fits you."
      />

      <FormSection>
        <fieldset className="min-w-0">
          <legend className="text-[17px] font-semibold text-text">
            1. What is your main learning goal?
          </legend>
          <p className="mt-3 text-[15px] text-text-secondary">
            Choose the area you want to improve most.
          </p>

          <div className="mt-5 space-y-3">
            {GOAL_OPTIONS.map((option) => (
              <ChoiceCard
                key={option.id}
                name="goal"
                value={option.id}
                title={option.title}
                description={option.description}
                icon={option.icon}
                checked={answers.goal === option.id}
                onSelect={() => updateAnswer("goal", option.id)}
              />
            ))}
          </div>
        </fieldset>
      </FormSection>

      <FormSection>
        <fieldset className="min-w-0">
          <legend className="text-[17px] font-semibold text-text">
            2. How would you describe your English level?
          </legend>
          <p className="mt-3 text-[15px] text-text-secondary">
            Choose your current level. We&apos;ll assess your skills in the next step.
          </p>

          <div className="mt-5 space-y-3">
            {LEVEL_OPTIONS.map((option) => (
              <ChoiceCard
                key={option.id}
                name="level"
                value={option.id}
                title={option.title}
                description={option.description}
                showRadioDot
                checked={answers.level === option.id}
                onSelect={() => updateAnswer("level", option.id)}
              />
            ))}
          </div>
        </fieldset>
      </FormSection>

      <FormSection>
        <fieldset className="min-w-0">
          <legend className="text-[17px] font-semibold text-text">
            3. How much time can you study each day?
          </legend>
          <p className="mt-3 text-[15px] text-text-secondary">Choose a realistic daily goal.</p>

          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {DAILY_GOAL_OPTIONS.map((option) => (
              <SegmentedOption
                key={option.id}
                name="dailyGoal"
                value={String(option.id)}
                label={option.label}
                checked={answers.dailyGoal === option.id}
                onSelect={() => updateAnswer("dailyGoal", option.id)}
              />
            ))}
          </div>
        </fieldset>

        <button
          type="submit"
          disabled={!isComplete || loading}
          aria-busy={loading}
          className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3.5 text-[15px] font-semibold text-white cursor-pointer shadow-primary transition-colors hover:bg-primary-hover disabled:cursor-not-allowed disabled:bg-primary/40 disabled:shadow-none"
        >
          {loading ? (
            <>
              <span
                aria-hidden="true"
                className="size-4 animate-spin rounded-full border-2 border-white/40 border-t-white"
              />
              Saving learning path…
            </>
          ) : (
            <>
              Continue to Assessment
              <ArrowRightIcon />
            </>
          )}
        </button>

        <p className="mt-3 text-center text-[13px] text-text-secondary">
          Demo only · Selections are not saved yet.
        </p>
      </FormSection>
    </form>
  );
}
