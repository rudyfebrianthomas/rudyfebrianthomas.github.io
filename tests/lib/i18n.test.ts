import { describe, expect, it } from "vitest";
import { personalProjects, professionalProjects, techItems } from "@/lib/data";
import { getPortfolioContent } from "@/lib/i18n";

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
