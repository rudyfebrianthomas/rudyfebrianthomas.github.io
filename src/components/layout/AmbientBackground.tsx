"use client";

import { useEffect, useRef } from "react";

type WavePalette = {
  fillStrong: string;
  fillMid: string;
  fillFade: string;
  strokePeak: string;
  strokeMid: string;
  strokeFade: string;
  strokeGlow: string;
};

const DARK_PALETTE: WavePalette = {
  fillStrong: "rgba(249, 138, 16, 0.14)",
  fillMid: "rgba(251, 160, 44, 0.06)",
  fillFade: "rgba(234, 88, 12, 0)",
  strokePeak: "rgba(251, 160, 44, 0.56)",
  strokeMid: "rgba(249, 138, 16, 0.28)",
  strokeFade: "rgba(249, 138, 16, 0)",
  strokeGlow: "rgba(249, 138, 16, 0.12)",
};

const LIGHT_PALETTE: WavePalette = {
  fillStrong: "rgba(217, 107, 6, 0.16)",
  fillMid: "rgba(194, 88, 0, 0.07)",
  fillFade: "rgba(217, 107, 6, 0)",
  strokePeak: "rgba(194, 88, 0, 0.5)",
  strokeMid: "rgba(217, 107, 6, 0.25)",
  strokeFade: "rgba(217, 107, 6, 0)",
  strokeGlow: "rgba(217, 107, 6, 0.11)",
};

type RibbonConfig = {
  freqA: number;
  freqB: number;
  speedA: number;
  speedB: number;
  ampFactor: number;
  phase: number;
  thicknessFactor: number;
  strokeWidth: number;
  tilt: number;
  alpha: number;
};

const RIBBONS: readonly RibbonConfig[] = [
  {
    freqA: 0.0021,
    freqB: 0.0039,
    speedA: 0.4,
    speedB: -0.26,
    ampFactor: 0.072,
    phase: 0.4,
    thicknessFactor: 0.058,
    strokeWidth: 1.6,
    tilt: -0.14,
    alpha: 1,
  },
  {
    freqA: 0.0017,
    freqB: 0.0032,
    speedA: -0.32,
    speedB: 0.22,
    ampFactor: 0.062,
    phase: 2.35,
    thicknessFactor: 0.044,
    strokeWidth: 1.25,
    tilt: 0.08,
    alpha: 0.78,
  },
  {
    freqA: 0.0027,
    freqB: 0.0015,
    speedA: 0.29,
    speedB: 0.18,
    ampFactor: 0.048,
    phase: 4.1,
    thicknessFactor: 0.024,
    strokeWidth: 1,
    tilt: -0.05,
    alpha: 0.56,
  },
];

function sampleRibbonY(
  x: number,
  width: number,
  height: number,
  t: number,
  centerY: number,
  amp: number,
  thicknessAmp: number,
  r: RibbonConfig,
  isBottom: boolean,
) {
  const baseline = centerY + (x / width - 0.5) * height * r.tilt;
  const wave1 = Math.sin(x * r.freqA + t * r.speedA + r.phase);
  const wave2 = Math.sin(x * r.freqB + t * r.speedB + r.phase * 1.35) * 0.52;
  if (!isBottom) {
    return baseline + (wave1 + wave2) * amp;
  }
  const twist = Math.cos(
    x * (r.freqA * 0.85) - t * (r.speedA * 0.78) + r.phase,
  );
  const spread = (wave1 * 0.7 + twist * 0.85) * amp;
  return (
    baseline +
    spread +
    Math.sin(x * 0.0016 + t * 0.24 + r.phase) * thicknessAmp
  );
}

