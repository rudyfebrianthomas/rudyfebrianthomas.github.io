"use client";

import { motion } from "motion/react";
import { useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { useActiveSection } from "@/hooks/useActiveSection";
import { useLocale } from "@/hooks/useLocale";
import { navLinks, profile } from "@/lib/data";
import { getPortfolioContent } from "@/lib/i18n";
import { NAV_SPRING } from "@/lib/motion";
import { LanguageToggle } from "./LanguageToggle";
import { MobileNavDrawer } from "./MobileNavDrawer";
import { ThemeToggle } from "./ThemeToggle";

const SECTION_IDS = navLinks.map((link) => link.href.slice(1));

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const activeId = useActiveSection(SECTION_IDS);
  const [locale] = useLocale();
  const content = getPortfolioContent(locale);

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
                    transition={NAV_SPRING}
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

      <MobileNavDrawer
        isOpen={menuOpen}
        activeId={activeId}
        navLinks={content.navLinks}
        menuTitle={content.header.menuTitle}
        resumeLabel={content.header.resumeLabel}
        resumeUrl={profile.resumeUrl}
        onClose={() => setMenuOpen(false)}
      />
    </header>
  );
}
