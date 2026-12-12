"use client";

import { BentoCard } from "@/components/ui/BentoCard";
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
    <Section id="education" className="gap-6 sm:gap-8">
      <SectionHeading>{educationSection.heading}</SectionHeading>
      <BentoCard as="article" className="rounded-3xl p-6 sm:p-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
          <div className="flex flex-col items-start gap-3 lg:col-span-4">
            <PeriodBadge period={item.period} />
            <p className="flex items-start gap-2.5 text-body-md font-medium text-on-surface">
              <Icon
                name="school"
                className="mt-0.5 shrink-0 text-[18px] text-on-surface-variant"
              />
              <span>{item.school}</span>
            </p>
          </div>

          <div className="flex flex-col gap-4 lg:col-span-8">
            <h3 className="text-headline-md text-on-surface">{item.degree}</h3>
            <p className="text-body-md text-on-surface-variant">
              {item.description}
            </p>
            <TagList
              tags={item.tags}
              className="border-t border-border-subtle pt-4"
            />
          </div>
        </div>
      </BentoCard>
    </Section>
  );
}
