"use client";

import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { ProjectItem } from "@/lib/data";
import {
  getPortfolioContent,
  type LocalizedPortfolioContent,
  useLocale,
} from "@/lib/i18n";
import { ProjectCard } from "./ProjectCard";

function ProjectGroup({
  title,
  subtitle,
  items,
  featuredSingle = false,
  labels,
}: {
  title: string;
  subtitle: string;
  items: readonly ProjectItem[];
  featuredSingle?: boolean;
  labels: LocalizedPortfolioContent["projectsSection"];
}) {
  const buildVisitLabel = (name: string) =>
    labels.visitSuffix
      ? `${labels.visitPrefix} ${name} ${labels.visitSuffix}`
      : `${labels.visitPrefix} ${name}`;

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
          repoLabel={`${items[0].name} ${labels.repoLabelSuffix}`}
          visitLabel={buildVisitLabel(items[0].name)}
          codeLabel={labels.codeLabel}
          liveLabel={labels.liveLabel}
        />
      ) : (
        <ul className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {items.map((project) => (
            <li key={project.name} className="flex">
              <ProjectCard
                project={project}
                repoLabel={`${project.name} ${labels.repoLabelSuffix}`}
                visitLabel={buildVisitLabel(project.name)}
                codeLabel={labels.codeLabel}
                liveLabel={labels.liveLabel}
              />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export function Projects() {
  const [locale] = useLocale();
  const { projectsSection } = getPortfolioContent(locale);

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
        />
        <ProjectGroup
          title={projectsSection.personalTitle}
          subtitle={projectsSection.personalSubtitle}
          items={projectsSection.personal}
          labels={projectsSection}
        />
      </div>
    </Section>
  );
}
