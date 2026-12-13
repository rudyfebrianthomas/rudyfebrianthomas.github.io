"use client";

import { useEffect, type RefObject } from "react";

/**
 * Manages modal body-scroll lock, focus capture/restoration, and
 * Escape / Left-Right arrow keyboard navigation while open.
 */
export function useModalBehavior({
  isOpen,
  totalCount,
  closeButtonRef,
  onPrev,
  onNext,
  onClose,
}: {
  isOpen: boolean;
  totalCount: number;
  closeButtonRef: RefObject<HTMLButtonElement | null>;
  onPrev: () => void;
  onNext: () => void;
  onClose: () => void;
}) {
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
  }, [isOpen, closeButtonRef]);

  useEffect(() => {
    if (!isOpen) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      if (totalCount <= 1 || e.altKey || e.ctrlKey || e.metaKey) return;
      if (e.key === "ArrowLeft") onPrev();
      else if (e.key === "ArrowRight") onNext();
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, totalCount, onClose, onPrev, onNext]);
}
