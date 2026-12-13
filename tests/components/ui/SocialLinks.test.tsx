import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { socialLinks } from "@/lib/data";

describe("SocialLinks", () => {
  it("renders every social link with safe external attributes where configured", () => {
    render(<SocialLinks />);

    const links = screen.getAllByRole("link");
    expect(links).toHaveLength(socialLinks.length);

    const github = screen.getByRole("link", { name: "GitHub" });
    expect(github).toHaveAttribute("target", "_blank");
    expect(github).toHaveAttribute("rel", "noreferrer");

    const email = screen.getByRole("link", { name: "Email" });
    expect(email).not.toHaveAttribute("target");
    expect(email.getAttribute("href")).toMatch(/^mailto:/);
  });
});
