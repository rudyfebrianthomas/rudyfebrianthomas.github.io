export function Tag({ children }: { children: string }) {
  return (
    <span className="inline-flex items-center rounded-full border border-border-subtle bg-surface-container px-2.5 py-0.5 font-mono text-label-sm text-on-surface-variant">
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
