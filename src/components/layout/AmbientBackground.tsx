"use client";

import { useEffect, useRef } from "react";

type RidgePalette = {
  peak: string;
  mid: string;
  fade: string;
  fillTop: string;
  fillBottom: string;
};

const DARK_PALETTE: RidgePalette = {
  peak: "rgba(251, 160, 44, 0.56)",
  mid: "rgba(249, 138, 16, 0.26)",
  fade: "rgba(249, 138, 16, 0)",
  fillTop: "rgba(249, 138, 16, 0.14)",
  fillBottom: "rgba(249, 138, 16, 0)",
};

const LIGHT_PALETTE: RidgePalette = {
  peak: "rgba(194, 88, 0, 0.52)",
  mid: "rgba(217, 107, 6, 0.24)",
  fade: "rgba(217, 107, 6, 0)",
  fillTop: "rgba(217, 107, 6, 0.15)",
  fillBottom: "rgba(217, 107, 6, 0)",
};

const RIDGE_LAYERS = 4;

/** Ambient canvas with centered amber-orange layered ridge horizon waves. */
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
      const centerY = height * 0.52;
      const baseAmp = Math.min(Math.max(height * 0.032, 18), 34);
      const ridgeDrop = Math.min(Math.max(height * 0.22, 120), 210);
      const layerGap = Math.min(Math.max(height * 0.025, 14), 24);
      const step = Math.max(10, Math.round(width / 100));

      ctx.clearRect(0, 0, width, height);

      const lineGrad = ctx.createLinearGradient(0, 0, width, 0);
      lineGrad.addColorStop(0, palette.fade);
      lineGrad.addColorStop(0.15, palette.mid);
      lineGrad.addColorStop(0.5, palette.peak);
      lineGrad.addColorStop(0.85, palette.mid);
      lineGrad.addColorStop(1, palette.fade);

      for (let l = 0; l < RIDGE_LAYERS; l++) {
        const offsetY = (l - 1.5) * layerGap;
        const amp = baseAmp + l * 6;
        const speed = (l % 2 === 0 ? 1 : -1) * (0.32 + l * 0.07);
        const fillStart = centerY + offsetY - amp;
        const fillEnd = centerY + offsetY + ridgeDrop;

        const fillGrad = ctx.createLinearGradient(0, fillStart, 0, fillEnd);
        fillGrad.addColorStop(0, palette.fillTop);
        fillGrad.addColorStop(1, palette.fillBottom);

        ctx.beginPath();
        for (let x = 0; x <= width + step; x += step) {
          const y =
            centerY +
            offsetY +
            Math.sin(x * 0.0036 + t * speed + l * 1.4) * amp +
            Math.cos(x * 0.0018 - t * 0.24 + l) * (amp * 0.42);
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }

        ctx.strokeStyle = lineGrad;
        ctx.globalAlpha = 0.85 - l * 0.16;
        ctx.lineWidth = l === 0 ? 1.8 : 1.2;
        ctx.stroke();

        ctx.lineTo(width + step, fillEnd);
        ctx.lineTo(0, fillEnd);
        ctx.closePath();
        ctx.fillStyle = fillGrad;
        ctx.globalAlpha = 0.65 - l * 0.1;
        ctx.fill();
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
