"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect } from "react";
import { Icon } from "@/components/ui/Icon";
import { EASE_UI } from "@/lib/motion";
import type { MobileNavDrawerProps } from "@/types/ui";

export function MobileNavDrawer({
  isOpen,
  activeId,
  navLinks,
  menuTitle,
  resumeLabel,
  resumeUrl,
  onClose,
}: MobileNavDrawerProps) {
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          id="mobile-nav-drawer"
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.2, ease: EASE_UI }}
          className="border-t border-border-subtle bg-surface/95 px-4 pt-3 pb-5 shadow-lg backdrop-blur-xl sm:px-6 lg:hidden"
        >
          <nav
            aria-label={menuTitle}
            className="mx-auto flex max-w-5xl flex-col gap-1"
          >
            {navLinks.map((link) => {
              const isActive = activeId === link.href.slice(1);
              return (
                <a
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? "location" : undefined}
                  onClick={onClose}
                  className={`flex min-h-11 items-center justify-between rounded-xl px-3 py-2 font-mono text-body-sm transition-colors ${
                    isActive
                      ? "bg-surface-container font-medium text-on-surface"
                      : "text-on-surface-variant hover:bg-surface-container hover:text-on-surface"
                  }`}
                >
                  <span>{link.label}</span>
                  <Icon
                    name="arrow-right"
                    className="size-4 text-on-surface-variant"
                  />
                </a>
              );
            })}
          </nav>
          <div className="mx-auto mt-3 max-w-5xl">
            <a
              href={resumeUrl}
              onClick={onClose}
              className="flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-primary px-4 py-2.5 text-body-sm font-semibold text-primary-foreground transition-[transform,opacity] duration-150 hover:opacity-90 active:scale-[0.98]"
            >
              <Icon name="download" className="size-4" />
              <span>{resumeLabel}</span>
            </a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
