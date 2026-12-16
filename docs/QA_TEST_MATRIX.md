# QA Test Matrix — Pinnacle BD

**Audit Date:** 2026-12-16  
**Branch:** `feat/pinnacle-website`  
**Environment:** Next.js 16.5.2 (Turbopack production build `next start -p 3000`), Node.js v24.13.0

## 1. Complete Route Inventory

| Route | Type | Expected HTTP | Observed HTTP | Status | Notes |
| --- | --- | --- | --- | --- | --- |
| `/` | Static | 200 | 200 | PASS | Hero pixel-dissolve, MarketplaceDeck, OperationsTree, ProcessTimeline, CaseStudyPreview, TeamPreview, PlansInteractive, FaqSection, ConsultationCTA |
| `/about` | Static | 200 | 200 | PASS | Leadership (Faysal Kabir, Ziaul Islam (Jony), Rakib Hasan Mun), Operations Team (Jibon, Rajib, Turjo, Shohag), Office photos |
| `/services` | Static | 200 | 200 | PASS | 4 marketplaces, 8-capability explorer, connected operations flow |
| `/process` | Static | 200 | 200 | PASS | 4-stage journey with scroll-linked progress and illustrations |
| `/case-studies` | Static | 200 | 200 | PASS | $1.2M & $717K Amazon FBA records, comparison bars, disclaimers |
| `/case-studies/from-30k-start-to-1-2m-amazon-sales` | SSG | 200 | 200 | PASS | Verified initial capital ($30,000), deployed (~$150,000), ~4 yrs, disclaimer visible |
| `/case-studies/from-20k-start-to-717k-amazon-sales` | SSG | 200 | 200 | PASS | Verified initial capital ($20,000), deployed ($110,000), ~3 yrs, disclaimer visible |
| `/blog` | Static | 200 | 200 | PASS | 5 complete articles, search, category filters, reset, 1 transparent Pending Source Capture card |
| `/blog/what-a-marketplace-suspension-actually-looks-like` | SSG | 200 | 200 | PASS | Full article + TOC + ReadingProgress |
| `/blog/how-we-choose-a-product-before-any-money-moves` | SSG | 200 | 200 | PASS | Full article + TOC + ReadingProgress |
| `/blog/four-questions-to-ask-any-store-automation-company` | SSG | 200 | 200 | PASS | Full article + TOC + ReadingProgress |
| `/blog/amazon-walmart-ebay-or-tiktok-shop-how-the-choice-is-made` | SSG | 200 | 200 | PASS | Full article + TOC + ReadingProgress |
| `/blog/why-we-report-gross-net-and-your-share-separately` | SSG | 200 | 200 | PASS | Full article + TOC + ReadingProgress |
| `/contact` | Static | 200 | 200 | PASS | Validated inquiry form, honest `mailto:` handoff, `Copy inquiry`, US & BD offices, consolidated FAQ |
| `/robots.txt` | Static | 200 | 200 | PASS | `Allow: /` + `Sitemap: https://pinnaclebd.ltd/sitemap.xml` |
| `/sitemap.xml` | Static | 200 | 200 | PASS | Lists all 14 public content routes |
| `/icon.svg` | Static | 200 | 200 | PASS | Custom peak SVG favicon |
| `/does-not-exist` | 404 | 404 | 404 | PASS | Renders custom `not-found.tsx` |
| `/blog/does-not-exist` | 404 | 404 | 404 | PASS | Enforced via `dynamicParams = false` |
| `/case-studies/does-not-exist` | 404 | 404 | 404 | PASS | Enforced via `dynamicParams = false` |
| `/blog/what-happens-in-the-first-ninety-days` | 404 | 404 | 404 | PASS | Incomplete 6th article does not expose a fake route |

## 2. Responsive Viewport Matrix

Tested across 6 viewports on `/`, `/about`, `/services`, `/process`, `/case-studies`, `/blog`, and `/contact` (`tests/responsive.spec.ts`):

| Viewport | Dimensions | Horizontal Overflow (`scrollWidth > clientWidth`) | Result |
| --- | --- | --- | --- |
| Desktop | `1440 x 900` | None (`false` on all 7 routes) | PASS |
| Laptop | `1280 x 800` | None (`false` on all 7 routes) | PASS |
| Tablet Landscape | `1024 x 768` | None (`false` on all 7 routes) | PASS |
| Tablet Portrait | `768 x 1024` | None (`false` on all 7 routes) | PASS |
| Mobile | `390 x 844` | None (`false` on all 7 routes) | PASS |
| Small Mobile | `360 x 800` | None (`false` on all 7 routes) | PASS |

## 3. Automated Playwright E2E Suite (`npm run test:e2e`)

- **Total Tests:** 25 (`tests/navigation.spec.ts`, `tests/homepage.spec.ts`, `tests/content-pages.spec.ts`, `tests/contact-form.spec.ts`, `tests/responsive.spec.ts`, `tests/accessibility.spec.ts`)
- **Passed:** 25 / 25 (`9.1s`)
- **Failed:** 0

## 4. Content & Financial Accuracy Verification

- All case study figures retain source-backed distinction between **Initial Capital** (`$30,000` / `$20,000`), **Cumulative Capital Deployed** (`~$150,000` / `$110,000`), and **Reported Amazon Sales** (`$1.2M` / `$717K`), with explicit disclaimers that reported sales are not net profit and not a guarantee of future performance.
- Incomplete 6th blog article (*"What Happens in the First Ninety Days"*) remains transparently marked as `Pending Source Capture` on `/blog` with no fabricated article body or live slug.
- Contact channels (`ceo@pinnaclebd.ltd`, `+1 516 201 9703`, `+880 1323 229966`, Cheektowaga NY & Rajshahi BD addresses) match `docs/CONTENT_AUDIT.md`, with no invented social URLs, opening hours, or legal policy routes.
