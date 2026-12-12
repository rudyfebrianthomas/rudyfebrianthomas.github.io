"use client";

import Image from "next/image";
import { BentoCard } from "@/components/ui/BentoCard";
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
      className="pt-2 motion-safe:animate-in motion-safe:fade-in-0 motion-safe:slide-in-from-bottom-2 motion-safe:duration-500 motion-safe:fill-mode-both"
    >
      <div className="grid w-full grid-cols-1 gap-4 lg:grid-cols-12">
        <BentoCard className="flex flex-col justify-between gap-8 rounded-3xl p-7 sm:p-10 lg:col-span-8">
          <div className="flex flex-col items-start gap-4">
            <p className="inline-flex items-center gap-2 font-mono text-label-sm text-on-surface-variant">
              <span className="relative flex size-2" aria-hidden="true">
                <span className="absolute inline-flex size-full rounded-full bg-status-available opacity-75 motion-safe:animate-ping" />
                <span className="relative inline-flex size-2 rounded-full bg-status-available" />
              </span>
              <span>{profileSection.badge}</span>
            </p>

            <h1 className="text-display-hero-mobile font-semibold tracking-[-0.03em] text-on-surface sm:text-5xl sm:leading-[1.08]">
              {profile.name}
            </h1>

            <p className="text-headline-sm font-medium text-on-surface-variant sm:text-headline-md">
              <span className="text-on-surface">{profileSection.roles[0]}</span>
              {profileSection.roles[1] && (
                <span> · {profileSection.roles[1]}</span>
              )}
            </p>

            <p className="max-w-xl text-body-md leading-relaxed text-on-surface-variant">
              {profileSection.summary}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href="#contact"
                className="group inline-flex min-h-10 items-center justify-center gap-2 rounded-full bg-primary px-5 py-2 text-body-sm font-semibold text-primary-foreground transition-[transform,opacity] duration-150 hover:opacity-90 active:scale-[0.97]"
              >
                <span>{profileSection.primaryCta}</span>
                <Icon
                  name="arrow-right"
                  className="size-4 transition-transform duration-150 group-hover:translate-x-0.5"
                />
              </a>
              <a
                href="#projects"
                className="inline-flex min-h-10 items-center justify-center gap-2 rounded-full bg-surface-container px-5 py-2 text-body-sm font-medium text-on-surface transition-colors duration-150 hover:bg-surface-container-high active:scale-[0.97]"
              >
                <span>{profileSection.secondaryCta}</span>
              </a>
            </div>

            <ul className="flex flex-wrap items-center gap-1">
              {socialLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    aria-label={link.label}
                    title={link.label}
                    {...externalLinkProps(link.external)}
                    className="inline-flex size-9 items-center justify-center rounded-full text-on-surface-variant transition-colors duration-150 hover:bg-surface-container hover:text-on-surface active:scale-[0.95]"
                  >
                    <Icon name={link.icon} className="size-4" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </BentoCard>

        <BentoCard className="relative min-h-72 rounded-3xl p-0 sm:min-h-80 lg:col-span-4">
          <Image
            src="/images/avatar.webp"
            alt={profileSection.avatarAlt}
            width={640}
            height={640}
            priority
            className="size-full object-cover transition-transform duration-500 ease-out hover:scale-[1.02]"
          />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 bg-linear-to-t from-black/65 via-black/25 to-transparent px-5 pt-12 pb-4 font-mono text-label-sm text-white">
            <span className="inline-flex items-center gap-1.5">
              <Icon name="map-pin" className="size-3.5" />
              <span>{profile.location}</span>
            </span>
            <span className="truncate opacity-85">{contactSection.timezone}</span>
          </div>
        </BentoCard>
      </div>
    </Section>
  );
}
