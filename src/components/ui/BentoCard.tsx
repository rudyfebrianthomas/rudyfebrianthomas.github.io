import type { ReactNode } from "react";

type BentoCardProps = {
  as?: "div" | "article" | "li";
  className?: string;
  children: ReactNode;
};

/** Clean monochrome Bento container with subtle border and elevation. */
export function BentoCard({
  as: Component = "div",
  className = "",
  children,
}: BentoCardProps) {
  return (
    <Component className={`bento-card overflow-hidden ${className}`}>
      {children}
    </Component>
  );
}
