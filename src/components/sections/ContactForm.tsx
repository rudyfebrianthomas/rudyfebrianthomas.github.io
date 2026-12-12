"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import { Icon } from "@/components/ui/Icon";
import { profile } from "@/lib/data";
import { getPortfolioContent, useLocale } from "@/lib/i18n";

const fieldClass =
  "min-w-0 rounded-xl border border-border-subtle bg-surface-container/70 px-3.5 py-2.5 text-base text-on-surface transition-colors duration-150 placeholder:text-on-surface-variant/75 focus-visible:border-border-strong focus-visible:bg-surface-container-lowest focus-visible:ring-2 focus-visible:ring-on-surface/15 focus-visible:outline-hidden md:text-body-sm";

function FormField({
  id,
  label,
  children,
}: {
  id: string;
  label: string;
  children: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label
        htmlFor={id}
        className="font-mono text-label-sm font-medium text-on-surface"
      >
        {label}
      </label>
      {children}
    </div>
  );
}

/**
 * The site is a static export with no backend, so submitting opens the
 * visitor's mail client with a pre-filled message instead of posting anywhere.
 */
export function ContactForm() {
  const [sent, setSent] = useState(false);
  const [locale] = useLocale();
  const { contactSection } = getPortfolioContent(locale);
  const { form } = contactSection;

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const subject = String(data.get("subject") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    const body = `${message}\n\n— ${name} (${email})`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4 sm:gap-5">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <FormField id="name" label={form.nameLabel}>
          <input
            id="name"
            name="name"
            type="text"
            required
            autoComplete="name"
            placeholder={form.namePlaceholder}
            className={fieldClass}
          />
        </FormField>
        <FormField id="email" label={form.emailLabel}>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder={form.emailPlaceholder}
            className={fieldClass}
          />
        </FormField>
      </div>
      <FormField id="subject" label={form.subjectLabel}>
        <input
          id="subject"
          name="subject"
          type="text"
          required
          placeholder={form.subjectPlaceholder}
          className={fieldClass}
        />
      </FormField>
      <FormField id="message" label={form.messageLabel}>
        <textarea
          id="message"
          name="message"
          rows={4}
          required
          placeholder={form.messagePlaceholder}
          className={`${fieldClass} resize-none`}
        />
      </FormField>
      {sent && (
        <p
          role="status"
          className="flex items-start gap-2 rounded-xl border border-border-strong bg-surface-container p-3 font-mono text-label-sm text-on-surface"
        >
          <Icon
            name="done_all"
            className="mt-0.5 shrink-0 text-[18px] text-status-available"
          />
          <span>{form.sentBanner}</span>
        </p>
      )}
      <div className="flex flex-col gap-2 pt-1">
        <button
          type="submit"
          className="inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-full bg-primary px-5 py-2.5 text-body-sm font-semibold text-primary-foreground transition-[transform,opacity] duration-150 hover:opacity-90 active:scale-[0.985]"
        >
          <Icon name="send" className="text-[18px]" />
          <span>{form.submitButton}</span>
        </button>
        <p className="text-center font-mono text-label-sm text-on-surface-variant">
          {form.helperNote}
        </p>
      </div>
    </form>
  );
}
