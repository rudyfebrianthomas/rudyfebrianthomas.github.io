"use client";

import Image from "next/image";
import { useEffect, useId } from "react";
import { createPortal } from "react-dom";
import { Icon } from "@/components/ui/Icon";
import { TagList } from "@/components/ui/Tag";
import type { ProjectItem } from "@/lib/data";
import { getHostname } from "@/lib/url";

export function ProjectModal({
  project,
  repoLabel,
  visitLabel,
  codeLabel,
  liveLabel,
  closeLabel,
  onClose,
}: {
  project: ProjectItem;
  repoLabel: string;
  visitLabel: string;
  codeLabel: string;
  liveLabel: string;
  closeLabel: string;
  onClose: () => void;
}) {
  const titleId = useId();

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [onClose]);

  return createPortal(
    <div
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-60 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm sm:p-6"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        data-lenis-prevent
        className="relative flex max-h-[85vh] w-full max-w-2xl flex-col overflow-y-auto rounded-3xl border-2 border-border-subtle bg-surface-container-low shadow-2xl motion-safe:animate-in motion-safe:fade-in-0 motion-safe:zoom-in-95 motion-safe:duration-200"
      >
        <div className="relative aspect-16/10 w-full shrink-0 overflow-hidden border-b border-border-subtle bg-surface-container">
          <Image
            src={project.image}
            alt={project.imageAlt}
            width={1200}
            height={750}
            className="size-full object-cover object-top"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label={closeLabel}
            className="absolute top-3 right-3 flex size-9 cursor-pointer items-center justify-center rounded-full border border-border-subtle bg-surface-container-lowest/90 text-on-surface shadow-xs backdrop-blur-md transition-colors duration-150 hover:bg-surface-container active:scale-[0.95]"
          >
            <Icon name="close" className="size-4.5" />
          </button>
        </div>

        <div className="flex flex-col gap-4 p-6 sm:p-8">
          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noreferrer"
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

          <h3 id={titleId} className="text-headline-md text-on-surface">
            {project.name}
          </h3>

          <p className="text-body-md leading-relaxed text-on-surface-variant">
            {project.description}
          </p>

          <TagList tags={project.stack} />

          {(project.repoUrl || project.demoUrl) && (
            <div className="flex flex-wrap items-center gap-2.5 border-t border-border-subtle pt-5">
              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={repoLabel}
                  className="inline-flex min-h-10 items-center gap-1.5 rounded-full bg-surface-container px-4 py-2 text-body-sm font-medium text-on-surface transition-colors duration-150 hover:bg-surface-container-high active:scale-[0.97]"
                >
                  <Icon name="code" className="size-4" />
                  <span>{codeLabel}</span>
                </a>
              )}
              {project.demoUrl && (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={visitLabel}
                  className="inline-flex min-h-10 items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-body-sm font-medium text-primary-foreground transition-[transform,opacity] duration-150 hover:opacity-90 active:scale-[0.97]"
                >
                  <Icon name="arrow-up-right" className="size-4" />
                  <span>{liveLabel}</span>
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </div>,
    document.body,
  );
}
