# Project Collection & Publishing Workflow — AMJ Safety Net

All completed project entries live in `lib/data/projects.ts` and render on `/projects` and `/projects/[slug]`.

## 1. Strict Publishing Rules
1. **Zero Placeholder or Stock Projects:** Keep `HAS_VERIFIED_PROJECTS = false` and `COMPLETED_PROJECTS = []` while no genuine AMJ Safety Net installation photos exist. `/projects` renders `"Project photos coming soon"` with Call, WhatsApp, and Quote CTAs.
2. **Written Resident Permission Required:** Set `permissionToPublish: true` ONLY after obtaining written permission (e.g. WhatsApp screenshot or signed slip) from the homeowner or society resident.
3. **Apartment Name Rule:** Populate `apartmentName` ONLY when the resident gives explicit written permission to name the building; otherwise omit `apartmentName` and show locality only.
4. **Customer Quote Rule:** Populate `customerQuote` ONLY with verbatim text genuinely sent by the customer (never paraphrase or invent quotes). Do NOT attach `Review` or `AggregateRating` JSON-LD schema.
5. **Photo Hygiene:** Strip EXIF GPS/device metadata (`sharp` `.rotate()` without `.withMetadata()`), export as `.webp` under `public/images/projects/`, name descriptively (`amj-<service>-<locality>-<n>.webp`), and write unique alt text describing what is visible.

## 2. How to Add a Completed Project
1. Collect 2–4 clean daytime photos (wide balcony + anchor/track detail) + written permission from Kambala Prasad / resident.
2. Strip EXIF and save WebP images to `public/images/projects/`.
3. Add a `CompletedProject` object to `COMPLETED_PROJECTS` in `lib/data/projects.ts` with `permissionToPublish: true` and set `HAS_VERIFIED_PROJECTS = true`.
4. Add `/projects/<slug>` to `app/sitemap.ts` (or let `sitemap.ts` map `getPublishableProjects()` automatically).
5. Run `npm run lint`, `node scripts/similarity-check.js`, and `npm run build`.
