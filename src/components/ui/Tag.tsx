import type { TagListProps } from "@/types/ui";

export function Tag({ children }: { children: string }) {
  return (
    <span className="inline-flex items-center rounded-md bg-surface-container/80 px-2.5 py-0.5 font-mono text-label-sm text-on-surface-variant">
      {children}
    </span>
  );
}

export function TagList({ tags, className = "" }: TagListProps) {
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
