"use client";

import type { PointerEvent, ReactNode } from "react";

type BentoCardProps = {
  as?: "div" | "article" | "li";
  className?: string;
  children: ReactNode;
};

/** Sculpted monochrome container with mouse-tracking radial sheen. */
export function BentoCard({
  as: Component = "div",
  className = "",
  children,
}: BentoCardProps) {
  function handlePointerMove(e: PointerEvent<HTMLElement>) {
    if (e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
  }

  return (
    <Component
      onPointerMove={handlePointerMove}
      className={`bento-card overflow-hidden ${className}`}
    >
      {children}
    </Component>
  );
}
