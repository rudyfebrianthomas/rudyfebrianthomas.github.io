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
    <header className="fixed inset-x-0 top-3 z-50 px-4 sm:px-6">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-4 focus:z-60 focus:rounded-full focus:bg-primary focus:px-4 focus:py-2 focus:font-mono focus:text-label-sm focus:font-semibold focus:text-primary-foreground focus:shadow-md"
      >
        {content.header.skipToContent}
      </a>

      <div className="mx-auto flex h-13 w-full max-w-5xl items-center justify-between gap-3 rounded-full border border-border-subtle bg-surface-container-low/80 px-2.5 pl-3.5 shadow-(--bento-shadow) backdrop-blur-xl">
        <a
          href="#profile"
          onClick={() => setMenuOpen(false)}
          className="flex min-w-0 items-center gap-2.5 font-mono text-label-md font-semibold tracking-tight text-on-surface transition-opacity duration-150 hover:opacity-80"
        >
          <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-primary font-mono text-[11px] font-bold text-primary-foreground">
            RFT
          </span>
          <span className="hidden truncate sm:inline">{profile.name}</span>
        </a>

        <nav
          aria-label={content.header.mainNavLabel}
          className="hidden items-center gap-0.5 lg:flex"
        >
          {content.navLinks.map((link) => {
            const isActive = activeId === link.href.slice(1);
            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={isActive ? "location" : undefined}
                className={`rounded-full px-3 py-1.5 font-mono text-label-sm transition-colors duration-150 ${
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

        <div className="flex shrink-0 items-center gap-1.5">
          <LanguageToggle />
          <ThemeToggle />
          <a
            href={profile.resumeUrl}
            className="hidden h-9 items-center gap-1.5 rounded-full bg-primary px-3.5 text-body-sm font-medium text-primary-foreground transition-[transform,opacity] duration-150 hover:opacity-90 active:scale-[0.97] sm:inline-flex"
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
            className="inline-flex size-9 cursor-pointer items-center justify-center rounded-full border border-border-subtle bg-surface-container text-on-surface-variant transition-[transform,background-color,color,border-color] duration-150 hover:border-border-strong hover:bg-surface-container-high hover:text-on-surface active:scale-[0.96] lg:hidden"
          >
            <Icon
              name={menuOpen ? "close" : "menu"}
              className="text-[18px]"
            />
          </button>
        </div>
      </div>

      {menuOpen && (
        <div
          id="mobile-nav-drawer"
          className="mx-auto mt-2 max-w-5xl rounded-2xl border border-border-subtle bg-surface-container-low/95 p-3 shadow-(--bento-shadow-hover) backdrop-blur-xl lg:hidden"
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
                  className={`flex min-h-11 items-center justify-between rounded-xl px-3.5 py-2.5 font-mono text-body-sm transition-colors ${
                    isActive
                      ? "bg-surface-container font-medium text-on-surface"
                      : "text-on-surface-variant hover:bg-surface-container hover:text-on-surface"
                  }`}
                >
                  <span>{link.label}</span>
                  <Icon
                    name="arrow_forward"
                    className="text-[16px] text-on-surface-variant"
                  />
                </a>
              );
            })}
          </nav>
          <a
            href={profile.resumeUrl}
            onClick={() => setMenuOpen(false)}
            className="mt-2.5 flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-primary px-4 py-2.5 text-body-sm font-semibold text-primary-foreground transition-[transform,opacity] duration-150 hover:opacity-90 active:scale-[0.98]"
          >
            <Icon name="download" className="text-[18px]" />
            <span>{content.header.resumeLabel}</span>
          </a>
        </div>
      )}
    </header>
  );
}
