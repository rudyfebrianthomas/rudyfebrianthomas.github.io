"use client";

import Image from "next/image";
import { useState } from "react";
import { BentoCard } from "@/components/ui/BentoCard";
import { Icon, type IconName } from "@/components/ui/Icon";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { TechCategory } from "@/lib/data";
import { getPortfolioContent, useLocale } from "@/lib/i18n";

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

function TechIconBox({
  abbr,
  boxClass,
  svgClass,
  iconClass,
}: {
  abbr: string;
  boxClass: string;
  svgClass: string;
  iconClass: string;
}) {
  const entry = TECH_ICON_MAP[abbr];
  const hasSvg = Boolean(entry && "src" in entry);

  return (
    <div
      aria-hidden="true"
      className={`flex shrink-0 items-center justify-center rounded-xl ${boxClass} ${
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
          className={`object-contain ${svgClass}`}
        />
      ) : (
        <Icon
          name={entry?.icon ?? "code"}
          className={`text-on-surface ${iconClass}`}
        />
      )}
    </div>
  );
}

export function TechStack() {
  const [filter, setFilter] = useState<"all" | TechCategory>("all");
  const [locale] = useLocale();
  const { techStackSection } = getPortfolioContent(locale);
  const [selectedAbbr, setSelectedAbbr] = useState<string>(
    techStackSection.items[0]?.abbr ?? "RE",
  );

  const visible = techStackSection.items.filter(
    (item) => filter === "all" || item.category === filter,
  );
  const activeItem =
    visible.find((item) => item.abbr === selectedAbbr) ?? visible[0];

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

      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
        {visible.map((item) => {
          const isSelected = activeItem?.abbr === item.abbr;
          return (
            <li key={item.abbr}>
              <button
                type="button"
                aria-pressed={isSelected}
                onClick={() => setSelectedAbbr(item.abbr)}
                onMouseEnter={() => setSelectedAbbr(item.abbr)}
                className={`flex h-full w-full cursor-pointer flex-col items-center justify-center gap-2.5 rounded-2xl border p-4 text-center transition-[border-color,background-color,box-shadow,transform] duration-150 active:scale-[0.97] ${
                  isSelected
                    ? "border-border-strong bg-surface-container-low shadow-(--bento-shadow-hover)"
                    : "border-border-subtle bg-surface-container-low/60 hover:border-border-strong hover:bg-surface-container-low"
                }`}
              >
                <TechIconBox
                  abbr={item.abbr}
                  boxClass="size-11"
                  svgClass="size-6"
                  iconClass="size-5"
                />
                <span className="text-xs leading-snug font-medium text-on-surface">
                  {item.name}
                </span>
              </button>
            </li>
          );
        })}
      </ul>

      {activeItem && (
        <BentoCard className="rounded-2xl p-5 sm:px-6">
          <div
            aria-live="polite"
            className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-6"
          >
            <div className="flex items-center gap-3.5 sm:shrink-0">
              <TechIconBox
                abbr={activeItem.abbr}
                boxClass="size-10"
                svgClass="size-5.5"
                iconClass="size-4.5"
              />
              <div className="min-w-0">
                <h3 className="text-body-md font-semibold text-on-surface">
                  {activeItem.name}
                </h3>
                <p className="font-mono text-label-sm text-on-surface-variant">
                  {activeItem.badge}
                </p>
              </div>
            </div>
            <p className="text-body-sm leading-relaxed text-on-surface-variant sm:max-w-xl sm:text-right">
              {activeItem.detail}
            </p>
          </div>
        </BentoCard>
      )}
    </Section>
  );
}
