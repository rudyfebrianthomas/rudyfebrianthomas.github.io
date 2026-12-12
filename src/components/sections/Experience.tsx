"use client";

import { BentoCard } from "@/components/ui/BentoCard";
import { Icon } from "@/components/ui/Icon";
import { PeriodBadge } from "@/components/ui/PeriodBadge";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TagList } from "@/components/ui/Tag";
import { getPortfolioContent, useLocale } from "@/lib/i18n";

/** Renders `**bold**` segments from trusted, static copy as <strong>. */
function Highlight({ text }: { text: string }) {
  return text.split("**").map((part, i) =>
    i % 2 === 1 ? <strong key={i}>{part}</strong> : part,
  );
}

export function Experience() {
  const [locale] = useLocale();
  const { experienceSection } = getPortfolioContent(locale);
  const { item } = experienceSection;

  return (
    <Section id="experience" className="gap-6 sm:gap-8">
      <SectionHeading>{experienceSection.heading}</SectionHeading>
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <BentoCard className="flex flex-col justify-between gap-6 rounded-3xl p-6 sm:p-7 lg:col-span-4">
          <div className="flex flex-col gap-1">
            <span className="font-mono text-4xl font-bold tracking-tight text-on-surface tabular-nums">
              6+
            </span>
            <p className="text-body-sm text-on-surface-variant">
              {item.tenure}
            </p>
          </div>

          <div className="flex flex-col items-start gap-3">
            <PeriodBadge period={item.period} />
            <p className="flex items-start gap-2.5 text-body-md font-medium text-on-surface">
              <Icon
                name="account_balance"
                className="mt-0.5 shrink-0 text-[18px] text-on-surface-variant"
              />
              <span>{item.company}</span>
            </p>
          </div>

          <TagList
            tags={item.tags}
            className="border-t border-border-subtle pt-4"
          />
        </BentoCard>

        <BentoCard
          as="article"
          className="flex flex-col gap-5 rounded-3xl p-6 sm:p-8 lg:col-span-8"
        >
          <div className="flex flex-col gap-2">
            <h3 className="text-headline-md text-on-surface">{item.title}</h3>
            <p className="text-body-md text-on-surface-variant">
              {item.description}
            </p>
          </div>

          <ul className="divide-y divide-border-subtle rounded-2xl border border-border-subtle bg-surface-container/60">
            {item.highlights.map((highlight) => (
              <li
                key={highlight}
                className="flex items-start gap-3 px-4 py-3.5 text-body-sm text-on-surface"
              >
                <Icon
                  name="arrow_right_alt"
                  className="mt-0.5 shrink-0 text-[18px] text-on-surface-variant"
                />
                <span>
                  <Highlight text={highlight} />
                </span>
              </li>
            ))}
          </ul>
        </BentoCard>
      </div>
    </Section>
  );
}
