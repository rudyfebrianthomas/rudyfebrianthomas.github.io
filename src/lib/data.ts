import type { IconName } from "@/components/ui/Icon";

export const profile = {
  name: "Rudy Febrian Thomas",
  roles: [
    "Frontend Developer",
    "Frontend Engineer",
  ],
  summary:
    "Frontend Web Developer with 6+ years of experience delivering scalable, high-performance web applications. Skilled in React.js, TypeScript, and modern frontend architecture to build clean, maintainable systems. Strong Agile collaborator adept at transforming complex requirements into reliable user experiences.",
  email: "rudyfebrian6@gmail.com",
  phone: "+62 85155441891",
  whatsapp: "https://wa.me/6285155441891",
  github: "https://github.com/rudyfebrianthomas",
  linkedin: "https://linkedin.com/in/rudyfebrianthomas",
  youtube: "https://www.youtube.com/@rudyft",
  instagram: "https://www.instagram.com/rudyfebrianthomas/",
  location: "Indonesia",
  timezone: "WIB Timezone (UTC+7)",
  resumeUrl: "https://drive.google.com/uc?export=download&id=1KLzxsuzFp-kzC2-HlqaYeKcFy6Le0esp",
} as const;

export type SocialLink = {
  href: string;
  icon: IconName;
  label: string;
  external?: boolean;
};

export const socialLinks: readonly SocialLink[] = [
  { href: profile.github, icon: "github", label: "GitHub", external: true },
  { href: profile.linkedin, icon: "linkedin", label: "LinkedIn", external: true },
  { href: profile.youtube, icon: "youtube", label: "YouTube", external: true },
  { href: profile.instagram, icon: "instagram", label: "Instagram", external: true },
  { href: `mailto:${profile.email}`, icon: "mail", label: "Email", external: true },
  { href: profile.whatsapp, icon: "whatsapp", label: "WhatsApp", external: true },
];

export type NavLink = {
  href: string;
  label: string;
};

