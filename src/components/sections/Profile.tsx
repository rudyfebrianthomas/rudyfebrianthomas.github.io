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
      className="gap-4 pt-2 motion-safe:animate-in motion-safe:fade-in-0 motion-safe:slide-in-from-bottom-2 motion-safe:duration-500 motion-safe:fill-mode-both"
    >
      <div className="grid w-full grid-cols-1 gap-4 lg:grid-cols-12">
        <BentoCard className="flex flex-col justify-between gap-6 rounded-3xl p-6 sm:p-9 lg:col-span-8 lg:p-10">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 right-0 size-56 bg-[radial-gradient(var(--color-on-surface)_1px,transparent_1px)] bg-size-[16px_16px] opacity-[0.06] mask-[radial-gradient(ellipse_at_top_right,black,transparent_72%)]"
          />

          <div className="relative flex flex-col items-start gap-5">
            <p className="inline-flex items-center gap-2 rounded-full border border-border-subtle bg-surface-container px-3 py-1 font-mono text-label-sm text-on-surface-variant">
              <span className="relative flex size-2" aria-hidden="true">
                <span className="absolute inline-flex size-full rounded-full bg-status-available opacity-75 motion-safe:animate-ping" />
                <span className="relative inline-flex size-2 rounded-full bg-status-available" />
              </span>
              <span>{profileSection.badge}</span>
            </p>

            <h1 className="bg-linear-to-b from-on-surface to-on-surface/70 bg-clip-text text-display-hero-mobile tracking-tight text-transparent sm:text-display-hero">
              {profile.name}
            </h1>

            <p className="text-headline-md font-medium text-on-surface-variant">
              <span className="font-semibold text-on-surface">
                {profileSection.roles[0]}
              </span>
              {profileSection.roles[1] && (
                <span> · {profileSection.roles[1]}</span>
              )}
            </p>

            <p className="max-w-2xl text-body-md text-on-surface-variant sm:text-body-lg">
              {profileSection.summary}
            </p>
          </div>

          <div className="relative flex w-full flex-col gap-3 pt-1 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center">
            <a
              href="#contact"
              className="group inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-primary px-6 py-2.5 text-body-sm font-semibold text-primary-foreground transition-[transform,opacity] duration-150 hover:opacity-90 active:scale-[0.97]"
            >
              <span>{profileSection.primaryCta}</span>
              <Icon
                name="arrow_forward"
                className="text-[18px] transition-transform duration-150 group-hover:translate-x-0.5"
              />
            </a>
            <a
              href="#projects"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-border-strong bg-surface-container px-5 py-2.5 text-body-sm font-medium text-on-surface transition-[transform,background-color,border-color] duration-150 hover:bg-surface-container-high active:scale-[0.97]"
            >
              <Icon name="terminal" className="text-[18px]" />
              <span>{profileSection.secondaryCta}</span>
            </a>
          </div>
        </BentoCard>

        <BentoCard className="flex flex-col rounded-3xl p-2.5 lg:col-span-4">
          <div className="relative min-h-72 flex-1 overflow-hidden rounded-2xl bg-surface-container sm:min-h-80">
            <Image
              src="/images/avatar.webp"
              alt={profileSection.avatarAlt}
              width={640}
              height={640}
              priority
              className="size-full object-cover transition-transform duration-500 ease-out hover:scale-[1.03]"
            />
            <div className="absolute inset-x-2.5 bottom-2.5 flex items-center justify-between gap-2 rounded-xl border border-white/15 bg-black/55 px-3 py-2 font-mono text-label-sm text-white backdrop-blur-md">
              <span className="inline-flex items-center gap-1">
                <Icon name="location_on" className="text-[15px]" />
                <span>{profile.location}</span>
              </span>
              <span className="truncate">{contactSection.timezone}</span>
            </div>
          </div>
        </BentoCard>

        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:col-span-12 lg:grid-cols-6">
          {socialLinks.map((link) => (
            <BentoCard key={link.href} as="li" className="rounded-2xl">
              <a
                href={link.href}
                {...externalLinkProps(link.external)}
                className="group flex min-h-12 items-center justify-between gap-2 px-4 py-3 text-body-sm font-medium text-on-surface-variant transition-colors duration-150 hover:text-on-surface"
              >
                <span className="flex min-w-0 items-center gap-2">
                  <Icon
                    name={link.icon}
                    className="shrink-0 text-[18px] text-on-surface"
                  />
                  <span className="truncate">{link.label}</span>
                </span>
                <Icon
                  name="north_east"
                  className="shrink-0 text-[15px] opacity-60 transition-[transform,opacity] duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
                />
              </a>
            </BentoCard>
          ))}
        </ul>
      </div>
    </Section>
  );
}
