import { Icon } from "./Icon";

/** Quiet date range label for experience and education entries. */
export function PeriodBadge({ period }: { period: string }) {
  return (
    <p className="inline-flex items-center gap-1.5 font-mono text-label-sm text-on-surface-variant">
      <Icon name="calendar" className="size-3.5" />
      <span>{period}</span>
    </p>
  );
}
