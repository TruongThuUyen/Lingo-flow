import type { ReactNode } from "react";

type IconProps = {
  className?: string;
};

type OutlineIconProps = IconProps & {
  strokeWidth?: number;
  children: ReactNode;
};

function OutlineIcon({ className = "size-5", strokeWidth = 1.6, children }: OutlineIconProps) {
  return (
    <svg
      width={20}
      height={20}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      {children}
    </svg>
  );
}

export function WaveformIcon({ className }: IconProps) {
  return (
    <OutlineIcon className={className} strokeWidth={2}>
      <path d="M4 10v4M8.5 7v10M13 4.5v15M17.5 7.5v9M21 10.5v3" />
    </OutlineIcon>
  );
}

export function WritingIcon({ className }: IconProps) {
  return (
    <OutlineIcon className={className}>
      <path d="M21 15a2 2 0 0 1-2 2H8l-4 3V5a2 2 0 0 1 2-2h13a2 2 0 0 1 2 2Z" />
      <path d="M8 8h8M8 12h5" />
    </OutlineIcon>
  );
}

export function BookIcon({ className }: IconProps) {
  return (
    <OutlineIcon className={className}>
      <path d="M12 6.5C10.5 5.2 8.5 4.5 6 4.5H4v13h2c2.5 0 4.5.7 6 2 1.5-1.3 3.5-2 6-2h2v-13h-2c-2.5 0-4.5.7-6 2Z" />
      <path d="M12 6.5v13" />
    </OutlineIcon>
  );
}

export function ChartIcon({ className }: IconProps) {
  return (
    <OutlineIcon className={className}>
      <path d="M4 19h16" />
      <path d="M7.5 16v-3.5M12 16V9M16.5 16v-5" />
    </OutlineIcon>
  );
}

export function BriefcaseIcon({ className }: IconProps) {
  return (
    <OutlineIcon className={className}>
      <rect x="3" y="7.5" width="18" height="12" rx="2.5" />
      <path d="M9 7.5V6a1.5 1.5 0 0 1 1.5-1.5h3A1.5 1.5 0 0 1 15 6v1.5" />
      <path d="M3 12.5h18" />
    </OutlineIcon>
  );
}

export function ConversationIcon({ className }: IconProps) {
  return (
    <OutlineIcon className={className}>
      <path d="M8 14H6l-3 2.5V6a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v1" />
      <path d="M10 9h9a2 2 0 0 1 2 2v6l-3-2.5h-8a2 2 0 0 1-2-2V11a2 2 0 0 1 2-2Z" />
    </OutlineIcon>
  );
}

export function PencilIcon({ className }: IconProps) {
  return (
    <OutlineIcon className={className}>
      <path d="M4 20h4l10.5-10.5a2.12 2.12 0 0 0-3-3L5 17v3Z" />
      <path d="m13.5 6.5 4 4" />
    </OutlineIcon>
  );
}

export function GraduationCapIcon({ className }: IconProps) {
  return (
    <OutlineIcon className={className}>
      <path d="M2 9.5 12 4.5l10 5-10 5-10-5Z" />
      <path d="M6 11.5v4.8c0 1.6 2.7 2.9 6 2.9s6-1.3 6-2.9v-4.8" />
      <path d="M22 9.5v6" />
    </OutlineIcon>
  );
}

export function CheckCircleIcon({ className }: IconProps) {
  return (
    <OutlineIcon className={className}>
      <circle cx="12" cy="12" r="9" />
      <path d="m8.5 12 2.5 2.5 4.5-5" />
    </OutlineIcon>
  );
}

export function ArrowRightIcon({ className = "size-4" }: IconProps) {
  return (
    <OutlineIcon className={className} strokeWidth={1.8}>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </OutlineIcon>
  );
}

export function ArrowUpRightIcon({ className = "size-4" }: IconProps) {
  return (
    <OutlineIcon className={className}>
      <path d="M7 17 17 7M9 7h8v8" />
    </OutlineIcon>
  );
}

export function ArrowDownIcon({ className = "size-5" }: IconProps) {
  return (
    <OutlineIcon className={className} strokeWidth={1.8}>
      <path d="M12 5v14M6 13l6 6 6-6" />
    </OutlineIcon>
  );
}

export function ClockIcon({ className }: IconProps) {
  return (
    <OutlineIcon className={className}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7.5V12l3 2" />
    </OutlineIcon>
  );
}

export function XIcon({ className }: IconProps) {
  return (
    <OutlineIcon className={className} strokeWidth={2}>
      <path d="M6.5 6.5l11 11M17.5 6.5l-11 11" />
    </OutlineIcon>
  );
}

export function MailIcon({ className }: IconProps) {
  return (
    <OutlineIcon className={className}>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3.5 7.5 8.5 6 8.5-6" />
    </OutlineIcon>
  );
}

export function LockIcon({ className }: IconProps) {
  return (
    <OutlineIcon className={className}>
      <rect x="4.5" y="10.5" width="15" height="10" rx="2.5" />
      <path d="M8 10.5V7.5a4 4 0 0 1 8 0v3" />
    </OutlineIcon>
  );
}

export function UserIcon({ className }: IconProps) {
  return (
    <OutlineIcon className={className}>
      <circle cx="12" cy="8" r="3.5" />
      <path d="M4.5 20a7.5 7.5 0 0 1 15 0" />
    </OutlineIcon>
  );
}

export function EyeIcon({ className }: IconProps) {
  return (
    <OutlineIcon className={className}>
      <path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z" />
      <circle cx="12" cy="12" r="3" />
    </OutlineIcon>
  );
}

export function EyeOffIcon({ className }: IconProps) {
  return (
    <OutlineIcon className={className}>
      <path d="M3 3l18 18" />
      <path d="M10.6 6.1A9.9 9.9 0 0 1 12 6c6 0 9.5 6 9.5 6a17.4 17.4 0 0 1-2.6 3.4M6.4 8.2A17.2 17.2 0 0 0 2.5 12S6 18 12 18a9.4 9.4 0 0 0 3.1-.5" />
      <path d="M9.9 9.9a3 3 0 0 0 4.2 4.2" />
    </OutlineIcon>
  );
}

export function AlertIcon({ className }: IconProps) {
  return (
    <OutlineIcon className={className}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7.8v4.7M12 16.1v.1" />
    </OutlineIcon>
  );
}