/** Ambient canvas with diagonal amber-orange dual-edge silk wave ribbons. */
export function AmbientBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let isDark = document.documentElement.classList.contains("dark");
    let reduceMotion = motionQuery.matches;
    let rafId = 0;
    let width = 0;
    let height = 0;
    const startTime = performance.now();

    function resize() {
      if (!canvas || !ctx) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function drawFrame(now: number) {
      if (!ctx || !width || !height) return;
      const t = reduceMotion ? 12 : (now - startTime) * 0.001;
      const palette = isDark ? DARK_PALETTE : LIGHT_PALETTE;
      const centerY = height * 0.5;
      const step = Math.max(10, Math.round(width / 96));

      ctx.clearRect(0, 0, width, height);

      const edgeStroke = ctx.createLinearGradient(0, 0, width, 0);
      edgeStroke.addColorStop(0, palette.strokeFade);
      edgeStroke.addColorStop(0.14, palette.strokeMid);
      edgeStroke.addColorStop(0.5, palette.strokePeak);
      edgeStroke.addColorStop(0.86, palette.strokeMid);
      edgeStroke.addColorStop(1, palette.strokeFade);

      for (const ribbon of RIBBONS) {
        const amp = Math.min(Math.max(height * ribbon.ampFactor, 34), 84);
        const thicknessAmp = height * ribbon.thicknessFactor;

        const fillGrad = ctx.createLinearGradient(
          0,
          centerY - amp * 2.2,
          0,
          centerY + amp * 2.2,
        );
        fillGrad.addColorStop(0, palette.fillFade);
        fillGrad.addColorStop(0.32, palette.fillMid);
        fillGrad.addColorStop(0.5, palette.fillStrong);
        fillGrad.addColorStop(0.68, palette.fillMid);
        fillGrad.addColorStop(1, palette.fillFade);

        ctx.globalAlpha = ribbon.alpha;

        // Filled twisting silk body between top and bottom harmonic curves.
        ctx.beginPath();
        for (let x = -step; x <= width + step; x += step) {
          const y = sampleRibbonY(
            x,
            width,
            height,
            t,
            centerY,
            amp,
            thicknessAmp,
            ribbon,
            false,
          );
          if (x === -step) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        for (let x = width + step; x >= -step; x -= step) {
          const y = sampleRibbonY(
            x,
            width,
            height,
            t,
            centerY,
            amp,
            thicknessAmp,
            ribbon,
            true,
          );
          ctx.lineTo(x, y);
        }
        ctx.closePath();
        ctx.fillStyle = fillGrad;
        ctx.fill();

        // Subtle secondary lower edge for folded-ribbon depth.
        ctx.beginPath();
        for (let x = -step; x <= width + step; x += step) {
          const y = sampleRibbonY(
            x,
            width,
            height,
            t,
            centerY,
            amp,
            thicknessAmp,
            ribbon,
            true,
          );
          if (x === -step) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = edgeStroke;
        ctx.globalAlpha = ribbon.alpha * 0.45;
        ctx.lineWidth = Math.max(0.8, ribbon.strokeWidth * 0.72);
        ctx.stroke();

        // Soft outer halo + crisp luminous upper crest edge.
        ctx.beginPath();
        for (let x = -step; x <= width + step; x += step) {
          const y = sampleRibbonY(
            x,
            width,
            height,
            t,
            centerY,
            amp,
            thicknessAmp,
            ribbon,
            false,
          );
          if (x === -step) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.globalAlpha = ribbon.alpha;
        ctx.strokeStyle = palette.strokeGlow;
        ctx.lineWidth = ribbon.strokeWidth * 3.5;
        ctx.stroke();

        ctx.strokeStyle = edgeStroke;
        ctx.lineWidth = ribbon.strokeWidth;
        ctx.stroke();
      }

      ctx.globalAlpha = 1;
    }

    function stopLoop() {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    }

    function tick(now: number) {
      drawFrame(now);
      if (!reduceMotion && !document.hidden) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    }

    function startLoop() {
      stopLoop();
      if (reduceMotion) {
        drawFrame(performance.now());
        return;
      }
      if (!document.hidden) {
        rafId = requestAnimationFrame(tick);
      }
    }

    const themeObserver = new MutationObserver(() => {
      const nextDark = document.documentElement.classList.contains("dark");
      if (nextDark !== isDark) {
        isDark = nextDark;
        if (reduceMotion || document.hidden) drawFrame(performance.now());
      }
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    const onMotionChange = (e: MediaQueryListEvent) => {
      reduceMotion = e.matches;
      startLoop();
    };
    const onVisibilityChange = () => {
      if (document.hidden) stopLoop();
      else startLoop();
    };
    const onResize = () => {
      resize();
      if (reduceMotion || document.hidden) drawFrame(performance.now());
    };

    resize();
    startLoop();

    motionQuery.addEventListener("change", onMotionChange);
    document.addEventListener("visibilitychange", onVisibilityChange);
    window.addEventListener("resize", onResize);

    return () => {
      stopLoop();
      themeObserver.disconnect();
      motionQuery.removeEventListener("change", onMotionChange);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      window.removeEventListener("resize", onResize);
    };
  }, []);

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
