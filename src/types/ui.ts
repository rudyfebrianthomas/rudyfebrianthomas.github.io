import type { ReactNode, RefObject } from "react";
import type { LocalizedPortfolioContent } from "./i18n";
import type { NavLink, ProjectId, ProjectItem } from "./portfolio";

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

export type ProjectModalContentProps = Omit<
  ProjectModalProps,
  "project" | "closeLabel" | "onClose"
> & {
  project: ProjectItem;
  titleId: string;
};

export type ProjectGroupProps = {
  title: string;
  subtitle: string;
  items: readonly ProjectItem[];
  labels: LocalizedPortfolioContent["projectsSection"];
  onSelectProject: (id: ProjectId) => void;
};

export type MobileNavDrawerProps = {
  isOpen: boolean;
  activeId: string;
  navLinks: readonly NavLink[];
  menuTitle: string;
  resumeLabel: string;
  resumeUrl: string;
  onClose: () => void;
};

export type SocialLinksProps = {
  listClassName?: string;
  itemClassName?: string;
};

export type TagListProps = {
  tags: readonly string[];
  className?: string;
};

export type UseModalBehaviorOptions = {
  isOpen: boolean;
  totalCount: number;
  closeButtonRef: RefObject<HTMLButtonElement | null>;
  onPrev: () => void;
  onNext: () => void;
  onClose: () => void;
};
