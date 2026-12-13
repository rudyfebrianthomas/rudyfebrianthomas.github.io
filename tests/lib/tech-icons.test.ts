import { describe, expect, it } from "vitest";
import { techItems } from "@/lib/data";
import { TECH_ICON_MAP } from "@/lib/tech-icons";

describe("TECH_ICON_MAP", () => {
  it("provides a valid SVG path and color class for every tech item", () => {
    for (const item of techItems) {
      const entry = TECH_ICON_MAP[item.abbr];
      expect(entry.path.length).toBeGreaterThan(10);
      expect(entry.colorClass).toBeTruthy();
    }
  });
});
