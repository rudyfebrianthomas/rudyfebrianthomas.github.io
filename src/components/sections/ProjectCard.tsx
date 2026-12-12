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
        className={`flex flex-col border-b border-border-subtle bg-surface-container ${
          featured ? "lg:col-span-7 lg:border-r lg:border-b-0" : ""
        }`}
      >
        <div className="flex items-center justify-between gap-2 border-b border-border-subtle bg-surface-container/75 px-3.5 py-2.5">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="size-2 rounded-full bg-on-surface/15" />
            <span className="size-2 rounded-full bg-on-surface/15" />
            <span className="size-2 rounded-full bg-on-surface/15" />
          </div>
          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noreferrer"
              aria-label={visitLabel}
              className="inline-flex max-w-[75%] items-center gap-1.5 rounded-full border border-border-subtle bg-surface-container-lowest/90 px-2.5 py-0.5 font-mono text-[11px] text-on-surface-variant transition-colors duration-150 hover:border-border-strong hover:text-on-surface"
            >
              <span
                aria-hidden="true"
                className="size-1.5 shrink-0 rounded-full bg-status-available"
              />
              <span className="truncate">{getHostname(project.demoUrl)}</span>
              <Icon name="north_east" className="shrink-0 text-[12px]" />
            </a>
          )}
        </div>

        <div
          className={`relative aspect-16/10 w-full overflow-hidden bg-surface-container ${
            featured ? "lg:flex-1" : ""
          }`}
        >
          <Image
            src={project.image}
            alt={project.imageAlt}
            width={800}
            height={500}
            className="size-full object-cover object-top transition-transform duration-300 ease-out group-hover:scale-[1.025]"
          />
        </div>
      </div>

      <div
        className={`flex flex-1 flex-col gap-4 p-6 ${
          featured ? "lg:col-span-5 lg:justify-between lg:p-8" : ""
        }`}
      >
        <div className="flex flex-col gap-3">
          <h4 className="text-headline-sm text-on-surface">{project.name}</h4>
          <p className="text-body-sm text-on-surface-variant">
            {project.description}
          </p>
          <TagList tags={project.stack} />
        </div>

        {(project.repoUrl || project.demoUrl) && (
          <div className="mt-auto flex flex-wrap items-center gap-2.5 border-t border-border-subtle pt-4">
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noreferrer"
                aria-label={repoLabel}
                className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-border-strong bg-surface-container px-4 py-1.5 text-body-sm font-medium text-on-surface transition-[transform,background-color] duration-150 hover:bg-surface-container-high active:scale-[0.97]"
              >
                <Icon name="code" className="text-[17px]" />
                <span>{codeLabel}</span>
              </a>
            )}
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noreferrer"
                aria-label={visitLabel}
                className="inline-flex min-h-10 items-center gap-1.5 rounded-full bg-primary px-4 py-1.5 text-body-sm font-medium text-primary-foreground transition-[transform,opacity] duration-150 hover:opacity-90 active:scale-[0.97]"
              >
                <Icon name="north_east" className="text-[17px]" />
                <span>{liveLabel}</span>
              </a>
            )}
          </div>
        )}
      </div>
    </BentoCard>
  );
}
