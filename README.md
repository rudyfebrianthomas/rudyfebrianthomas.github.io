# rudyfebrianthomas.github.io

[![Next.js](https://img.shields.io/badge/Next.js_16-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React_19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript_5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS_v4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Vitest](https://img.shields.io/badge/Vitest-6E9F18?style=for-the-badge&logo=vitest&logoColor=white)](https://vitest.dev/)
[![License: MIT](https://img.shields.io/badge/License-MIT-F59E0B?style=for-the-badge)](LICENSE)

Personal portfolio and interactive resume SPA for Frontend Web Developer **Rudy Febrian Thomas**, built with Next.js App Router, React 19, TypeScript, and Tailwind CSS v4 as a static export for GitHub Pages.

![Portfolio Preview](public/preview.webp)

## ✨ Features

- **Navigation, Theme & Locale Controls**: Fixed header (`Header`) with active section tracking (`useActiveSection`), skip-to-content link, EN/ID language toggle (`LanguageToggle`), dark/light theme switcher (`ThemeToggle`) persisted in `localStorage`, mobile drawer with `Escape` key dismissal, CV download action, and Lenis smooth anchor scrolling (`SmoothScroll`).
- **Hero Profile & Ambient Canvas**: Bento hero layout (`Profile`) displaying availability status, role titles, quick section CTAs, social links (`SocialLinks`), portrait card, and a `<canvas>` silk-wave background (`AmbientBackground` + `drawAmbientWave`) that adapts to theme changes and `prefers-reduced-motion`.
- **Experience, Education & Tech Stack**: Structured career and academic cards (`Experience`, `Education`) with `**bold**` highlight parsing, plus a categorized technology grid (`TechStack`) grouped into `languages`, `frameworks`, `databases`, and `tools` using `TECH_ICON_MAP`.
- **Interactive Project Showcase & Modal**: Separate professional and personal project grids (`Projects`, `ProjectCard`) opening a portal detail modal (`ProjectModal`) with `useModalBehavior` for body-scroll locking, focus capture and restoration, `Escape` closing, and wrap-around `ArrowLeft` / `ArrowRight` navigation.
- **Direct Contact & Mailto Composer**: One-click email copy button (`CopyEmailButton`) with `aria-live` confirmation alongside a validated contact form (`ContactForm`) that opens a pre-filled `mailto:` draft in the visitor's default mail client.

## 🧱 Architecture

The site compiles via Next.js static export (`output: "export"`, `trailingSlash: true`, `images: { unoptimized: true }`) into static HTML/CSS/JS assets in `out/` with no backend routes or server runtime.

```mermaid
flowchart LR
  Data["src/lib/data.ts + src/constants/*"] --> I18n["getPortfolioContent(locale)"]
  Types["src/types/*"] -.-> Data
  Types -.-> I18n
  Hook["useLocale() + useIsClient()"] --> Sections["UI Sections & Modals"]
  I18n --> Sections
  Sections --> Static["Static Export (out/)"]
```

> [!NOTE]
> Initial theme and language preferences are applied synchronously via an inline `<head>` script in `src/app/layout.tsx`, while `useLocale` renders `"en"` on the initial pass via `useSyncExternalStore` to avoid hydration mismatches on static HTML.

> [!IMPORTANT]
> Because this deployment is strictly static, `ContactForm` composes a `mailto:` URI instead of submitting form data to a server endpoint.

## 🛠️ Tech Stack

| Category | Technology | Role |
| :--- | :--- | :--- |
| Framework | Next.js (`16.4.5`) | App Router and static site export (`output: "export"`) |
| UI Library | React (`19.3.0`) | Component rendering and `useSyncExternalStore` hooks |
| Language | TypeScript (`^5`) | Strict static typing across `src/types/` and components |
| Styling | Tailwind CSS (`^4`), `@tailwindcss/postcss` (`^4.3.4`) | Utility classes, `@theme` typography scales, light/dark tokens |
| Animation & Scroll | Motion (`^15.0.2`), Lenis (`^1.3.27`) | Reduced-motion-aware transitions and smooth anchor scrolling |
| Icons | Lucide React (`^1.91.0`), Simple Icons (`^16.40.0`) | UI icons and technology/social brand SVG paths |
| Testing & Lint | Vitest (`^5.1.2`), Testing Library, ESLint (`^9`) | Unit/component test suite (`jsdom`) and Next.js linting |

## 🚀 Getting Started

Prerequisites: **Node.js 24+** and **npm**.

```bash
git clone https://github.com/rudyfebrianthomas/rudyfebrianthomas.github.io.git
cd rudyfebrianthomas.github.io
npm ci
npm run dev
```

Open `http://localhost:3000` in your browser. No environment variables are required.

## 📜 Scripts

```bash
npm run dev            # Start local Next.js development server
npm run build          # Generate static export in out/
npm run lint           # Run ESLint across the repository
npm test               # Run Vitest in watch mode
npm run test:run       # Run all Vitest tests once
npm run test:coverage  # Run Vitest with V8 coverage report
```

## 🧪 Testing

The test suite uses **Vitest** with `jsdom` and `@testing-library/react` configured in `vitest.config.mts` and `tests/setup.ts`. Tests mirror the source layout across `tests/app/`, `tests/components/`, `tests/hooks/`, and `tests/lib/`.

## 📦 Deployment

Deployment runs via `.github/workflows/deploy-pages.yml` (`workflow_dispatch`), which installs dependencies with `npm ci` on Node.js 24, builds the static export with `npm run build`, and deploys `out/` (including `public/.nojekyll`) to GitHub Pages.

## 📁 Project Structure

```text
.
├── .github/workflows/deploy-pages.yml
├── public/
│   ├── .nojekyll
│   ├── preview.webp
│   └── images/
├── src/
│   ├── app/                  # Root layout, global CSS tokens, and home page
│   ├── components/
│   │   ├── layout/           # Header, Footer, toggles, SmoothScroll, AmbientBackground
│   │   ├── sections/         # Profile, Experience, Education, TechStack, Projects, Contact
│   │   └── ui/               # Reusable primitives (BentoCard, Icon, Section, Tag, etc.)
│   ├── constants/            # Ambient wave palettes/motes and ID translation maps
│   ├── hooks/                # useActiveSection, useIsClient, useLocale, useModalBehavior
│   ├── lib/                  # Portfolio data, i18n resolver, motion presets, wave renderer, URL helpers
│   └── types/                # Domain-grouped TypeScript types (ambient, i18n, portfolio, ui)
└── tests/                    # Vitest suites mirroring app, components, hooks, and lib
```

## 📄 License

Licensed under the [MIT License](LICENSE).
