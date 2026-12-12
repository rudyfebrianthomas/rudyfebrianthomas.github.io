"use client";

import Image from "next/image";
import { Icon } from "@/components/ui/Icon";
import { Section } from "@/components/ui/Section";
import { profile, socialLinks } from "@/lib/data";
import { getPortfolioContent, useLocale } from "@/lib/i18n";
import { externalLinkProps } from "@/lib/url";

export function Profile() {
  const [locale] = useLocale();
  const content = getPortfolioContent(locale);
  const { profileSection, contactSection } = content;

  return (
    <Section
      id="profile"
      bordered={false}
      className="gap-8 pt-2 pb-2 sm:gap-10 sm:pt-6 motion-safe:animate-in motion-safe:fade-in-0 motion-safe:slide-in-from-bottom-2 motion-safe:duration-500 motion-safe:fill-mode-both"
    >
      <div className="grid w-full grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="flex flex-col items-start gap-5 lg:col-span-8">
          <p className="inline-flex items-center gap-2 rounded-full border border-border-subtle bg-surface-container-low px-3 py-1 font-mono text-label-sm text-on-surface-variant">
            <span
              className="size-2 rounded-full bg-status-available"
              aria-hidden="true"
            />
            <span>{profileSection.badge}</span>
          </p>

          <h1 className="text-display-hero-mobile tracking-tight text-on-surface sm:text-display-hero">
            {profile.name}
          </h1>

          <p className="text-headline-md font-medium text-on-surface-variant">
            <span className="font-semibold text-primary">
              {profileSection.roles[0]}
            </span>
            {profileSection.roles[1] && (
              <span> · {profileSection.roles[1]}</span>
            )}
          </p>

          <p className="max-w-2xl text-body-md text-on-surface-variant sm:text-body-lg">
            {profileSection.summary}
          </p>

          <div className="flex w-full flex-col gap-3 pt-1 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center">
            <a
              href="#contact"
              className="group inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-body-sm font-semibold text-primary-foreground transition-opacity duration-150 hover:opacity-90"
            >
              <span>{profileSection.primaryCta}</span>
              <Icon
                name="arrow_forward"
                className="text-[18px] transition-transform duration-150 group-hover:translate-x-0.5"
              />
            </a>
            <a
              href="#projects"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-border-strong bg-surface-container-low px-5 py-2.5 text-body-sm font-medium text-on-surface transition-colors duration-150 hover:border-primary hover:text-primary"
            >
              <Icon name="terminal" className="text-[18px] text-primary" />
              <span>{profileSection.secondaryCta}</span>
            </a>
          </div>

          <ul className="flex flex-wrap items-center gap-2 pt-1">
            {socialLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  {...externalLinkProps(link.external)}
                  className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-border-subtle bg-surface-container-low px-3 py-1.5 font-mono text-label-sm text-on-surface-variant transition-colors duration-150 hover:border-border-strong hover:text-on-surface"
                >
                  <Icon
                    name={link.icon}
                    className="text-[16px] text-primary"
                  />
                  <span>{link.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex justify-center lg:col-span-4 lg:justify-end">
          <div className="w-full max-w-72 rounded-2xl border border-border-subtle bg-surface-container-low p-2.5 shadow-xs sm:max-w-80">
            <div className="overflow-hidden rounded-xl bg-surface-container">
              <Image
                src="/images/avatar.webp"
                alt={profileSection.avatarAlt}
                width={640}
                height={640}
                priority
                className="aspect-square size-full object-cover"
              />
            </div>
            <div className="flex items-center justify-between gap-2 px-1.5 pt-2.5 pb-0.5 font-mono text-label-sm text-on-surface-variant">
              <span className="inline-flex items-center gap-1">
                <Icon
                  name="location_on"
                  className="text-[15px] text-primary"
                />
                <span>{profile.location}</span>
              </span>
              <span className="truncate">{contactSection.timezone}</span>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
