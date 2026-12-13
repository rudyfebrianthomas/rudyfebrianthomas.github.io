"use client";

import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { Icon } from "@/components/ui/Icon";
import { TagList } from "@/components/ui/Tag";
import { EASE_UI } from "@/lib/motion";
import { externalLinkProps, getHostname } from "@/lib/url";
import type { ProjectModalContentProps } from "@/types/ui";

export function ProjectModalContent({
  project,
  titleId,
  currentIndex,
  totalCount,
  repoLabel,
  visitLabel,
  codeLabel,
  liveLabel,
  prevLabel,
  nextLabel,
  onPrev,
  onNext,
}: ProjectModalContentProps) {
  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={project.id}
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -6 }}
        transition={{ duration: 0.16, ease: EASE_UI }}
        className="flex flex-col"
      >
        <div className="relative aspect-1200/630 max-h-[38vh] w-full shrink-0 overflow-hidden border-b border-border-subtle bg-surface-container sm:max-h-[42vh]">
          <Image
            src={project.image}
            alt={project.imageAlt}
            width={1200}
            height={750}
            className="size-full object-cover object-top"
          />
        </div>

        <div className="flex flex-col gap-3 p-4 sm:gap-3.5 sm:p-6">
          <div className="flex flex-col gap-1">
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                {...externalLinkProps(true)}
                aria-label={visitLabel}
                className="inline-flex w-fit max-w-full items-center gap-2 font-mono text-label-sm text-on-surface-variant transition-colors hover:text-on-surface"
              >
                <span
                  aria-hidden="true"
                  className="size-2 shrink-0 rounded-full bg-status-available"
                />
                <span className="truncate">{getHostname(project.demoUrl)}</span>
              </a>
            )}

            <h3
              id={titleId}
              className="text-headline-sm text-on-surface sm:text-headline-md"
            >
              {project.name}
            </h3>
          </div>

          <p className="text-body-sm leading-relaxed text-on-surface-variant">
            {project.description}
          </p>

          <TagList tags={project.stack} />

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border-subtle pt-3.5 sm:pt-4">
            <div className="flex flex-wrap items-center gap-2.5">
              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  {...externalLinkProps(true)}
                  aria-label={repoLabel}
                  className="inline-flex min-h-9 items-center gap-1.5 rounded-full bg-surface-container px-4 py-1.5 text-body-sm font-medium text-on-surface transition-colors duration-150 hover:bg-surface-container-high active:scale-[0.97]"
                >
                  <Icon name="code" className="size-4" />
                  <span>{codeLabel}</span>
                </a>
              )}
              {project.demoUrl && (
                <a
                  href={project.demoUrl}
                  {...externalLinkProps(true)}
                  aria-label={visitLabel}
                  className="inline-flex min-h-9 items-center gap-1.5 rounded-full bg-primary px-4 py-1.5 text-body-sm font-medium text-primary-foreground transition-[transform,opacity] duration-150 hover:opacity-90 active:scale-[0.97]"
                >
                  <Icon name="arrow-up-right" className="size-4" />
                  <span>{liveLabel}</span>
                </a>
              )}
            </div>

            {totalCount > 1 && (
              <div className="ml-auto flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={onPrev}
                  aria-label={prevLabel}
                  className="flex size-9 cursor-pointer items-center justify-center rounded-full bg-surface-container text-on-surface transition-colors duration-150 hover:bg-surface-container-high active:scale-[0.95]"
                >
                  <Icon name="chevron-left" className="size-4" />
                </button>
                <span className="min-w-10 text-center font-mono text-label-sm tabular-nums text-on-surface-variant">
                  {currentIndex + 1}/{totalCount}
                </span>
                <button
                  type="button"
                  onClick={onNext}
                  aria-label={nextLabel}
                  className="flex size-9 cursor-pointer items-center justify-center rounded-full bg-surface-container text-on-surface transition-colors duration-150 hover:bg-surface-container-high active:scale-[0.95]"
                >
                  <Icon name="chevron-right" className="size-4" />
                </button>
              </div>
            )}
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
