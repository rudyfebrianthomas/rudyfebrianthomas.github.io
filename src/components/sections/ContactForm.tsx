"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import { Icon } from "@/components/ui/Icon";
import { useLocale } from "@/hooks/useLocale";
import { profile } from "@/lib/data";
import { getPortfolioContent } from "@/lib/i18n";

const fieldClass =
  "min-w-0 rounded-xl border border-transparent bg-surface-container/75 px-3.5 py-2.5 text-base text-on-surface transition-[background-color,border-color,box-shadow] duration-150 placeholder:text-on-surface-variant/65 hover:bg-surface-container focus-visible:border-border-strong focus-visible:bg-surface-container-lowest focus-visible:ring-2 focus-visible:ring-border-strong/20 focus-visible:outline-hidden md:text-body-sm";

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
        className="text-label-md font-medium text-on-surface"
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
          className="flex items-start gap-2 rounded-xl bg-surface-container/80 p-3 text-label-md text-on-surface"
        >
          <Icon
            name="check-double"
            className="mt-0.5 size-4.5 text-status-available"
          />
          <span>{form.sentBanner}</span>
        </p>
      )}
      <div className="flex flex-col gap-3 pt-1 sm:flex-row-reverse sm:items-center sm:justify-between">
        <button
          type="submit"
          className="inline-flex min-h-10 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full bg-primary px-6 py-2 text-body-sm font-semibold text-primary-foreground transition-[transform,opacity] duration-150 hover:opacity-90 active:scale-[0.985]"
        >
          <Icon name="send" className="size-4" />
          <span>{form.submitButton}</span>
        </button>
        <p className="text-center text-label-sm text-on-surface-variant sm:text-left">
          {form.helperNote}
        </p>
      </div>
    </form>
  );
}
