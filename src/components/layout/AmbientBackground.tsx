"use client";

import { useRef } from "react";
import { useAmbientWaveCanvas } from "@/hooks/useAmbientWaveCanvas";

/** Ambient canvas with centered PS3/PSP XMB-inspired amber silk wave. */
export function AmbientBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useAmbientWaveCanvas(canvasRef);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-background"
    >
      <div className="absolute inset-x-0 top-0 h-96 bg-[radial-gradient(ellipse_65%_50%_at_50%_-15%,var(--primary-soft),transparent_70%)]" />
      <canvas ref={canvasRef} className="absolute inset-0 size-full" />
    </div>
  );
}
