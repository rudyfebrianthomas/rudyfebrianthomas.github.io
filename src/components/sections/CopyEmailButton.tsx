"use client";

import { useEffect, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { useLocale } from "@/hooks/useLocale";
import { getPortfolioContent } from "@/lib/i18n";

export function CopyEmailButton({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);
  const [locale] = useLocale();
  const { contactSection } = getPortfolioContent(locale);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 1800);
    return () => clearTimeout(timer);
  }, [copied]);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
    } catch {
      // Clipboard API unavailable in restricted contexts.
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-live="polite"
      aria-label={
        copied ? contactSection.copiedEmail : contactSection.copyEmail
      }
      title={copied ? contactSection.copiedEmail : contactSection.copyEmail}
      className="flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-xl text-on-surface-variant transition-colors duration-150 hover:bg-surface-container-high hover:text-on-surface active:scale-[0.95]"
    >
      <Icon
        name={copied ? "check" : "copy"}
        className={`size-4 ${copied ? "text-status-available" : ""}`}
      />
    </button>
  );
}
