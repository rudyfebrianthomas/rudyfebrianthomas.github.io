"use client";

import Image from "next/image";
import { useState } from "react";
import { BentoCard } from "@/components/ui/BentoCard";
import { Icon, type IconName } from "@/components/ui/Icon";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { TechCategory, TechItem } from "@/lib/data";
import { getPortfolioContent, type Locale, useLocale } from "@/lib/i18n";

const TECH_ICON_MAP: Record<string, { src: string } | { icon: IconName }> = {
  RE: { src: "/icons/tech/react.svg" },
  NX: { src: "/icons/tech/nextjs.svg" },
  VU: { src: "/icons/tech/vue.svg" },
  RX: { src: "/icons/tech/redux.svg" },
  TW: { src: "/icons/tech/tailwindcss.svg" },
  ND: { src: "/icons/tech/nodejs.svg" },
  TS: { src: "/icons/tech/typescript.svg" },
  HC: { src: "/icons/tech/html-5.svg" },
  AG: { icon: "kanban" },
  JC: { src: "/icons/tech/git-icon.svg" },
  TM: { icon: "users" },
  LN: { icon: "languages" },
};

const SHORT_LABELS: Record<string, string> = {
  RE: "React",
  NX: "Next.js",
  VU: "Vue.js",
  RX: "Redux Toolkit",
  TW: "Tailwind CSS",
  ND: "Node.js",
  TS: "TypeScript",
  HC: "HTML5 & CSS3",
  AG: "Agile / Scrum",
  JC: "Git & Jira",
};

function getDockLabel(item: TechItem, locale: Locale): string {
  if (item.abbr === "TM") {
    return locale === "id" ? "Kolaborasi" : "Collaboration";
  }
  if (item.abbr === "LN") {
    return item.name;
  }
  return SHORT_LABELS[item.abbr] ?? item.name;
}

export function TechStack() {
  const [filter, setFilter] = useState<"all" | TechCategory>("all");
  const [locale] = useLocale();
  const { techStackSection } = getPortfolioContent(locale);

  const visible = techStackSection.items.filter(
    (item) => filter === "all" || item.category === filter,
  );

  const countFor = (id: "all" | TechCategory) =>
    id === "all"
      ? techStackSection.items.length
      : techStackSection.items.filter((item) => item.category === id).length;

  return (
    <Section id="tech-stack" className="gap-6">
      <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
        <SectionHeading>{techStackSection.heading}</SectionHeading>

        <div
          role="group"
          aria-label={techStackSection.filterGroupLabel}
          className="flex flex-wrap items-center gap-1 rounded-2xl bg-surface-container p-1 sm:rounded-full"
        >
          {techStackSection.filters.map(({ id, label }) => {
            const active = filter === id;
            return (
              <button
                key={id}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(id)}
                className={`inline-flex min-h-8 cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1 font-mono text-label-sm transition-[background-color,color,box-shadow] duration-150 ${
                  active
                    ? "bg-surface-container-lowest font-medium text-on-surface shadow-xs"
                    : "text-on-surface-variant hover:text-on-surface"
                }`}
              >
                <span>{label}</span>
                <span className="tabular-nums opacity-65">{countFor(id)}</span>
              </button>
            );
          })}
        </div>
      </div>

      <BentoCard className="rounded-3xl p-4 sm:p-6">
        <ul className="grid grid-cols-3 gap-2 sm:grid-cols-4 md:grid-cols-6">
          {visible.map((item) => {
            const entry = TECH_ICON_MAP[item.abbr];
            const hasSvg = Boolean(entry && "src" in entry);
            return (
              <li
                key={item.abbr}
                title={`${item.name} · ${item.badge}`}
                className="flex flex-col items-center justify-center gap-2 rounded-2xl px-2 py-3.5 text-center transition-colors duration-150 hover:bg-surface-container/70"
              >
                <div
                  aria-hidden="true"
                  className={`flex size-11 shrink-0 items-center justify-center rounded-xl ${
                    hasSvg
                      ? "bg-white dark:bg-zinc-100"
                      : "bg-surface-container text-on-surface"
                  }`}
                >
                  {entry && "src" in entry ? (
                    <Image
                      src={entry.src}
                      alt=""
                      width={24}
                      height={24}
                      className="size-6 object-contain"
                    />
                  ) : (
                    <Icon
                      name={entry?.icon ?? "code"}
                      className="size-5 text-on-surface"
                    />
                  )}
                </div>
                <span className="text-xs leading-tight font-medium text-on-surface-variant">
                  {getDockLabel(item, locale)}
                </span>
              </li>
            );
          })}
        </ul>
      </BentoCard>
    </Section>
  );
}
