"use client";

import { motion } from "motion/react";
import { EASE_UI } from "@/lib/motion";
import type { ProjectGroupProps } from "@/types/ui";
import { ProjectCard } from "./ProjectCard";

export function ProjectGroup({
  title,
  subtitle,
  items,
  labels,
  onSelectProject,
}: ProjectGroupProps) {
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
