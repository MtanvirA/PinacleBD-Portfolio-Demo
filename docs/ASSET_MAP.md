# Asset Map & Readiness Inventory

Only website-ready assets are placed in `public/brand/` and `public/images/`. Raw PDFs, the ZIP archive, the reference MP4, `desktop.ini`, and UI screenshots remain strictly inside `source-material/` (excluded from Git and `public/`).

---

## 1. Website-Ready Assets (`public/`)

| Filename | Type | Dimensions | Size (bytes) | Likely Purpose | Target Page / Section | Direct Suitability | Optimization / Notes | `public/` Path |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `logo.png` | PNG (RGBA) | `198 x 52` | 6,975 | Primary Pinnacle BD wordmark + geometric "A" peak mark | Global Header, Footer | **Suitable** (preserve unmodified) | Low resolution for large hero use, crisp at header height (`~32–40px`). Note: original logo uses navy blue (`#1E3A8A`-like) + orange peak; do not alter logo identity. | `public/brand/logo.png` |
| `about-office-reception-1152x1536.webp` | WebP (RGB) | `1152 x 1536` | 147,212 | Vertical photo of Pinnacle BD office reception & bookshelf | About Page (Company Story / Office section), Contact Page | **Suitable** | Portrait 3:4 aspect ratio; already WebP. Serve via `next/image`. | `public/images/about-office-reception-1152x1536.webp` |
| `IMG_4582.JPG-1024x576.webp` | WebP (RGB) | `1024 x 576` | 72,738 | Horizontal photo of operations team working at laptops in office | About Page (Operations / Team in action), Home / Process | **Suitable** | 16:9 landscape; already WebP. Serve via `next/image`. | `public/images/IMG_4582.JPG-1024x576.webp` |
| `team-faysal-kabir.webp` | WebP (RGB) | `500 x 500` | 21,476 | Leadership portrait | About Page & Home Team Preview | **Suitable** | Matched to **Faysal Kabir** (Co-Founder & CEO). | `public/images/team-faysal-kabir.webp` |
| `team-jony.webp` | WebP (RGB) | `500 x 500` | 28,608 | Leadership portrait | About Page & Home Team Preview | **Suitable** | Matched to **Ziaul Islam (Jony)** (Co-Founder & CEO). | `public/images/team-jony.webp` |
| `team-md-shawon.webp` | WebP (RGB) | `500 x 500` | 13,644 | Leadership portrait | About Page & Home Team Preview | **Suitable (Flagged)** | Filename is `team-md-shawon.webp`; About PDF lists **Sazzadur Rahman (Shaun)** as COO. Visually distinct from Faysal, Jony, and Rakib; confirm exact name spelling/alias. | `public/images/team-md-shawon.webp` |
| `team-rakib-hasan-mun.webp` | WebP (RGB) | `500 x 500` | 13,082 | Leadership portrait | About Page & Home Team Preview | **Suitable** | Matched to **Rakib Hasan Mun** (Managing Director). | `public/images/team-rakib-hasan-mun.webp` |
| `team-jibon-300x300.webp` | WebP (RGB) | `300 x 300` | 5,206 | Team member portrait | About Page ("The team" grid) | **Suitable** | Matched to **Jibon** (GM). Keep display size `<= 300px` to avoid upscaling. | `public/images/team-jibon-300x300.webp` |
| `team-rajib-300x300.webp` | WebP (RGB) | `300 x 300` | 9,672 | Team member portrait | About Page ("The team" grid) | **Suitable** | Matched to **Rajib** (Senior Store Manager & Trainer). Keep `<= 300px`. | `public/images/team-rajib-300x300.webp` |
| `team-turjo-300x300.webp` | WebP (RGB) | `300 x 300` | 6,336 | Team member portrait | About Page ("The team" grid) | **Suitable** | Matched to **Turjo** (Development & Operations Coordinator). Keep `<= 300px`. | `public/images/team-turjo-300x300.webp` |
| `team-shohag-300x300.webp` | WebP (RGB) | `300 x 300` | 6,282 | Team member portrait | About Page ("The team" grid) | **Suitable** | Matched to **Shohag** (Junior Store Manager). Keep `<= 300px`. | `public/images/team-shohag-300x300.webp` |

---

## 2. Reference-Only Assets (Excluded from `public/`)

| Filename | Type | Dimensions | Size (bytes) | Purpose / Reason Excluded |
| --- | --- | --- | --- | --- |
| `Screenshot 2026-12-16 094335.png` | PNG | `908 x 278` | 98,947 | UI capture of expanded FAQ #1 ("How does the service actually work?"). Content extracted to `CONTENT_AUDIT.md`. |
| `Screenshot 2026-12-16 094341.png` | PNG | `909 x 277` | 108,140 | UI capture of expanded FAQ #2 ("Which marketplace should I choose?"). |
| `Screenshot 2026-12-16 094348.png` | PNG | `895 x 248` | 83,659 | UI capture of expanded FAQ #3 ("Do I own my store?"). |
| `Screenshot 2026-12-16 094355.png` | PNG | `903 x 241` | 91,152 | UI capture of expanded FAQ #4 ("How is Pinnacle paid?"). |
| `Screenshot 2026-12-16 094401.png` | PNG | `910 x 265` | 107,290 | UI capture of expanded FAQ #5 ("How much of my time does this take?"). |
| `Screenshot 2026-12-16 094527.png` | PNG | `938 x 271` | 97,698 | UI capture of expanded FAQ #6 ("How long before the store is trading?"). |
| `desktop.ini` | System | — | 512 | Windows folder metadata file; excluded from `public/` and Git. |
