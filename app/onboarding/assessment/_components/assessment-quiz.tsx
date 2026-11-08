"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRightIcon, ClockIcon } from "@/app/_components/icons";
import { ROUTES } from "@/routes";
import { ASSESSMENT_QUESTIONS, TOTAL_ASSESSMENT_QUESTIONS } from "../_data/assessment";
import type { QuestionSkill } from "../_data/assessment";
import { AnswerOption } from "./answer-option";
import { AssessmentResult } from "./assessment-result";

const LETTERS = ["A", "B", "C", "D"];

const SKILL_TONE: Record<QuestionSkill, string> = {
  Grammar: "bg-primary-light text-primary",
  Vocabulary: "bg-info-light text-info",
  Reading: "bg-success-light text-success",
};

const EMPTY_ANSWERS = Array<number | null>(TOTAL_ASSESSMENT_QUESTIONS).fill(null);

export function AssessmentQuiz() {
  const router = useRouter();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Array<number | null>>(EMPTY_ANSWERS);
  const [showResult, setShowResult] = useState(false);

  const currentQuestion = ASSESSMENT_QUESTIONS[currentIndex];
  const selectedOption = answers[currentIndex];
  const isLastQuestion = currentIndex === TOTAL_ASSESSMENT_QUESTIONS - 1;
  const score = answers.reduce<number>(
    (total, answer, index) =>
      answer === ASSESSMENT_QUESTIONS[index].correctIndex ? total + 1 : total,
    0,
  );

  function selectOption(optionIndex: number) {
    setAnswers((current) => {
      const next = [...current];
      next[currentIndex] = optionIndex;
      return next;
    });
  }

  function goBack() {
    if (showResult) {
      setShowResult(false);
      return;
    }
    setCurrentIndex((index) => Math.max(0, index - 1));
  }

  function goNext() {
    if (selectedOption === null) return;

    if (isLastQuestion) {
      setShowResult(true);
      return;
    }

    setCurrentIndex((index) => index + 1);
  }

  function restart() {
    setAnswers([...EMPTY_ANSWERS]);
    setCurrentIndex(0);
    setShowResult(false);
  }

  if (showResult) {
    return (
      <AssessmentResult
        answers={answers}
        score={score}
        onRetake={restart}
        onContinue={() => router.push(ROUTES.DASHBOARD)}
      />
    );
  }

  return (
    <div className="overflow-hidden rounded-xl border border-border bg-surface shadow-card">
      <header className="px-6 pt-6 sm:px-8">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <p className="text-[12px] font-medium uppercase tracking-[0.12em] text-text-tertiary">
              Step 2 of 3
            </p>
            <h1 className="mt-1.5 text-[26px] font-bold leading-tight tracking-tight text-text">
              Quick English check
            </h1>
          </div>
          <span className="mt-1 inline-flex shrink-0 items-center gap-1.5 rounded-full bg-surface-muted px-3 py-1 text-[12px] font-semibold text-text-secondary">
            <ClockIcon className="size-3.5" />
            ~2 min
          </span>
        </div>

        <div
          role="progressbar"
          aria-label="Assessment progress"
          aria-valuemin={0}
          aria-valuemax={TOTAL_ASSESSMENT_QUESTIONS}
          aria-valuenow={answers.filter((answer) => answer !== null).length}
          className="mt-4 flex gap-1.5"
        >
          {ASSESSMENT_QUESTIONS.map((question, index) => {
            const isAnswered = answers[index] !== null;

            return (
              <span
                key={question.id}
                className={`h-1.5 flex-1 rounded-full transition-colors ${isAnswered
                  ? "bg-primary"
                  : index === currentIndex
                    ? "bg-primary/35"
                    : "bg-border"
                  }`}
              />
            );
          })}
        </div>

        <p className="mt-4 text-[15px] leading-6 text-text-secondary">
          {TOTAL_ASSESSMENT_QUESTIONS} quick questions to find your starting level. No time limit,
          so answer naturally.
        </p>
      </header>

      <section className="px-6 sm:px-8">
        <div className="mt-5 border-t border-border py-7">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[12px] font-semibold uppercase tracking-[0.12em] text-primary">
              Question {currentIndex + 1} of {TOTAL_ASSESSMENT_QUESTIONS}
            </span>
            <span
              className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${SKILL_TONE[currentQuestion.skill]
                }`}
            >
              {currentQuestion.skill}
            </span>
          </div>

          {currentQuestion.context ? (
            <p className="mt-4 rounded-xl border border-border bg-surface-subtle p-4 text-[15px] leading-7 text-text-secondary">
              {currentQuestion.context}
            </p>
          ) : null}

          <h2 className="mt-4 text-[19px] font-semibold leading-7 text-text sm:text-[20px]">
            {currentQuestion.prompt}
          </h2>

          <fieldset className="mt-5 space-y-3">
            <legend className="sr-only">
              Choose the best answer for question {currentIndex + 1}
            </legend>

            {currentQuestion.options.map((option, index) => (
              <AnswerOption
                key={option}
                name={`question-${currentQuestion.id}`}
                letter={LETTERS[index]}
                option={option}
                checked={selectedOption === index}
                onSelect={() => selectOption(index)}
              />
            ))}
          </fieldset>
        </div>
      </section>

      <div className="flex items-center justify-between gap-3 border-t border-border px-6 py-5 sm:px-8">
        <button
          type="button"
          onClick={goBack}
          disabled={currentIndex === 0}
          className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface px-4 py-2.5 text-[14px] font-semibold text-text transition-colors hover:border-border-strong disabled:cursor-not-allowed disabled:opacity-40"
        >
          <ArrowRightIcon className="size-4 rotate-180" />
          Back
        </button>

        <button
          type="button"
          onClick={goNext}
          disabled={selectedOption === null}
          className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-[14px] font-semibold text-white shadow-primary transition-colors hover:bg-primary-hover disabled:cursor-not-allowed disabled:bg-primary/40 disabled:shadow-none"
        >
          {isLastQuestion ? "See my result" : "Next"}
          <ArrowRightIcon className="size-4" />
        </button>
      </div>
    </div>
  );
}
