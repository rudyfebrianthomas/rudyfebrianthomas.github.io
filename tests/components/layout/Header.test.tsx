import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { Header } from "@/components/layout/Header";
import { navLinks, profile } from "@/lib/data";

describe("Header", () => {
  it("renders skip link, desktop nav links with active state, and resume CTA", () => {
    render(<Header />);

    expect(
      screen.getByRole("link", { name: "Skip to content" }),
    ).toHaveAttribute("href", "#main-content");

    const desktopNav = screen.getByRole("navigation", {
      name: "Main navigation",
    });
    expect(desktopNav.querySelectorAll("a")).toHaveLength(navLinks.length);
    expect(screen.getByRole("link", { name: "Profile" })).toHaveAttribute(
      "aria-current",
      "location",
    );

    const resumeLink = screen.getByRole("link", { name: "Resume" });
    expect(resumeLink).toHaveAttribute("href", profile.resumeUrl);
  });

  it("opens and closes mobile drawer via menu button, Escape key, and link click", async () => {
    const user = userEvent.setup();
    render(<Header />);

    const openBtn = screen.getByRole("button", {
      name: "Open navigation menu",
    });
    expect(openBtn).toHaveAttribute("aria-expanded", "false");

    await user.click(openBtn);
    expect(
      screen.getByRole("button", { name: "Close navigation menu" }),
    ).toHaveAttribute("aria-expanded", "true");
    expect(
      screen.getByRole("navigation", { name: "Menu" }),
    ).toBeInTheDocument();

    await user.keyboard("{Escape}");
    await waitFor(() => {
      expect(
        screen.queryByRole("navigation", { name: "Menu" }),
      ).not.toBeInTheDocument();
    });

    await user.click(
      screen.getByRole("button", { name: "Open navigation menu" }),
    );
    const mobileNav = screen.getByRole("navigation", { name: "Menu" });
    const mobileContact = mobileNav.querySelector('a[href="#contact"]');
    expect(mobileContact).not.toBeNull();
    await user.click(mobileContact!);

    await waitFor(() => {
      expect(
        screen.queryByRole("navigation", { name: "Menu" }),
      ).not.toBeInTheDocument();
    });
  });
});
