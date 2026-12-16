# Accessibility Audit — Pinnacle BD

**Target Standard:** WCAG 2.2 AA  
**Tooling:** `@axe-core/playwright` (`wcag2a`, `wcag2aa`, `wcag21a`, `wcag21aa`, `wcag22aa`), Lighthouse Accessibility, and manual keyboard/reduced-motion verification.

## 1. Automated Axe-Core Results (`tests/accessibility.spec.ts`)

All 9 audited routes passed with **0 critical** and **0 serious** violations (with `prefers-reduced-motion: reduce` active so entrance animations are settled):

| Route | Critical | Serious | `<main>` Count | `<h1>` Count | Result |
| --- | --- | --- | --- | --- | --- |
| `/` | 0 | 0 | 1 | 1 | PASS |
| `/about` | 0 | 0 | 1 | 1 | PASS |
| `/services` | 0 | 0 | 1 | 1 | PASS |
| `/process` | 0 | 0 | 1 | 1 | PASS |
| `/case-studies` | 0 | 0 | 1 | 1 | PASS |
| `/case-studies/from-30k-start-to-1-2m-amazon-sales` | 0 | 0 | 1 | 1 | PASS |
| `/blog` | 0 | 0 | 1 | 1 | PASS |
| `/blog/what-a-marketplace-suspension-actually-looks-like` | 0 | 0 | 1 | 1 | PASS |
| `/contact` | 0 | 0 | 1 | 1 | PASS |

## 2. Accessibility Issues Found & Fixed During Phase 4

1. **P1 — Muted & Accent Text Contrast (`color-contrast`):**
   - `--text-muted` (`#5D6C75`) on `#F1E4CA` measured `4.31:1` (below `4.5:1` AA threshold for body/small text), and small `#E98238` / `#6496AA` labels on light and dark backgrounds measured `2.16:1`–`3.8:1`.
   - **Fix:** Added WCAG AA semantic text tokens in `src/app/globals.css` (`--text-muted: #435057`, `--text-accent: #8F3E0C`, `--text-steel: #375E6E`, `--text-on-dark-accent: #F4A266`) while keeping exact brand palette tokens (`#1C4834`, `#F1E4CA`, `#7A8768`, `#74B5C8`, `#6496AA`, `#5D6C75`, `#E98238`) intact for surfaces, borders, dots, bars, and illustrations.
2. **P1 — Semantic `<ol>` List Structure on `/about` (`list` / `listitem`):**
   - `AboutSections.tsx` wrapped `<li>` elements in `<MotionReveal>` `<div>` wrappers inside an `<ol>`.
   - **Fix:** Moved `<MotionReveal>` inside `<li>` so `<ol>` directly contains `<li>` children.

## 3. Keyboard, ARIA & Reduced-Motion Verification

- **Navigation Drawer:** Native `<dialog>` opens via menu button, closes on `Escape` and close button, and traps focus properly.
- **FAQ Accordion (`FaqAccordion.tsx`):** Keyboard-activatable buttons with `aria-expanded` and `aria-controls` pointing to `role="region"` panels.
- **OperationsTree & ProcessTimeline:** Keyboard-focusable controls (`<button>` elements) with `aria-pressed` state; all descriptions remain readable without hover.
- **HeroPixelDissolve & AmbientCursorField:** Both automatically disable under `prefers-reduced-motion: reduce` and coarse-pointer/touch environments, rendering clean static imagery/layout with zero hidden content.
- **Consultation Form (`ConsultationForm.tsx`):** Explicit `<label htmlFor>`, `aria-invalid`, `aria-describedby` error alerts (`role="alert"`), and live handoff status (`role="status"`, `aria-live="polite"`).

## 4. Documented Limitations

- During initial page load *without* `prefers-reduced-motion: reduce`, `MotionReveal` elements animate from `opacity: 0` to `1` over ~400–520ms; automated tools that snapshot mid-animation (such as Lighthouse's initial load pass on `/` and `/services`) can report transient contrast warnings on partially faded elements (reflected in Lighthouse A11y scores of `97` on `/` and `96` on `/services`, vs `100` on `/about`, `/case-studies`, `/blog/...`, and `/contact`).
