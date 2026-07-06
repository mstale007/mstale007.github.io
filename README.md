# Mihir Tale — Portfolio

An award-grade personal portfolio built around a single idea: **one developer, four worlds** — Full-Stack/Web, Machine Learning, AR·VR·Gaming, and Systems Engineering. Editorial-minimal design, maximal interaction: a live WebGL particle field, a pop-art halftone headshot, a distinct 3D motif per domain, and a **pop-art color palette that re-rolls on every reload**.

Built with **Vite + React + TypeScript + React Three Fiber**. Ships as a static site to **GitHub Pages**.

---

## Quick start

```bash
npm install
npm run dev        # local dev at http://localhost:5173
npm run build      # type-check + production build → dist/
npm run preview    # serve the production build locally
```

Requires Node 18+ (developed on Node 22).

---

## Make it yours (2 things to add)

1. **Headshot** — drop your photo at `public/headshot.jpg` (also accepts `.webp` / `.png`).
   Portrait works best (~4:5, e.g. 1000×1250). The WebGL shader turns it into a
   duotone **halftone** portrait that recolors with every palette. Until you add one,
   a styled "MT" placeholder shows in its place — no code changes needed to swap it in.
2. **Résumé** — drop your PDF at `public/resume.pdf` (the "Résumé" links point there).

Everything else — copy, experience, projects, metrics, skills, links — lives in **one
typed file**: [`src/data/content.ts`](src/data/content.ts). Edit it and the whole site updates.
The pop-art palettes live in [`src/data/palettes.ts`](src/data/palettes.ts) (add/tweak freely).

---

## Deploy to GitHub Pages (user site)

This is configured for a **user site** served at the domain root (`https://mstale007.github.io`).

1. Create a repo named exactly **`mstale007.github.io`** and push this project to `main`.
2. In the repo: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. That's it. The workflow in [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml)
   builds and deploys on every push to `main`.

**Using a project repo instead** (e.g. `github.com/mstale007/portfolio`)? Set
`base: '/portfolio/'` in [`vite.config.ts`](vite.config.ts).
**Custom domain?** Add a `public/CNAME` file with your domain and keep `base: '/'`.

---

## Signature features

- **Reload palette** — a curated, contrast-checked pop palette is picked at random each
  load and pushed to both CSS custom properties *and* WebGL shader uniforms in one pass, so
  the whole page (DOM + 3D) recolors together. Press **`R`** anywhere, or click the palette
  chip (bottom-left), to re-roll live.
- **Hero particle field** — a GPU point cloud that morphs between the name and the four
  domain glyphs, reacting to your pointer.
- **Pop-art headshot** — a runtime halftone + duotone shader over your photo.
- **Four 3D "world" motifs** — Systems = a live GPU-die heatmap; ML = a neural network;
  AR·VR = a real-time distortion blob; Web = a floating component lattice. Each renders into
  the page via a drei `<View>` and mounts only when scrolled near.
- **Craft** — Lenis smooth scroll, GSAP scroll-reveals, a magnetic custom cursor, an intro
  loader, and an optional sound toggle.

## Performance & accessibility

- One persistent WebGL canvas (no multi-context thrash); heavy motifs mount on-demand.
- Quality tiers via `detect-gpu` scale particle counts / DPR / effects to the device.
- Full `prefers-reduced-motion` support (smooth scroll off, static shapes, no kinetic FX),
  semantic HTML, keyboard-reachable nav, and no custom cursor on touch devices.

## Project structure

```
src/
  data/         content.ts (all copy) · palettes.ts · types.ts
  styles/       design system (tokens, type, layout, components, sections)
  context/      PaletteProvider — picks palette → CSS vars + uniforms
  store/        zustand app state + mutable frame state
  hooks/        lenis, pointer, quality tier, reduced-motion, in-view
  components/   layout (header/rail/footer) + ui (cursor, loader, reroll, …)
  sections/     hero, about, worlds, skills, achievements, contact
  three/        CanvasRoot · hero particles · halftone headshot · 4 worlds · views
```
