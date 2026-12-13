import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { TechStack } from "@/components/sections/TechStack";
import { techItems } from "@/lib/data";

describe("TechStack", () => {
  it("renders all four category groups and every tech item", () => {
    render(<TechStack />);

    expect(
      screen.getByRole("heading", { level: 2, name: "Tech Stack" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 3, name: "Languages" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 3, name: "Frameworks & Libraries" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 3, name: "Databases & ORM" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 3, name: "Tools & Environment" }),
    ).toBeInTheDocument();

    for (const item of techItems) {
      expect(screen.getByText(item.name)).toBeInTheDocument();
    }
  });
});
