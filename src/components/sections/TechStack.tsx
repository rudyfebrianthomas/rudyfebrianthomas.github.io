"use client";

import Image from "next/image";
import { useState } from "react";
import { BentoCard } from "@/components/ui/BentoCard";
import { Icon, type IconName } from "@/components/ui/Icon";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { TechCategory } from "@/lib/data";
import { getPortfolioContent, useLocale } from "@/lib/i18n";

const TECH_ICON_MAP: Record<
  string,
  { src: string } | { icon: IconName }
> = {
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

      <ul className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((item) => {
          const icon = TECH_ICON_MAP[item.abbr];
          const hasSvg = Boolean(icon && "src" in icon);
          return (
            <BentoCard
              key={item.abbr}
              as="li"
              className="flex flex-col gap-3 rounded-2xl p-5"
            >
              <div className="flex items-center gap-3">
                <div
                  aria-hidden="true"
                  className={`flex size-10 shrink-0 items-center justify-center rounded-xl ${
                    hasSvg
                      ? "bg-white dark:bg-zinc-100"
                      : "bg-surface-container text-on-surface"
                  }`}
                >
                  {icon && "src" in icon ? (
                    <Image
                      src={icon.src}
                      alt=""
                      width={22}
                      height={22}
                      className="size-5.5 object-contain"
                    />
                  ) : (
                    <Icon
                      name={icon?.icon ?? "code"}
                      className="size-4.5 text-on-surface"
                    />
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="truncate text-body-md font-semibold tracking-tight text-on-surface">
                    {item.name}
                  </h3>
                  <p className="truncate font-mono text-label-sm text-on-surface-variant">
                    {item.badge}
                  </p>
                </div>
              </div>

              <p className="text-body-sm leading-relaxed text-on-surface-variant">
                {item.detail}
              </p>
            </BentoCard>
          );
        })}
      </ul>
    </Section>
  );
}
