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
import type { TechAbbr } from "./data";

const VSCODE_PATH =
  "M23.15 2.587L18.21.21a1.494 1.494 0 0 0-1.705.29l-9.46 8.63-4.12-3.128a.999.999 0 0 0-1.276.057L.327 7.261A1 1 0 0 0 .326 8.74L3.899 12 .326 15.26a1 1 0 0 0 .001 1.479L1.65 17.94a.999.999 0 0 0 1.276.057l4.12-3.128 9.46 8.63a1.492 1.492 0 0 0 1.704.29l4.942-2.377A1.5 1.5 0 0 0 24 20.06V3.939a1.5 1.5 0 0 0-.85-1.352zm-5.146 14.861L10.826 12l7.178-5.448v10.896z";

export type TechIconEntry = {
  path: string;
  colorClass: string;
};

export const TECH_ICON_MAP: Record<TechAbbr, TechIconEntry> = {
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
    path: siGooglegemini.path,
    colorClass: "text-[#7C3AED] dark:text-[#A78BFA]",
  },
};
