"use client";

import Image from "next/image";
import { BentoCard } from "@/components/ui/BentoCard";
import { Icon, type IconName } from "@/components/ui/Icon";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { TechCategory, TechItem } from "@/lib/data";
import { getPortfolioContent, type Locale, useLocale } from "@/lib/i18n";

const TECH_ICON_MAP: Record<
  string,
  { src: string; invertInDark?: boolean } | { icon: IconName }
> = {
  RE: { src: "/icons/tech/react.svg" },
  NX: { src: "/icons/tech/nextjs.svg", invertInDark: true },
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

const CATEGORY_ORDER: readonly { id: TechCategory; icon: IconName }[] = [
  { id: "core", icon: "code" },
  { id: "methodology", icon: "wrench" },
  { id: "languages", icon: "languages" },
];

const SHORT_LABELS: Record<string, string> = {
  RE: "React",
  NX: "Next.js",
  VU: "Vue.js",
  RX: "Redux",
  TW: "Tailwind",
  ND: "Node.js",
  TS: "TypeScript",
  HC: "HTML & CSS",
  AG: "Agile",
  JC: "Git & Jira",
  LN: "ID & EN",
};

function getDockLabel(item: TechItem, locale: Locale): string {
  if (item.abbr === "TM") {
    return locale === "id" ? "Kolaborasi" : "Teamwork";
  }
  return SHORT_LABELS[item.abbr] ?? item.name;
}

export function TechStack() {
  const [locale] = useLocale();
  const { techStackSection } = getPortfolioContent(locale);

  const labelForCategory = (id: TechCategory) =>
    techStackSection.filters.find((f) => f.id === id)?.label ?? id;

  return (
    <Section id="tech-stack" className="gap-6">
      <SectionHeading>{techStackSection.heading}</SectionHeading>

      <BentoCard className="flex flex-col gap-8 rounded-3xl p-6 sm:p-8">
        {CATEGORY_ORDER.map(({ id, icon }) => {
          const items = techStackSection.items.filter(
            (item) => item.category === id,
          );
          if (items.length === 0) return null;

          return (
            <div key={id} className="flex flex-col gap-4">
              <h3 className="flex items-center gap-2 font-mono text-label-md font-semibold tracking-wider uppercase text-on-surface">
                <Icon
                  name={icon}
                  className="size-4 text-on-surface-variant"
                />
                <span>{labelForCategory(id)}</span>
              </h3>

              <ul className="flex flex-wrap gap-4 sm:gap-5">
                {items.map((item) => {
                  const entry = TECH_ICON_MAP[item.abbr];
                  return (
                    <li
                      key={item.abbr}
                      title={`${item.name} · ${item.badge}`}
                      className="group flex w-16 flex-col items-center gap-2 sm:w-18"
                    >
                      <div
                        aria-hidden="true"
                        className="flex size-14 items-center justify-center rounded-2xl border border-border-subtle bg-surface-container transition-[transform,border-color,background-color] duration-150 group-hover:-translate-y-0.5 group-hover:border-border-strong group-hover:bg-surface-container-high sm:size-16"
                      >
                        {entry && "src" in entry ? (
                          <Image
                            src={entry.src}
                            alt=""
                            width={32}
                            height={32}
                            className={`size-7 object-contain sm:size-8 ${
                              entry.invertInDark ? "dark:invert" : ""
                            }`}
                          />
                        ) : (
                          <Icon
                            name={entry?.icon ?? "code"}
                            className="size-6 text-on-surface sm:size-7"
                          />
                        )}
                      </div>
                      <span className="text-center font-mono text-[11px] leading-tight tracking-wide uppercase text-on-surface-variant transition-colors duration-150 group-hover:text-on-surface">
                        {getDockLabel(item, locale)}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>
          );
        })}
      </BentoCard>
    </Section>
  );
}
