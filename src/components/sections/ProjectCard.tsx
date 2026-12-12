import Image from "next/image";
import { BentoCard } from "@/components/ui/BentoCard";
import { Icon } from "@/components/ui/Icon";
import { Tag } from "@/components/ui/Tag";
import type { ProjectItem } from "@/lib/data";
import { getHostname } from "@/lib/url";

export function ProjectCard({
  project,
  featured = false,
  badge,
  openLabel,
  onSelect,
}: {
  project: ProjectItem;
  featured?: boolean;
  badge?: string;
  openLabel: string;
  onSelect: () => void;
}) {
  if (featured) {
    return (
      <button
        type="button"
        onClick={onSelect}
        aria-label={openLabel}
        className="group block w-full cursor-pointer rounded-3xl text-left"
      >
        <BentoCard
          as="article"
          className="grid h-full w-full grid-cols-1 items-stretch rounded-3xl md:grid-cols-12"
        >
          <div className="p-3 sm:p-4 md:col-span-5">
            <div className="aspect-16/10 h-full w-full overflow-hidden rounded-2xl border border-border-subtle bg-surface-container">
              <Image
                src={project.image}
                alt={project.imageAlt}
                width={800}
                height={500}
                className="size-full object-cover object-top transition-transform duration-300 ease-out group-hover:scale-[1.02]"
              />
            </div>
          </div>

          <div className="flex flex-col justify-between gap-4 px-5 pt-2 pb-5 sm:px-6 sm:pb-6 md:col-span-7 md:py-6 md:pr-6 md:pl-2">
            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between gap-2">
                <div className="flex min-w-0 flex-wrap items-center gap-2">
                  {badge && (
                    <span className="inline-flex items-center rounded-full border border-border-subtle bg-surface-container px-2.5 py-0.5 font-mono text-label-sm text-on-surface">
                      {badge}
                    </span>
                  )}
                  {project.demoUrl && (
                    <span className="inline-flex min-w-0 items-center gap-1.5 font-mono text-label-sm text-on-surface-variant">
                      <span
                        aria-hidden="true"
                        className="size-1.5 shrink-0 rounded-full bg-status-available"
                      />
                      <span className="truncate">
                        {getHostname(project.demoUrl)}
                      </span>
                    </span>
                  )}
                </div>

                <span className="flex size-8 shrink-0 items-center justify-center rounded-full border border-border-subtle bg-surface-container text-on-surface-variant transition-[transform,color,border-color] duration-150 group-hover:border-border-strong group-hover:text-on-surface">
                  <Icon
                    name="arrow-up-right"
                    className="size-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </span>
              </div>

              <div className="flex flex-col gap-1.5">
                <h4 className="text-headline-sm font-semibold tracking-tight text-on-surface sm:text-headline-md">
                  {project.name}
                </h4>
                <p className="line-clamp-3 text-body-sm leading-relaxed text-on-surface-variant">
                  {project.description}
                </p>
              </div>
            </div>

            <ul className="flex flex-wrap gap-1.5 border-t border-border-subtle pt-3.5">
              {project.stack.map((tag) => (
                <li key={tag}>
                  <Tag>{tag}</Tag>
                </li>
              ))}
            </ul>
          </div>
        </BentoCard>
      </button>
    );
  }

  const visibleTags = project.stack.slice(0, 3);
  const extraCount = project.stack.length - visibleTags.length;

  return (
    <button
      type="button"
      onClick={onSelect}
      aria-label={openLabel}
      className="group block h-full w-full cursor-pointer rounded-3xl text-left"
    >
      <BentoCard as="article" className="flex h-full w-full flex-col rounded-3xl">
        <div className="relative aspect-16/10 w-full overflow-hidden border-b border-border-subtle bg-surface-container">
          <Image
            src={project.image}
            alt={project.imageAlt}
            width={800}
            height={500}
            className="size-full object-cover object-top transition-transform duration-300 ease-out group-hover:scale-[1.02]"
          />
        </div>

        <div className="flex flex-1 flex-col gap-3 p-5">
          <div className="flex flex-col gap-2.5">
            <div className="flex items-center justify-between gap-2">
              {project.demoUrl ? (
                <span className="inline-flex min-w-0 items-center gap-1.5 font-mono text-label-sm text-on-surface-variant">
                  <span
                    aria-hidden="true"
                    className="size-1.5 shrink-0 rounded-full bg-status-available"
                  />
                  <span className="truncate">
                    {getHostname(project.demoUrl)}
                  </span>
                </span>
              ) : (
                <span />
              )}
              <Icon
                name="arrow-up-right"
                className="size-4 shrink-0 text-on-surface-variant transition-[transform,color] duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-on-surface"
              />
            </div>

            <h4 className="text-body-md font-semibold tracking-tight text-on-surface sm:text-headline-sm">
              {project.name}
            </h4>
          </div>

          <ul className="mt-auto flex flex-wrap gap-1.5 pt-1">
            {visibleTags.map((tag) => (
              <li key={tag}>
                <Tag>{tag}</Tag>
              </li>
            ))}
            {extraCount > 0 && (
              <li>
                <Tag>{`+${extraCount}`}</Tag>
              </li>
            )}
          </ul>
        </div>
      </BentoCard>
    </button>
  );
}
