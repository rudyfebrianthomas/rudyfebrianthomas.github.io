# rudyfebrianthomas.github.io

Personal portfolio and interactive resume for Frontend Web Developer Rudy Febrian Thomas. Built with Next.js App Router, React, TypeScript, Tailwind CSS v4, Lenis, and Motion, and compiled as a static export for GitHub Pages.

## Features

- **Sticky Scroll-Spy Header**: Translucent fixed navigation bar (`max-w-5xl`) with active-section pill transitions (`IntersectionObserver` and `Motion` `layoutId`), persistent EN/ID and dark/light toggles, resume download CTA, and animated mobile drawer with `Escape` key support.
- **Centered Silk Wave Canvas**: Client-side 2D `<canvas>` background inspired by PS3/PSP XMB silk ribbons in amber-orange (dark mode) and crimson (light mode), automatically capped for Retina DPI, paused when hidden, and frozen under `prefers-reduced-motion`.
- **Clean Monochrome Bento Layout**: Modular 12-column Bento grid covering Profile hero + location portrait, `6+` Years Experience highlights, Education, and section scroll reveals via `MotionConfig reducedMotion="user"`.
- **Categorized Tech Stack**: 23 skills grouped into Languages, Frameworks & Libraries, Databases & ORM, and Tools & Environment with inline `simple-icons` and Lucide vector graphics inside borderless recessed tiles.
- **Unified Projects Grid & Detail Modal**: Consistent 3-column Bento grid across Professional and Personal repositories displaying `preview.webp` thumbnails, live host indicators, and a single-frame portal modal (`AnimatePresence` spring enter/exit, `Escape` and backdrop dismissal) with full stack tags and repository/live links.
- **Bilingual & Theme Persistence**: Instant English (`en`) and Indonesian (`id`) locale toggle (`localStorage` key `locale`) alongside Dark (`#08080a` + amber) and Warm Stone Light (`#e7e5e4` + crimson) theme switching (`localStorage` key `theme`).
- **Direct Contact & Mailto Form**: Direct email tile with one-click clipboard copy feedback, WhatsApp and timezone info tiles, and a static `mailto:` contact form that launches a pre-filled draft in the visitor's mail client.

## Tech Stack

| Category | Technology | Role |
| --- | --- | --- |
| Framework | Next.js (`16.4.5`), React (`19.3.0`) | App Router static export (`output: "export"`) and UI rendering |
| Language | TypeScript (`^5`) | Strict static typing across data, i18n, hooks, and components |
| Styling | Tailwind CSS v4 (`^4`), `@tailwindcss/postcss` | Utility classes and `:root` / `html.dark` bento design tokens |
| Motion & Scroll | `motion` (`^15.0.2`), `lenis` (`^1.3.27`) | Reduced-motion-aware springs, scroll reveals, modal transitions, and smooth scrolling |
| Icons | `lucide-react` (`^1.91.0`), `simple-icons` (`^16.40.0`) | UI icons, social marks, and brand technology logos |
| Fonts | `next/font/google` (`Geist`, `JetBrains Mono`) | Self-hosted sans and monospace typography |
| Linting | ESLint (`^9`), `eslint-config-next` (`16.4.5`) | Static lint and Next.js / React Compiler rule checks |
| Testing | Vitest (`^5.1.2`), Testing Library (`@testing-library/react`), `jsdom` | Unit and DOM integration tests for helpers, i18n, theme, contact, and project modal |

## Getting Started

Requires **Node.js 24** (matching `.github/workflows/deploy-pages.yml`) and network access to Google Fonts during production builds.

```bash
# Install dependencies
npm ci

# Start the development server
npm run dev
```

Open `http://localhost:3000` in your browser.

## Scripts

```bash
npm run dev      # Start Next.js development server
npm run build    # Build static export into out/
npm run lint     # Run ESLint
npm test         # Start Vitest in watch mode
npm run test:run # Run all Vitest suites once
```

## Deployment

- Configured in `next.config.ts` with `output: "export"`, `trailingSlash: true`, and `images: { unoptimized: true }`, outputting static HTML and assets into `out/` alongside `public/.nojekyll`.
- `.github/workflows/deploy-pages.yml` builds on Node.js 24 via manual `workflow_dispatch` and deploys `out/` to the `github-pages` environment.
- Resume content lives in `src/lib/data.ts`, EN/ID translations in `src/lib/i18n.ts`, wave canvas helpers in `src/lib/ambient-wave.ts`, and theme tokens in `src/app/globals.css`.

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
│       └── projects/        # Enterprise project preview asset
└── src/
    ├── app/
    │   ├── favicon.ico
    │   ├── globals.css
    │   ├── layout.tsx
    │   └── page.tsx
    ├── components/
    │   ├── layout/          # AmbientBackground, CurrentYear, Footer, Header, LanguageToggle, MotionProvider, SmoothScroll, ThemeToggle
    │   ├── sections/        # Contact, ContactForm, CopyEmailButton, Education, Experience, Profile, ProjectCard, ProjectModal, Projects, TechStack
    │   └── ui/              # BentoCard, Icon, PeriodBadge, Section, SectionHeading, SocialLinks, Tag
    ├── hooks/
    │   ├── useActiveSection.ts
    │   └── useIsClient.ts
    └── lib/
        ├── ambient-wave.ts  # Centered wave ribbon canvas renderer
        ├── data.ts          # Portfolio content, projects, and TypeScript types
        ├── i18n.ts          # EN/ID localization hook and copy map
        ├── motion.ts        # Shared Motion easing and spring constants
        └── url.ts           # URL formatting and safe external-link attributes
```

## License

Licensed under the [MIT License](LICENSE).
