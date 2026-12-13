import { describe, expect, it, vi } from "vitest";
import { drawAmbientWave } from "@/lib/ambient-wave";

function createMockContext() {
  const addColorStop = vi.fn();
  const ctx = {
    clearRect: vi.fn(),
    createLinearGradient: vi.fn(() => ({ addColorStop })),
    beginPath: vi.fn(),
    moveTo: vi.fn(),
    lineTo: vi.fn(),
    closePath: vi.fn(),
    fill: vi.fn(),
    stroke: vi.fn(),
    arc: vi.fn(),
    fillStyle: "",
    strokeStyle: "",
    lineWidth: 0,
  } as unknown as CanvasRenderingContext2D;

  return { ctx, addColorStop };
}

describe("drawAmbientWave", () => {
  it("returns early without drawing when dimensions are zero", () => {
    const { ctx } = createMockContext();

    drawAmbientWave(ctx, 0, 800, 1, true);
    drawAmbientWave(ctx, 1200, 0, 1, false);

    expect(ctx.clearRect).not.toHaveBeenCalled();
  });

  it("clears canvas and draws ribbons and 14 ember motes in dark and light themes", () => {
    const { ctx, addColorStop } = createMockContext();

    drawAmbientWave(ctx, 1280, 720, 4.5, true);

    expect(ctx.clearRect).toHaveBeenCalledWith(0, 0, 1280, 720);
    expect(ctx.createLinearGradient).toHaveBeenCalledTimes(3);
    expect(addColorStop).toHaveBeenCalledTimes(15);
    expect(ctx.stroke).toHaveBeenCalledTimes(6);
    expect(ctx.arc).toHaveBeenCalledTimes(14);
    // 3 ribbon fills + 14 mote fills
    expect(ctx.fill).toHaveBeenCalledTimes(17);

    const light = createMockContext();
    drawAmbientWave(light.ctx, 1280, 720, 4.5, false);
    expect(light.ctx.fillStyle).toContain("rgba(190, 18, 60");
  });
});
