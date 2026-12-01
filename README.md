# Aashika Pandey — Personal Developer Portfolio

A warm-editorial, interactive 3D developer portfolio built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS v4**, **Three.js / React Three Fiber / Drei**, and **GSAP**.

## Features

- **Helix Ribbon Hero (`components/ui/helix-ribbon-hero.tsx`):** Scroll-driven 3D CSS helix ribbon of project previews, split `Anton` display typography, portrait inset, and a closing 6-card project grid.
- **Tumble Deck Showcase (`components/ui/tumble-deck-showcase.tsx`):** Interactive 3D hinged card deck (`wheel`, `drag`, `click`, and arrow-key navigation) synchronized with a live project inspector.
- **Interactive 3D Case Studies (`/work/[slug]`):** Dedicated case-study pages for flagship repositories (*GrapheneLabs Smart Electrolarynx*, *ZADDP — Zombie API Detector*, *QUANTEX*, and archive builds) featuring Three.js / React Three Fiber artifacts with a graceful 2D WebGL fallback.
- **Personal Timeline & Notes (`components/sections/TimelineSection.tsx`, `components/sections/NotesSection.tsx`):** Editorial journey grounded in verified repository milestones and an expandable digital notebook.
- **Signature Studio Touches:** Branded readiness loader (`StudioLoader`), desktop-only contextual cursor (`CustomCursor`), magnetic CTAs (`MagneticButton`), opt-in Web Audio sound synthesizer (`lib/sound.ts`, off by default), hidden developer console (`` ` `` or `Cmd/Ctrl + K`), configurable availability indicator, and configurable resume PDF action.

## Configuration

Edit [`lib/site-config.ts`](lib/site-config.ts) to update:
- `availability.status` (`"open-to-opportunities"`, `"available-for-freelance"`, `"open-to-collaborations"`, `"currently-unavailable"`, or `"unconfigured"`)
- `resume` (place your PDF at `public/resume/Aashika-Pandey-Resume.pdf` and set `available: true`)
- `notes` and `currentExplorations`

Edit [`lib/projects.ts`](lib/projects.ts) to add or update projects, screenshots, and social links.

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Validation

```bash
npx tsc --noEmit
npm run lint
npm run build
```
