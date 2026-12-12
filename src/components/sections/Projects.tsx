"use client";

import { Icon, type IconName } from "@/components/ui/Icon";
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
  icon,
  items,
  featuredSingle = false,
  labels,
}: {
  title: string;
  subtitle: string;
  icon: IconName;
  items: readonly ProjectItem[];
  featuredSingle?: boolean;
  labels: LocalizedPortfolioContent["projectsSection"];
}) {
  const buildVisitLabel = (name: string) =>
    labels.visitSuffix
      ? `${labels.visitPrefix} ${name} ${labels.visitSuffix}`
      : `${labels.visitPrefix} ${name}`;

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-col justify-between gap-2 border-b border-border-subtle pb-3 sm:flex-row sm:items-center">
        <div className="flex items-center gap-2.5">
          <Icon name={icon} className="size-5 text-on-surface" />
          <h3 className="text-headline-md text-on-surface">{title}</h3>
        </div>
        <div className="flex items-center gap-2.5 font-mono text-label-sm text-on-surface-variant">
          <span>{subtitle}</span>
          <span className="rounded-full border border-border-subtle bg-surface-container px-2.5 py-0.5 tabular-nums text-on-surface">
            {items.length}
          </span>
        </div>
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
        <ul className="grid grid-cols-1 gap-5 md:grid-cols-2">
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
    <Section id="projects" className="gap-6 sm:gap-8">
      <SectionHeading>{projectsSection.heading}</SectionHeading>
      <div className="flex flex-col gap-12 sm:gap-14">
        <ProjectGroup
          title={projectsSection.professionalTitle}
          subtitle={projectsSection.professionalSubtitle}
          icon="building"
          items={projectsSection.professional}
          featuredSingle
          labels={projectsSection}
        />
        <ProjectGroup
          title={projectsSection.personalTitle}
          subtitle={projectsSection.personalSubtitle}
          icon="terminal"
          items={projectsSection.personal}
          labels={projectsSection}
        />
      </div>
    </Section>
  );
}
