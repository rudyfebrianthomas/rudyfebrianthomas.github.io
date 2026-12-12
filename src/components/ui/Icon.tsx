import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  Calendar,
  Check,
  CheckCheck,
  Code2,
  Copy,
  Database,
  Download,
  ExternalLink,
  GraduationCap,
  Kanban,
  Languages,
  Mail,
  MapPin,
  Menu,
  Moon,
  Phone,
  Send,
  Sun,
  Terminal,
  Users,
  Wrench,
  X,
  type LucideIcon,
} from "lucide-react";
import { siGithub, siInstagram, siWhatsapp, siYoutube } from "simple-icons";

const LINKEDIN_PATH =
  "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z";

const LUCIDE_ICONS = {
  "arrow-right": ArrowRight,
  "arrow-up-right": ArrowUpRight,
  building: Building2,
  calendar: Calendar,
  check: Check,
  "check-double": CheckCheck,
  close: X,
  code: Code2,
  copy: Copy,
  database: Database,
  download: Download,
  "external-link": ExternalLink,
  "graduation-cap": GraduationCap,
  kanban: Kanban,
  languages: Languages,
  mail: Mail,
  "map-pin": MapPin,
  menu: Menu,
  moon: Moon,
  phone: Phone,
  send: Send,
  sun: Sun,
  terminal: Terminal,
  users: Users,
  wrench: Wrench,
} satisfies Record<string, LucideIcon>;

const BRAND_PATHS = {
  github: siGithub.path,
  linkedin: LINKEDIN_PATH,
  youtube: siYoutube.path,
  instagram: siInstagram.path,
  whatsapp: siWhatsapp.path,
} as const;

export type IconName = keyof typeof LUCIDE_ICONS | keyof typeof BRAND_PATHS;

type IconProps = {
  name: IconName;
  className?: string;
};

/** Decorative inline SVG icon (Lucide UI icons + Simple Icons brand marks). */
export function Icon({ name, className = "size-4" }: IconProps) {
  if (name in BRAND_PATHS) {
    const path = BRAND_PATHS[name as keyof typeof BRAND_PATHS];
    return (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
        className={`shrink-0 ${className}`}
      >
        <path d={path} />
      </svg>
    );
  }

  const LucideComponent = LUCIDE_ICONS[name as keyof typeof LUCIDE_ICONS];
  return (
    <LucideComponent
      aria-hidden="true"
      strokeWidth={1.75}
      className={`shrink-0 ${className}`}
    />
  );
}
