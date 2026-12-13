import { act, renderHook } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { personalProjects, professionalProjects, techItems } from "@/lib/data";
import { getPortfolioContent, useLocale } from "@/lib/i18n";

describe("getPortfolioContent", () => {
  it("returns complete English and Indonesian translations for every tech item and project", () => {
    const en = getPortfolioContent("en");
    const id = getPortfolioContent("id");

    expect(en.techStackSection.items).toHaveLength(techItems.length);
    expect(id.techStackSection.items).toHaveLength(techItems.length);
    expect(en.projectsSection.professional).toHaveLength(
      professionalProjects.length,
    );
    expect(id.projectsSection.professional).toHaveLength(
      professionalProjects.length,
    );
    expect(en.projectsSection.personal).toHaveLength(personalProjects.length);
    expect(id.projectsSection.personal).toHaveLength(personalProjects.length);

    expect(en.projectsSection.heading).toBe("Projects");
    expect(id.projectsSection.heading).toBe("Proyek");

    for (const item of id.projectsSection.personal) {
      expect(item.description.length).toBeGreaterThan(20);
    }
  });
});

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
