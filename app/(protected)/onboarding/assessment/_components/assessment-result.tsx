import { ArrowRightIcon, CheckCircleIcon, XIcon } from "@/app/_components/icons";
import {
  ASSESSMENT_QUESTIONS,
  TOTAL_ASSESSMENT_QUESTIONS,
  getResultForScore,
} from "../_data/assessment";

type AssessmentResultProps = {
  answers: Array<number | null>;
  score: number;
  onRetake: () => void;
  onContinue: () => void;
};

const RADIUS = 52;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

export function AssessmentResult({ answers, score, onRetake, onContinue }: AssessmentResultProps) {
  const level = getResultForScore(score);
  const progress = score / TOTAL_ASSESSMENT_QUESTIONS;
  const answeredCount = answers.filter((answer) => answer !== null).length;

  return (
    <div>
      <header className="px-6 pt-6 text-center sm:px-8">
        <p className="text-[12px] font-medium uppercase tracking-[0.12em] text-text-tertiary">
          Step 3 of 3
        </p>
        <h1 className="mt-1.5 text-[26px] font-bold leading-tight tracking-tight text-text">
          You are all set
        </h1>
        <p className="mt-2 text-[15px] text-text-secondary">
          {answeredCount} of {TOTAL_ASSESSMENT_QUESTIONS} questions answered
        </p>

        <div className="relative mx-auto mt-6 flex size-32 items-center justify-center">
          <svg
            viewBox="0 0 120 120"
            className="absolute inset-0 size-full -rotate-90"
            aria-hidden="true"
          >
            <circle cx="60" cy="60" r={RADIUS} fill="none" stroke="var(--border)" strokeWidth="10" />
            <circle
              cx="60"
              cy="60"
              r={RADIUS}
              fill="none"
              stroke="var(--primary)"
              strokeWidth="10"
              strokeLinecap="round"
              strokeDasharray={CIRCUMFERENCE}
              strokeDashoffset={CIRCUMFERENCE * (1 - progress)}
              className="transition-[stroke-dashoffset] duration-700"
            />
          </svg>
          <div className="relative text-center">
            <p className="text-[30px] font-bold leading-none text-text">
              {score}
              <span className="text-[15px] font-semibold text-text-tertiary">
                /{TOTAL_ASSESSMENT_QUESTIONS}
              </span>
            </p>
            <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-text-secondary">
              correct
            </p>
          </div>
        </div>

        <div className="mt-5 flex flex-col items-center gap-2">
          <span className="inline-flex items-center gap-2 rounded-full bg-primary-light px-3.5 py-1.5 text-[13px] font-semibold text-primary">
            {level.label} · {level.cefr}
          </span>
          <p className="max-w-md text-[14px] leading-6 text-text-secondary">{level.description}</p>
        </div>
      </header>

      <section className="px-6 sm:px-8">
        <div className="mt-7 border-t border-border py-6">
          <h2 className="text-[12px] font-semibold uppercase tracking-[0.12em] text-text-tertiary">
            Review your answers
          </h2>

          <ul className="mt-3 space-y-2.5">
            {ASSESSMENT_QUESTIONS.map((question, index) => {
              const answer = answers[index];
              const isCorrect = answer === question.correctIndex;
              const correctAnswer = question.options[question.correctIndex];
              const userAnswer =
                answer === null ? "Not answered" : question.options[answer];

              return (
                <li
                  key={question.id}
                  className="flex items-start gap-3 rounded-xl border border-border px-4 py-3"
                >
                  <span
                    className={`mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full ${isCorrect
                      ? "bg-success-light text-success"
                      : "bg-danger-light text-danger"
                      }`}
                  >
                    {isCorrect ? (
                      <CheckCircleIcon className="size-3.5" />
                    ) : (
                      <XIcon className="size-3.5" />
                    )}
                  </span>

                  <div className="min-w-0 flex-1">
                    <p className="text-[14px] font-medium leading-5 text-text">{question.prompt}</p>
                    <p className="mt-0.5 text-[13px] leading-5 text-text-secondary">
                      {isCorrect ? (
                        <>Correct — {correctAnswer}</>
                      ) : (
                        <>
                          Your answer: {userAnswer} · Correct: {correctAnswer}
                        </>
                      )}
                    </p>
                    {isCorrect ? null : (
                      <p className="mt-1 text-[12px] leading-5 text-text-tertiary">
                        {question.explanation}
                      </p>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <div className="flex flex-col gap-3 border-t border-border px-6 py-5 sm:flex-row-reverse sm:px-8">
        <button
          type="button"
          onClick={onContinue}
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3 text-[15px] font-semibold text-white shadow-primary transition-colors hover:bg-primary-hover sm:w-auto sm:flex-1"
        >
          Start learning
          <ArrowRightIcon />
        </button>
        <button
          type="button"
          onClick={onRetake}
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-border bg-surface px-6 py-3 text-[15px] font-semibold text-text transition-colors hover:border-border-strong sm:w-auto"
        >
          Retake test
        </button>
      </div>
    </div>
  );
}
