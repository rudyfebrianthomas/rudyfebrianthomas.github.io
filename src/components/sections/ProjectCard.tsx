import Image from "next/image";
import { BentoCard } from "@/components/ui/BentoCard";
import { Icon } from "@/components/ui/Icon";
import { TagList } from "@/components/ui/Tag";
import type { ProjectItem } from "@/lib/data";
import { getHostname } from "@/lib/url";

export function ProjectCard({
  project,
  featured = false,
  repoLabel,
  visitLabel,
  codeLabel,
  liveLabel,
}: {
  project: ProjectItem;
  featured?: boolean;
  repoLabel: string;
  visitLabel: string;
  codeLabel: string;
  liveLabel: string;
}) {
  return (
    <BentoCard
      as="article"
      className={`group w-full rounded-3xl ${
        featured ? "grid grid-cols-1 lg:grid-cols-12" : "flex flex-col"
      }`}
    >
      <div
        className={`relative aspect-16/10 w-full overflow-hidden border-b border-border-subtle bg-surface-container ${
          featured ? "lg:col-span-7 lg:aspect-auto lg:min-h-72 lg:border-r lg:border-b-0" : ""
        }`}
      >
        <Image
          src={project.image}
          alt={project.imageAlt}
          width={800}
          height={500}
          className="size-full object-cover object-top transition-transform duration-300 ease-out group-hover:scale-[1.02]"
        />
      </div>

      <div
        className={`flex flex-1 flex-col gap-3.5 p-6 sm:p-7 ${
          featured ? "lg:col-span-5 lg:justify-between lg:p-8" : ""
        }`}
      >
        <div className="flex flex-col gap-3">
          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noreferrer"
              aria-label={visitLabel}
              className="inline-flex w-fit max-w-full items-center gap-1.5 font-mono text-label-sm text-on-surface-variant transition-colors hover:text-on-surface"
            >
              <span
                aria-hidden="true"
                className="size-1.5 shrink-0 rounded-full bg-status-available"
              />
              <span className="truncate">{getHostname(project.demoUrl)}</span>
            </a>
          )}
          <h4 className="text-headline-sm font-semibold tracking-tight text-on-surface">
            {project.name}
          </h4>
          <p className="text-body-sm leading-relaxed text-on-surface-variant">
            {project.description}
          </p>
          <TagList tags={project.stack} />
        </div>

        {(project.repoUrl || project.demoUrl) && (
          <div className="mt-auto flex flex-wrap items-center gap-2 pt-2">
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noreferrer"
                aria-label={repoLabel}
                className="inline-flex min-h-9 items-center gap-1.5 rounded-full bg-surface-container px-3.5 py-1.5 text-xs font-medium text-on-surface transition-colors duration-150 hover:bg-surface-container-high active:scale-[0.97]"
              >
                <Icon name="code" className="size-3.5" />
                <span>{codeLabel}</span>
              </a>
            )}
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noreferrer"
                aria-label={visitLabel}
                className="inline-flex min-h-9 items-center gap-1.5 rounded-full bg-primary px-3.5 py-1.5 text-xs font-medium text-primary-foreground transition-[transform,opacity] duration-150 hover:opacity-90 active:scale-[0.97]"
              >
                <Icon name="arrow-up-right" className="size-3.5" />
                <span>{liveLabel}</span>
              </a>
            )}
          </div>
        )}
      </div>
    </BentoCard>
  );
}
