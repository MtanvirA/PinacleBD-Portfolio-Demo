# Performance Audit — Pinnacle BD

**Audit Date:** 2026-12-16  
**Tooling:** Lighthouse CLI (mobile preset, headless Chromium `160.0.8195.19`) against local Next.js 16.5.2 production server (`next start -p 3000`).

## 1. Measured Lighthouse Mobile Scores

| Route | Performance | Accessibility | Best Practices | SEO | FCP | LCP | CLS | TBT | Speed Index |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `/` | **99** | 97 | 100 | 100 | 0.9 s | 0.9 s | 0 | 120 ms | 0.9 s |
| `/about` | **100** | 100 | 100 | 100 | 0.9 s | 0.9 s | 0 | 70 ms | 0.9 s |
| `/services` | **100** | 96 | 100 | 100 | 0.9 s | 0.9 s | 0 | 60 ms | 1.1 s |
| `/case-studies` | **100** | 100 | 100 | 100 | 0.8 s | 0.8 s | 0 | 70 ms | 0.8 s |
| `/blog/what-a-marketplace-suspension-actually-looks-like` | **99** | 100 | 100 | 100 | 0.8 s | 1.6 s | 0 | 110 ms | 0.8 s |
| `/contact` | **99** | 100 | 100 | 100 | 0.9 s | 0.9 s | 0 | 110 ms | 0.9 s |

*Note: Localhost production server measurements reflect local network latency; real-world CDN latency on Vercel will vary slightly by edge region.*

## 2. Build & Architecture Notes

- **100% Static / SSG Output:** All 19 build routes (`/` through `/contact`, 2 case studies, 5 blog articles, `/robots.txt`, `/sitemap.xml`, `/icon.svg`, `/_not-found`) pre-render cleanly as `○ (Static)` or `● (SSG)`.
- **Zero Layout Shift:** `CLS = 0` across all 6 audited routes.
- **Fonts:** `Space Grotesk`, `DM Sans`, and `IBM Plex Mono` loaded via `next/font/google` with `display: "swap"`.
- **Client Interactivity Scope:** Interactive client boundaries are isolated to stateful/motion islands (`HeroPixelDissolve`, `MarketplaceDeck`, `OperationsTree`, `ProcessTimeline`, `PlansInteractive`, `FaqAccordion`, `BlogExplorer`, `ConsultationForm`, `AmbientCursorField`, `SiteHeader` mobile drawer).

## 3. Public Asset Inventory (`public/`)

Total: **18 files** (all WebP except the original supplied `/brand/logo.png`).

- **Brand Logo:** `public/brand/logo.png` (6,975 bytes) — preserved unmodified.
- **Company & Team Photography (10 files):**
  - `about-office-reception-1152x1536.webp` (147,212 bytes)
  - `IMG_4582.JPG-1024x576.webp` (72,738 bytes)
  - `team-faysal-kabir.webp` (21,476 bytes), `team-jony.webp` (28,608 bytes), `team-rakib-hasan-mun.webp` (13,082 bytes)
  - `team-jibon-300x300.webp` (5,206 bytes), `team-rajib-300x300.webp` (9,672 bytes), `team-shohag-300x300.webp` (6,282 bytes), `team-turjo-300x300.webp` (6,336 bytes)
  - `team-md-shawon.webp` (13,644 bytes) — **intentionally unused** in UI per content rules because the source PDFs do not establish an explicit role/bio mapping for this portrait.
- **Custom Editorial Illustrations (7 files):**
  - `editorial/hero/hero-operations-centerpiece.webp` (122,580 bytes)
  - `editorial/marketplaces/amazon-fba-fulfilment.webp` (72,640 bytes), `walmart-retail-catalogue.webp` (59,430 bytes), `ebay-listing-margin.webp` (53,776 bytes), `tiktok-creator-commerce.webp` (44,198 bytes)
  - `editorial/case-studies/amazon-scale-operations.webp` (46,742 bytes)
  - `editorial/closing/consultation-ecosystem.webp` (26,492 bytes)
