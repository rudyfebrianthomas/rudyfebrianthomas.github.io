import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("lenis", () => ({
  default: vi.fn(function MockLenis() {
    return {
      scrollTo: vi.fn(),
      destroy: vi.fn(),
    };
  }),
}));

import Home from "@/app/page";

describe("Home page", () => {
  it("renders banner, main landmark with all portfolio sections, and footer", () => {
    vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(null);
    const { container } = render(<Home />);

    expect(screen.getByRole("banner")).toBeInTheDocument();
    expect(screen.getByRole("main")).toHaveAttribute("id", "main-content");
    expect(screen.getByRole("contentinfo")).toBeInTheDocument();

    for (const id of [
      "profile",
      "experience",
      "education",
      "tech-stack",
      "projects",
      "contact",
    ]) {
      expect(container.querySelector(`section#${id}`)).toBeInTheDocument();
    }
  });
});
