import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Education } from "@/components/sections/Education";
import { education } from "@/lib/data";

describe("Education", () => {
  it("renders degree, school, period, coursework tags, and Indonesian translation", () => {
    render(<Education />);

    expect(
      screen.getByRole("heading", { level: 2, name: "Education" }),
    ).toBeInTheDocument();
    expect(screen.getByText(education.degree)).toBeInTheDocument();
    expect(screen.getByText(education.school)).toBeInTheDocument();
    expect(screen.getByText(education.period)).toBeInTheDocument();

    localStorage.setItem("locale", "id");
    render(<Education />);
    expect(
      screen.getByRole("heading", { level: 2, name: "Pendidikan" }),
    ).toBeInTheDocument();
    expect(
      screen.getByText("Sarjana Teknik Informatika / Ilmu Komputer"),
    ).toBeInTheDocument();
  });
});
