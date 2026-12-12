"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { profile } from "@/lib/data";
import { getPortfolioContent, useLocale } from "@/lib/i18n";
import { LanguageToggle } from "./LanguageToggle";
import { ThemeToggle } from "./ThemeToggle";

const SECTION_IDS = [
  "profile",
  "experience",
  "education",
  "tech-stack",
  "projects",
  "contact",
] as const;

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>("profile");
  const [locale] = useLocale();
  const content = getPortfolioContent(locale);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  useEffect(() => {
    const sections = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null,
    );
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) => a.boundingClientRect.top - b.boundingClientRect.top,
          );
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-20% 0px -65% 0px" },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border-subtle bg-surface/80 backdrop-blur-xl">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-4 focus:z-60 focus:rounded-full focus:bg-primary focus:px-4 focus:py-2 focus:font-mono focus:text-label-sm focus:font-semibold focus:text-primary-foreground focus:shadow-md"
      >
        {content.header.skipToContent}
      </a>

      <div className="mx-auto flex h-14 w-full max-w-5xl items-center justify-between gap-4 px-4 sm:px-6">
        <a
          href="#profile"
          onClick={() => setMenuOpen(false)}
          className="min-w-0 truncate font-mono text-label-md font-semibold tracking-tight text-on-surface transition-opacity duration-150 hover:opacity-75"
        >
          {profile.name}
        </a>

        <nav
          aria-label={content.header.mainNavLabel}
          className="hidden items-center gap-1 lg:flex"
        >
          {content.navLinks.map((link) => {
            const isActive = activeId === link.href.slice(1);
            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={isActive ? "location" : undefined}
                className={`relative rounded-lg px-2.5 py-1.5 font-mono text-label-sm transition-colors duration-150 ${
                  isActive
                    ? "font-medium text-on-surface"
                    : "text-on-surface-variant hover:text-on-surface"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="active-nav-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-lg bg-surface-container"
                  />
                )}
                {link.label}
              </a>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-1.5">
          <LanguageToggle />
          <ThemeToggle />
          <a
            href={profile.resumeUrl}
            className="hidden h-8 items-center gap-1.5 rounded-full bg-primary px-3.5 text-xs font-medium text-primary-foreground transition-[transform,opacity] duration-150 hover:opacity-90 active:scale-[0.97] sm:inline-flex"
          >
            <Icon name="download" className="size-3.5" />
            <span>{content.header.resumeLabel}</span>
          </a>
          <button
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={
              menuOpen
                ? content.header.closeMenuLabel
                : content.header.openMenuLabel
            }
            onClick={() => setMenuOpen((open) => !open)}
            className="inline-flex size-8 cursor-pointer items-center justify-center rounded-lg text-on-surface-variant transition-colors duration-150 hover:bg-surface-container hover:text-on-surface active:scale-[0.95] lg:hidden"
          >
            <Icon
              name={menuOpen ? "close" : "menu"}
              className="size-4.5"
            />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
            className="border-t border-border-subtle bg-surface/95 px-4 pt-3 pb-5 shadow-lg backdrop-blur-xl sm:px-6 lg:hidden"
          >
            <nav
              aria-label={content.header.menuTitle}
              className="mx-auto flex max-w-5xl flex-col gap-1"
            >
              {content.navLinks.map((link) => {
                const isActive = activeId === link.href.slice(1);
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    aria-current={isActive ? "location" : undefined}
                    onClick={() => setMenuOpen(false)}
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
                href={profile.resumeUrl}
                onClick={() => setMenuOpen(false)}
                className="flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-primary px-4 py-2.5 text-body-sm font-semibold text-primary-foreground transition-[transform,opacity] duration-150 hover:opacity-90 active:scale-[0.98]"
              >
                <Icon name="download" className="size-4" />
                <span>{content.header.resumeLabel}</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
