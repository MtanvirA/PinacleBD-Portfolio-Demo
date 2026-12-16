# Pinnacle BD — Corporate Website

A modern, editorial, multi-page corporate website for **Pinnacle BD** (`Pinnacle BD Ltd`), an e-commerce marketplace management agency operating Amazon FBA, Walmart, eBay, and TikTok Shop stores.

---

## Technology Stack

- **Framework:** Next.js `16.5.2` (App Router, Turbopack)
- **UI:** React `19.3.1` + TypeScript (`^5`, `strict: true`)
- **Styling:** Tailwind CSS `4.3.3` (`@tailwindcss/turbopack`) + CSS Custom Properties
- **Typography:** `Plus Jakarta Sans` & `IBM Plex Mono` via `next/font/google`
- **Visuals & Motion:** Native CSS transitions, custom SVG icons/illustrations, and `IntersectionObserver`
- **Package Manager:** `npm`
- **Deployment:** Vercel (static-first corporate architecture)

---

## Development Setup

```bash
npm install
npm run dev
```

### Available Scripts

| Script | Purpose |
| --- | --- |
| `npm run dev` | Start local Next.js development server |
| `npm run build` | Build production static/server bundle |
| `npm run start` | Serve production build locally |
| `npm run lint` | Run ESLint (`eslint-config-next`) |
| `npx tsc --noEmit` | Run strict TypeScript type-checking |

---

## Design System

Flat, editorial aesthetic with zero gradients, no decorative blobs, and strict adherence to the 7-color brand palette:

- **Forest Green:** `#1C4834` (`--color-forest`)
- **Cream:** `#F1E4CA` (`--color-cream`)
- **Sage:** `#7A8768` (`--color-sage`)
- **Light Blue:** `#74B5C8` (`--color-sky`)
- **Steel Blue:** `#6496AA` (`--color-steel`)
- **Slate:** `#5D6C75` (`--color-slate`)
- **Orange Accent:** `#E98238` (`--color-orange`)

---

## Project Status

- **Phase 0:** Complete — Repository initialized, source archive audited, website-ready assets staged in `public/`.
- **Phase 1:** Complete — Next.js App Router foundation, CSS design token system, editorial typography scale, responsive global header/footer, native `<dialog>` mobile drawer, and all 7 route shells (`/`, `/about`, `/services`, `/process`, `/case-studies`, `/blog`, `/contact`) plus `not-found.tsx`, `robots.ts`, and `sitemap.ts`.
- **Next Phase:** **Phase 2** — Full editorial homepage implementation and interactive SVG illustrations on `feat/pinnacle-website`.

---

## Documentation (`docs/`)

- [`docs/PROJECT_DECISIONS.md`](docs/PROJECT_DECISIONS.md) — Locked architecture, palette, typography, token system, and conventions
- [`docs/SOURCE_INVENTORY.md`](docs/SOURCE_INVENTORY.md) — Complete inventory of supplied PDFs, images, and reference video
- [`docs/ASSET_MAP.md`](docs/ASSET_MAP.md) — Website-ready asset mapping (`public/brand/` & `public/images/`)
- [`docs/CONTENT_AUDIT.md`](docs/CONTENT_AUDIT.md) — Authoritative company content extracted from supplied PDFs
- [`docs/CONTENT_DISCREPANCIES.md`](docs/CONTENT_DISCREPANCIES.md) — Flagged data conflicts and missing materials for review
- [`docs/REFERENCE_DESIGN_ANALYSIS.md`](docs/REFERENCE_DESIGN_ANALYSIS.md) — Layout, interaction, and motion patterns from reference recording

---

## Branching Strategy

- `main` — Stable baseline branch
- `feat/pinnacle-website` — Active development branch for all implementation phases
