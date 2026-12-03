# Ghanshyam Jha — Portfolio

Single-page engineering portfolio built with **Next.js 15 (Static Export)**, **React 19**, **TypeScript**, **Tailwind CSS v4**, **GSAP**, and **Lenis** (`package.json` pins exact dependency versions).

## Features

- **Graphite & Burnished Amber** alternating dark/paper editorial layout (`#101113` / `#F5F3EE` / `#F59E0B` / `#B45309`)
- **Systems Boot Preloader** (`BootPreloader.tsx`) with GPU-composited curtain reveal, `Skip · ESC` control, and `prefers-reduced-motion` support
- **Interactive Hero Workbench** (`HeroTerminal.tsx`) with live shell commands (`whoami`, `nexus`, `sentinel`, `gitlite`, `experience`) and an animated Nexus AI pipeline simulator
- **Interactive Architecture & Live Demos** (`ProjectsSection.tsx`, `ProjectArchitectureDiagram.tsx`, `ProjectModal.tsx`) for all shipped systems, including a Sentinel `Table / JSON / CI Gate` output demo and Munim `English / हिंदी` bill-review preview
- **Quick Command Palette** (`Ctrl+K`) with scroll locking and instant section/project navigation

## Editing Content

1. **Profile, Skills, Projects, Experience, Education & Links:**
   Edit [`src/data/portfolio.ts`](src/data/portfolio.ts). All sections, the interactive terminal, architecture inspectors, and the `Ctrl+K` command palette read from this file.
2. **Hero Portrait & Resume PDF:**
   Replace [`public/images/ghanshyam-portrait.jpg`](public/images/ghanshyam-portrait.jpg) or [`public/Ghanshyam_Jha_Resume.pdf`](public/Ghanshyam_Jha_Resume.pdf).
3. **SEO & Open Graph Metadata:**
   Configured in [`src/app/layout.tsx`](src/app/layout.tsx). `metadataBase` automatically resolves `VERCEL_PROJECT_PRODUCTION_URL`, `VERCEL_URL`, or `NEXT_PUBLIC_SITE_URL`.

## Local Development & Verification

```bash
npm ci
npm run dev        # http://localhost:3000
npm run typecheck  # tsc --noEmit
npm run build      # outputs static site to ./out
```

## Deploy on Vercel

This repository is pre-configured with [`vercel.json`](vercel.json) (`framework: nextjs`, security headers) and [`next.config.ts`](next.config.ts) (`output: "export"`, auto-handled by Vercel's Next.js preset):

1. Import **`GhanshyamJha05/Portfolio`** at [vercel.com/new](https://vercel.com/new).
2. Keep the auto-detected Next.js preset defaults (`Output Directory` left at Next.js default) and click **Deploy**.
3. Optional: set `NEXT_PUBLIC_SITE_URL` in Vercel Project Settings if you attach a custom domain.
