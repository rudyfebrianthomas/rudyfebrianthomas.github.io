import type { IconName } from "./ui";

export type SocialLink = {
  href: string;
  icon: IconName;
  label: string;
  external?: boolean;
};

export type NavLink = {
  href: string;
  label: string;
};

export type ExperienceItem = {
  title: string;
  tenure: string;
  company: string;
  period: string;
  description: string;
  highlights: readonly string[];
  tags: readonly string[];
};

export type EducationItem = {
  degree: string;
  school: string;
  period: string;
  description: string;
  tags: readonly string[];
};

export type TechCategory = "languages" | "frameworks" | "databases" | "tools";

export type TechFilter = {
  id: TechCategory;
  label: string;
};

export type TechAbbr =
  | "HTML"
  | "CSS"
  | "JS"
  | "TS"
  | "RE"
  | "NX"
  | "RN"
  | "VU"
  | "TW"
  | "RX"
  | "ND"
  | "EX"
  | "DZ"
  | "SL"
  | "PG"
  | "MY"
  | "MG"
  | "FB"
  | "GT"
  | "GH"
  | "VS"
  | "ZD"
  | "AGV";

export type TechItem = {
  abbr: TechAbbr;
  name: string;
  detail: string;
  category: TechCategory;
};

export type ProjectId =
  | "octo-web"
  | "portfolio"
  | "education-aid"
  | "tech-career-buddy"
  | "illustrator-portfolio"
  | "commission-kanban"
  | "rft-compress"
  | "rft-dex";

export type ProjectItem = {
  id: ProjectId;
  name: string;
  image: string;
  imageAlt: string;
  description: string;
  stack: readonly string[];
  repoUrl?: string | null;
  demoUrl?: string | null;
};
