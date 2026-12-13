import { describe, expect, it } from "vitest";
import {
  education,
  experience,
  navLinks,
  personalProjects,
  profile,
  socialLinks,
  techFilters,
  techItems,
} from "@/lib/data";
import { professionalProjects } from "@/lib/data";

describe("portfolio data integrity", () => {
  it("defines valid profile and unique social/nav links", () => {
    expect(profile.email).toContain("@");
    expect(profile.resumeUrl).toMatch(/^https:\/\//);

    const socialHrefs = socialLinks.map((link) => link.href);
    expect(new Set(socialHrefs).size).toBe(socialLinks.length);

    const navHrefs = navLinks.map((link) => link.href);
    expect(navHrefs.every((href) => href.startsWith("#"))).toBe(true);
    expect(new Set(navHrefs).size).toBe(navLinks.length);
  });

  it("keeps experience and education highlights and tags populated", () => {
    expect(experience.highlights.length).toBeGreaterThan(0);
    expect(experience.tags.length).toBeGreaterThan(0);
    expect(education.tags.length).toBeGreaterThan(0);
  });

  it("assigns unique abbreviations and valid categories to every tech item", () => {
    const validCategories = new Set(techFilters.map((f) => f.id));
    const abbrs = techItems.map((item) => item.abbr);

    expect(new Set(abbrs).size).toBe(techItems.length);
    for (const item of techItems) {
      expect(validCategories.has(item.category)).toBe(true);
      expect(item.detail.length).toBeGreaterThan(10);
    }
  });

  it("assigns unique IDs, images, and non-empty stacks across all projects", () => {
    const allProjects = [...professionalProjects, ...personalProjects];
    const ids = allProjects.map((project) => project.id);

    expect(new Set(ids).size).toBe(allProjects.length);
    for (const project of allProjects) {
      expect(project.image).toBeTruthy();
      expect(project.imageAlt).toBeTruthy();
      expect(project.stack.length).toBeGreaterThan(0);
    }
  });
});
