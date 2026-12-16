# Project Decisions & Engineering Conventions

**Brand Name:** Pinnacle BD  
**Repository / Workspace Folder:** `PinacleBD-Portfolio-Demo` (Note: folder/repo slug uses single `n`; all user-facing copy, metadata, and SEO tags must use **Pinnacle BD** with double `n`.)  
**GitHub Remote:** `https://github.com/MtanvirA/PinacleBD-Portfolio-Demo.git`  
**Current Phase:** Phase 1 — Next.js Foundation, Design System & Global Website Shell  

---

## 1. Locked Technical Architecture

- **Framework:** Next.js `16.5.2` (App Router, `cacheComponents: true`, `partialPrefetching: true`)
- **UI Library:** React `19.3.1`
- **Language:** TypeScript (`^5`, `strict: true`)
- **Styling:** Tailwind CSS `4.3.3` (`@tailwindcss/turbopack`) + CSS Custom Properties (`src/app/globals.css`)
- **Typography:** `Plus_Jakarta_Sans` (`400`, `500`, `600`, `700`, `--font-sans`) and `IBM_Plex_Mono` (`400`, `500`, `--font-mono`) loaded via `next/font/google`
- **Package Manager:** `npm`
- **Visuals & Illustrations:** Custom CSS and hand-crafted, subject-specific SVG illustrations (no Framer Motion, GSAP, Three.js, or external icon libraries)
- **Motion & Scroll Interactions:** Native CSS transitions/animations + `IntersectionObserver` (`src/components/ui/Reveal.tsx`) with `@media (prefers-reduced-motion: no-preference)` gating
- **Deployment Target:** Vercel
- **Rendering Strategy:** Primarily static, content-oriented corporate website (`SSG`). No database or complex backend infrastructure for the initial demonstration.

### CSS Token Architecture (`src/app/globals.css`)

- **Palette Tokens:** `--color-forest`, `--color-cream`, `--color-sage`, `--color-sky`, `--color-steel`, `--color-slate`, `--color-orange`
- **Semantic Tokens:** `--bg-main` (`#F1E4CA`), `--bg-secondary` (`#FAF6EE`), `--bg-dark` (`#1C4834`), `--surface-card`, `--surface-dark-card`, `--text-primary` (`#14221B`), `--text-muted` (`#5D6C75`), `--text-on-dark` (`#F1E4CA`), `--text-on-dark-muted` (`#C7D1C8`), `--border-subtle`, `--border-strong`, `--border-on-dark`, `--accent-primary`, `--accent-primary-hover`, `--accent-signal`
- **Motion Tokens:** `--ease-editorial`, `--duration-fast`, `--duration-base`, `--duration-slow`
- **Responsive Type Scale:** `.type-display`, `.type-page`, `.type-section`, `.type-subhead`, `.type-body`, `.type-label` using CSS `clamp()`

### Routing & Component Conventions

- **Routes:** `/`, `/about`, `/services`, `/process`, `/case-studies`, `/blog`, `/contact`, plus `not-found.tsx`, `robots.ts`, and `sitemap.ts`
- **Layout Primitives:** `Container`, `Section`, `SiteHeader` (native `<dialog>` mobile drawer), `SiteFooter`, `PageShellPlaceholder`
- **UI Primitives:** `Button`, `IconLink`, `Eyebrow`, `SectionHeading`, `Reveal`

---

## 2. Design System & Color Palette

All surfaces and components must strictly adhere to the following 7-color palette:

| Token Role | Name | Hex |
| --- | --- | --- |
| Primary Dark / Brand Anchor | Forest Green | `#1C4834` |
| Primary Light / Editorial Canvas | Cream | `#F1E4CA` |
| Secondary Muted Olive | Sage | `#7A8768` |
| Secondary Highlight | Light Blue | `#74B5C8` |
| Secondary Data / Border | Steel Blue | `#6496AA` |
| Neutral Body / Secondary Text | Slate | `#5D6C75` |
| Restrained Accent / CTA | Orange Accent | `#E98238` |

### Strict Design Constraints

- **No gradients** anywhere (flat, architectural color planes only).
- **No generic AI-generated website aesthetics** (no neon glows, no cliché SaaS bento-grid filler).
- **No excessive glassmorphism** (solid editorial surfaces with crisp borders).
- **No unnecessary decorative blobs** (geometry must be purposeful, grid-aligned, or data-driven).
- **Editorial typography & whitespace:** Prioritize readable measure, clear typographic hierarchy, and generous breathing room.
- **Original subject-specific SVG illustrations:** Diagrams must represent e-commerce marketplace operations, profit splits, product screening, and reporting rather than generic abstract shapes.
- **Accessibility & Reduced Motion:** Full keyboard navigation, semantic HTML landmarks, WCAG-compliant contrast, and `@media (prefers-reduced-motion: reduce)` fallbacks for all animations and scroll reveals.

---

## 3. Content Authority Rules

1. Supplied PDF captures are the primary source of truth for the demonstration.
2. Never invent company statistics, customer testimonials, employee identities, or financial achievements.
3. Preserve original meaning, disclaimers, and important terminology (e.g., "reported sales/revenue, not net profit", illustrative profit-model disclaimers).
4. Document conflicting figures across source PDFs in `docs/CONTENT_DISCREPANCIES.md` rather than silently choosing one.
5. Never arbitrarily associate team photos with unverified names or roles.
6. Any illustrative draft copy used to fill a structural gap must be explicitly marked as illustrative and never presented as a genuine client story or verified company achievement.

---

## 4. Development Conventions (Subsequent Phases)

- Keep components modular, small, and reusable; avoid monolithic page/section files.
- Keep content (`src/content/`) strictly separate from presentation (`src/components/`).
- Prefer React Server Components (`RSC`) by default; add `'use client'` only when browser state, `IntersectionObserver`, or interactive controls are required.
- Avoid unnecessary third-party dependencies.
- Use semantic HTML (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`, native `<button>`/`<details>` where appropriate).
- Ensure responsive layouts across mobile, tablet, and desktop breakpoints.
- Support full keyboard interaction (focus-visible rings, Escape to close drawers/modals, arrow/tab navigation).
- Respect `prefers-reduced-motion`.
- Run targeted validation checks (`tsc --noEmit`, `eslint`, `next build` at milestones) rather than unnecessary full-project rebuilds after tiny edits.
- Never suppress genuine TypeScript, ESLint, or build errors merely to force a green build.

---

## 5. Git & Branching Protocol

- **Primary Branch:** `main` (kept stable at all times).
- **Active Development Branch:** `feat/pinnacle-website` (all Phase 1+ work happens here).
- **Excluded from Git:** `source-material/` (raw ZIP, PDFs, reference MP4, uncurated screenshots), `node_modules/`, `.next/`, `out/`, `build/`, `.vercel/`, `.env*` (except `.env.example` if introduced), and OS/editor files (`desktop.ini`, `.DS_Store`, `Thumbs.db`).
- **Commit Standard:** Conventional Commits (`chore:`, `docs:`, `feat:`, `fix:`, `refactor:`, `style:`).
- **Delivery Workflow:** Inspect status/branch -> implement -> run targeted validation -> inspect `git diff` -> verify no raw assets/secrets are staged -> commit -> push feature branch to `origin` -> report commit hash and branch. Never use `git push --force` or rewrite pushed history.
