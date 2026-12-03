# Ghanshyam Jha — Portfolio

Single-page engineering portfolio for **Ghanshyam Jha** — Backend Developer (`Go` & `Python`) and AI Agent Engineer based in New Delhi, India (B.Tech CSE '27, Kanpur Institute of Technology).

Built with **Next.js 15 (Static Export)**, **React 19**, **TypeScript**, **Tailwind CSS v4**, **GSAP**, and **Lenis** with pinned dependency versions in [`package.json`](package.json).

---

## Highlights & Interactive Features

- **Graphite & Burnished Amber Design System** — Alternating dark (`#101113` / `#181A1D` / `#F59E0B`) and warm stone paper (`#F5F3EE` / `#EAE6DD` / `#B45309`) sections using `Bricolage Grotesque`, `Instrument Serif`, `IBM Plex Sans`, and `IBM Plex Mono`.
- **Systems Boot Preloader** (`src/components/BootPreloader.tsx`) — Fast GPU-composited curtain reveal (`translate3d`) with `Skip · ESC` support, throttled-tab failsafe, and `prefers-reduced-motion` bypass.
- **Hero Operator Dossier & Interactive Workbench** (`src/components/PortfolioPage.tsx`, `src/components/HeroTerminal.tsx`) — Live interactive terminal (`whoami`, `nexus`, `sentinel`, `gitlite`, `experience`, `oss`, `clear`) alongside an animated **Nexus AI** multi-agent pipeline trace.
- **Interactive Architecture & Live Demos** (`src/components/ProjectsSection.tsx`, `src/components/ProjectArchitectureDiagram.tsx`, `src/components/ProjectModal.tsx`) — Clickable SVG flow-node inspectors and case-study drawers across all systems, including a **Sentinel** `Table / JSON / CI Gate` output demo and **Munim** `English / हिंदी` bill-review preview.
- **Quick Command Palette (`Ctrl+K`)** (`src/components/CommandPalette.tsx`) — Scroll-locked quick switcher for jumping to sections, inspecting projects, copying email, or downloading the resume PDF.
- **Accessibility & SEO** — Skip-to-content link, keyboard-accessible dialogs and drawers, `prefers-reduced-motion` guards, JSON-LD `Person` schema, Open Graph SVG card (`public/og-card.svg`), and `robots.txt`.

---

## Tech Stack

| Layer | Technology | Version |
| :--- | :--- | :--- |
| Framework | Next.js (`output: "export"`) | `15.5.29` |
| UI Runtime | React / React DOM | `19.3.1` |
| Language | TypeScript | `5.9.3` |
| Styling | Tailwind CSS + `@tailwindcss/postcss` | `4.3.5` |
| Motion & Scroll | GSAP (`@gsap/react`) & Lenis | `3.15.1` / `1.3.29` |
| CI / Hosting | GitHub Actions & Vercel | Static / Edge CDN |

---

## Project Structure

```text
.
├── .github/workflows/ci.yml              # Typecheck & Next.js build CI on main
├── public/
│   ├── images/ghanshyam-portrait.jpg     # Hero Operator Dossier portrait
│   ├── Ghanshyam_Jha_Resume.pdf          # Downloadable resume PDF
│   ├── og-card.svg                       # Open Graph social preview card
│   └── robots.txt
├── src/
│   ├── app/
│   │   ├── globals.css                   # Theme tokens, marquee, reduced-motion rules
│   │   ├── icon.svg                      # Brand favicon
│   │   ├── layout.tsx                    # Fonts, SEO metadata, JSON-LD schema
│   │   └── page.tsx
│   ├── components/
│   │   ├── BootPreloader.tsx             # Systems boot overlay & curtain exit
│   │   ├── CommandPalette.tsx            # Ctrl+K command menu
│   │   ├── CustomCursor.tsx              # Pointer-fine amber frame cursor
│   │   ├── HeroTerminal.tsx              # Interactive shell + Nexus AI simulator
│   │   ├── MagneticButton.tsx
│   │   ├── Navbar.tsx
│   │   ├── PortfolioPage.tsx             # Main single-page sections & dossier hero
│   │   ├── ProjectArchitectureDiagram.tsx # Interactive SVG flow diagrams
│   │   ├── ProjectModal.tsx              # Slide-over case-study drawer
│   │   ├── ProjectsSection.tsx           # Filterable projects + live demos
│   │   ├── ScrambleText.tsx
│   │   ├── SectionReveal.tsx
│   │   └── SmoothScrollProvider.tsx      # Lenis instance & scroll lock manager
│   └── data/
│       └── portfolio.ts                  # Single source of truth for all content
├── next.config.ts
├── package.json
├── tsconfig.json
└── vercel.json
```

---

## Local Development

```bash
git clone https://github.com/GhanshyamJha05/Portfolio.git
cd Portfolio
npm ci
npm run dev        # Start local dev server at http://localhost:3000
npm run typecheck  # Run TypeScript check (tsc --noEmit)
npm run build      # Build static export into ./out
```

---

## Editing Content

1. **Profile, Skills, Projects, Experience, Open Source & Education:**
   Update [`src/data/portfolio.ts`](src/data/portfolio.ts). The hero, interactive terminal, project filters, and `Ctrl+K` command menu all read from this file.
2. **Hero Portrait & Resume PDF:**
   Replace [`public/images/ghanshyam-portrait.jpg`](public/images/ghanshyam-portrait.jpg) or [`public/Ghanshyam_Jha_Resume.pdf`](public/Ghanshyam_Jha_Resume.pdf).
3. **Domain & Social Metadata:**
   Configured in [`src/app/layout.tsx`](src/app/layout.tsx). `metadataBase` automatically resolves `VERCEL_PROJECT_PRODUCTION_URL`, `VERCEL_URL`, or `NEXT_PUBLIC_SITE_URL`.

---

## Deployment

### Vercel (Recommended)

Pre-configured via [`vercel.json`](vercel.json) (`framework: nextjs`, `installCommand: npm ci`, `buildCommand: npm run build`, security headers) and [`next.config.ts`](next.config.ts) (`output: "export"`):

1. Import **`GhanshyamJha05/Portfolio`** at [vercel.com/new](https://vercel.com/new).
2. Leave **Output Directory** at the Next.js preset default (do not override to `out`, as Vercel handles `output: "export"` natively).
3. Click **Deploy**.

### GitHub Pages / Other Static Hosts

`npm run build` outputs a pure static site to `./out`, which can be published directly on GitHub Pages, Netlify, or Cloudflare Pages.

---

## Contact

- **GitHub:** [github.com/GhanshyamJha05](https://github.com/GhanshyamJha05)
- **LinkedIn:** [linkedin.com/in/ghanshyam-jha-b96773a2](https://www.linkedin.com/in/ghanshyam-jha-b96773a2)
- **DEV Community:** [dev.to/ghanshyam_jha](https://dev.to/ghanshyam_jha)
- **Email:** [ghanshyam05.tech@gmail.com](mailto:ghanshyam05.tech@gmail.com)
