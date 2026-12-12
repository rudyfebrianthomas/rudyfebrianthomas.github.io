"use client";

import { useEffect, useRef } from "react";

type WavePalette = {
  glowPeak: string;
  glowSoft: string;
  strandPeak: string;
  strandMid: string;
  strandFade: string;
};

const DARK_PALETTE: WavePalette = {
  glowPeak: "rgba(249, 138, 16, 0.08)",
  glowSoft: "rgba(249, 138, 16, 0)",
  strandPeak: "rgba(251, 160, 44, 0.52)",
  strandMid: "rgba(249, 138, 16, 0.24)",
  strandFade: "rgba(249, 138, 16, 0)",
};

const LIGHT_PALETTE: WavePalette = {
  glowPeak: "rgba(217, 107, 6, 0.09)",
  glowSoft: "rgba(217, 107, 6, 0)",
  strandPeak: "rgba(194, 88, 0, 0.48)",
  strandMid: "rgba(217, 107, 6, 0.22)",
  strandFade: "rgba(217, 107, 6, 0)",
};

const STRAND_COUNT = 7;

/** Ambient canvas with centered harmonic amber-orange contour wave strands. */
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
      const t = reduceMotion ? 10 : (now - startTime) * 0.001;
      const palette = isDark ? DARK_PALETTE : LIGHT_PALETTE;
      const centerY = height * 0.5;
      const ampPrimary = Math.min(Math.max(height * 0.065, 32), 76);
      const ampSecondary = ampPrimary * 0.36;
      const spread = ampPrimary * 0.62;
      const step = Math.max(10, Math.round(width / 110));

      ctx.clearRect(0, 0, width, height);

      // Soft horizontal ambient warmth behind the center wave band.
      const bandGrad = ctx.createLinearGradient(
        0,
        centerY - ampPrimary * 2,
        0,
        centerY + ampPrimary * 2,
      );
      bandGrad.addColorStop(0, palette.glowSoft);
      bandGrad.addColorStop(0.5, palette.glowPeak);
      bandGrad.addColorStop(1, palette.glowSoft);
      ctx.fillStyle = bandGrad;
      ctx.fillRect(0, centerY - ampPrimary * 2, width, ampPrimary * 4);

      // Taper strand visibility gently at left and right viewport edges.
      const lineGrad = ctx.createLinearGradient(0, 0, width, 0);
      lineGrad.addColorStop(0, palette.strandFade);
      lineGrad.addColorStop(0.16, palette.strandMid);
      lineGrad.addColorStop(0.5, palette.strandPeak);
      lineGrad.addColorStop(0.84, palette.strandMid);
      lineGrad.addColorStop(1, palette.strandFade);
      ctx.strokeStyle = lineGrad;

      const midIndex = (STRAND_COUNT - 1) / 2;

      for (let i = 0; i < STRAND_COUNT; i++) {
        const norm = (i - midIndex) / midIndex;
        const absNorm = Math.abs(norm);

        ctx.globalAlpha = 1 - absNorm * 0.65;
        ctx.lineWidth = i === midIndex ? 1.75 : 1.2 - absNorm * 0.3;
        ctx.beginPath();

        for (let x = 0; x <= width + step; x += step) {
          const swell = 0.78 + 0.22 * Math.cos(x * 0.0011 - t * 0.32);
          const y =
            centerY +
            norm * spread * Math.cos(x * 0.0014 + t * 0.22) +
            Math.sin(x * 0.0024 + t * 0.48 + norm * 0.55) * ampPrimary * swell +
            Math.sin(x * 0.0046 - t * 0.34 + norm * 0.95) * ampSecondary;

          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }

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
