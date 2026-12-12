export function Tag({ children }: { children: string }) {
  return (
    <span className="inline-flex items-center rounded-md border border-border-subtle bg-surface-container px-2.5 py-1 font-mono text-label-sm text-on-surface-variant">
      {children}
    </span>
  );
}

export function TagList({
  tags,
  className = "",
}: {
  tags: readonly string[];
  className?: string;
}) {
  return (
    <ul className={`flex flex-wrap gap-1.5 ${className}`}>
      {tags.map((tag) => (
        <li key={tag}>
          <Tag>{tag}</Tag>
        </li>
      ))}
    </ul>
  );
}
