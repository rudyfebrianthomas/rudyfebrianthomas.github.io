import { act, renderHook } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { useLocale } from "@/hooks/useLocale";

describe("useLocale", () => {
  it("reads initial locale from localStorage and persists updates", () => {
    localStorage.setItem("locale", "id");
    const { result } = renderHook(() => useLocale());

    expect(result.current[0]).toBe("id");

    act(() => {
      result.current[1]("en");
    });

    expect(result.current[0]).toBe("en");
    expect(localStorage.getItem("locale")).toBe("en");
    expect(document.documentElement.lang).toBe("en");
  });

  it("syncs across hooks when storage event fires and ignores non-id values", () => {
    const { result } = renderHook(() => useLocale());
    expect(result.current[0]).toBe("en");

    act(() => {
      localStorage.setItem("locale", "id");
      window.dispatchEvent(new StorageEvent("storage", { key: "locale" }));
    });
    expect(result.current[0]).toBe("id");

    act(() => {
      localStorage.setItem("locale", "fr");
      window.dispatchEvent(new StorageEvent("storage", { key: "locale" }));
    });
    expect(result.current[0]).toBe("en");
  });

  it("falls back safely to English when localStorage throws on read or write", () => {
    vi.spyOn(Storage.prototype, "getItem").mockImplementation(() => {
      throw new Error("storage blocked");
    });
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new Error("storage blocked");
    });

    const { result } = renderHook(() => useLocale());
    expect(result.current[0]).toBe("en");

    act(() => {
      result.current[1]("id");
    });
    expect(document.documentElement.lang).toBe("id");
  });
});
