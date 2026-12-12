import Image from "next/image";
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
    <article
      className={`group overflow-hidden rounded-2xl border border-border-subtle bg-surface-container-low transition-colors duration-150 hover:border-border-strong ${
        featured ? "grid grid-cols-1 lg:grid-cols-12" : "flex flex-col"
      }`}
    >
      <div
        className={`relative aspect-16/10 w-full overflow-hidden border-b border-border-subtle bg-surface-container ${
          featured ? "lg:col-span-6 lg:aspect-auto lg:min-h-72 lg:border-r lg:border-b-0" : ""
        }`}
      >
        <Image
          src={project.image}
          alt={project.imageAlt}
          width={800}
          height={500}
          className="size-full object-cover object-top transition-transform duration-300 ease-out group-hover:scale-[1.02]"
        />
        {project.demoUrl && (
          <a
            href={project.demoUrl}
            target="_blank"
            rel="noreferrer"
            aria-label={visitLabel}
            className="absolute top-3 left-3 inline-flex min-h-8 max-w-[calc(100%-1.5rem)] items-center gap-1.5 rounded-full border border-border-subtle bg-surface-container-lowest/95 px-2.5 py-1 font-mono text-label-sm text-on-surface shadow-xs backdrop-blur-sm transition-colors duration-150 hover:border-primary hover:text-primary"
          >
            <span
              aria-hidden="true"
              className="size-2 shrink-0 rounded-full bg-status-available"
            />
            <span className="truncate">{getHostname(project.demoUrl)}</span>
            <Icon name="north_east" className="text-[13px]" />
          </a>
        )}
      </div>

      <div
        className={`flex flex-1 flex-col gap-4 p-5 sm:p-6 ${
          featured ? "lg:col-span-6 lg:justify-between lg:p-8" : ""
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
                className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-border-subtle bg-surface-container px-3.5 py-2 text-body-sm font-medium text-on-surface transition-colors duration-150 hover:border-border-strong hover:text-primary"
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
                className="inline-flex min-h-10 items-center gap-1.5 rounded-lg bg-primary-soft px-3.5 py-2 text-body-sm font-medium text-primary transition-colors duration-150 hover:bg-primary hover:text-primary-foreground"
              >
                <Icon name="north_east" className="text-[17px]" />
                <span>{liveLabel}</span>
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
