"use client";

import { AnimatePresence, motion } from "motion/react";
import { useId, useRef } from "react";
import { createPortal } from "react-dom";
import { Icon } from "@/components/ui/Icon";
import { useIsClient } from "@/hooks/useIsClient";
import { useModalBehavior } from "@/hooks/useModalBehavior";
import { EASE_UI, MODAL_SPRING } from "@/lib/motion";
import type { ProjectModalProps } from "@/types/ui";
import { ProjectModalContent } from "./ProjectModalContent";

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
}: ProjectModalProps) {
  const titleId = useId();
  const isClient = useIsClient();
  const isOpen = project !== null;
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useModalBehavior({
    isOpen,
    totalCount,
    closeButtonRef,
    onPrev,
    onNext,
    onClose,
  });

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

            <ProjectModalContent
              project={project}
              titleId={titleId}
              currentIndex={currentIndex}
              totalCount={totalCount}
              repoLabel={repoLabel}
              visitLabel={visitLabel}
              codeLabel={codeLabel}
              liveLabel={liveLabel}
              prevLabel={prevLabel}
              nextLabel={nextLabel}
              onPrev={onPrev}
              onNext={onNext}
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
