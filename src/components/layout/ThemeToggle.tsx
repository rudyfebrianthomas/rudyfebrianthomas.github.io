"use client";

import { useSyncExternalStore } from "react";
import { Icon } from "@/components/ui/Icon";
import { getPortfolioContent, useLocale } from "@/lib/i18n";

function subscribe(callback: () => void) {
  const observer = new MutationObserver(callback);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["class"],
  });
  return () => observer.disconnect();
}

function getSnapshot() {
  return document.documentElement.classList.contains("dark");
}

function getServerSnapshot() {
  return true;
}

export function ThemeToggle() {
  const [locale] = useLocale();
  const content = getPortfolioContent(locale);
  const isDark = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  );

  function toggleTheme() {
    const nextDark = document.documentElement.classList.toggle("dark");
    try {
      localStorage.setItem("theme", nextDark ? "dark" : "light");
    } catch {
      // Ignore storage errors in restricted environments.
    }
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={
        isDark ? content.header.themeToLight : content.header.themeToDark
      }
      className="flex size-9 cursor-pointer items-center justify-center rounded-full border border-border-subtle bg-surface-container text-on-surface-variant transition-[transform,background-color,color,border-color] duration-150 hover:border-border-strong hover:bg-surface-container-high hover:text-on-surface active:scale-[0.96]"
    >
      <Icon
        name={isDark ? "dark_mode" : "light_mode"}
        className="text-[18px]"
      />
    </button>
  );
}
