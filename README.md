# rudyfebrianthomas.github.io

[![Next.js](https://img.shields.io/badge/Next.js-16.4.5-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.3.0-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Vitest](https://img.shields.io/badge/Vitest-5.1.2-6E9F18?style=for-the-badge&logo=vitest&logoColor=white)](https://vitest.dev/)
[![License: MIT](https://img.shields.io/badge/License-MIT-F59E0B?style=for-the-badge)](./LICENSE)

Personal portfolio and interactive resume for **Rudy Febrian Thomas**, built with Next.js App Router, React 19, TypeScript, and Tailwind CSS v4 as a fully static site exported to GitHub Pages. All portfolio copy, bilingual EN/ID translations, theme persistence, smooth scrolling, and project previews run directly in the browser with zero backend dependencies.

![Portfolio preview](./public/preview.webp)

## ✨ Features

- **Fixed Header & Active Section Tracking**: Sticky glass header with a skip-to-content link, IntersectionObserver-powered active navigation pill (`useActiveSection`), EN/ID language toggle (`LanguageToggle`), dark/light theme toggle (`ThemeToggle`), resume download CTA, and animated mobile drawer (`MobileNavDrawer`) with Escape-key dismissal.
- **Hero Profile Bento Card**: Displays role titles, experience summary, primary `#contact` and secondary `#projects` CTAs, social links (`GitHub`, `LinkedIn`, `YouTube`, `Instagram`, `Email`, `WhatsApp`), and a priority-loaded WebP portrait card with location and `UTC+7` timezone overlay.
- **Work Experience & Education**: Two-column Bento layout highlighting 6+ years at CIMB Niaga (`OCTO Web` and internal configuration portal) with inline bold emphasis, alongside Computer Science / Informatics degree details from UNINDRA.
- **Grouped Tech Stack Showcase**: Categorizes 23 technologies across `Languages`, `Frameworks & Libraries`, `Databases & ORM`, and `Tools & Environment` using brand SVG paths from `simple-icons` (`TECH_ICON_MAP`) with light/dark contrast colors and hover tooltips.
- **Projects Grid & Detail Modal**: Separates `Professional Projects` and `Personal Projects` into responsive card grids (`ProjectGroup` + `ProjectCard`) showing up to 3 stack tags plus an overflow counter and live domain badge. Selecting any card opens a portal modal (`ProjectModal` + `ProjectModalContent`) supporting backdrop click, Escape key, focus capture/restoration (`useModalBehavior`), repository/live links, and Left/Right arrow wrap-around navigation.
- **Direct Contact & Static Mailto Form**: Provides one-click email clipboard copy (`CopyEmailButton`) with 1.8s confirmation state, direct WhatsApp and email rows, and a validated contact form (`ContactForm`) that composes a pre-filled `mailto:` draft via `buildMailtoUrl` and shows a confirmation status banner.
- **Ambient Canvas Background & Smooth Scroll**: Renders a centered multi-ribbon silk wave and 14 deterministic ember motes on a `<canvas>` (`AmbientBackground` + `useAmbientWaveCanvas` + `drawAmbientWave`) that adapts to `html.dark`, `prefers-reduced-motion`, viewport DPR, and tab visibility, paired with `Lenis` inertial scrolling (`SmoothScroll`) and header-height anchor offsets.

## 🧱 Architecture

The site compiles via `output: "export"` into static HTML, CSS, and client-side JavaScript inside `out/`, with `trailingSlash: true` and `images: { unoptimized: true }`. An inline head script in `src/app/layout.tsx` applies stored `theme` and `locale` preferences from `localStorage` before React hydrates, while `useIsClient`, `useLocale`, and `useTheme` subscribe via `useSyncExternalStore` so initial SSR markup (`"en"`, `dark`) matches client hydration cleanly.

```mermaid
flowchart LR
  Data["src/lib/data.ts + src/constants/i18n.ts"] --> I18n["getPortfolioContent(locale)"]
  Storage["localStorage (theme, locale)"] --> Hooks["useTheme / useLocale"]
  Hooks --> UI["Sections & Header Controls"]
  I18n --> UI
  UI --> Modal["ProjectModal Portal"]
  UI --> Mailto["mailto: Draft Builder"]
  Canvas["useAmbientWaveCanvas"] --> Wave["drawAmbientWave(ctx)"]
```

> [!IMPORTANT]
> Because `next.config.ts` enforces `output: "export"` for GitHub Pages, server-only Next.js features (API routes, Middleware, Server Actions, ISR, and runtime image optimization) are disabled. Contact form submissions and resume downloads operate client-side (`mailto:` URI and external link).

> [!NOTE]
> `src/lib/data.ts` acts as the single source of truth for profile metadata, experience, education, tech items, and project entries, while `src/constants/i18n.ts` holds English and Indonesian UI strings and translated descriptions.

## 🛠️ Tech Stack

| Category | Technology | Role |
| --- | --- | --- |
| Framework | Next.js `16.4.5` | App Router and static HTML export (`output: "export"`) |
| UI Library | React `19.3.0` | Component rendering and `useSyncExternalStore` state hooks |
| Language | TypeScript `5` | Strict static typing across domain models and UI props |
| Styling | Tailwind CSS `v4` (`@tailwindcss/postcss` `4.3.4`) | Utility styling and light/dark `@theme inline` tokens in `globals.css` |
| Motion & Scroll | Motion `15.0.2`, Lenis `1.3.27` | Spring modal/nav transitions, scroll reveals, and inertial anchor scrolling |
| Icons & Fonts | Lucide React `1.91.0`, Simple Icons `16.40.0`, `next/font/google` | UI icons, brand tech/social SVG paths, `Geist` and `JetBrains Mono` |
| Testing | Vitest `5.1.2`, Testing Library, jsdom `31.2.0`, `@vitest/coverage-v8` | Unit, hook, component, and coverage testing |
| Linting | ESLint `9`, `eslint-config-next` `16.4.5` | Next.js Core Web Vitals and TypeScript lint rules |

## 🚀 Getting Started

### Prerequisites

- **Node.js 24** (matches `.github/workflows/deploy-pages.yml`) and **npm**

No `.env` file or environment variables are required to run or build the site locally.

```bash
git clone https://github.com/rudyfebrianthomas/rudyfebrianthomas.github.io.git
cd rudyfebrianthomas.github.io
npm ci
npm run dev
```

Open `http://localhost:3000` in your browser to preview the local dev server.

## 📜 Scripts

```bash
# Start local Next.js development server
npm run dev

# Generate static production export into out/
npm run build

# Run ESLint across the repository
npm run lint

# Run TypeScript type checking without emitting files
npx tsc --noEmit

# Run Vitest in watch mode
npm test

# Run the full Vitest suite once
npm run test:run

# Run Vitest with V8 coverage reporting
npm run test:coverage
```

## 🧪 Testing

Test suites live under `tests/` mirroring `src/` (`tests/app/`, `tests/components/`, `tests/hooks/`, `tests/lib/`) and run in `jsdom` via `vitest.config.mts` with shared `matchMedia`, `IntersectionObserver`, and storage cleanup in `tests/setup.ts`.

## 📦 Deployment

Deployment to GitHub Pages is configured in `.github/workflows/deploy-pages.yml` using `workflow_dispatch`. The workflow installs dependencies with `npm ci` on Node.js 24, runs `npm run build` to generate `out/` (including `public/.nojekyll`), uploads `out/` as a Pages artifact, and publishes via `actions/deploy-pages@v4`.

## 📁 Project Structure

```text
.
├── .github/workflows/
│   └── deploy-pages.yml
├── public/
│   ├── .nojekyll
│   ├── preview.webp
│   └── images/
│       ├── avatar.webp
│       └── projects/
│           └── project-octo-web.webp
├── src/
│   ├── app/
│   │   ├── favicon.ico
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── components/
│   │   ├── layout/
│   │   │   ├── AmbientBackground.tsx
│   │   │   ├── CurrentYear.tsx
│   │   │   ├── Footer.tsx
│   │   │   ├── Header.tsx
│   │   │   ├── LanguageToggle.tsx
│   │   │   ├── MobileNavDrawer.tsx
│   │   │   ├── MotionProvider.tsx
│   │   │   ├── SmoothScroll.tsx
│   │   │   └── ThemeToggle.tsx
│   │   ├── sections/
│   │   │   ├── Contact.tsx
│   │   │   ├── ContactForm.tsx
│   │   │   ├── CopyEmailButton.tsx
│   │   │   ├── Education.tsx
│   │   │   ├── Experience.tsx
│   │   │   ├── Profile.tsx
│   │   │   ├── ProjectCard.tsx
│   │   │   ├── ProjectGroup.tsx
│   │   │   ├── ProjectModal.tsx
│   │   │   ├── ProjectModalContent.tsx
│   │   │   ├── Projects.tsx
│   │   │   └── TechStack.tsx
│   │   └── ui/
│   │       ├── BentoCard.tsx
│   │       ├── Icon.tsx
│   │       ├── PeriodBadge.tsx
│   │       ├── Section.tsx
│   │       ├── SectionHeading.tsx
│   │       ├── SocialLinks.tsx
│   │       └── Tag.tsx
│   ├── constants/
│   │   ├── ambient-wave.ts
│   │   ├── i18n.ts
│   │   ├── site.ts
│   │   └── theme.ts
│   ├── hooks/
│   │   ├── useActiveSection.ts
│   │   ├── useAmbientWaveCanvas.ts
│   │   ├── useIsClient.ts
│   │   ├── useLocale.ts
│   │   ├── useModalBehavior.ts
│   │   └── useTheme.ts
│   ├── lib/
│   │   ├── ambient-wave.ts
│   │   ├── data.ts
│   │   ├── i18n.ts
│   │   ├── motion.ts
│   │   ├── tech-icons.ts
│   │   └── url.ts
│   └── types/
│       ├── ambient.ts
│       ├── i18n.ts
│       ├── portfolio.ts
│       └── ui.ts
└── tests/
    ├── setup.ts
    ├── app/
    ├── components/
    ├── hooks/
    └── lib/
```

## 📄 License

Licensed under the [MIT License](./LICENSE).
