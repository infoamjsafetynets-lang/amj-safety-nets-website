# Monthly SEO & Technical Health Checklist — AMJ Safety Net

Run this checklist monthly (and after any site update or client confirmation):

## 1. Host, Canonicals & Indexing
- [ ] Verify canonical host resolves to `https://amjsafetynets.in` and `www.amjsafetynets.in` returns a single `301` redirect to apex via **Vercel Domains Settings** (zero host redirects in `next.config.ts` or `vercel.json`).
- [ ] Confirm self-referencing `<link rel="canonical" ...>` on `/`, all 6 service pages, `/about-us`, `/areas`, `/gallery`, `/projects`, `/blog/*`, and `/contact`.
- [ ] Check `/sitemap.xml` returns HTTP `200` and includes **indexable URLs only**. Confirm unconfirmed area pages (`/safety-nets-*` and `/areas/*/*`) stay `noindex` and excluded while `AREAS_CONFIRMED = false`.
- [ ] Check `/robots.txt` allows `/` and disallows `/api/`.

## 2. On-Page Hierarchy & Orphan Check
- [ ] Every page renders exactly **one `<h1>`**.
- [ ] Titles remain concise (`< 60` chars) and meta descriptions `< 160` chars.
- [ ] Zero orphan pages: `/`, `/about-us`, `/areas`, `/gallery`, `/projects`, `/blog`, `/contact`, and all 6 services are linked from Header/Footer/Content.
- [ ] Validate Open Graph (`1200×630` `amj-og-image.png`) and Twitter summary cards.

## 3. Structured Data (JSON-LD)
- [ ] Test Home, a service page (`/balcony-safety-nets`), a blog article, and `/projects` in Google Rich Results Test:
  - `LocalBusiness` (`@id: https://amjsafetynets.in/#amj-local-business`) + `WebSite` on all pages.
  - `Service`, `BreadcrumbList`, and `FAQPage` (matching visible FAQ text verbatim) on service pages.
  - `Article` + `BreadcrumbList` + `FAQPage` on blog guides.
  - Confirm **zero `Review` or `AggregateRating` schema** exists anywhere.

## 4. Build, Similarity & Speed Routine
- [ ] Run `npm run lint` (0 warnings/errors).
- [ ] Run `node scripts/similarity-check.js` (69+ files `< 10%` overlap).
- [ ] Run `npm run build` (`next build --webpack`, 0 TypeScript/webpack errors).
- [ ] Spot-check Google Search Console Coverage & Core Web Vitals (target Mobile Perf 90+, A11y 95+, SEO 95+).
