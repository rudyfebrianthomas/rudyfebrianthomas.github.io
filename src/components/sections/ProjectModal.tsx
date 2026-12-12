"use client";

import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { useEffect, useId, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { Icon } from "@/components/ui/Icon";
import { TagList } from "@/components/ui/Tag";
import type { ProjectItem } from "@/lib/data";
import { getHostname } from "@/lib/url";

const emptySubscribe = () => () => {};
const EASE_UI = [0.23, 1, 0.32, 1] as const;

export function ProjectModal({
  project,
  repoLabel,
  visitLabel,
  codeLabel,
  liveLabel,
  closeLabel,
  onClose,
}: {
  project: ProjectItem | null;
  repoLabel: string;
  visitLabel: string;
  codeLabel: string;
  liveLabel: string;
  closeLabel: string;
  onClose: () => void;
}) {
  const titleId = useId();
  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );
  const isOpen = project !== null;

  useEffect(() => {
    if (!isOpen) return;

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
  }, [isOpen, onClose]);

  if (!isClient) return null;

  return createPortal(
    <AnimatePresence>
      {project && (
        <motion.div
          key={project.name}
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
            transition={{
              type: "spring",
              stiffness: 360,
              damping: 28,
              mass: 0.85,
            }}
            className="relative flex w-full max-w-3xl flex-col overflow-hidden rounded-3xl border-2 border-border-subtle bg-surface-container-low shadow-2xl will-change-transform"
          >
            <div className="relative aspect-[1200/630] max-h-[38vh] w-full shrink-0 overflow-hidden border-b border-border-subtle bg-surface-container sm:max-h-[42vh]">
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

              {(project.repoUrl || project.demoUrl) && (
                <div className="flex flex-wrap items-center gap-2.5 border-t border-border-subtle pt-3.5 sm:pt-4">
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
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
