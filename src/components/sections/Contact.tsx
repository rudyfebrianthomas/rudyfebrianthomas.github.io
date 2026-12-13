"use client";

import { BentoCard } from "@/components/ui/BentoCard";
import { Icon } from "@/components/ui/Icon";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { useLocale } from "@/hooks/useLocale";
import { profile } from "@/lib/data";
import { getPortfolioContent } from "@/lib/i18n";
import { externalLinkProps } from "@/lib/url";
import type { IconName } from "@/types/ui";
import { ContactForm } from "./ContactForm";
import { CopyEmailButton } from "./CopyEmailButton";

const tileClass =
  "flex min-w-0 items-center justify-between gap-3 rounded-2xl bg-surface-container/65 px-3.5 py-3 transition-colors duration-150";

function InfoIconBadge({ icon }: { icon: IconName }) {
  return (
    <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-surface-container-lowest/90 text-on-surface-variant shadow-xs transition-colors group-hover:text-on-surface">
      <Icon name={icon} className="size-4" />
    </span>
  );
}

function ContactRowBody({
  icon,
  title,
  subtitle,
}: {
  icon: IconName;
  title: string;
  subtitle: string;
}) {
  return (
    <span className="flex min-w-0 items-center gap-3">
      <InfoIconBadge icon={icon} />
      <span className="flex min-w-0 flex-col gap-0.5">
        <span className="truncate text-body-sm font-medium text-on-surface">
          {title}
        </span>
        <span className="truncate font-mono text-label-sm text-on-surface-variant">
          {subtitle}
        </span>
      </span>
    </span>
  );
}

export function Contact() {
  const [locale] = useLocale();
  const { contactSection } = getPortfolioContent(locale);

  return (
    <Section id="contact" className="gap-6">
      <SectionHeading>{contactSection.heading}</SectionHeading>
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <BentoCard className="flex flex-col justify-between gap-6 rounded-3xl p-7 lg:col-span-5">
          <div className="flex flex-col gap-2.5">
            <h3 className="text-headline-md text-on-surface">
              {contactSection.directTitle}
            </h3>
            <p className="text-body-sm leading-relaxed text-on-surface-variant">
              {contactSection.directDescription}
            </p>
          </div>

          <div className="flex flex-col gap-2.5">
            <div className={`${tileClass} hover:bg-surface-container`}>
              <a
                href={`mailto:${profile.email}`}
                className="group flex min-w-0 flex-1 items-center"
              >
                <ContactRowBody
                  icon="mail"
                  title={profile.email}
                  subtitle={contactSection.emailSubtitle}
                />
              </a>
              <CopyEmailButton email={profile.email} />
            </div>

            <a
              href={profile.whatsapp}
              {...externalLinkProps(true)}
              className={`${tileClass} group hover:bg-surface-container`}
            >
              <ContactRowBody
                icon="whatsapp"
                title={profile.phone}
                subtitle={contactSection.phoneSubtitle}
              />
              <Icon
                name="arrow-up-right"
                className="size-4 shrink-0 text-on-surface-variant transition-[transform,color] duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-on-surface"
              />
            </a>

            <div className={tileClass}>
              <ContactRowBody
                icon="map-pin"
                title={profile.location}
                subtitle={contactSection.timezone}
              />
            </div>
          </div>
        </BentoCard>

        <BentoCard className="min-w-0 rounded-3xl p-7 sm:p-8 lg:col-span-7">
          <ContactForm />
        </BentoCard>
      </div>
    </Section>
  );
}
