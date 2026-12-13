"use client";

import { Icon } from "@/components/ui/Icon";
import { useLocale } from "@/hooks/useLocale";
import { useTheme } from "@/hooks/useTheme";
import { getPortfolioContent } from "@/lib/i18n";

export function ThemeToggle() {
  const [locale] = useLocale();
  const [isDark, toggleTheme] = useTheme();
  const content = getPortfolioContent(locale);

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={
        isDark ? content.header.themeToLight : content.header.themeToDark
      }
      className="flex size-8 cursor-pointer items-center justify-center rounded-lg text-on-surface-variant transition-colors duration-150 hover:bg-surface-container hover:text-on-surface active:scale-[0.95]"
    >
      <Icon name={isDark ? "moon" : "sun"} className="size-4" />
    </button>
  );
}
