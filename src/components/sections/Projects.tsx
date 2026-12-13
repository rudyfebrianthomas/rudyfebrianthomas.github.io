"use client";

import { motion } from "motion/react";
import { useState } from "react";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { useLocale } from "@/hooks/useLocale";
import { getPortfolioContent } from "@/lib/i18n";
import { EASE_UI } from "@/lib/motion";
import type { LocalizedPortfolioContent } from "@/types/i18n";
import type { ProjectId, ProjectItem } from "@/types/portfolio";
import { ProjectCard } from "./ProjectCard";
import { ProjectModal } from "./ProjectModal";

function ProjectGroup({
  title,
  subtitle,
  items,
  labels,
  onSelectProject,
}: {
  title: string;
  subtitle: string;
  items: readonly ProjectItem[];
  labels: LocalizedPortfolioContent["projectsSection"];
  onSelectProject: (id: ProjectId) => void;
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

      <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((project, index) => (
          <motion.li
            key={project.id}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "0px 0px -40px 0px" }}
            transition={{
              duration: 0.4,
              delay: Math.min(index * 0.045, 0.2),
              ease: EASE_UI,
            }}
            className="flex"
          >
            <ProjectCard
              project={project}
              openLabel={`${labels.viewDetailsPrefix} ${project.name}`}
              onSelect={() => onSelectProject(project.id)}
            />
          </motion.li>
        ))}
      </ul>
    </div>
  );
}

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