export const navLinks: readonly NavLink[] = [
  { href: "#profile", label: "Profile" },
  { href: "#experience", label: "Experience" },
  { href: "#education", label: "Education" },
  { href: "#tech-stack", label: "Tech Stack" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
];

export type ExperienceItem = {
  title: string;
  tenure: string;
  company: string;
  period: string;
  description: string;
  highlights: readonly string[];
  tags: readonly string[];
};

export const experience: ExperienceItem = {
  title: "Frontend Web Developer",
  tenure: "6+ Years of Professional Experience",
  company: "CIMB Niaga · OCTO Web & Internal Configuration Portal",
  period: "Mar 2019 – Feb 2026",
  description:
    "Responsible for engineering high-scale internet banking portals and mission-critical configuration dashboards, ensuring top-tier banking security standards, rapid UX transaction completion, and uninterrupted platform availability.",
  highlights: [
    "Engineered and maintained high-availability UI features for the **OCTO Web** internet banking platform using React.js and TypeScript, optimizing transaction flows and overall UX.",
    "Built and optimized an internal enterprise configuration portal using Vue.js, centralizing administrative settings and reducing operational configuration errors.",
    "Resolved critical frontend bugs and performance bottlenecks across platforms to enhance stability, responsiveness, and resilient data-handling.",
    "Collaborated closely with Backend, QA, and Product teams in an Agile environment to consistently deliver secure, production-ready releases on schedule.",
  ],
  tags: [
    "React.js",
    "TypeScript",
    "Tailwind CSS",
    "Redux Toolkit",
    "Vue.js",
    "Agile / Scrum",
    "Jira & Confluence",
  ],
};

export type EducationItem = {
  degree: string;
  school: string;
  period: string;
  description: string;
  tags: readonly string[];
};

export const education: EducationItem = {
  degree: "Bachelor's Degree in Computer Science / Informatics",
  school: "Universitas Indraprasta PGRI (UNINDRA) · Jakarta, Indonesia",
  period: "Sep 2014 – Aug 2018",
  description:
    "Rigorous coursework focused on core algorithms, object-oriented programming with Java, relational database engineering (MySQL), and distributed software architecture.",
  tags: [
    "Data Structures & Algorithms",
    "Java OOP",
    "MySQL Database Design",
    "Software Engineering",
  ],
};

export type TechCategory = "languages" | "frameworks" | "databases" | "tools";

export type TechFilter = {
  id: TechCategory;
  label: string;
};

export const techFilters: readonly TechFilter[] = [
  { id: "languages", label: "Languages" },
  { id: "frameworks", label: "Frameworks & Libraries" },
  { id: "databases", label: "Databases & ORM" },
  { id: "tools", label: "Tools & Environment" },
];

export type TechItem = {
  abbr: string;
  name: string;
  detail: string;
  badge: string;
  category: TechCategory;
};

export const techItems: readonly TechItem[] = [
  {
    abbr: "HTML",
    name: "HTML",
    detail:
      "Semantic accessible markup (WCAG/ARIA) and clean document structure.",
    badge: "Web Standards",
    category: "languages",
  },
  {
    abbr: "CSS",
    name: "CSS",
    detail:
      "Modern Flexbox & Grid layouts, custom properties, and responsive UI styling.",
    badge: "Styling & Layout",
    category: "languages",
  },
  {
    abbr: "JS",
    name: "JavaScript",
    detail:
      "Modern ES6+, asynchronous patterns, browser APIs, and DOM architecture.",
    badge: "Core Language",
    category: "languages",
  },
  {
    abbr: "TS",
    name: "TypeScript",
    detail:
      "Strict static typing, interfaces & generics, and maintainable production code.",
    badge: "Primary Language",
    category: "languages",
  },
  {
    abbr: "RE",
    name: "React.js",
    detail:
      "Modular component architecture, custom hooks, and high-availability UI flows.",
    badge: "Core · 6+ Years",
    category: "frameworks",
  },
  {
    abbr: "NX",
    name: "Next.js",
    detail:
      "App Router, Server & Client Components, static export (SSG), and SSR.",
    badge: "React Framework",
    category: "frameworks",
  },
  {
    abbr: "RN",
    name: "React Native",
    detail:
      "Cross-platform mobile apps with Expo Router and native-feel navigation.",
    badge: "Mobile UI",
    category: "frameworks",
  },
  {
    abbr: "VU",
    name: "Vue.js",
    detail:
      "Enterprise internal configuration portals, reactive forms, and admin dashboards.",
    badge: "Admin Portals",
    category: "frameworks",
  },
  {
    abbr: "TW",
    name: "Tailwind CSS",
    detail:
      "Utility-first styling, light/dark design tokens, and reusable component systems.",
    badge: "UI Architecture",
    category: "frameworks",
  },
  {
    abbr: "RX",
    name: "Redux",
    detail:
      "Redux Toolkit global state slices, async thunks, and multi-step transaction state.",
    badge: "State Management",
    category: "frameworks",
  },
  {
    abbr: "ND",
    name: "Node.js",
    detail:
      "Server-side JavaScript runtime, CLI tooling, and fullstack API integration.",
    badge: "Runtime",
    category: "frameworks",
  },
  {
    abbr: "EX",
    name: "Express.js",
    detail:
      "RESTful API routes, middleware pipelines, and file upload handling.",
    badge: "Backend Framework",
    category: "frameworks",
  },
  {
    abbr: "DZ",
    name: "Drizzle ORM",
    detail:
      "Type-safe SQL schemas, migrations, and indexed queries with SQLite/PostgreSQL.",
    badge: "Type-Safe ORM",
    category: "databases",
  },
  {
    abbr: "SL",
    name: "SQLite",
    detail:
      "Lightweight embedded SQL persistence with indexed queries via libSQL.",
    badge: "Embedded SQL",
    category: "databases",
  },
  {
    abbr: "PG",
    name: "PostgreSQL",
    detail:
      "Relational schema design, RLS policies, RPCs, and Supabase-backed apps.",
    badge: "Relational DB",
    category: "databases",
  },
  {
    abbr: "MY",
    name: "MySQL",
    detail:
      "Relational database modeling, normalized tables, and SQL query design.",
    badge: "Relational DB",
    category: "databases",
  },
  {
    abbr: "MG",
    name: "MongoDB",
    detail:
      "Document-oriented NoSQL collections, flexible schemas, and API persistence.",
    badge: "NoSQL DB",
    category: "databases",
  },
  {
    abbr: "FB",
    name: "Firebase",
    detail:
      "Authentication, Firestore data, hosting, and cloud app tooling.",
    badge: "Backend Platform",
    category: "databases",
  },
  {
    abbr: "GT",
    name: "Git",
    detail:
      "Feature-branch workflows, clean commit history, rebasing, and version control.",
    badge: "Version Control",
    category: "tools",
  },
  {
    abbr: "GH",
    name: "GitHub",
    detail:
      "Pull requests, GitHub Actions CI/CD workflows, and GitHub Pages deployments.",
    badge: "Collaboration & CI",
    category: "tools",
  },
  {
    abbr: "VS",
    name: "VS Code",
    detail:
      "Primary editor setup with TypeScript diagnostics, linting, and debugging.",
    badge: "Code Editor",
    category: "tools",
  },
  {
    abbr: "ZD",
    name: "Zed",
    detail:
      "High-performance GPU-accelerated code editor for fast TypeScript and AI-assisted coding.",
    badge: "Code Editor",
    category: "tools",
  },
  {
    abbr: "AGV",
    name: "Antigravity",
    detail:
      "Google Antigravity agentic development environment for planning, building, and verifying apps.",
    badge: "Agentic IDE",
    category: "tools",
  },
  {
    abbr: "GM",
    name: "Gemini",
    detail:
      "Google Gemini models and @google/genai SDK for multimodal AI apps and engineering workflows.",
    badge: "AI Model & API",
    category: "tools",
  },
];

export type ProjectItem = {
  name: string;
  image: string;
  imageAlt: string;
  description: string;
  stack: readonly string[];
  repoUrl?: string | null;
  demoUrl?: string | null;
};

export const professionalProjects: readonly ProjectItem[] = [
  {
    name: "CIMB Niaga — OCTO Web Internet Banking",
    image: "/images/projects/project-octo-web.webp",
    imageAlt:
      "Live preview of CIMB Niaga OCTO Web internet banking portal (cimbocto.co.id)",
    description:
      "Enterprise retail internet banking portal serving CIMB Niaga customers across Indonesia. Engineered and maintained high-availability frontend modules using React.js, TypeScript, and Redux Toolkit—covering account dashboards, fund transfers, bill payments, investment flows, and multi-factor transaction verification.",
    stack: [
      "React.js",
      "TypeScript",
      "Redux Toolkit",
      "Tailwind CSS",
      "REST APIs",
    ],
    repoUrl: null,
    demoUrl: "https://www.cimbocto.co.id/",
  },
];

export const personalProjects: readonly ProjectItem[] = [
  {
    name: "Rudy Febrian Thomas — Portfolio & Resume",
    image: "/preview.webp",
    imageAlt:
      "Rudy Febrian Thomas's frontend developer portfolio and interactive resume",
    description:
      "Personal portfolio and interactive resume showcasing frontend experience, education, skills, and projects. Features a monochrome Bento layout, grouped tech stack showcase, project detail modal, EN/ID bilingual switching, dark and light themes, Lenis smooth scrolling, and a contact form.",
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS v4",
      "Lucide React",
      "Simple Icons",
      "Lenis",
      "tw-animate-css",
      "GitHub Pages",
    ],
    repoUrl: "https://github.com/rudyfebrianthomas/rudyfebrianthomas.github.io",
    demoUrl: "https://rudyfebrianthomas.github.io/",
  },
  {
    name: "Education Aid — Student Financial Aid Triage",
    image: "https://education-aid.vercel.app/preview.webp",
    imageAlt:
      "Education Aid student financial aid intake and assessment dashboard preview",
    description:
      "Full-stack student financial aid intake, automated eligibility scoring, document anomaly detection, and home-survey review workflow. Replaces manual spreadsheet screening with Zod validation, ranked 0–100 pre-survey scoring, and server-side filtering across 1,000+ student records.",
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS v4",
      "Zod",
      "Drizzle ORM",
      "SQLite",
      "Lucide React",
      "Vitest",
    ],
    repoUrl: "https://github.com/rudyfebrianthomas/education-aid",
    demoUrl: "https://education-aid.vercel.app/",
  },
  {
    name: "Tech Career Buddy — AI IT Career Consultant",
    image: "https://final-project-maju-bareng-ai.vercel.app/preview.webp",
    imageAlt:
      "Tech Career Buddy chat interface with a conversation about IT careers",
    description:
      "Multimodal IT career consultant chatbot powered by Google Gemini. Guides users on IT career roadmaps, coding, technical interviews, portfolios, and CVs, supporting image, PDF, and audio uploads up to 20 MB with Markdown reply formatting.",
    stack: [
      "Node.js",
      "Express.js",
      "@google/genai",
      "Vanilla JS",
      "HTML5 & CSS3",
      "Multer",
      "marked.js",
    ],
    repoUrl: "https://github.com/rudyfebrianthomas/final-project-maju-bareng-AI",
    demoUrl: "https://final-project-maju-bareng-ai.vercel.app/",
  },
  {
    name: "Febrian Thomas — Illustrator Portfolio",
    image: "https://febrianthomas.github.io/preview.webp",
    imageAlt: "Preview of Febrian Thomas's illustration portfolio website",
    description:
      "Bilingual EN/ID portfolio and blog for illustrator and 2D animator Febrian Thomas. Backed by Supabase for live posts, projects, auth, and storage without rebuilds, featuring tag search, a Tiptap rich-text editor, WebP/GIF media optimization, themes, and audio.",
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS v4",
      "Supabase",
      "Tiptap",
      "Radix UI",
      "Lucide React",
      "Simple Icons",
      "Motion",
      "Lenis",
      "GitHub Pages",
    ],
    repoUrl: "https://github.com/febrianthomas/febrianthomas.github.io",
    demoUrl: "https://febrianthomas.github.io/",
  },
  {
    name: "Febrian Thomas — Commission Kanban",
    image: "https://febrianthomas-kanban.vercel.app/preview.webp",
    imageAlt: "Landing hero of the Febrian Thomas Commission Kanban web app",
    description:
      "Commission queue tracker, request intake portal, and owner admin workspace for febrianthomas. Features a 6-stage kanban board, USD/IDR offer slots with WebP/GIF reference uploads, Supabase Auth/RPCs, bulk board management, EN/ID UI, and audio controls.",
    stack: [
      "Vue 3",
      "Vue Router",
      "TypeScript",
      "Vite",
      "Tailwind CSS v4",
      "Supabase",
      "Reka UI",
      "Lucide Vue",
      "Simple Icons",
      "motion-v",
      "Lenis",
    ],
    repoUrl: "https://github.com/rudyfebrianthomas/febrianthomas-kanban",
    demoUrl: "https://febrianthomas-kanban.vercel.app/",
  },
  {
    name: "RFT Compress — Image & Audio Compressor",
    image: "https://rft-compress.vercel.app/preview.webp",
    imageAlt:
      "Home page of RFT Compress showing Image and Sound compression cards",
    description:
      "Client-side image and audio compressor running locally in browser memory via WebAssembly with zero server uploads. Encodes raster images to WebP, optimizes animated GIFs, compresses audio to MP3 across bitrates with inline preview, and exports batches as ZIP.",
    stack: [
      "React",
      "TypeScript",
      "Vite",
      "Tailwind CSS v4",
      "Wouter",
      "Motion",
      "WebAssembly",
      "Web Audio API",
      "fflate",
      "Vitest",
    ],
    repoUrl: "https://github.com/rudyfebrianthomas/rft-compress",
    demoUrl: "https://rft-compress.vercel.app/",
  },
];

