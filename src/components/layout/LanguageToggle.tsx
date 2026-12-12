"use client";

import { getPortfolioContent, useLocale } from "@/lib/i18n";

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
      className="flex size-10 cursor-pointer items-center justify-center rounded-lg border border-border-subtle bg-surface-container-low font-mono text-label-sm font-semibold uppercase text-on-surface-variant transition-colors duration-150 hover:border-border-strong hover:bg-surface-container hover:text-on-surface lg:size-9"
    >
      {locale.toUpperCase()}
    </button>
  );
}
