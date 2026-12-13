import type { ReactNode } from "react";
import type { ProjectItem } from "./portfolio";

export type LucideIconName =
  | "arrow-right"
  | "arrow-up-right"
  | "building"
  | "calendar"
  | "check"
  | "check-double"
  | "chevron-left"
  | "chevron-right"
  | "close"
  | "code"
  | "copy"
  | "database"
  | "download"
  | "graduation-cap"
  | "mail"
  | "map-pin"
  | "menu"
  | "moon"
  | "send"
  | "sun"
  | "terminal"
  | "wrench";

export type BrandIconName =
  | "github"
  | "linkedin"
  | "youtube"
  | "instagram"
  | "whatsapp";

export type IconName = LucideIconName | BrandIconName;

export type IconProps = {
  name: IconName;
  className?: string;
};

export type TechIconEntry = {
  path: string;
  colorClass: string;
};

export type BentoCardProps = {
  as?: "div" | "article" | "li";
  className?: string;
  children: ReactNode;
};

export type SectionProps = {
  id: string;
  immediate?: boolean;
  className?: string;
  children: ReactNode;
};

export type ProjectCardProps = {
  project: ProjectItem;
  openLabel: string;
  onSelect: () => void;
};

export type ProjectModalProps = {
  project: ProjectItem | null;
  currentIndex: number;
  totalCount: number;
  repoLabel: string;
  visitLabel: string;
  codeLabel: string;
  liveLabel: string;
  closeLabel: string;
  prevLabel: string;
  nextLabel: string;
  onPrev: () => void;
  onNext: () => void;
  onClose: () => void;
};
