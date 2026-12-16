# Motion & Visual Design System

**Scope:** Reusable typography, radius, motion, and interaction conventions for the Pinnacle BD corporate website (`/` and upcoming `/about`, `/services`, `/process`, `/case-studies`, `/blog`, `/contact` pages).  
**Library:** `motion` (`motion/react`, `v15.0.3`), paired with native CSS transitions and `@keyframes`.

---

## 1. Typography System (`src/app/layout.tsx` & `src/app/globals.css`)

| Role | Font Family | Weights Loaded | CSS Variable | Utility / Usage |
| --- | --- | --- | --- | --- |
| **Display / Headings / Stats** | `Space Grotesk` | `500`, `600`, `700` | `--font-display` | `.type-display`, `.type-page`, `.type-section`, `.type-subhead`, `.type-stat` |
| **Body / Navigation / Buttons** | `DM Sans` | `400`, `500`, `600` | `--font-sans` | `.type-body`, nav links, form inputs, buttons |
| **Labels / Indices / Annotations** | `IBM Plex Mono` | `400`, `500` | `--font-mono` | `.type-label`, numeric tags, marketplace/stage counters |

All display and section headings scale responsively via CSS `clamp()`.

---

## 2. Border-Radius Tokens (`src/app/globals.css`)

| Token | Value | Intended Surfaces |
| --- | --- | --- |
| `--radius-sm` | `12px` | Buttons, small icon frames, portrait thumbnails, compact badges |
| `--radius-md` | `18px` | Capability accordion rows, FAQ rows, team bio rows, illustration frames |
| `--radius-lg` | `24px` | Marketplace cards, process stage cards, case study panels, pricing cards, photo frames |
| `--radius-xl` | `32px` | Hero `Operating Scope` plate, closing Consultation CTA container |
| `--radius-pill` | `9999px` | Trust chips, progress tracks, status pills |

---

## 3. Motion Timing & Easing (`src/components/motion/motion-tokens.ts`)

- **Editorial Easing:** `EASE_EDITORIAL = [0.22, 1, 0.36, 1]` (crisp deceleration, zero bouncy overshoot).
- **Durations:** `fast: 0.24s`, `base: 0.48s`, `slow: 0.68s`.
- **Viewport Trigger:** `MOTION_VIEWPORT = { once: true, amount: 0.14 }`.

---

## 4. Reusable Motion Primitives (`src/components/motion/`)

1. **`MotionReveal`:** Directional scroll entrance (`up`, `down`, `left`, `right`, `none`), optional rounded `clipPath` reveal (`inset(8% 0% 0% 0% round 24px)` -> `inset(0% 0% 0% 0% round 24px)`), and stagger `delay`. Falls back to a plain static `<div>` when `useReducedMotion()` is true.
2. **`TextReveal`:** Progressive masked line-reveal for `h1`–`h3` headings using `overflow-hidden` line wrappers so headlines never shift surrounding layout.
3. **`ParallaxLayer`:** Subtle vertical scroll depth (`useScroll` + `useTransform` on `offsetY`, typically `14–16px`), disabled under `useReducedMotion()`.

---

## 5. Scroll-Driven Stacked Marketplace Deck (`MarketplaceDeck.tsx`)

- **Desktop (`lg:`):** `h-[300vh]` runway + `sticky top-20` stage with `perspective-[1400px]` and `[transform-style:preserve-3d]`.
- All 4 marketplace cards (`01 Amazon FBA` -> `04 TikTok Shop`) sit stacked with visible offsets, layered elevation shadows, and contrasting surface/backplate tones (`--bg-main`, `#E6EFEA`, `--bg-dark`, `--bg-secondary`).
- `useScroll` + `useTransform` sequences the active front card forward (`scale: 1.015`) then downward/backward (`y: +140`, `scale: 0.875`, `opacity: 0`) as the next card rises cleanly into foreground — zero wheel-event hijacking.
- **Mobile & Tablet (`< lg`):** Natural vertical stack of rounded marketplace cards (`space-y-6`).
- **Reduced Motion:** Renders a clean static 2x2 grid.

---

## 6. Eight-Branch Operations Tree (`OperationsTree.tsx`)

- **Desktop (`lg:`):** Two-column composition with a sticky left architectural SVG tree (`PINNACLE OS` trunk + 4 left / 4 right branches) and vertically progressing right-column detail cards (`01`–`08` with `CapabilityScene` visuals).
- **Branch Activation:** `IntersectionObserver` (`rootMargin: "-28% 0px -42% 0px"`) syncs the active branch (`#E98238`) and visited branches (`#2B8985`) to reading position; clicking or keyboard-activating any `<button aria-pressed>` branch node highlights it and scrolls the matching detail card into view.
- **Mobile & Tablet (`< lg`):** Vertical branching timeline with left trunk, horizontal branch connectors, and all 8 descriptions + illustrations visible.

---

## 7. Hero Pixel Dissolve (`HeroPixelDissolve.tsx`) & Ambient Cursor (`AmbientCursorField.tsx`)

- **Pixel Dissolve:** Canvas 2D overlay on `/images/editorial/hero/hero-operations-centerpiece.webp` (`tileSize = 11px`, `INTERACT_RADIUS = 88px`). Processes only tiles within local pointer radius on `pointermove`, displaces tiles outward with velocity spring physics, and clears/stops `requestAnimationFrame` once settled. Disabled on `(pointer: coarse)` and `(prefers-reduced-motion: reduce)`.
- **Ambient Cursor Constellation:** Global fixed Canvas 2D overlay (`pointer-events-none`, `aria-hidden="true"`, max `30` particles, `820ms` lifetime, thin `#6496AA` lines `<= 84px`). Spawns only over open whitespace and ignores elements matching `[data-cursor-effect="off"], a, button, input, textarea, select, img, svg, h1-h4, p, li, article, dialog, header, footer`. Stops `requestAnimationFrame` when idle; disabled on touch and reduced-motion.

---

## 8. Supporting Illustration Colours (`src/app/globals.css`)

Used exclusively inside illustrations and contrast backplates (never as primary brand replacements):
- `--illus-teal: #2B8985`
- `--illus-ochre: #D7A64B`
- `--illus-coral: #D97855`
- `--illus-ink: #17352E`
- `--illus-mint: #B7D9CB`

---

## 9. Editorial Marquee, Reduced-Motion & Mobile Adaptation Rules

- **Marquee (`EditorialMarquee.tsx`):** Pure CSS `@keyframes marquee-scroll` (`38s linear infinite`) on a duplicated track; pauses on hover and stops completely under `prefers-reduced-motion: reduce`.
- **Reduced Motion:** Every `motion/react` primitive checks `useReducedMotion()` and renders final static states immediately with zero opacity traps.
- **Mobile Adaptation:** Spatial/sticky desktop experiences adapt to clean vertical sequences (`360px+` safe) with zero horizontal page overflow.
