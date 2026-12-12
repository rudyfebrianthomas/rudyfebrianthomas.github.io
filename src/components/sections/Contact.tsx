"use client";

import { BentoCard } from "@/components/ui/BentoCard";
import { Icon, type IconName } from "@/components/ui/Icon";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { profile } from "@/lib/data";
import { getPortfolioContent, useLocale } from "@/lib/i18n";
import { externalLinkProps } from "@/lib/url";
import { ContactForm } from "./ContactForm";
import { CopyEmailButton } from "./CopyEmailButton";

const rowClass =
  "flex min-w-0 flex-1 items-center justify-between py-3.5 first:pt-0 last:pb-0";
const linkRowClass = `${rowClass} group text-left transition-colors duration-150`;

function ContactInfoRow({
  icon,
  title,
  subtitle,
  href,
  external,
}: {
  icon: IconName;
  title: string;
  subtitle: string;
  href?: string;
  external?: boolean;
}) {
  const content = (
    <>
      <span className="flex min-w-0 items-center gap-3">
        <Icon
          name={icon}
          className="size-4.5 text-on-surface-variant transition-colors group-hover:text-on-surface"
        />
        <span className="flex min-w-0 flex-col font-mono text-label-sm">
          <span className="truncate font-medium text-on-surface">{title}</span>
          <span className="truncate text-on-surface-variant">{subtitle}</span>
        </span>
      </span>
      {href && (
        <Icon
          name="external-link"
          className="ml-2 size-4 text-on-surface-variant transition-colors group-hover:text-on-surface"
        />
      )}
    </>
  );

  if (!href) {
    return <div className={rowClass}>{content}</div>;
  }

  return (
    <a href={href} {...externalLinkProps(external)} className={linkRowClass}>
      {content}
    </a>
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
          <div className="flex flex-col gap-2">
            <h3 className="text-headline-sm text-on-surface">
              {contactSection.directTitle}
            </h3>
            <p className="text-body-sm leading-relaxed text-on-surface-variant">
              {contactSection.directDescription}
            </p>
          </div>

          <div className="flex flex-col divide-y divide-border-subtle">
            <div className="flex items-center gap-2 py-3.5 first:pt-0">
              <ContactInfoRow
                icon="mail"
                title={profile.email}
                subtitle={contactSection.emailSubtitle}
                href={`mailto:${profile.email}`}
              />
              <CopyEmailButton email={profile.email} />
            </div>
            <ContactInfoRow
              icon="whatsapp"
              title={profile.phone}
              subtitle={contactSection.phoneSubtitle}
              href={profile.whatsapp}
              external
            />
            <ContactInfoRow
              icon="map-pin"
              title={profile.location}
              subtitle={contactSection.timezone}
            />
          </div>
        </BentoCard>

        <BentoCard className="min-w-0 rounded-3xl p-7 sm:p-8 lg:col-span-7">
          <ContactForm />
        </BentoCard>
      </div>
    </Section>
  );
}
