import type {
  EducationItem,
  ExperienceItem,
  NavLink,
  ProjectItem,
  TechFilter,
  TechItem,
} from "./portfolio";

export type Locale = "en" | "id";

export type LocalizedPortfolioContent = {
  header: {
    skipToContent: string;
    mainNavLabel: string;
    resumeLabel: string;
    openMenuLabel: string;
    closeMenuLabel: string;
    menuTitle: string;
    themeToLight: string;
    themeToDark: string;
    languageToggleLabel: string;
  };
  navLinks: readonly NavLink[];
  profileSection: {
    badge: string;
    roles: readonly string[];
    summary: string;
    primaryCta: string;
    secondaryCta: string;
    avatarAlt: string;
  };
  experienceSection: {
    heading: string;
    item: ExperienceItem;
  };
  educationSection: {
    heading: string;
    item: EducationItem;
  };
  techStackSection: {
    heading: string;
    filters: readonly TechFilter[];
    items: readonly TechItem[];
  };
  projectsSection: {
    heading: string;
    professionalTitle: string;
    professionalSubtitle: string;
    personalTitle: string;
    personalSubtitle: string;
    repoLabelSuffix: string;
    visitPrefix: string;
    visitSuffix: string;
    codeLabel: string;
    liveLabel: string;
    closeDetailsLabel: string;
    prevProjectLabel: string;
    nextProjectLabel: string;
    viewDetailsPrefix: string;
    professional: readonly ProjectItem[];
    personal: readonly ProjectItem[];
  };
  contactSection: {
    heading: string;
    directTitle: string;
    directDescription: string;
    emailSubtitle: string;
    phoneSubtitle: string;
    timezone: string;
    copyEmail: string;
    copiedEmail: string;
    form: {
      nameLabel: string;
      namePlaceholder: string;
      emailLabel: string;
      emailPlaceholder: string;
      subjectLabel: string;
      subjectPlaceholder: string;
      messageLabel: string;
      messagePlaceholder: string;
      submitButton: string;
      helperNote: string;
      sentBanner: string;
    };
  };
  footer: {
    rights: string;
  };
};
