import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Icon } from "@/components/ui/Icon";

describe("Icon", () => {
  it("renders decorative brand SVGs with aria-hidden", () => {
    const { container } = render(<Icon name="github" className="size-5" />);
    const svg = container.querySelector("svg");

    expect(svg).toHaveAttribute("aria-hidden", "true");
    expect(svg).toHaveClass("size-5");
    expect(svg?.querySelector("path")).toHaveAttribute("d");
  });

  it("renders Lucide UI icons with aria-hidden", () => {
    const { container } = render(<Icon name="arrow-right" />);
    const svg = container.querySelector("svg");

    expect(svg).toHaveAttribute("aria-hidden", "true");
    expect(svg).toHaveClass("size-4");
  });
});
