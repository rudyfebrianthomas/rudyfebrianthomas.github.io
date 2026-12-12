"use client";

import { useState } from "react";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { ProjectItem } from "@/lib/data";
import {
  getPortfolioContent,
  type LocalizedPortfolioContent,
  useLocale,
} from "@/lib/i18n";
import { ProjectCard } from "./ProjectCard";
import { ProjectModal } from "./ProjectModal";

function ProjectGroup({
  title,
  subtitle,
  items,
  featuredSingle = false,
  labels,
  onSelectProject,
}: {
  title: string;
  subtitle: string;
  items: readonly ProjectItem[];
  featuredSingle?: boolean;
  labels: LocalizedPortfolioContent["projectsSection"];
  onSelectProject: (project: ProjectItem) => void;
}) {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="text-headline-sm font-medium text-on-surface">
          {title}
        </h3>
        <span className="font-mono text-label-sm text-on-surface-variant">
          {subtitle} · {items.length}
        </span>
      </div>

      {featuredSingle && items.length === 1 ? (
        <ProjectCard
          project={items[0]}
          featured
          badge={subtitle}
          openLabel={`${labels.viewDetailsPrefix} ${items[0].name}`}
          onSelect={() => onSelectProject(items[0])}
        />
      ) : (
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((project) => (
            <li key={project.name} className="flex">
              <ProjectCard
                project={project}
                openLabel={`${labels.viewDetailsPrefix} ${project.name}`}
                onSelect={() => onSelectProject(project)}
              />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export function Projects() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null,
  );
  const [locale] = useLocale();
  const { projectsSection } = getPortfolioContent(locale);

  const buildVisitLabel = (name: string) =>
    projectsSection.visitSuffix
      ? `${projectsSection.visitPrefix} ${name} ${projectsSection.visitSuffix}`
      : `${projectsSection.visitPrefix} ${name}`;

  return (
    <Section id="projects" className="gap-6">
      <SectionHeading>{projectsSection.heading}</SectionHeading>
      <div className="flex flex-col gap-10">
        <ProjectGroup
          title={projectsSection.professionalTitle}
          subtitle={projectsSection.professionalSubtitle}
          items={projectsSection.professional}
          featuredSingle
          labels={projectsSection}
          onSelectProject={setSelectedProject}
        />
        <ProjectGroup
          title={projectsSection.personalTitle}
          subtitle={projectsSection.personalSubtitle}
          items={projectsSection.personal}
          labels={projectsSection}
          onSelectProject={setSelectedProject}
        />
      </div>

      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          repoLabel={`${selectedProject.name} ${projectsSection.repoLabelSuffix}`}
          visitLabel={buildVisitLabel(selectedProject.name)}
          codeLabel={projectsSection.codeLabel}
          liveLabel={projectsSection.liveLabel}
          closeLabel={projectsSection.closeDetailsLabel}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </Section>
  );
}
