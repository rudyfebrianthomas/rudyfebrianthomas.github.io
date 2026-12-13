/** Extract a display hostname without a leading `www.` prefix. */
export function getHostname(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

/** Anchor attributes for links that open in a new tab safely. */
export function externalLinkProps(external?: boolean) {
  return external ? { target: "_blank" as const, rel: "noreferrer" } : {};
}

/** Build an encoded `mailto:` URL for static contact-form submission. */
export function buildMailtoUrl(
  recipient: string,
  { subject, body }: { subject: string; body: string },
): string {
  return `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
