"use client";

import { useEffect, useRef } from "react";

type WavePalette = {
  fillStrong: string;
  fillMid: string;
  fillSoft: string;
  strokePrimary: string;
  strokeSecondary: string;
  strokeGlow: string;
  particle: string;
};

const DARK_PALETTE: WavePalette = {
  fillStrong: "rgba(249, 138, 16, 0.16)",
  fillMid: "rgba(251, 160, 44, 0.08)",
  fillSoft: "rgba(234, 88, 12, 0.02)",
  strokePrimary: "rgba(251, 160, 44, 0.55)",
  strokeSecondary: "rgba(249, 138, 16, 0.36)",
  strokeGlow: "rgba(249, 138, 16, 0.14)",
  particle: "rgba(251, 178, 72, 0.38)",
};

const LIGHT_PALETTE: WavePalette = {
  fillStrong: "rgba(14, 165, 233, 0.18)",
  fillMid: "rgba(2, 132, 199, 0.09)",
  fillSoft: "rgba(14, 165, 233, 0.02)",
  strokePrimary: "rgba(2, 132, 199, 0.56)",
  strokeSecondary: "rgba(14, 165, 233, 0.38)",
  strokeGlow: "rgba(14, 165, 233, 0.14)",
  particle: "rgba(2, 132, 199, 0.36)",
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
  primaryStroke: boolean;
};

const RIBBONS: readonly RibbonConfig[] = [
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
const MOTES = Array.from({ length: 14 }, (_, i) => ({
  xFrac: ((i * 73 + 19) % 100) / 100,
  yOffset: (((i * 41) % 100) / 100 - 0.5) * 0.36,
  speed: 0.012 + (i % 5) * 0.004,
  driftPhase: i * 1.37,
  radius: 1.1 + (i % 3) * 0.55,
}));

function sampleRibbonY(
  x: number,
  t: number,
  centerY: number,
  amp: number,
  thicknessAmp: number,
  r: RibbonConfig,
  isBottom: boolean,
) {
  const wave1 = Math.sin(x * r.freqA + t * r.speedA + r.phase);
  const wave2 = Math.sin(x * r.freqB + t * r.speedB + r.phase * 1.4) * 0.55;
  if (!isBottom) {
    return centerY + (wave1 + wave2) * amp;
  }
  const twist = Math.cos(
    x * (r.freqA * 0.85) - t * (r.speedA * 0.8) + r.phase,
  );
  const spread = (wave1 * 0.72 + twist * 0.85) * amp;
  return (
    centerY +
    spread +
    Math.sin(x * 0.0016 + t * 0.25 + r.phase) * thicknessAmp
  );
}

/** Ambient canvas with centered PS3/PSP XMB-inspired amber-orange silk wave. */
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
      if (!ctx) return;
      const t = reduceMotion ? 12 : (now - startTime) * 0.001;
      const palette = isDark ? DARK_PALETTE : LIGHT_PALETTE;
      const centerY = height * 0.5;
      const step = Math.max(10, Math.round(width / 96));

      ctx.clearRect(0, 0, width, height);

      for (const ribbon of RIBBONS) {
        const amp = Math.min(Math.max(height * ribbon.ampFactor, 52), 132);
        const thicknessAmp = height * ribbon.thicknessFactor;

        const grad = ctx.createLinearGradient(
          0,
          centerY - amp * 2.1,
          0,
          centerY + amp * 2.1,
        );
        grad.addColorStop(0, palette.fillSoft);
        grad.addColorStop(0.3, palette.fillMid);
        grad.addColorStop(0.5, palette.fillStrong);
        grad.addColorStop(0.7, palette.fillMid);
        grad.addColorStop(1, palette.fillSoft);

        // Filled twisting silk body between top and bottom harmonic curves.
        ctx.beginPath();
        for (let x = -step; x <= width + step; x += step) {
          const y = sampleRibbonY(x, t, centerY, amp, thicknessAmp, ribbon, false);
          if (x === -step) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        for (let x = width + step; x >= -step; x -= step) {
          const y = sampleRibbonY(x, t, centerY, amp, thicknessAmp, ribbon, true);
          ctx.lineTo(x, y);
        }
        ctx.closePath();
        ctx.fillStyle = grad;
        ctx.fill();

        // Soft outer halo stroke along the upper crest (cheaper than shadowBlur).
        ctx.beginPath();
        for (let x = -step; x <= width + step; x += step) {
          const y = sampleRibbonY(x, t, centerY, amp, thicknessAmp, ribbon, false);
          if (x === -step) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = palette.strokeGlow;
        ctx.lineWidth = ribbon.strokeWidth * 3.5;
        ctx.stroke();

        // Crisp glowing silk crest edge.
        ctx.strokeStyle = ribbon.primaryStroke
          ? palette.strokePrimary
          : palette.strokeSecondary;
        ctx.lineWidth = ribbon.strokeWidth;
        ctx.stroke();
      }

      // Faint floating XMB dust motes in the center ribbon zone.
      ctx.fillStyle = palette.particle;
      for (const mote of MOTES) {
        const mx = ((mote.xFrac + t * mote.speed) % 1) * (width + 40) - 20;
        const my =
          centerY +
          mote.yOffset * height +
          Math.sin(t * 0.7 + mote.driftPhase) * 14;
        ctx.beginPath();
        ctx.arc(mx, my, mote.radius, 0, Math.PI * 2);
        ctx.fill();
      }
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
