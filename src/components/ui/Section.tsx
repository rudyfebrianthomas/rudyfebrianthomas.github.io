"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";
import { EASE_UI, VIEWPORT_ONCE } from "@/lib/motion";

type SectionProps = {
  id: string;
  immediate?: boolean;
  className?: string;
  children: ReactNode;
};

/** Page section with sticky-header anchor offset and smooth entrance. */
export function Section({
  id,
  immediate = false,
  className = "",
  children,
}: SectionProps) {
  if (immediate) {
    return (
      <motion.section
        id={id}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: EASE_UI }}
        className={`flex scroll-mt-24 flex-col ${className}`}
      >
        {children}
      </motion.section>
    );
  }

  return (
    <motion.section
      id={id}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_ONCE}
      transition={{ duration: 0.48, ease: EASE_UI }}
      className={`flex scroll-mt-24 flex-col ${className}`}
    >
      {children}
    </motion.section>
  );
}
