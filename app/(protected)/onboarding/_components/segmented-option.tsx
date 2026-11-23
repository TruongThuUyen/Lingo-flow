type SegmentedOptionProps = {
  name: string;
  value: string;
  label: string;
  checked: boolean;
  onSelect: () => void;
};

export function SegmentedOption({
  name,
  value,
  label,
  checked,
  onSelect,
}: SegmentedOptionProps) {
  return (
    <label
      className={`flex cursor-pointer items-center justify-center rounded-xl border px-3 py-3 text-[15px] font-semibold transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-primary/40 ${
        checked
          ? "border-primary bg-primary-light text-primary"
          : "border-transparent bg-surface-muted text-text hover:border-border"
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
      {label}
    </label>
  );
}
