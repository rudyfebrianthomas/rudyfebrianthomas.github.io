import { act, renderHook } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { useTheme } from "@/hooks/useTheme";

describe("useTheme", () => {
  it("reflects html.dark class, toggles theme, and persists to localStorage", async () => {
    document.documentElement.classList.add("dark");
    const { result } = renderHook(() => useTheme());

    expect(result.current[0]).toBe(true);

    await act(async () => {
      result.current[1]();
      await Promise.resolve();
    });

    expect(result.current[0]).toBe(false);
    expect(document.documentElement.classList.contains("dark")).toBe(false);
    expect(localStorage.getItem("theme")).toBe("light");

    await act(async () => {
      result.current[1]();
      await Promise.resolve();
    });

    expect(result.current[0]).toBe(true);
    expect(localStorage.getItem("theme")).toBe("dark");
  });

  it("ignores localStorage errors during toggle", () => {
    document.documentElement.classList.add("dark");
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new Error("storage blocked");
    });

    const { result } = renderHook(() => useTheme());
    act(() => {
      result.current[1]();
    });

    expect(document.documentElement.classList.contains("dark")).toBe(false);
  });
});
