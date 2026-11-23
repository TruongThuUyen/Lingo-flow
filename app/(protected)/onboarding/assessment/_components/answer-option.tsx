import { CheckCircleIcon } from "@/app/_components/icons";

type AnswerOptionProps = {
  name: string;
  letter: string;
  option: string;
  checked: boolean;
  onSelect: () => void;
};

export function AnswerOption({ name, letter, option, checked, onSelect }: AnswerOptionProps) {
  return (
    <label
      className={`flex cursor-pointer items-center gap-3.5 rounded-xl border px-4 py-3.5 transition-colors has-focus-visible:ring-2 has-focus-visible:ring-primary/40 ${checked
        ? "border-primary bg-primary-light"
        : "border-border bg-surface hover:border-border-strong hover:bg-surface-muted"
        }`}
    >
      <input
        type="radio"
        name={name}
        value={letter}
        checked={checked}
        onChange={onSelect}
        className="sr-only"
      />

      <span
        className={`flex size-7 shrink-0 items-center justify-center rounded-full text-[13px] font-semibold ${checked ? "bg-primary text-white" : "bg-surface-muted text-text-secondary"
          }`}
      >
        {letter}
      </span>

      <span className="min-w-0 flex-1 text-[15px] leading-6 text-text">{option}</span>

      {checked ? <CheckCircleIcon className="size-5 shrink-0 text-primary" /> : null}
    </label>
  );
}
