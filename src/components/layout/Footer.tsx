"use client";

import { Icon } from "@/components/ui/Icon";
import { profile, socialLinks } from "@/lib/data";
import { getPortfolioContent, useLocale } from "@/lib/i18n";
import { externalLinkProps } from "@/lib/url";
import { CurrentYear } from "./CurrentYear";

export function Footer() {
  const [locale] = useLocale();
  const content = getPortfolioContent(locale);

  return (
    <footer className="relative z-10 w-full border-t border-border-subtle py-8">
      <div className="mx-auto flex w-full max-w-5xl flex-col items-center justify-between gap-4 px-4 text-center sm:flex-row sm:px-6 sm:text-left">
        <p className="text-body-sm text-on-surface-variant">
          © <CurrentYear buildYear={new Date().getFullYear()} /> {profile.name}
          . {content.footer.rights}
        </p>
        <div className="flex flex-wrap items-center justify-center gap-1">
          {socialLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              aria-label={link.label}
              title={link.label}
              {...externalLinkProps(link.external)}
              className="inline-flex size-9 items-center justify-center rounded-lg text-on-surface-variant transition-colors duration-150 hover:bg-surface-container hover:text-on-surface active:scale-[0.95]"
            >
              <Icon name={link.icon} className="size-4" />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
