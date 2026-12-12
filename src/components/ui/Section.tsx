"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";

type SectionProps = {
  id: string;
  immediate?: boolean;
  className?: string;
  children: ReactNode;
};

const SECTION_EASE = [0.23, 1, 0.32, 1] as const;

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
        transition={{ duration: 0.45, ease: SECTION_EASE }}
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
      viewport={{ once: true, margin: "0px 0px -80px 0px" }}
      transition={{ duration: 0.48, ease: SECTION_EASE }}
      className={`flex scroll-mt-24 flex-col ${className}`}
    >
      {children}
    </motion.section>
  );
}
