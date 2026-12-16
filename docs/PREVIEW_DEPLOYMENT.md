# Vercel Preview Deployment — Pinnacle BD

## 1. Environment & Project Summary

- **Vercel Project:** `pinnacle-bd-demo` (`prj_XzaSwFJ0j7CQXH0NptC6oy68IhA0`)
- **GitHub Repository:** `MtanvirA/PinacleBD-Portfolio-Demo`
- **Production Branch:** `main` (remains untouched at Phase 0 foundation)
- **Preview Branch:** `feat/pinnacle-website`
- **Custom Preview Domain:** `https://pinnacle.mtanviranjum.tech` (assigned exclusively to **Preview** on branch `feat/pinnacle-website`)
- **DNS CNAME Record:**
  - **Type:** `CNAME`
  - **Name / Host:** `pinnacle`
  - **Target:** `31ebb5aea5f63f5e.vercel-dns-017.com`

## 2. Deployment Workflow

1. All website development and QA commits are pushed to `feat/pinnacle-website`.
2. Vercel's GitHub integration automatically detects pushes to `feat/pinnacle-website` and builds a **Preview** deployment (`VERCEL_ENV="preview"`).
3. Subsequent pushes to `feat/pinnacle-website` automatically trigger new Preview builds and update the `https://pinnacle.mtanviranjum.tech` branch alias once `READY`.
4. Production (`main`) and the company production domain (`pinnaclebd.ltd`) are never touched by this workflow.

## 3. Preview-Specific SEO & Indexing Behavior

- `src/lib/site-config.ts` detects `process.env.VERCEL_ENV === "preview"` and resolves `siteConfig.url` from `https://${process.env.VERCEL_URL}` so preview Open Graph and sitemap URLs do not advertise the official production domain.
- `src/app/layout.tsx` emits `robots: { index: false, follow: false }` (`<meta name="robots" content="noindex, nofollow">`) whenever `siteConfig.isPreview` is `true`.
- `src/app/robots.ts` continues to allow `/` so search engine crawlers can fetch pages and read the `noindex, nofollow` meta directive.

## 4. Inspecting Deployments & Logs

Using the Vercel CLI (authenticated on the `mtanvir-a` team):

```bash
# List recent deployments for the project
npx vercel ls pinnacle-bd-demo

# Inspect a specific deployment URL or ID
npx vercel inspect <deployment-url>
```

## 5. Current Limitations

- **Consultation Form:** `/contact` uses client-side validation with an honest `mailto:ceo@pinnaclebd.ltd` handoff and clipboard copy (`docs/CONTACT_FORM_BEHAVIOUR.md`); no SMTP/Resend backend is configured yet.
- **Incomplete 6th Blog Article:** *"What Happens in the First Ninety Days"* remains a transparent `Pending Source Capture` card on `/blog` with no fabricated article route.
- **Unmapped Portrait:** `public/images/team-md-shawon.webp` remains unused pending role confirmation in source materials.
- **`main` Branch State:** `origin/main` still contains only Phase 0 foundation files until a future approved production release.

## 6. Domain Isolation Confirmation

- **Company Production Domain (`pinnaclebd.ltd`):** Untouched — no DNS, project, or alias changes.
- **Personal Apex Domain (`mtanviranjum.tech`):** Untouched — only the `pinnacle` subdomain CNAME is mapped to the Preview environment on `feat/pinnacle-website`.
