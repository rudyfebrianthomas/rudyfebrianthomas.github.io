export function SectionHeading({ children }: { children: string }) {
  return (
    <h2 className="text-headline-md tracking-tight text-on-surface sm:text-headline-lg">
      {children}
    </h2>
  );
}
