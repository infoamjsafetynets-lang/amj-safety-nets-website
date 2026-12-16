# Existing Site Audit — AMJ Safety Net (Part 1 Baseline)

**Domain:** `https://amjsafetynets.in`  
**Business Name:** AMJ Safety Net (`[CONFIRM WITH CLIENT]` vs shop board / `"AMJ Safety Nets"`)  
**Proprietor:** Kambala Prasad  
**City / State:** Hyderabad, Telangana  
**Audit Date:** December 2026 (prior to Part 2 enhancements)

---

## 1. Indexable & Non-Indexable Page Inventory (Part 1)

| Route Group | Routes | Robots Status | Sitemap Status | Notes |
| :--- | :--- | :--- | :--- | :--- |
| Core Pages | `/`, `/about-us`, `/areas`, `/gallery`, `/blog`, `/contact` | `index, follow` | Included | Built from scratch in Next.js 16 App Router |
| Legal Pages | `/privacy-policy`, `/terms-and-conditions`, `/disclaimer` | `index, follow` | Included | Clean operational/privacy/usage copy |
| Core Services (6) | `/balcony-safety-nets`, `/children-safety-nets`, `/pet-safety-nets`, `/pigeon-safety-nets`, `/balcony-invisible-grills`, `/window-invisible-grills` | `index, follow` | Included | Only confirmed services active |
| Blog Posts (6) | `/blog/best-safety-nets-hyderabad`, `/blog/invisible-grills-vs-traditional`, `/blog/balcony-safety-nets-price`, `/blog/benefits-of-invisible-grills`, `/blog/protect-children-safety-nets`, `/blog/bird-net-installation-guide` | `index, follow` | Included | Short ~250–350 word guides (to be deepened in P7) |
| Proposed Area Pages (12) | `/safety-nets-gachibowli`, `/safety-nets-madhapur`, `/safety-nets-kondapur`, `/safety-nets-kukatpally`, `/safety-nets-miyapur`, `/safety-nets-manikonda`, `/safety-nets-banjara-hills`, `/safety-nets-jubilee-hills`, `/safety-nets-kokapet`, `/safety-nets-secunderabad`, `/safety-nets-kompally`, `/safety-nets-uppal` | `noindex, follow` | Excluded | Held `noindex` while `AREAS_CONFIRMED = false` in `lib/constants.ts` |
| System / Error | `/404` (`not-found.tsx`), `/api/lead` | `noindex` / Disallowed | Excluded | `/api/` disallowed in `app/robots.ts` |

---

## 2. Strengths Observed in Part 1 Baseline
- **Single Source of Truth:** All identity, phone numbers (`+91 99892 80951` and `+91 91821 93282`), email (`info.amjsafetynets@gmail.com`), claims (`null`), offers (`active: false`), and pricing (`PRICING_CONFIRMED = false`) live in `lib/data/*`.
- **Uniqueness Gate:** All 69 TypeScript/TSX files scored `< 10%` 5-word shingle overlap against 35 sibling repositories via `scripts/similarity-check.js`.
- **Clean Technical Baseline:** `npm run lint` passes with 0 warnings, `next build --webpack` compiles 39 static/dynamic routes cleanly, 0 broken internal links, 0 missing public images, and 0 horizontal overflow at `375px` and `1280px`.
- **Ads-Safety Compliance:** No invented stats, warranty claims, reviews, ratings, certifications, or branch claims.

---

## 3. Gaps Identified for Part 2 Remediation
1. **Service Page Depth (P2):** Several service pages (`/pet-safety-nets`, `/children-safety-nets`, `/pigeon-safety-nets`, `/balcony-invisible-grills`, `/window-invisible-grills`) have only 3 FAQs and lack structured `Measure → Quote → Fit → Check`, price-factor, and maintenance sections.
2. **Primary Priority Areas & Combo Pages (P3):** None of the 3 top launch areas have 500+ word deep guides or `/areas/<area>/<service>` combo pages yet.
3. **Projects Showcase Missing (P4):** `/projects` index and `/projects/[slug]` detail route do not exist yet (only `/gallery` exists with `COMPLETED_PROJECTS = []` in `lib/data/projects.ts`).
4. **Blog Depth & Schema (P5/P7):** `lib/schema.ts` uses `BlogPosting` (`generateBlogSchema`) rather than `Article`, and existing blog articles are short (~250–350 words) without dedicated FAQ blocks (`3–4` FAQs per article) or 900–1,200 word comprehensive pillar depth on key buyer guides.
5. **Below-the-Fold Dynamic Hydration & Performance (P6):** `EstimateWidget` on `/` and `/contact` and `LeadForm` on `/contact` are statically bundled rather than split/deferred cleanly where below the fold.
