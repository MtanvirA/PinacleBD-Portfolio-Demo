# Release Readiness Report — Pinnacle BD

**Release Candidate Branch:** `feat/pinnacle-website`  
**Audit Date:** 2026-12-16  
**Framework:** Next.js 16.5.2, React 19.3.1, TypeScript 5, Tailwind CSS 4.3.3, Motion 15.0.3

## 1. Executive Summary & Release Recommendation

**Recommendation: READY FOR PUBLIC PREVIEW / PRIVATE DEMONSTRATION**

The Pinnacle BD corporate website has passed full automated E2E, responsive, accessibility (WCAG 2.2 AA), SEO, security, and Lighthouse mobile performance checks with zero P0/P1 defects remaining.

It is **not yet ready for full production commercial launch** until the three business-operational prerequisites listed in Section 5 (backend email/form delivery + privacy policy, 6th blog article source capture, and resolution of source content discrepancies) are completed by Pinnacle BD.

## 2. Issues Found & Resolved in Phase 4

| ID | Severity | Area | Finding | Resolution |
| --- | --- | --- | --- | --- |
| P1-01 | P1 (High) | Routing / SEO | Unknown `/blog/[slug]` and `/case-studies/[slug]` slugs returned HTTP `200` (soft-404) due to `cacheComponents: true` streaming | Removed `cacheComponents`/`partialPrefetching` from `next.config.ts` and added `export const dynamicParams = false` to both dynamic routes; unknown slugs now return true HTTP `404` |
| P1-02 | P1 (High) | Accessibility | `--text-muted` (`#5D6C75` at `4.31:1`) and small `#E98238` / `#6496AA` labels failed WCAG 2.2 AA `4.5:1` contrast | Added semantic accessible text tokens (`--text-muted: #435057`, `--text-accent: #8F3E0C`, `--text-steel: #375E6E`, `--text-on-dark-accent: #F4A266`) while preserving exact brand palette tokens |
| P1-03 | P1 (High) | Accessibility | `<ol>` on `/about` wrapped `<li>` inside `<div>` (`MotionReveal`) | Moved `<MotionReveal>` inside `<li>` in `src/components/about/AboutSections.tsx` |
| P2-01 | P2 (Medium) | SEO | Main routes (`/`, `/about`, `/services`, `/process`, `/case-studies`, `/blog`) lacked explicit `alternates.canonical` | Added `alternates.canonical` and `openGraph.url` across all main routes |

## 3. Security & Dependency Audit

- **`npm audit` (production & full):** `0 vulnerabilities` found.
- **Secrets & Env:** No secrets, API keys, or `.env` files committed. Only optional `NEXT_PUBLIC_SITE_URL` (defaults to `https://pinnaclebd.ltd`) is referenced.
- **Form Data Handling:** `/contact` uses client-side validation + honest `mailto:` handoff and `Copy inquiry` clipboard fallback; no personal data is stored in `localStorage`/`sessionStorage` or sent to any third-party endpoint.
- **Unsafe HTML:** Zero `dangerouslySetInnerHTML` or unsanitized HTML injection points.

## 4. Vercel Preview Deployment Readiness Checklist

- **Vercel CLI Status:** Not installed globally in this local environment; repository is ready for Vercel Git integration.
- **Build Command:** `npm run build` (`next build`)
- **Node.js Compatibility:** Verified on Node.js `v24.13.0` (`package.json` standard scripts)
- **Output Configuration:** Default Next.js App Router build (19 static/SSG routes, no custom server required)
- **Recommended Preview Env Var:** Set `NEXT_PUBLIC_SITE_URL` on the Vercel Preview environment if canonical/sitemap URLs should match the preview domain; otherwise defaults to `https://pinnaclebd.ltd`.
- **Production Domain Safety:** Deploy **only** as a branch preview from `feat/pinnacle-website` — do not merge to `main` or assign the production domain until business prerequisites are cleared.

## 5. Known Limitations & Production Prerequisites

1. **Consultation Form Delivery:** Currently uses an honest `mailto:` handoff and clipboard copy (`docs/CONTACT_FORM_BEHAVIOUR.md`). Production launch requires an authorized transactional email backend (e.g., Resend/SMTP), SPF/DKIM setup, rate limiting, and bot protection.
2. **Legal Notices:** Footer displays plain text notices only; Privacy Policy and Terms of Service pages must be authored and approved before production launch.
3. **Incomplete 6th Blog Article:** *"What Happens in the First Ninety Days"* remains a transparent `Pending Source Capture` card on `/blog` until full source text is supplied.
4. **Unmapped Portrait:** `public/images/team-md-shawon.webp` remains unused until role/identity is confirmed in source materials.
5. **Source Content Discrepancies:** Documented in `docs/CONTENT_DISCREPANCIES.md` (historical stats and plan split variations across supplied PDFs) awaiting Pinnacle BD sign-off.
