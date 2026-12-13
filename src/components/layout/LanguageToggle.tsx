"use client";

import { useLocale } from "@/hooks/useLocale";
import { getPortfolioContent } from "@/lib/i18n";

export function LanguageToggle() {
  const [locale, setLocale] = useLocale();
  const content = getPortfolioContent(locale);
  const nextLocale = locale === "en" ? "id" : "en";

  return (
    <button
      type="button"
      onClick={() => setLocale(nextLocale)}
      aria-label={content.header.languageToggleLabel}
      title={content.header.languageToggleLabel}
      className="flex size-8 cursor-pointer items-center justify-center rounded-lg font-mono text-label-sm font-semibold uppercase text-on-surface-variant transition-colors duration-150 hover:bg-surface-container hover:text-on-surface active:scale-[0.95]"
    >
      {locale.toUpperCase()}
    </button>
  );
}
