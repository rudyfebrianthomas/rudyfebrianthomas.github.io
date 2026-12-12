"use client";

import {
  siCss,
  siDrizzle,
  siExpress,
  siFirebase,
  siGit,
  siGithub,
  siGooglegemini,
  siHtml5,
  siJavascript,
  siMongodb,
  siMysql,
  siNextdotjs,
  siNodedotjs,
  siPostgresql,
  siReact,
  siRedux,
  siSqlite,
  siTailwindcss,
  siTypescript,
  siVuedotjs,
  siZedindustries,
} from "simple-icons";
import { BentoCard } from "@/components/ui/BentoCard";
import { Icon, type IconName } from "@/components/ui/Icon";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { TechCategory } from "@/lib/data";
import { getPortfolioContent, useLocale } from "@/lib/i18n";

const VSCODE_PATH =
  "M23.15 2.587L18.21.21a1.494 1.494 0 0 0-1.705.29l-9.46 8.63-4.12-3.128a.999.999 0 0 0-1.276.057L.327 7.261A1 1 0 0 0 .326 8.74L3.899 12 .326 15.26a1 1 0 0 0 .001 1.479L1.65 17.94a.999.999 0 0 0 1.276.057l4.12-3.128 9.46 8.63a1.492 1.492 0 0 0 1.704.29l4.942-2.377A1.5 1.5 0 0 0 24 20.06V3.939a1.5 1.5 0 0 0-.85-1.352zm-5.146 14.861L10.826 12l7.178-5.448v10.896z";

type TechIconEntry =
  | { path: string; colorClass: string }
  | { icon: IconName; colorClass?: string };

const TECH_ICON_MAP: Record<string, TechIconEntry> = {
  HTML: { path: siHtml5.path, colorClass: "text-[#E34F26]" },
  CSS: {
    path: siCss.path,
    colorClass: "text-[#663399] dark:text-[#A855F7]",
  },
  JS: {
    path: siJavascript.path,
    colorClass: "text-[#CA8A04] dark:text-[#F7DF1E]",
  },
  TS: { path: siTypescript.path, colorClass: "text-[#3178C6]" },
  RE: {
    path: siReact.path,
    colorClass: "text-[#0891B2] dark:text-[#61DAFB]",
  },
  NX: { path: siNextdotjs.path, colorClass: "text-on-surface" },
  RN: {
    path: siReact.path,
    colorClass: "text-[#0284C7] dark:text-[#38BDF8]",
  },
  VU: { path: siVuedotjs.path, colorClass: "text-[#4FC08D]" },
  TW: { path: siTailwindcss.path, colorClass: "text-[#06B6D4]" },
  RX: {
    path: siRedux.path,
    colorClass: "text-[#764ABC] dark:text-[#A78BFA]",
  },
  ND: { path: siNodedotjs.path, colorClass: "text-[#5FA04E]" },
  EX: { path: siExpress.path, colorClass: "text-on-surface" },
  DZ: {
    path: siDrizzle.path,
    colorClass: "text-[#65A30D] dark:text-[#C5F74F]",
  },
  SL: {
    path: siSqlite.path,
    colorClass: "text-[#003B57] dark:text-[#60A5FA]",
  },
  PG: {
    path: siPostgresql.path,
    colorClass: "text-[#336791] dark:text-[#60A5FA]",
  },
  MY: {
    path: siMysql.path,
    colorClass: "text-[#4479A1] dark:text-[#38BDF8]",
  },
  MG: { path: siMongodb.path, colorClass: "text-[#47A248]" },
  FB: {
    path: siFirebase.path,
    colorClass: "text-[#DD2C00] dark:text-[#FF8A00]",
  },
  GT: { path: siGit.path, colorClass: "text-[#F03C2E]" },
  GH: { path: siGithub.path, colorClass: "text-on-surface" },
  VS: {
    path: VSCODE_PATH,
    colorClass: "text-[#007ACC] dark:text-[#38BDF8]",
  },
  ZD: {
    path: siZedindustries.path,
    colorClass: "text-[#084CCF] dark:text-[#60A5FA]",
  },
  AGV: {
    icon: "orbit",
    colorClass: "text-[#CA8A04] dark:text-[#FACC15]",
  },
  GM: {
    path: siGooglegemini.path,
    colorClass: "text-[#7C3AED] dark:text-[#A78BFA]",
  },
};

const CATEGORY_ORDER: readonly { id: TechCategory; icon: IconName }[] = [
  { id: "languages", icon: "code" },
  { id: "frameworks", icon: "wrench" },
  { id: "databases", icon: "database" },
  { id: "tools", icon: "terminal" },
];

export function TechStack() {
  const [locale] = useLocale();
  const { techStackSection } = getPortfolioContent(locale);

  const labelForCategory = (id: TechCategory) =>
    techStackSection.filters.find((f) => f.id === id)?.label ?? id;

  return (
    <Section id="tech-stack" className="gap-6">
      <SectionHeading>{techStackSection.heading}</SectionHeading>

      <BentoCard className="flex flex-col gap-8 rounded-3xl p-6 sm:p-8">
        {CATEGORY_ORDER.map(({ id, icon }) => {
          const items = techStackSection.items.filter(
            (item) => item.category === id,
          );
          if (items.length === 0) return null;

          return (
            <div key={id} className="flex flex-col gap-4">
              <h3 className="flex items-center gap-2 font-mono text-label-md font-semibold tracking-wider uppercase text-on-surface">
                <Icon
                  name={icon}
                  className="size-4 text-on-surface-variant"
                />
                <span>{labelForCategory(id)}</span>
              </h3>

              <ul className="flex flex-wrap gap-4 sm:gap-5">
                {items.map((item) => {
                  const entry = TECH_ICON_MAP[item.abbr];
                  return (
                    <li
                      key={item.abbr}
                      title={`${item.name} · ${item.detail}`}
                      className="group flex w-16 flex-col items-center gap-2 sm:w-18"
                    >
                      <div
                        aria-hidden="true"
                        className="flex size-14 items-center justify-center rounded-2xl border border-border-subtle bg-surface-container transition-[transform,border-color,background-color] duration-150 group-hover:-translate-y-0.5 group-hover:border-border-strong group-hover:bg-surface-container-high sm:size-16"
                      >
                        {entry && "path" in entry ? (
                          <svg
                            viewBox="0 0 24 24"
                            fill="currentColor"
                            className={`size-7 sm:size-8 ${entry.colorClass}`}
                          >
                            <path d={entry.path} />
                          </svg>
                        ) : (
                          <Icon
                            name={entry?.icon ?? "code"}
                            className={`size-6 sm:size-7 ${entry && "icon" in entry && entry.colorClass ? entry.colorClass : "text-on-surface"}`}
                          />
                        )}
                      </div>
                      <span className="text-center font-mono text-[11px] leading-tight tracking-wide uppercase text-on-surface-variant transition-colors duration-150 group-hover:text-on-surface">
                        {item.name}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>
          );
        })}
      </BentoCard>
    </Section>
  );
}
