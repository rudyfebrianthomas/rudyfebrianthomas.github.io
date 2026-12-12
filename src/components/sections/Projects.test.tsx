import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { LanguageToggle } from "@/components/layout/LanguageToggle";
import { personalProjects, professionalProjects } from "@/lib/data";
import { Projects } from "./Projects";

describe("Projects and ProjectModal flow", () => {
  it("opens modal, navigates prev/next with wrap-around and keyboard, updates on locale switch, and restores focus on close", async () => {
    const user = userEvent.setup();
    render(
      <>
        <LanguageToggle />
        <Projects />
      </>,
    );

    const total = professionalProjects.length + personalProjects.length;
    const firstCard = screen.getByRole("button", {
      name: `View details for ${professionalProjects[0].name}`,
    });

    await user.click(firstCard);

    const dialog = await screen.findByRole("dialog");
    expect(dialog).toBeInTheDocument();
    expect(screen.getByText(`1/${total}`)).toBeInTheDocument();

    const closeBtn = screen.getByRole("button", {
      name: "Close project details",
    });
    await waitFor(() => {
      expect(closeBtn).toHaveFocus();
    });

    // Previous wraps from 1/N to N/N
    await user.click(screen.getByRole("button", { name: "Previous project" }));
    await waitFor(() => {
      expect(screen.getByText(`${total}/${total}`)).toBeInTheDocument();
    });

    // Keyboard ArrowRight wraps back to 1/N
    await user.keyboard("{ArrowRight}");
    await waitFor(() => {
      expect(screen.getByText(`1/${total}`)).toBeInTheDocument();
    });

    // Escape closes modal and restores focus to triggering card
    await user.keyboard("{Escape}");
    await waitFor(() => {
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    });
    await waitFor(() => {
      expect(firstCard).toHaveFocus();
    });

    // Locale switch updates modal description live when opened
    await user.click(
      screen.getByRole("button", { name: "Switch language to Indonesian" }),
    );
    await user.click(
      screen.getByRole("button", {
        name: `Lihat detail ${professionalProjects[0].name}`,
      }),
    );

    await waitFor(() => {
      expect(
        screen.getByText(/Portal internet banking ritel enterprise/i),
      ).toBeInTheDocument();
    });
  });
});
