type SectionHeadingProps = {
  children: string;
  subtitle?: string;
};

export function SectionHeading({ children, subtitle }: SectionHeadingProps) {
  return (
    <div className="flex flex-col gap-1">
      <h2 className="text-headline-md tracking-tight text-on-surface sm:text-headline-lg">
        {children}
      </h2>
      {subtitle && (
        <p className="text-body-sm text-on-surface-variant">{subtitle}</p>
      )}
    </div>
  );
}
