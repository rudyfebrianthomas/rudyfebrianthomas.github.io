import { Icon } from "@/components/ui/Icon";
import { socialLinks } from "@/lib/data";
import { externalLinkProps } from "@/lib/url";
import type { SocialLinksProps } from "@/types/ui";

export function SocialLinks({
  listClassName = "flex flex-wrap items-center gap-1",
  itemClassName = "inline-flex size-9 items-center justify-center rounded-full text-on-surface-variant transition-colors duration-150 hover:bg-surface-container hover:text-on-surface active:scale-[0.95]",
}: SocialLinksProps) {
  return (
    <ul className={listClassName}>
      {socialLinks.map((link) => (
        <li key={link.href}>
          <a
            href={link.href}
            aria-label={link.label}
            title={link.label}
            {...externalLinkProps(link.external)}
            className={itemClassName}
          >
            <Icon name={link.icon} className="size-4" />
          </a>
        </li>
      ))}
    </ul>
  );
}
