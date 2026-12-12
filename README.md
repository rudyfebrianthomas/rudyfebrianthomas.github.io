# rudyfebrianthomas.github.io

Personal portfolio and interactive resume for Frontend Web Developer Rudy Febrian Thomas. Built with Next.js App Router, React, TypeScript, and Tailwind CSS v4, and compiled as a static export for GitHub Pages.

## Features

- **Edge-Aligned Sticky Header**: Full-width translucent top bar (`max-w-5xl`) with `IntersectionObserver` scroll-spy links, ghost language/theme toggles, resume download CTA, mobile navigation drawer (`Escape` key dismissal), and Lenis smooth anchor scrolling.
- **Clean 2-Tile Monochrome Bento Hero**: Pairs an airy introduction tile (availability indicator, headline, roles, summary, CTAs, and inline social icon links) with an edge-to-edge location/timezone portrait tile.
- **Experience & Education Bento**: Multi-tile career summary (`6+` tenure metric, period label, company, tags, and hairline-divided highlights) alongside an open-grid academic card.
- **Grouped Tech Stack Bento Card**: Categorized rows (`Languages`, `Frameworks & Libraries`, `Databases & ORM`, `Tools & Environment`) displaying 23 matte rounded-square technology tiles with inline `simple-icons` and Lucide SVGs inside `2px` amber-orange bordered monochrome bento cards.
- **Clean Projects Showcase & Detail Modal**: Featured enterprise card and 3-column personal repository grid displaying `preview.webp` thumbnails, domain indicators, and compact tech stack chips; clicking any card opens a modal (`Escape` or backdrop dismissal) with the full description, complete stack, source code link, and live site link.
- **Bilingual & Themed UI**: Persistent English (`en`) and Indonesian (`id`) language toggle (`localStorage` key `locale`) and persistent dark/light monochrome theme toggle (`localStorage` key `theme`, defaulting to dark).
- **Direct Contact & Mailto Form**: One-click email copy button with clipboard feedback, WhatsApp and direct email rows, and a `mailto:` contact form that opens a pre-filled draft in the visitor's email client.

## Tech Stack

| Category | Technology | Role |
| --- | --- | --- |
| Framework | Next.js (`16.4.5`), React (`19.3.0`) | App Router static export (`output: "export"`) and UI rendering |
| Language | TypeScript (`^5`) | Strict static typing across data models, i18n, and components |
| Styling | Tailwind CSS v4 (`^4`), `@tailwindcss/postcss` | Utility classes and `:root` / `html.dark` monochrome bento tokens |
| Icons | `lucide-react` (`^1.91.0`), `simple-icons` (`^16.40.0`) | Inline SVG UI icons, social brand marks, and tech stack logos |
| Motion & Scroll | `lenis` (`^1.3.27`), `motion` (`^15.0.2`) | Smooth anchor scrolling, scroll reveals, modal transitions, and nav indicator |
| Fonts | `next/font/google` (`Geist`, `JetBrains Mono`) | Self-hosted sans and monospace typography |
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
- Content and links live in `src/lib/data.ts`, EN/ID copy in `src/lib/i18n.ts`, theme tokens in `src/app/globals.css`, and metadata/fonts in `src/app/layout.tsx`.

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
    │   ├── layout/          # AmbientBackground, CurrentYear, Footer, Header, LanguageToggle, MotionProvider, SmoothScroll, ThemeToggle
    │   ├── sections/        # Contact, ContactForm, CopyEmailButton, Education, Experience, Profile, ProjectCard, ProjectModal, Projects, TechStack
    │   └── ui/              # BentoCard, Icon, PeriodBadge, Section, SectionHeading, Tag
    └── lib/
        ├── data.ts          # Portfolio content, projects, and TypeScript types
        ├── i18n.ts          # EN/ID translations and localStorage locale hook
        └── url.ts           # URL formatting and external-link attribute helpers
```

## License

Licensed under the [MIT License](LICENSE).
