# Google Ads & Business Safety Checklist — AMJ Safety Net

Pre-launch checklist designed to prevent Google Ads *"Unacceptable Business Practices"* suspensions and misrepresentation flags.

## 1. Identity Consistency (Website · GBP · Google Ads)
- [ ] **Exact Business Name Match:** Confirm `"AMJ Safety Net"` vs `"AMJ Safety Nets"` matches shop board, invoices, Google Ads Advertiser Verification, Payments Profile, and GBP (if created later).
- [ ] **Proprietor & City:** Ensure **Kambala Prasad** and **Hyderabad, Telangana** match advertiser verification documents.
- [ ] **Phones:** Primary (`+91 99892 80951` call + WhatsApp) and Secondary (`+91 91821 93282` call) remain accurate and answered cleanly.
- [ ] **Address Policy:** Only publish street address and PIN code on the site after exact address matches business registration/GBP proof; until then show city/state only.

## 2. Claims & Offers Verification
- [x] `OFFER.active = false` in `lib/data/offers.ts` (no unapproved discounts).
- [x] `CLAIMS.warrantyYears = null`, `warrantyTermsConfirmed = false` in `lib/data/claims.ts` (no unapproved warranty durations).
- [x] `CLAIMS.installationCount`, `rating`, `reviewCount`, `yearsInBusiness` all `null` and hidden.
- [x] `PRICING_CONFIRMED = false` in `lib/data/pricing.ts` (calculator in WhatsApp-quote mode, zero unverified prices).
- [x] No `"certified"`, `"ISO"`, `"authorised dealer"`, `"No.1"`, `"best"`, or brand-name claims anywhere in copy or metadata.
- [x] No `AggregateRating` or `Review` schema markup.

## 3. Service Areas & Local Pages
- [x] All 12 proposed Hyderabad locality pages explicitly framed as **mobile service areas**, never physical branches or offices.
- [x] All 12 unconfirmed locality pages set to `noindex` and excluded from `sitemap.xml` until client confirms serving each area.

## 4. Proof Folder Checklist (Before Running Ads)
- [ ] Shop signboard / visiting card photo matching exact business name & phone(s)
- [ ] Business registration / Udyam / GST certificate (if applicable) matching **Kambala Prasad**
- [ ] Genuine AMJ Safety Net installation photos (replacing all 25 temporary placeholder WebPs and SVG logo)
- [ ] Domain DNS verification for `amjsafetynets.in` + `www -> apex` 301 redirect in Vercel Domains Settings
