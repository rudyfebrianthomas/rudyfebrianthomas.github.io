"use client";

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
    <Section id="experience" className="gap-8 sm:gap-10">
      <SectionHeading index="01">{experienceSection.heading}</SectionHeading>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-10">
        <div className="flex flex-col items-start gap-3 lg:col-span-4">
          <PeriodBadge period={item.period} />
          <p className="flex items-start gap-2 text-body-md font-medium text-on-surface">
            <Icon
              name="account_balance"
              className="mt-0.5 shrink-0 text-[18px] text-primary"
            />
            <span>{item.company}</span>
          </p>
          <span className="inline-flex rounded-md bg-primary-soft px-2.5 py-1 font-mono text-label-sm font-medium text-primary">
            {item.tenure}
          </span>
        </div>

        <article className="flex flex-col gap-5 rounded-2xl border border-border-subtle bg-surface-container-low p-6 sm:p-8 lg:col-span-8">
          <h3 className="text-headline-md text-on-surface">{item.title}</h3>
          <p className="text-body-md text-on-surface-variant">
            {item.description}
          </p>
          <ul className="flex flex-col gap-3">
            {item.highlights.map((highlight) => (
              <li
                key={highlight}
                className="flex items-start gap-3 text-body-sm text-on-surface"
              >
                <Icon
                  name="check_circle"
                  className="mt-0.5 shrink-0 text-[18px] text-primary"
                />
                <span>
                  <Highlight text={highlight} />
                </span>
              </li>
            ))}
          </ul>
          <TagList
            tags={item.tags}
            className="border-t border-border-subtle pt-4"
          />
        </article>
      </div>
    </Section>
  );
}
