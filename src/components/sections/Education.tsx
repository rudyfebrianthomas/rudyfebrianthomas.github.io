"use client";

import { Icon } from "@/components/ui/Icon";
import { PeriodBadge } from "@/components/ui/PeriodBadge";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TagList } from "@/components/ui/Tag";
import { getPortfolioContent, useLocale } from "@/lib/i18n";

export function Education() {
  const [locale] = useLocale();
  const { educationSection } = getPortfolioContent(locale);
  const { item } = educationSection;

  return (
    <Section id="education" className="gap-8 sm:gap-10">
      <SectionHeading index="02">{educationSection.heading}</SectionHeading>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-10">
        <div className="flex flex-col items-start gap-3 lg:col-span-4">
          <PeriodBadge period={item.period} />
          <p className="flex items-start gap-2 text-body-md font-medium text-on-surface">
            <Icon
              name="school"
              className="mt-0.5 shrink-0 text-[18px] text-primary"
            />
            <span>{item.school}</span>
          </p>
        </div>

        <article className="flex flex-col gap-4 rounded-2xl border border-border-subtle bg-surface-container-low p-6 sm:p-8 lg:col-span-8">
          <h3 className="text-headline-md text-on-surface">{item.degree}</h3>
          <p className="text-body-md text-on-surface-variant">
            {item.description}
          </p>
          <TagList
            tags={item.tags}
            className="border-t border-border-subtle pt-4"
          />
        </article>
      </div>
    </Section>
  );
}
