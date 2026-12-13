import type { EmberMote, RibbonConfig, WavePalette } from "@/types/ambient";

export const DARK_PALETTE: WavePalette = {
  fillStrong: "rgba(249, 138, 16, 0.16)",
  fillMid: "rgba(251, 160, 44, 0.08)",
  fillSoft: "rgba(234, 88, 12, 0.02)",
  strokePrimary: "rgba(251, 160, 44, 0.55)",
  strokeSecondary: "rgba(249, 138, 16, 0.36)",
  strokeGlow: "rgba(249, 138, 16, 0.14)",
  particle: "rgba(251, 178, 72, 0.38)",
};

export const LIGHT_PALETTE: WavePalette = {
  fillStrong: "rgba(225, 29, 72, 0.15)",
  fillMid: "rgba(190, 18, 60, 0.08)",
  fillSoft: "rgba(225, 29, 72, 0.02)",
  strokePrimary: "rgba(190, 18, 60, 0.52)",
  strokeSecondary: "rgba(225, 29, 72, 0.34)",
  strokeGlow: "rgba(225, 29, 72, 0.13)",
  particle: "rgba(190, 18, 60, 0.34)",
};

export const RIBBONS: readonly RibbonConfig[] = [
  {
    freqA: 0.0022,
    freqB: 0.0041,
    speedA: 0.42,
    speedB: -0.28,
    ampFactor: 0.105,
    phase: 0,
    thicknessFactor: 0.085,
    strokeWidth: 1.85,
    primaryStroke: true,
  },
  {
    freqA: 0.0018,
    freqB: 0.0034,
    speedA: -0.34,
    speedB: 0.24,
    ampFactor: 0.09,
    phase: 2.1,
    thicknessFactor: 0.064,
    strokeWidth: 1.45,
    primaryStroke: false,
  },
  {
    freqA: 0.0028,
    freqB: 0.0014,
    speedA: 0.31,
    speedB: 0.19,
    ampFactor: 0.072,
    phase: 4.2,
    thicknessFactor: 0.04,
    strokeWidth: 1.15,
    primaryStroke: false,
  },
];

// Deterministic ember motes around the vertical center band (no Math.random SSR mismatch).
export const MOTES: readonly EmberMote[] = Array.from(
  { length: 14 },
  (_, i) => ({
    xFrac: ((i * 73 + 19) % 100) / 100,
    yOffset: (((i * 41) % 100) / 100 - 0.5) * 0.36,
    speed: 0.012 + (i % 5) * 0.004,
    driftPhase: i * 1.37,
    radius: 1.1 + (i % 3) * 0.55,
  }),
);
