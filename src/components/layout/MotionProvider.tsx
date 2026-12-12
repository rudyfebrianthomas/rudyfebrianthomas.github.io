"use client";

import { MotionConfig } from "motion/react";
import type { ReactNode } from "react";
import { EASE_UI } from "@/lib/motion";

export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <MotionConfig
      reducedMotion="user"
      transition={{ duration: 0.45, ease: EASE_UI }}
    >
      {children}
    </MotionConfig>
  );
}
