import { describe, expect, it } from "vitest";
import { EASE_UI, MODAL_SPRING, NAV_SPRING, VIEWPORT_ONCE } from "@/lib/motion";

describe("motion presets", () => {
  it("exports valid cubic-bezier, spring, and once-viewport definitions", () => {
    expect(EASE_UI).toHaveLength(4);
    expect(NAV_SPRING.type).toBe("spring");
    expect(MODAL_SPRING.type).toBe("spring");
    expect(VIEWPORT_ONCE.once).toBe(true);
  });
});
