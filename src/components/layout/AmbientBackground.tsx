/** Subtle ambient monochrome spotlight and whisper-quiet architectural dot matrix. */
export function AmbientBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-background"
    >
      <div className="absolute inset-x-0 top-0 h-112 bg-[radial-gradient(ellipse_60%_40%_at_50%_-10%,var(--bento-sheen),transparent_70%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(var(--color-on-surface)_1px,transparent_1px)] bg-size-[24px_24px] opacity-[0.03] mask-radial-at-top mask-radial-from-black mask-radial-from-15% mask-radial-to-transparent mask-radial-to-75% dark:opacity-[0.05]" />
    </div>
  );
}
