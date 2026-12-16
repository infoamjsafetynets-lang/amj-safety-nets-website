# Agent Instructions — AMJ Safety Net

- Single source of truth for business identity and phone numbers: `lib/data/site.ts`.
- Keep claims (`lib/data/claims.ts`), offers (`lib/data/offers.ts`), pricing (`lib/data/pricing.ts`), and project archive (`lib/data/projects.ts`) disabled/`null` until written client confirmation is obtained.
- Keep all 12 proposed area pages `noindex` and excluded from `app/sitemap.ts` while `AREAS_CONFIRMED = false` in `lib/constants.ts`.
- Do not add `www -> apex` redirects in `next.config.ts` or `vercel.json` (handled in Vercel Domains Settings).
- Run `node scripts/similarity-check.js`, `npm run lint`, and `npm run build` after edits.
