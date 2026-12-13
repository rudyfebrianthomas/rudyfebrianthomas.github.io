import { act, render } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { AmbientBackground } from "@/components/layout/AmbientBackground";
import * as ambientWave from "@/lib/ambient-wave";

function createFake2dContext() {
  return {
    setTransform: vi.fn(),
  } as unknown as CanvasRenderingContext2D;
}

describe("AmbientBackground", () => {
  afterEach(() => {
    Object.defineProperty(document, "hidden", {
      configurable: true,
      value: false,
    });
  });

  it("mounts gracefully when 2D canvas context is unavailable", () => {
    vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(null);
    const { container } = render(<AmbientBackground />);
    expect(container.querySelector("canvas")).toBeInTheDocument();
  });

  it("draws ambient wave, responds to reduced-motion, theme, resize, and cleans up", async () => {
    const fakeCtx = createFake2dContext();
    vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(
      fakeCtx,
    );
    const drawSpy = vi
      .spyOn(ambientWave, "drawAmbientWave")
      .mockImplementation(() => {});

    let motionListener: ((e: MediaQueryListEvent) => void) | null = null;
    vi.spyOn(window, "matchMedia").mockImplementation((query: string) => ({
      matches: true,
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn((_event: string, cb: EventListenerOrEventListenerObject) => {
        motionListener = cb as (e: MediaQueryListEvent) => void;
      }),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    }));

    const rafSpy = vi
      .spyOn(window, "requestAnimationFrame")
      .mockImplementation(() => 42);
    const cancelSpy = vi
      .spyOn(window, "cancelAnimationFrame")
      .mockImplementation(() => {});

    const { unmount } = render(<AmbientBackground />);

    // Reduced motion renders a static frame immediately at t = 12
    expect(drawSpy).toHaveBeenCalledWith(
      fakeCtx,
      window.innerWidth,
      window.innerHeight,
      12,
      false,
    );

    // Resize triggers redraw in reduced-motion mode
    const beforeResizeCalls = drawSpy.mock.calls.length;
    window.dispatchEvent(new Event("resize"));
    expect(drawSpy.mock.calls.length).toBeGreaterThan(beforeResizeCalls);

    // Theme class mutation triggers redraw with isDark = true
    await act(async () => {
      document.documentElement.classList.add("dark");
      await Promise.resolve();
    });
    expect(drawSpy).toHaveBeenLastCalledWith(
      fakeCtx,
      window.innerWidth,
      window.innerHeight,
      12,
      true,
    );

    // Turning off reduced motion starts RAF loop; hiding tab cancels it
    act(() => {
      motionListener?.({ matches: false } as MediaQueryListEvent);
    });
    expect(rafSpy).toHaveBeenCalled();

    Object.defineProperty(document, "hidden", {
      configurable: true,
      value: true,
    });
    document.dispatchEvent(new Event("visibilitychange"));
    expect(cancelSpy).toHaveBeenCalledWith(42);

    unmount();
  });
});
