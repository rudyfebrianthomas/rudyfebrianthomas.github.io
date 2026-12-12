# rudyfebrianthomas.github.io

Personal portfolio and interactive resume SPA for Frontend Web Developer Rudy Febrian Thomas, compiled as a static Next.js export (`output: "export"`) for GitHub Pages. All UI interactions, bilingual switching, theming, and `<canvas>` background waves run strictly client-side with zero backend runtime.

![Portfolio preview](public/preview.webp)

## Features

- **Sticky Scroll-Spy Header (`Header.tsx`, `useActiveSection.ts`)**: Translucent top bar (`max-w-5xl`) tracking active sections via `IntersectionObserver` and a `Motion` `layoutId` pill, paired with persistent `LanguageToggle` (`en`/`id`), `ThemeToggle` (`dark`/`light`), resume download button, and an `AnimatePresence` mobile drawer dismissible with `Escape`.
- **Profile Hero (`Profile.tsx`, `SocialLinks.tsx`)**: Availability indicator, developer role summary, smooth-scroll `#contact` and `#projects` CTAs, inline social links (`GitHub`, `LinkedIn`, `YouTube`, `Instagram`, direct `mailto:`, `WhatsApp`), and a responsive portrait tile (`aspect-square max-h-96 lg:aspect-auto`) displaying location and UTC+7 timezone.
- **Experience & Education (`Experience.tsx`, `Education.tsx`, `PeriodBadge.tsx`)**: Multi-card career summary highlighting `6+` years (`Mar 2019 – Feb 2026`) on CIMB Niaga OCTO Web and enterprise internal portals, alongside Computer Science degree details and stack tags.
- **Grouped Tech Stack (`TechStack.tsx`, `data.ts`)**: 23 technologies organized into Languages, Frameworks & Libraries, Databases & ORM, and Tools & Environment using typed `TechAbbr` mappings to `simple-icons` vectors inside recessed icon tiles.
- **Projects Grid & Interactive Modal (`Projects.tsx`, `ProjectCard.tsx`, `ProjectModal.tsx`)**: Unified 3-column grid covering 1 enterprise project and 6 personal repositories with `preview.webp` thumbnails and truncated stack badges (`+N`). Clicking any card opens a portal modal with `ArrowLeft`/`ArrowRight` and footer Prev/Next cycling (`1/7` to `7/7`), live locale updates via `selectedId`, `Escape`/backdrop close, and focus restoration.
- **Contact & Mailto Composer (`Contact.tsx`, `CopyEmailButton.tsx`, `ContactForm.tsx`)**: Direct email tile with clipboard copy confirmation (`aria-live="polite"`), WhatsApp link, timezone tile, and a required-field form that launches a pre-filled `mailto:` draft with URL-encoded subject and body alongside a status banner.

## Architecture

- **Static Export & Zero Backend**: Configured with `output: "export"`, `trailingSlash: true`, and `images: { unoptimized: true }` in `next.config.ts`. No API routes, SSR handlers, or server forms exist; contact messages delegate directly to the visitor's local email client.
- **Hydration-Safe Browser Persistence**: Static HTML renders in `"en"` and `"dark"` first (`src/app/layout.tsx` applies `localStorage` keys `"theme"` and `"locale"` early via inline `<script>`), while `useIsClient` (`useSyncExternalStore`) defers dynamic client state in `i18n.ts`, `CurrentYear.tsx`, and `ProjectModal.tsx` to avoid hydration mismatches.
- **Single-Source Typed Content**: `src/lib/data.ts` derives compile-time `TechAbbr` and `ProjectId` unions using `as const satisfies`, enforced exhaustively across `ID_TECH_TRANSLATIONS` / `ID_PROJECT_DESCRIPTIONS` (`src/lib/i18n.ts`) and `TECH_ICON_MAP` (`TechStack.tsx`).
- **Motion & Canvas Constraints**: `MotionProvider` sets `MotionConfig reducedMotion="user"`, `SmoothScroll` attaches Lenis inertial scrolling with header-height anchor offsets, and `AmbientBackground` (`src/lib/ambient-wave.ts`) draws a centered 2D `<canvas>` silk wave (amber-orange in dark mode, crimson in light mode) capped at `dpr <= 2`, paused on hidden tabs, and frozen when `prefers-reduced-motion: reduce` is active.

