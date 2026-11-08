import type { ReactNode } from "react";

type FormSectionProps = {
  children: ReactNode;
};

export function FormSection({ children }: FormSectionProps) {
  return (
    <section className="px-6 sm:px-8">
      <div className="border-t border-border py-7">{children}</div>
    </section>
  );
}
