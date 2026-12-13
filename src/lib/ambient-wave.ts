import {
  DARK_PALETTE,
  LIGHT_PALETTE,
  MOTES,
  RIBBONS,
} from "@/constants/ambient-wave";
import type { RibbonConfig } from "@/types/ambient";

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

function traceRibbonTop(
  ctx: CanvasRenderingContext2D,
  width: number,
  step: number,
  t: number,
  centerY: number,
  amp: number,
  thicknessAmp: number,
  ribbon: RibbonConfig,
) {
  ctx.beginPath();
  for (let x = -step; x <= width + step; x += step) {
    const y = sampleRibbonY(x, t, centerY, amp, thicknessAmp, ribbon, false);
    if (x === -step) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
}

/** Renders a single frame of the centered silk wave ribbons and motes. */
export function drawAmbientWave(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  t: number,
  isDark: boolean,
) {
  if (!width || !height) return;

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

    traceRibbonTop(ctx, width, step, t, centerY, amp, thicknessAmp, ribbon);
    for (let x = width + step; x >= -step; x -= step) {
      ctx.lineTo(
        x,
        sampleRibbonY(x, t, centerY, amp, thicknessAmp, ribbon, true),
      );
    }
    ctx.closePath();
    ctx.fillStyle = grad;
    ctx.fill();

    traceRibbonTop(ctx, width, step, t, centerY, amp, thicknessAmp, ribbon);
    ctx.strokeStyle = palette.strokeGlow;
    ctx.lineWidth = ribbon.strokeWidth * 3.5;
    ctx.stroke();

    ctx.strokeStyle = ribbon.primaryStroke
      ? palette.strokePrimary
      : palette.strokeSecondary;
    ctx.lineWidth = ribbon.strokeWidth;
    ctx.stroke();
  }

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
