"use client";

import { BentoCard } from "@/components/ui/BentoCard";
import { Icon } from "@/components/ui/Icon";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { useLocale } from "@/hooks/useLocale";
import { getPortfolioContent } from "@/lib/i18n";
import { TECH_ICON_MAP } from "@/lib/tech-icons";
import type { TechCategory } from "@/types/portfolio";
import type { IconName } from "@/types/ui";

const CATEGORY_ORDER: readonly { id: TechCategory; icon: IconName }[] = [
  { id: "languages", icon: "code" },
  { id: "frameworks", icon: "wrench" },
  { id: "databases", icon: "database" },
  { id: "tools", icon: "terminal" },
];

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
                      title={`${item.name} · ${item.detail}`}
                      className="group flex w-16 flex-col items-center gap-2 sm:w-18"
                    >
                      <div
                        aria-hidden="true"
                        className="flex size-14 items-center justify-center rounded-2xl bg-surface-container transition-[transform,background-color] duration-150 group-hover:-translate-y-0.5 group-hover:bg-surface-container-high sm:size-16"
                      >
                        <svg
                          viewBox="0 0 24 24"
                          fill="currentColor"
                          className={`size-7 sm:size-8 ${entry.colorClass}`}
                        >
                          <path d={entry.path} />
                        </svg>
                      </div>
                      <span className="text-center font-mono text-[11px] leading-tight tracking-wide uppercase text-on-surface-variant transition-colors duration-150 group-hover:text-on-surface">
                        {item.name}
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
