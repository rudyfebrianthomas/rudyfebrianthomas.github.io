"use client";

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
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border-subtle bg-surface/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-4 focus:z-60 focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:font-mono focus:text-label-sm focus:font-semibold focus:text-primary-foreground focus:shadow-md"
        >
          {content.header.skipToContent}
        </a>

        <a
          href="#profile"
          onClick={() => setMenuOpen(false)}
          className="flex min-w-0 items-center gap-2.5 font-mono text-label-md font-semibold tracking-tight text-on-surface transition-opacity duration-150 hover:opacity-80"
        >
          <span className="flex size-7 shrink-0 items-center justify-center rounded-md bg-primary font-mono text-[11px] font-bold text-primary-foreground">
            RFT
          </span>
          <span className="truncate">{profile.name}</span>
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
                className={`rounded-lg px-3 py-1.5 font-mono text-label-sm transition-colors duration-150 ${
                  isActive
                    ? "bg-surface-container font-medium text-on-surface"
                    : "text-on-surface-variant hover:text-on-surface"
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <LanguageToggle />
          <ThemeToggle />
          <a
            href={profile.resumeUrl}
            className="hidden min-h-9 items-center gap-1.5 rounded-lg border border-border-strong bg-surface-container-low px-3 py-1.5 text-body-sm font-medium text-on-surface transition-colors duration-150 hover:border-primary hover:text-primary sm:inline-flex"
          >
            <Icon name="download" className="text-[16px]" />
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
            className="inline-flex size-10 cursor-pointer items-center justify-center rounded-lg border border-border-subtle bg-surface-container-low text-on-surface-variant transition-colors hover:border-border-strong hover:bg-surface-container hover:text-on-surface lg:hidden"
          >
            <Icon
              name={menuOpen ? "close" : "menu"}
              className="text-[20px]"
            />
          </button>
        </div>
      </div>

      {menuOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-t border-border-subtle bg-surface/95 px-4 pt-3 pb-5 shadow-lg backdrop-blur-md sm:px-6 lg:hidden"
        >
          <nav
            aria-label={content.header.menuTitle}
            className="flex flex-col gap-1"
          >
            {content.navLinks.map((link) => {
              const isActive = activeId === link.href.slice(1);
              return (
                <a
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? "location" : undefined}
                  onClick={() => setMenuOpen(false)}
                  className={`flex min-h-11 items-center justify-between rounded-lg px-3.5 py-2.5 font-mono text-body-sm transition-colors ${
                    isActive
                      ? "bg-surface-container font-medium text-on-surface"
                      : "text-on-surface-variant hover:bg-surface-container hover:text-on-surface"
                  }`}
                >
                  <span>{link.label}</span>
                  <Icon
                    name="arrow_forward"
                    className="text-[16px] text-primary"
                  />
                </a>
              );
            })}
          </nav>
          <a
            href={profile.resumeUrl}
            onClick={() => setMenuOpen(false)}
            className="mt-3 flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-body-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
          >
            <Icon name="download" className="text-[18px]" />
            <span>{content.header.resumeLabel}</span>
          </a>
        </div>
      )}
    </header>
  );
}
