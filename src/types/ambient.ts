export type WavePalette = {
  fillStrong: string;
  fillMid: string;
  fillSoft: string;
  strokePrimary: string;
  strokeSecondary: string;
  strokeGlow: string;
  particle: string;
};

export type RibbonConfig = {
  freqA: number;
  freqB: number;
  speedA: number;
  speedB: number;
  ampFactor: number;
  phase: number;
  thicknessFactor: number;
  strokeWidth: number;
  primaryStroke: boolean;
};

export type EmberMote = {
  xFrac: number;
  yOffset: number;
  speed: number;
  driftPhase: number;
  radius: number;
};
