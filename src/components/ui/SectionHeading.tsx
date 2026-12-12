type SectionHeadingProps = {
  index?: string;
  children: string;
  subtitle?: string;
};

export function SectionHeading({
  index,
  children,
  subtitle,
}: SectionHeadingProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-baseline gap-3">
        {index && (
          <span className="font-mono text-label-sm font-semibold text-primary tabular-nums">
            {index}
          </span>
        )}
        <h2 className="text-headline-lg tracking-tight text-on-surface">
          {children}
        </h2>
      </div>
      {subtitle && (
        <p className="text-body-sm text-on-surface-variant">{subtitle}</p>
      )}
    </div>
  );
}
