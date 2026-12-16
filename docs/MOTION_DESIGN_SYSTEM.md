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

## 5. Scroll-Linked Horizontal Section (`MarketplaceRail.tsx`)

- **Desktop (`lg:`):** Outer container (`h-[230vh]`) + `sticky top-20` frame. A `ResizeObserver` measures `track.scrollWidth - viewport.clientWidth` dynamically (never hardcoded pixel widths). `useScroll` + `useTransform` maps vertical scroll progress `[0.06, 0.94]` to horizontal `x` `[0, -maxOffset]` without hijacking wheel events.
- **Mobile & Tablet (`< lg`):** Native touch-scrollable horizontal snap rail (`overflow-x-auto snap-x snap-mandatory`) with `w-[84vw] max-w-[390px]` cards and zero page-level horizontal overflow.
- **Reduced Motion:** Renders a clean static 2x2 grid.

---

## 6. Expandable Accordion Patterns (`CapabilitiesAccordion.tsx`, `FaqSection.tsx`)

- Single-active-panel expansion driven by `AnimatePresence` + `motion.div` (`height: 0 -> auto`, `opacity: 0 -> 1`).
- Semantic `<button>` triggers with `aria-expanded` and `aria-controls` linked to `role="region"` panels.
- Capabilities alternate across Cream, Forest Green (`#1C4834`), muted Sage (`#E4E7DE`), and Steel-tinted Paper (`#E3EEF1`) while maintaining high text contrast.

---

## 7. Editorial Marquee & Hover Conventions

- **Marquee (`EditorialMarquee.tsx`):** Pure CSS `@keyframes marquee-scroll` (`38s linear infinite`) on a duplicated track; pauses on hover and stops completely under `prefers-reduced-motion: reduce`.
- **Hover Conventions:** Compositor-only `translateY(-4px)`, subtle image `scale(1.03)`, border tone shifts, and arrow `translateX` nudges. Never hide essential information behind hover.

---

## 8. Reduced-Motion & Mobile Adaptation Rules

- Every `motion/react` primitive checks `useReducedMotion()` and renders final static states immediately with zero opacity traps.
- Pointer-revealed hero SVG (`InteractiveHeroNetwork.tsx`) renders a static architectural composition on `(pointer: coarse)` and `(prefers-reduced-motion: reduce)`.
- Spatial/horizontal desktop patterns adapt to native touch snap rails or clean vertical sequences below `1024px` (`360px+` safe).
