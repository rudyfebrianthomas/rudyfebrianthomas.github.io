import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Experience } from "@/components/sections/Experience";
import { experience } from "@/lib/data";

describe("Experience", () => {
  it("renders tenure, company, bold OCTO Web highlights, and Indonesian translation", () => {
    render(<Experience />);

    expect(
      screen.getByRole("heading", { level: 2, name: "Work Experience" }),
    ).toBeInTheDocument();
    expect(screen.getByText("6+")).toBeInTheDocument();
    expect(screen.getByText(experience.company)).toBeInTheDocument();
    expect(screen.getByText(experience.period)).toBeInTheDocument();
    expect(
      screen.getByText("OCTO Web", { selector: "strong" }),
    ).toBeInTheDocument();

    localStorage.setItem("locale", "id");
    render(<Experience />);
    expect(
      screen.getByRole("heading", { level: 2, name: "Pengalaman Kerja" }),
    ).toBeInTheDocument();
  });
});
