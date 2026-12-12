# rudyfebrianthomas.github.io

Personal portfolio and interactive resume for Frontend Web Developer Rudy Febrian Thomas. Built with Next.js App Router, React, TypeScript, and Tailwind CSS v4, and compiled as a static export for GitHub Pages.

## Features

- **Floating Pill Navigation & Shell**: Centered glass dock header with `IntersectionObserver` active-section tracking, mobile navigation drawer with `Escape` key dismissal, skip-to-content link, and Lenis smooth anchor scrolling.
- **Monochrome Bento Hero & Resume**: Sculpted bento grid pairing an availability status tile, gradient-ink headline, summary, and CTAs with an inset location/timezone portrait tile, a 6-column social dock, and a downloadable PDF resume link.
- **Experience & Education Bento**: Multi-tile career summary (`6+` tenure metric, period badge, company, tags, and role highlights) alongside a full-width academic bento card.
- **Filterable Tech Stack Bento Grid**: Segmented category filter (`All`, `Core Skills`, `Methodologies & Tools`, `Languages`) with item counts and pointer-tracking bento cards displaying full skill badges and descriptions.
- **Browser-Framed Projects Showcase**: Featured full-width card for enterprise work alongside a 2-column grid for personal repositories, displaying minimal browser-chrome `preview.webp` frames, full descriptions, tech stack tags, source code links, and live site links.
- **Bilingual & Themed UI**: Persistent English (`en`) and Indonesian (`id`) language toggle (`localStorage` key `locale`) and persistent dark/light monochrome theme toggle (`localStorage` key `theme`, defaulting to dark).
- **Direct Contact & Mailto Form**: One-click email copy button with clipboard feedback, WhatsApp and direct email links, and a `mailto:` contact form that opens a pre-filled draft in the visitor's email client.

## Tech Stack

| Category | Technology | Role |
| --- | --- | --- |
| Framework | Next.js (`16.4.5`), React (`19.3.0`) | App Router static export (`output: "export"`) and UI rendering |
| Language | TypeScript (`^5`) | Strict static typing across data models, i18n, and components |
| Styling | Tailwind CSS v4 (`^4`), `@tailwindcss/postcss` | Utility classes and `:root` / `html.dark` monochrome bento tokens |
| Motion & Scroll | `lenis` (`^1.3.27`), `tw-animate-css` (`^1.4.0`) | Smooth anchor scrolling and entrance transitions |
| Typography & Icons | `next/font/google` (`Geist`, `JetBrains Mono`), `lucide-react` (`^1.91.0`), `simple-icons` (`^16.40.0`) | Loaded fonts, inline UI/social SVG icons, and local SVG tech icons |
| Linting | ESLint (`^9`), `eslint-config-next` (`16.4.5`) | Static lint and Next.js rule checks |

## Getting Started

Requires **Node.js 24** (matching `.github/workflows/deploy-pages.yml`) and internet access to Google Fonts during production builds.

```bash
# Install dependencies
npm ci

# Start the development server
npm run dev
```

Open `http://localhost:3000` in your browser.

## Scripts

```bash
npm run dev    # Start Next.js development server
npm run build  # Build static export into out/
npm run lint   # Run ESLint
```

## Deployment

- Configured in `next.config.ts` with `output: "export"`, `trailingSlash: true`, and `images: { unoptimized: true }`, outputting static HTML and assets to `out/` alongside `public/.nojekyll`.
- `.github/workflows/deploy-pages.yml` runs on manual `workflow_dispatch`, executing `npm ci`, `npm run build`, and deploying `out/` to the `github-pages` environment.
- Content and links live in `src/lib/data.ts`, EN/ID copy in `src/lib/i18n.ts`, theme tokens and bento surface effects in `src/app/globals.css`, and metadata/fonts in `src/app/layout.tsx`.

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
├── public/
│   ├── .nojekyll
│   ├── preview.webp
│   ├── icons/
│   │   └── tech/            # SVG tech icons and credits manifest
│   └── images/
│       ├── avatar.webp
│       └── projects/        # Enterprise project preview image
└── src/
    ├── app/
    │   ├── favicon.ico
    │   ├── globals.css
    │   ├── layout.tsx
    │   └── page.tsx
    ├── components/
    │   ├── layout/          # AmbientBackground, CurrentYear, Footer, Header, LanguageToggle, SmoothScroll, ThemeToggle
    │   ├── sections/        # Contact, ContactForm, CopyEmailButton, Education, Experience, Profile, ProjectCard, Projects, TechStack
    │   └── ui/              # BentoCard, Icon, PeriodBadge, Section, SectionHeading, Tag
    └── lib/
        ├── data.ts          # Portfolio content, projects, and TypeScript types
        ├── i18n.ts          # EN/ID translations and localStorage locale hook
        └── url.ts           # URL formatting and external-link attribute helpers
```

## License

Licensed under the [MIT License](LICENSE).
