import type { ReactNode } from "react";

type SectionProps = {
  id: string;
  className?: string;
  children: ReactNode;
};

/** Page section with sticky floating-header anchor offset. */
export function Section({ id, className = "", children }: SectionProps) {
  return (
    <section
      id={id}
      className={`flex scroll-mt-28 flex-col ${className}`}
    >
      {children}
    </section>
  );
}
