# Technical SEO Issues & Remediation Tracker — AMJ Safety Net

Severity tiers: **P0** (critical crawl/indexing/policy blocker), **P1** (high-impact SEO & UX gap), **P2** (enhancement & operational hygiene).

---

## P0 — Critical Blockers
| ID | Issue & Evidence | Status | Resolution |
| :--- | :--- | :--- | :--- |
| P0-1 | **Unconfirmed Locality Indexing Risk:** `lib/constants.ts` (`AREAS_CONFIRMED = false`) holds 12 proposed Hyderabad areas; if any area or new combo page omitted `noindex: true`, unapproved localities would enter search indexes. | **Monitored / Guarded** | Enforce `noindex: !AREAS_CONFIRMED` in `app/safety-nets-*/page.tsx` and upcoming `app/areas/[area]/[service]/page.tsx`, and keep `app/sitemap.ts` gated by `AREAS_CONFIRMED`. |
| P0-2 | **GSC / GA4 / Ads Verification Pending:** `app/layout.tsx` (`NEXT_PUBLIC_GSC_VERIFICATION`) and `components/TrackingProvider.tsx` (`NEXT_PUBLIC_GA4_ID`, `NEXT_PUBLIC_ADS_ID`) evaluate to empty until client provides live IDs. | **Pending Client Env** | Documented in `docs/TRACKING.md` and `docs/MISSING-BUSINESS-INFO.md` (`docs/missing-business-info.md`). |
| P0-3 | **Production Lead Delivery Unconfigured:** `app/api/lead/route.ts` returns HTTP `503` in production while `RESEND_API_KEY` is unset. | **Safe Failover Active** | `LeadForm.tsx` shows Call & WhatsApp fallback buttons; `RESEND_API_KEY` requested in `docs/LEAD-DELIVERY.md`. |

---

## P1 — High-Impact SEO & Content Gaps
| ID | Issue & Evidence | Status | Resolution Plan (Part 2) |
| :--- | :--- | :--- | :--- |
| P1-1 | **Thin FAQ & Missing Commercial Sections on 6 Service Pages:** `app/children-safety-nets/page.tsx`, `app/pet-safety-nets/page.tsx`, `app/pigeon-safety-nets/page.tsx`, `app/balcony-invisible-grills/page.tsx`, `app/window-invisible-grills/page.tsx` currently have 3 FAQs each and omit dedicated price-factor, maintenance, and 4-step fitment sections. | **Open -> Fixing in P2** | Expand all 6 service pages to include 5–6 unique FAQs (verbatim in `FAQPage` JSON-LD), material variants, `Measure → Quote → Fit → Check`, price-factor range wording, maintenance notes, and links to areas + `/contact`. |
| P1-2 | **Missing `/projects` & `/projects/[slug]` Routes:** `lib/data/projects.ts` has `COMPLETED_PROJECTS = []`, and no `/projects` landing or detail route exists yet. | **Open -> Fixing in P4** | Extend `CompletedProject` schema (`slug`, `service`, `locality`, `apartmentName`, `materials`, `date`, `permissionToPublish`, `customerQuote`) and build `app/projects/page.tsx` + `app/projects/[slug]/page.tsx`. |
| P1-3 | **3 Priority Areas & Combo Pages Lack Deep Content:** `app/safety-nets-gachibowli/page.tsx`, `app/safety-nets-kondapur/page.tsx`, `app/safety-nets-kukatpally/page.tsx` are ~311–375 words with 2–3 FAQs, and `/areas/<area>/<service>` routes do not exist. | **Open -> Fixing in P3** | Deepen these 3 primary areas to 500+ unique words with 4–5 FAQs and build distinct `/areas/<area>/<service>` combo routes (kept `noindex` while `AREAS_CONFIRMED = false`). |
| P1-4 | **Missing `Article` Schema & Deep Buyer Guides:** `lib/schema.ts` outputs `BlogPosting` instead of `Article`, and buyer guides in `app/blog/` are < 400 words. | **Open -> Fixing in P5/P7** | Update `generateBlogSchema` to `@type: "Article"` and publish two 900–1,200 word original guides with 3–4 FAQs each. |

---

## P2 — Performance, Hygiene & Metadata Enhancements
| ID | Issue & Evidence | Status | Resolution Plan (Part 2) |
| :--- | :--- | :--- | :--- |
| P2-1 | **Client Bundle Splitting on Below-the-Fold Widgets:** `app/page.tsx` imports `EstimateWidget` statically even though it renders mid-page below the fold. | **Open -> Fixing in P6** | Dynamically import `EstimateWidget` on `/` with a fixed-height loading shell to prevent CLS while cutting initial JS. |
| P2-2 | **Temporary Placeholder Media & SVG Logo:** `public/images/amj-*.webp` and `public/images/logo/amj-logo-PLACEHOLDER.svg` remain temporary placeholders (`docs/IMAGES-TO-REPLACE.md`). | **Blocked on Client** | Replace as soon as AMJ Safety Net field photos and final logo arrive. |
| P2-3 | **Full GBP Address & Hours Omitted:** `lib/data/site.ts` sets `streetAddress: null`, `postalCode: null`, `gbpUrl: null`, `hours: null`. | **Blocked on Client** | Keep hidden until client supplies verified address/GBP details. |
