import { act, renderHook } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { useActiveSection } from "@/hooks/useActiveSection";

describe("useActiveSection", () => {
  const originalIntersectionObserver = globalThis.IntersectionObserver;

  afterEach(() => {
    document.body.innerHTML = "";
    globalThis.IntersectionObserver = originalIntersectionObserver;
  });

  it("defaults to the first section ID when no matching DOM elements exist", () => {
    const { result } = renderHook(() =>
      useActiveSection(["profile", "experience"]),
    );
    expect(result.current).toBe("profile");
  });

  it("observes mounted sections, picks the topmost intersecting one, and disconnects on unmount", () => {
    const profileEl = document.createElement("section");
    profileEl.id = "profile";
    const expEl = document.createElement("section");
    expEl.id = "experience";
    const projectsEl = document.createElement("section");
    projectsEl.id = "projects";
    document.body.append(profileEl, expEl, projectsEl);

    const observe = vi.fn();
    const disconnect = vi.fn();
    let triggerCallback: IntersectionObserverCallback | null = null;

    class SpyIntersectionObserver implements IntersectionObserver {
      readonly root = null;
      readonly rootMargin = "";
      readonly thresholds: readonly number[] = [];

      constructor(cb: IntersectionObserverCallback) {
        triggerCallback = cb;
      }

      observe = observe;
      unobserve = vi.fn();
      disconnect = disconnect;
      takeRecords = () => [];
    }

    globalThis.IntersectionObserver = SpyIntersectionObserver;

    const sectionIds = ["profile", "experience", "projects"] as const;
    const { result, unmount } = renderHook(() => useActiveSection(sectionIds));

    expect(observe).toHaveBeenCalledTimes(3);
    expect(result.current).toBe("profile");

    act(() => {
      triggerCallback?.(
        [
          {
            isIntersecting: true,
            target: projectsEl,
            boundingClientRect: { top: 400 } as DOMRectReadOnly,
          } as unknown as IntersectionObserverEntry,
          {
            isIntersecting: true,
            target: expEl,
            boundingClientRect: { top: 120 } as DOMRectReadOnly,
          } as unknown as IntersectionObserverEntry,
          {
            isIntersecting: false,
            target: profileEl,
            boundingClientRect: { top: -300 } as DOMRectReadOnly,
          } as unknown as IntersectionObserverEntry,
        ],
        {} as IntersectionObserver,
      );
    });

    expect(result.current).toBe("experience");

    unmount();
    expect(disconnect).toHaveBeenCalledTimes(1);
  });
});
