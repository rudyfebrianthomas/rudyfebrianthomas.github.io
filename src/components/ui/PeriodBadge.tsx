import { Icon } from "./Icon";

/** Pill displaying a date range for experience and education cards. */
export function PeriodBadge({ period }: { period: string }) {
  return (
    <p className="inline-flex items-center gap-1.5 self-start rounded-full border border-border-subtle bg-surface-container px-3 py-1 font-mono text-label-sm text-on-surface-variant">
      <Icon name="calendar" className="size-3.5 text-on-surface" />
      <span>{period}</span>
    </p>
  );
}
