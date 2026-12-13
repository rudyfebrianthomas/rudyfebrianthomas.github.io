import { act, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { CurrentYear } from "@/components/layout/CurrentYear";
import { Footer } from "@/components/layout/Footer";
import { profile, socialLinks } from "@/lib/data";

describe("CurrentYear", () => {
  it("renders the active calendar year on client mount", () => {
    render(<CurrentYear buildYear={2020} />);
    expect(
      screen.getByText(String(new Date().getFullYear())),
    ).toBeInTheDocument();
  });
});

describe("Footer", () => {
  it("renders copyright, social links, and updates copy on locale change", () => {
    render(<Footer />);

    expect(
      screen.getByText(
        new RegExp(`${profile.name}\\. All rights reserved\\.`),
      ),
    ).toBeInTheDocument();
    expect(screen.getAllByRole("link")).toHaveLength(socialLinks.length);

    act(() => {
      localStorage.setItem("locale", "id");
      window.dispatchEvent(new Event("portfolio-locale-change"));
    });

    expect(
      screen.getByText(/Hak cipta dilindungi\./),
    ).toBeInTheDocument();
  });
});