## Tech Stack

| Category | Technology | Role |
| --- | --- | --- |
| Framework | Next.js (`16.4.5`), React (`19.3.0`) | App Router static export (`output: "export"`) and client UI |
| Language | TypeScript (`^5`) | Strict typing across `TechAbbr`, `ProjectId`, i18n, hooks, and components |
| Styling | Tailwind CSS v4 (`^4`), `@tailwindcss/postcss` | Utility styles and `:root` / `html.dark` bento design tokens |
| Motion & Scroll | `motion` (`^15.0.2`), `lenis` (`^1.3.27`) | Reduced-motion-aware springs, scroll reveals, modal transitions, and smooth scrolling |
| Icons | `lucide-react` (`^1.91.0`), `simple-icons` (`^16.40.0`) | Accessible inline SVG UI icons and brand marks |
| Fonts | `next/font/google` (`Geist`, `JetBrains Mono`) | Sans and monospace typography |
| Linting | ESLint (`^9`), `eslint-config-next` (`16.4.5`) | Static lint and Next.js / React Compiler checks |
| Testing | Vitest (`^5.1.2`), Testing Library (`@testing-library/react`), `jsdom` | Unit and DOM integration suites for helpers, i18n, theme, contact, and modal flows |

## Getting Started

Requires **Node.js 24** (matching `.github/workflows/deploy-pages.yml` and `@types/node` `^24`) and network access to Google Fonts during production builds. No `.env` variables are required.

```bash
# Install dependencies from lockfile
npm ci

# Start the local development server
npm run dev
```

Open `http://localhost:3000` in your browser.

## Scripts

```bash
npm run dev      # Start Next.js development server
npm run build    # Generate static export in out/
npm run lint     # Run ESLint across the repository
npm test         # Run Vitest in interactive watch mode
npm run test:run # Run all Vitest test suites once
```

## Deployment

- `next.config.ts` compiles static assets to `out/` alongside `public/.nojekyll` to skip Jekyll processing on GitHub Pages.
- `.github/workflows/deploy-pages.yml` runs on manual `workflow_dispatch` using Node.js 24, runs `npm ci` and `npm run build`, uploads `out/`, and deploys via `actions/deploy-pages@v4` to the `github-pages` environment.

## Project Structure

```text
├── .github/
│   └── workflows/
│       └── deploy-pages.yml
├── LICENSE
├── eslint.config.mjs
├── next.config.ts
├── package.json
├── postcss.config.mjs
├── tsconfig.json
├── vitest.config.mts
├── vitest.setup.ts
├── public/
│   ├── .nojekyll
│   ├── preview.webp
│   └── images/
│       ├── avatar.webp
│       └── projects/
│           └── project-octo-web.webp
└── src/
    ├── app/
    │   ├── favicon.ico
    │   ├── globals.css
    │   ├── layout.tsx
    │   └── page.tsx
    ├── components/
    │   ├── layout/          # AmbientBackground, CurrentYear, Footer, Header, LanguageToggle, MotionProvider, SmoothScroll, ThemeToggle (+ ThemeToggle.test.tsx)
    │   ├── sections/        # Contact, ContactForm, CopyEmailButton, Education, Experience, Profile, ProjectCard, ProjectModal, Projects, TechStack (+ Contact.test.tsx, Projects.test.tsx)
    │   └── ui/              # BentoCard, Icon, PeriodBadge, Section, SectionHeading, SocialLinks, Tag
    ├── hooks/
    │   ├── useActiveSection.ts
    │   └── useIsClient.ts
    └── lib/
        ├── ambient-wave.ts  # Centered 2D canvas wave renderer
        ├── data.ts          # Typed portfolio data, TechAbbr & ProjectId unions
        ├── i18n.ts          # EN/ID localization hook and copy (+ i18n.test.ts)
        ├── motion.ts        # Shared easing, spring, and viewport constants
        └── url.ts           # Hostname formatting and external link helpers (+ url.test.ts)
```

## License

Licensed under the [MIT License](LICENSE).
