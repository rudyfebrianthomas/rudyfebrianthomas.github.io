import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Profile } from "@/components/sections/Profile";
import { profile } from "@/lib/data";

describe("Profile", () => {
  it("renders hero identity, CTAs, avatar, location, and Indonesian copy", () => {
    render(<Profile />);

    expect(
      screen.getByRole("heading", { level: 1, name: profile.name }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "Get in Touch" }),
    ).toHaveAttribute("href", "#contact");
    expect(
      screen.getByRole("link", { name: "View Projects" }),
    ).toHaveAttribute("href", "#projects");
    expect(
      screen.getByAltText("Rudy Febrian Thomas, Frontend Web Developer"),
    ).toBeInTheDocument();
    expect(screen.getByText(profile.location)).toBeInTheDocument();

    localStorage.setItem("locale", "id");
    render(<Profile />);
    expect(
      screen.getByRole("link", { name: "Hubungi Saya" }),
    ).toBeInTheDocument();
  });
});
