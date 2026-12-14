# rudyfebrianthomas.github.io

[![Next.js](https://img.shields.io/badge/Next.js-16.4.5-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.3.0-087EA4?style=for-the-badge&logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Vitest](https://img.shields.io/badge/Vitest-5.1.2-6E9F18?style=for-the-badge&logo=vitest&logoColor=white)](https://vitest.dev/)
[![License: MIT](https://img.shields.io/badge/License-MIT-F59E0B?style=for-the-badge)](LICENSE)

Personal portfolio and interactive resume for Frontend Web Developer Rudy Febrian Thomas, built as a statically exported Next.js 16 application with bilingual EN/ID content, dark/light themes, Lenis smooth scrolling, an ambient wave canvas, and Vitest coverage.

**Live Demo:** [https://rudyfebrianthomas.github.io](https://rudyfebrianthomas.github.io)

![rudyfebrianthomas.github.io preview](public/preview.webp)

## ✨ Features

- **Profile & Summary (`Profile`)**: Presents developer introduction, avatar, availability status, experience highlights, and quick actions to download CV or jump to contact/projects.
- **Experience, Education & Tech Stack (`Experience`, `Education`, `TechStack`)**: Structured career timeline, academic background, and categorized technology cards rendered from strongly typed portfolio data.
- **Interactive Projects Showcase (`Projects`, `ProjectModal`)**: Separates professional and personal projects with preview cards, keyboard-accessible modal inspection, previous/next project cycling, and repository/live demo links.
- **Direct Contact & Mailto Composer (`Contact`, `ContactForm`, `CopyEmailButton`)**: Provides one-click email copying, WhatsApp link, location/timezone info, and a client-side contact form that opens a pre-filled `mailto:` draft.
- **Bilingual & Theme Controls (`Header`, `LanguageToggle`, `ThemeToggle`)**: Hydrates `localStorage` theme (`dark`/`light`) and locale (`en`/`id`) before first paint to prevent FOUC, paired with active-section navigation tracking and mobile drawer support.
- **Ambient Motion & Wave Canvas (`AmbientBackground`, `SmoothScroll`, `MotionProvider`)**: Renders an interactive canvas wave backdrop alongside Motion animations and Lenis smooth scrolling.

## 🧱 Architecture

The portfolio renders at build time via Next.js static export (`output: "export"`, `trailingSlash: true`, `images: { unoptimized: true }`) into `out/`. All resume content and bilingual UI strings live in `src/lib/data.ts` and `src/lib/i18n.ts`, while client hooks (`useLocale`, `useTheme`, `useActiveSection`, `useAmbientWaveCanvas`, `useModalBehavior`) synchronize browser interactions without a backend server.

```mermaid
flowchart LR
  A["Static Next.js Page"] -->|"Hydrates Locale & Theme"| B["Client Hooks & UI Sections"]
  B --> C["Typed Data & i18n Content"]
  B --> D[("Browser localStorage & Mailto")]

  style A fill:#eff6ff,stroke:#3b82f6,color:#1e3a8a
  style B fill:#ecfdf5,stroke:#10b981,color:#065f46
  style C fill:#fefce8,stroke:#eab308,color:#713f12
  style D fill:#f5f3ff,stroke:#8b5cf6,color:#4c1d95
```

> [!NOTE]
> `src/app/layout.tsx` injects a synchronous inline hydration script in `<head>` to apply the stored `theme` class and `lang` attribute immediately on load.

> [!IMPORTANT]
> Because the site deploys as a static GitHub Pages export (`out/`), there is no backend API; `ContactForm` constructs a `mailto:` URL using `buildMailtoUrl()` rather than submitting to a server.

## 🛠️ Tech Stack

| Category | Technology | Role |
| :--- | :--- | :--- |
| Framework | Next.js `16.4.5` | App Router static export (`output: "export"`) |
| UI Library | React `19.3.0` | Component rendering and client interactivity |
| Language | TypeScript `5` | Strict static typing for portfolio data, hooks, and UI |
| Styling | Tailwind CSS `4` | Semantic design tokens and responsive utilities |
| Motion & Scroll | Motion `15.0.2`, Lenis `1.3.27` | Transitions, modal motion, and smooth scrolling |
| Icons | Lucide React `1.91.0`, Simple Icons `16.40.0` | UI icons and technology brand marks |
| Testing | Vitest `5.1.2`, Testing Library `16.3.3`, jsdom `31.2.0` | App, section, hook, and utility test suite |

## 🚀 Getting Started

### Prerequisites

- Node.js `24+` (matching the CI deployment workflow)
- npm

### Local Setup

```bash
git clone https://github.com/rudyfebrianthomas/rudyfebrianthomas.github.io.git
cd rudyfebrianthomas.github.io
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). No `.env` file or external backend is required.

## 📜 Scripts

```bash
npm run dev            # Start Next.js local development server
npm run build          # Build static export into out/
npm run lint           # Run ESLint across the repository
npm test               # Run Vitest in watch mode
npm run test:run       # Run Vitest suite once
npm run test:coverage  # Run Vitest with V8 coverage report
```

## 🧪 Testing

Vitest (`vitest.config.mts`) runs the test suite in a `jsdom` environment with `tests/setup.ts`:

- `tests/app/`: Tests for `RootLayout` metadata/hydration script and `Home` page composition.
- `tests/components/`: Tests for layout components (`Header`, `Footer`, `AmbientBackground`, `LanguageToggle`, `ThemeToggle`, `MotionProvider`, `SmoothScroll`), page sections (`Profile`, `Experience`, `Education`, `TechStack`, `Projects`, `Contact`), and UI primitives.
- `tests/hooks/`: Unit tests for `useActiveSection`, `useIsClient`, `useLocale`, and `useTheme`.
- `tests/lib/`: Unit tests for portfolio data integrity, EN/ID translations, ambient wave math, motion presets, tech icon mapping, and URL helpers.

## 📦 Deployment

The manual GitHub Actions workflow `.github/workflows/deploy-pages.yml` (`workflow_dispatch`) sets up Node.js 24, runs `npm ci` and `npm run build` to produce `out/`, and publishes the artifact (including `public/.nojekyll`) to GitHub Pages via `actions/deploy-pages@v4`.

## 📁 Project Structure

```text
rudyfebrianthomas.github.io/
├── .github/
│   └── workflows/
│       └── deploy-pages.yml
├── public/
│   ├── images/
│   ├── .nojekyll
│   └── preview.webp
├── src/
│   ├── app/
│   ├── components/
│   │   ├── layout/
│   │   ├── sections/
│   │   └── ui/
│   ├── constants/
│   ├── hooks/
│   ├── lib/
│   └── types/
├── tests/
│   ├── app/
│   ├── components/
│   ├── hooks/
│   ├── lib/
│   └── setup.ts
├── eslint.config.mjs
├── LICENSE
├── next.config.ts
├── package.json
├── postcss.config.mjs
├── tsconfig.json
└── vitest.config.mts
```

## 📄 License

Licensed under the [MIT License](LICENSE).
