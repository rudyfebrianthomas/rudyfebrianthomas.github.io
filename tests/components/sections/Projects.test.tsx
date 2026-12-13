import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { LanguageToggle } from "@/components/layout/LanguageToggle";
import { ProjectCard } from "@/components/sections/ProjectCard";
import { Projects } from "@/components/sections/Projects";
import { personalProjects, professionalProjects } from "@/lib/data";

describe("ProjectCard", () => {
  it("shows up to 3 tags plus overflow badge and optional demo hostname", () => {
    const project = personalProjects[0];
    const { container, rerender } = render(
      <ProjectCard
        project={project}
        openLabel={`View details for ${project.name}`}
        onSelect={() => {}}
      />,
    );

    expect(
      screen.getByText(`+${project.stack.length - 3}`),
    ).toBeInTheDocument();
    expect(screen.getByText("rudyfebrianthomas.github.io")).toBeInTheDocument();
    expect(container.querySelectorAll("li")).toHaveLength(4);

    rerender(
      <ProjectCard
        project={{ ...project, stack: ["React"], demoUrl: null }}
        openLabel="Open card"
        onSelect={() => {}}
      />,
    );
    expect(container.querySelectorAll("li")).toHaveLength(1);
    expect(
      screen.queryByText("rudyfebrianthomas.github.io"),
    ).not.toBeInTheDocument();
  });
});

describe("Projects and ProjectModal flow", () => {
  it("opens modal, navigates prev/next with wrap-around and keyboard, closes on backdrop/Escape, updates on locale switch, and restores focus", async () => {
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
    expect(
      screen.getByRole("link", {
        name: `${personalProjects.at(-1)!.name} GitHub repository`,
      }),
    ).toHaveAttribute("href", personalProjects.at(-1)!.repoUrl);

    // ArrowRight wraps back to 1/N, ArrowLeft steps back to N/N
    await user.keyboard("{ArrowRight}");
    await waitFor(() => {
      expect(screen.getByText(`1/${total}`)).toBeInTheDocument();
    });
    await user.keyboard("{ArrowLeft}");
    await waitFor(() => {
      expect(screen.getByText(`${total}/${total}`)).toBeInTheDocument();
    });

    // Clicking backdrop closes modal
    await user.click(dialog.parentElement!);
    await waitFor(() => {
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    });

    // Escape closes modal and restores focus to triggering card
    await user.click(firstCard);
    await screen.findByRole("dialog");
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
