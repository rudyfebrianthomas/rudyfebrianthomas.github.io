import type { ReactNode } from "react";

type SectionProps = {
  id: string;
  bordered?: boolean;
  className?: string;
  children: ReactNode;
};

/** Page section with consistent sticky-header anchor offset and hairline divider. */
export function Section({
  id,
  bordered = true,
  className = "",
  children,
}: SectionProps) {
  return (
    <section
      id={id}
      className={`flex scroll-mt-24 flex-col ${
        bordered ? "border-t border-border-subtle pt-12 sm:pt-16" : ""
      } ${className}`}
    >
      {children}
    </section>
  );
}
