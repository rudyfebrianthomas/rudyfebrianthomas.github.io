import type { BentoCardProps } from "@/types/ui";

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
