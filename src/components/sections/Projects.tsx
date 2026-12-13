"use client";

import { useState } from "react";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { useLocale } from "@/hooks/useLocale";
import { getPortfolioContent } from "@/lib/i18n";
import type { ProjectId } from "@/types/portfolio";
import { ProjectGroup } from "./ProjectGroup";
import { ProjectModal } from "./ProjectModal";

export function Projects() {
  const [selectedId, setSelectedId] = useState<ProjectId | null>(null);
  const [locale] = useLocale();
  const { projectsSection } = getPortfolioContent(locale);

  const allProjects = [
    ...projectsSection.professional,
    ...projectsSection.personal,
  ];
  const selectedIndex = selectedId
    ? allProjects.findIndex((project) => project.id === selectedId)
    : -1;
  const selectedProject =
    selectedIndex >= 0 ? allProjects[selectedIndex] : null;

  const stepProject = (delta: -1 | 1) => {
    if (selectedIndex < 0 || allProjects.length <= 1) return;
    const nextIndex =
      (selectedIndex + delta + allProjects.length) % allProjects.length;
    setSelectedId(allProjects[nextIndex].id);
  };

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
          labels={projectsSection}
          onSelectProject={setSelectedId}
        />
        <ProjectGroup
          title={projectsSection.personalTitle}
          subtitle={projectsSection.personalSubtitle}
          items={projectsSection.personal}
          labels={projectsSection}
          onSelectProject={setSelectedId}
        />
      </div>

      <ProjectModal
        project={selectedProject}
        currentIndex={selectedIndex}
        totalCount={allProjects.length}
        repoLabel={
          selectedProject
            ? `${selectedProject.name} ${projectsSection.repoLabelSuffix}`
            : ""
        }
        visitLabel={
          selectedProject ? buildVisitLabel(selectedProject.name) : ""
        }
        codeLabel={projectsSection.codeLabel}
        liveLabel={projectsSection.liveLabel}
        closeLabel={projectsSection.closeDetailsLabel}
        prevLabel={projectsSection.prevProjectLabel}
        nextLabel={projectsSection.nextProjectLabel}
        onPrev={() => stepProject(-1)}
        onNext={() => stepProject(1)}
        onClose={() => setSelectedId(null)}
      />
    </Section>
  );
}
