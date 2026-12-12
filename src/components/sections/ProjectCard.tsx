import Image from "next/image";
import { BentoCard } from "@/components/ui/BentoCard";
import { Icon } from "@/components/ui/Icon";
import { Tag } from "@/components/ui/Tag";
import type { ProjectItem } from "@/lib/data";
import { getHostname } from "@/lib/url";

export function ProjectCard({
  project,
  featured = false,
  openLabel,
  onSelect,
}: {
  project: ProjectItem;
  featured?: boolean;
  openLabel: string;
  onSelect: () => void;
}) {
  const maxTags = featured ? 4 : 3;
  const visibleTags = project.stack.slice(0, maxTags);
  const extraCount = project.stack.length - visibleTags.length;

  return (
    <button
      type="button"
      onClick={onSelect}
      aria-label={openLabel}
      className="group block h-full w-full cursor-pointer rounded-3xl text-left"
    >
      <BentoCard
        as="article"
        className={`h-full w-full rounded-3xl ${
          featured ? "grid grid-cols-1 lg:grid-cols-12" : "flex flex-col"
        }`}
      >
        <div
          className={`relative aspect-16/10 w-full overflow-hidden border-b border-border-subtle bg-surface-container ${
            featured
              ? "lg:col-span-7 lg:aspect-auto lg:min-h-64 lg:border-r lg:border-b-0"
              : ""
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
          className={`flex flex-1 flex-col gap-3 p-5 ${
            featured ? "lg:col-span-5 lg:justify-between lg:p-7" : ""
          }`}
        >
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

            {featured && (
              <p className="line-clamp-2 text-body-sm text-on-surface-variant">
                {project.description}
              </p>
            )}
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
