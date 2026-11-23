import type { ReactNode } from "react";
import { CheckCircleIcon } from "@/app/_components/icons";

type ChoiceCardProps = {
  name: string;
  value: string;
  title: string;
  description: string;
  checked: boolean;
  onSelect: () => void;
  icon?: ReactNode;
  showRadioDot?: boolean;
};

export function ChoiceCard({
  name,
  value,
  title,
  description,
  checked,
  onSelect,
  icon,
  showRadioDot = false,
}: ChoiceCardProps) {
  return (
    <label
      className={`flex cursor-pointer items-start gap-4 rounded-xl border px-5 py-4 transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-primary/40 ${
        checked
          ? "border-primary bg-primary-light"
          : "border-transparent bg-surface-muted hover:border-border"
      }`}
    >
      <input
        type="radio"
        name={name}
        value={value}
        checked={checked}
        onChange={onSelect}
        className="sr-only"
      />

      {icon ? (
        <span className={`mt-0.5 shrink-0 ${checked ? "text-primary" : "text-icon-muted"}`}>
          {icon}
        </span>
      ) : null}

      <span className="min-w-0 flex-1">
        <span className="block text-[16px] font-semibold text-text">{title}</span>
        <span className="mt-1 block text-[14px] leading-5 text-text-secondary">{description}</span>
      </span>

      {checked ? (
        <CheckCircleIcon className="mt-0.5 size-5 shrink-0 text-primary" />
      ) : showRadioDot ? (
        <span className="mt-1 size-3.5 shrink-0 rounded-full bg-text-tertiary" />
      ) : null}
    </label>
  );
}
