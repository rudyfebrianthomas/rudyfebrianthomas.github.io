"use client";

import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { useEffect, useId, useRef } from "react";
import { createPortal } from "react-dom";
import { Icon } from "@/components/ui/Icon";
import { TagList } from "@/components/ui/Tag";
import { useIsClient } from "@/hooks/useIsClient";
import type { ProjectItem } from "@/lib/data";
import { EASE_UI, MODAL_SPRING } from "@/lib/motion";
import { getHostname } from "@/lib/url";

export function ProjectModal({
  project,
  currentIndex,
  totalCount,
  repoLabel,
  visitLabel,
  codeLabel,
  liveLabel,
  closeLabel,
  prevLabel,
  nextLabel,
  onPrev,
  onNext,
  onClose,
}: {
  project: ProjectItem | null;
  currentIndex: number;
  totalCount: number;
  repoLabel: string;
  visitLabel: string;
  codeLabel: string;
  liveLabel: string;
  closeLabel: string;
  prevLabel: string;
  nextLabel: string;
  onPrev: () => void;
  onNext: () => void;
  onClose: () => void;
}) {
  const titleId = useId();
  const isClient = useIsClient();
  const isOpen = project !== null;
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const previouslyFocused =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const raf = requestAnimationFrame(() => {
      closeButtonRef.current?.focus({ preventScroll: true });
    });

    return () => {
      cancelAnimationFrame(raf);
      document.body.style.overflow = previousOverflow;
      previouslyFocused?.focus({ preventScroll: true });
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      } else if (
        e.key === "ArrowLeft" &&
        totalCount > 1 &&
        !e.altKey &&
        !e.ctrlKey &&
        !e.metaKey
      ) {
        onPrev();
      } else if (
        e.key === "ArrowRight" &&
        totalCount > 1 &&
        !e.altKey &&
        !e.ctrlKey &&
        !e.metaKey
      ) {
        onNext();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, totalCount, onClose, onPrev, onNext]);

  if (!isClient) return null;

  return createPortal(
    <AnimatePresence>
      {project && (
        <motion.div
          key="project-modal-backdrop"
          data-lenis-prevent
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22, ease: EASE_UI }}
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
          className="fixed inset-0 z-60 flex items-center justify-center bg-black/60 p-3 backdrop-blur-sm sm:p-6"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{
              opacity: 0,
              scale: 0.96,
              y: 8,
              transition: { duration: 0.18, ease: EASE_UI },
            }}
            transition={MODAL_SPRING}
            className="relative flex w-full max-w-3xl flex-col overflow-hidden rounded-3xl border-2 border-border-subtle bg-surface-container-low shadow-2xl will-change-transform"
          >
            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label={closeLabel}
              className="absolute top-3 right-3 z-10 flex size-9 cursor-pointer items-center justify-center rounded-full border border-border-subtle bg-surface-container-lowest/90 text-on-surface shadow-xs backdrop-blur-md transition-colors duration-150 hover:bg-surface-container active:scale-[0.95]"
            >
              <Icon name="close" className="size-4.5" />
            </button>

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
                        target="_blank"
                        rel="noreferrer"
                        aria-label={visitLabel}
                        className="inline-flex w-fit max-w-full items-center gap-2 font-mono text-label-sm text-on-surface-variant transition-colors hover:text-on-surface"
                      >
                        <span
                          aria-hidden="true"
                          className="size-2 shrink-0 rounded-full bg-status-available"
                        />
                        <span className="truncate">
                          {getHostname(project.demoUrl)}
                        </span>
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
                          target="_blank"
                          rel="noreferrer"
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
                          target="_blank"
                          rel="noreferrer"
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
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
