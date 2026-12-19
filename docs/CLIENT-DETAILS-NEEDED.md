# Client Details Still Needed — AMJ Safety Net

Items marked `[CONFIRM WITH CLIENT]` or `[VERIFY]` remain hidden, disabled, or `noindex` until confirmed by the client in writing.

## 1. Identity & Registration `[CONFIRM WITH CLIENT]`
- **Business Name Spelling:** `"AMJ Safety Net"` (singular) vs `"AMJ Safety Nets"` (plural, matching `amjsafetynets.in`) vs shop board / invoices.
- **Full Street Address & PIN Code:** Base locality is confirmed as `Kharmanghat, Hyderabad, Telangana` (~50 km mobile radius), with `streetAddress: null` and `postalCode: null`. Confirm exact door/street address and PIN code if/when to be published in Footer, Contact page, and `LocalBusiness` JSON-LD.
- **Secondary Phone WhatsApp Status:** `+91 91821 93282` is configured as call-only unless client confirms WhatsApp is active on it.
- **Founder in Schema:** Confirm whether `founder: Person ("Kambala Prasad")` should be included in `LocalBusiness` JSON-LD (`SITE.founderConfirmed`).
- **Business Hours:** Currently `null` (hidden).
- **GSTIN / Udyam Number:** Currently `null` (hidden).

## 2. Google Business Profile `[CONFIRM WITH CLIENT]`
- Client currently declined GBP integration; `SITE.gbpUrl` is `null` and omitted from footer/schema/reviews.
- Earlier reference URL (`https://maps.app.goo.gl/LELSwQwR9FSokYyd7`) is held offline and NOT linked until client shares/approves GBP details.

## 3. Service Areas & Services `[CONFIRMED]`
- **Service Radius & Confirmed Localities (`AREAS_CONFIRMED = true`):** Client confirmed mobile coverage within an approximate **50 km radius from Kharmanghat, Hyderabad**. All 19 area pages and 18 priority combo pages (`Gachibowli`, `Kondapur`, `Kukatpally`) are now indexable and included in `sitemap.xml`:
  1. Gachibowli (`/safety-nets-gachibowli`) + 6 service combos
  2. Madhapur (`/safety-nets-madhapur`)
  3. Kondapur (`/safety-nets-kondapur`) + 6 service combos
  4. Kukatpally (`/safety-nets-kukatpally`) + 6 service combos
  5. Miyapur (`/safety-nets-miyapur`)
  6. Manikonda (`/safety-nets-manikonda`)
  7. Banjara Hills (`/safety-nets-banjara-hills`)
  8. Jubilee Hills (`/safety-nets-jubilee-hills`)
  9. Kokapet (`/safety-nets-kokapet`)
  10. Secunderabad (`/safety-nets-secunderabad`)
  11. Kompally (`/safety-nets-kompally`)
  12. Uppal (`/safety-nets-uppal`)
  13. Kharmanghat (`/safety-nets-kharmanghat` — home dispatch corridor)
  14. LB Nagar (`/safety-nets-lb-nagar`)
  15. Dilsukhnagar (`/safety-nets-dilsukhnagar`)
  16. Vanasthalipuram (`/safety-nets-vanasthalipuram`)
  17. Nagole (`/safety-nets-nagole`)
  18. Attapur (`/safety-nets-attapur`)
  19. Sainikpuri (`/safety-nets-sainikpuri`)
- **Services Confirmation:** Expanded to 12 confirmed services (`Balcony`, `Children`, `Pet`, `Pigeon`, `Duct Area`, `Monkey`, `Balcony Invisible Grills`, `Window Invisible Grills`, `Anti-Bird Spikes`, `Ceiling Cloth Hangers`, `Sports Nets`, `Cricket Practice Nets`) — confirm if any further edits are needed.

## 4. Claims, Pricing, Media & Tracking `[CONFIRM WITH CLIENT]` / `[VERIFY]`
- **Warranty Years & Terms:** Currently `null` / `false` (hidden).
- **Promotional Offers:** Currently `active: false` (hidden).
- **Per-sq.ft Rate Card:** Currently `PRICING_CONFIRMED = false` (WhatsApp-quote mode).
- **Real Media & Logo:** Real brand logo is now live at `public/images/logo/amj-logo.webp`. Temporary `"A"` monogram icons, OG image, and 34 temporary `amj-*-hyderabad-*.webp` reference photos (`docs/IMAGES-TO-REPLACE.md`) should still be replaced as field photos arrive, and `COMPLETED_PROJECTS` populated when customer permission is granted.
- **Tracking & Email Delivery Env Vars:** Obtain `RESEND_API_KEY`, `NEXT_PUBLIC_GSC_VERIFICATION`, `NEXT_PUBLIC_GA4_ID`, and `NEXT_PUBLIC_ADS_ID` before production launch.
- **`[VERIFY]` Area-Specific Details:** No landmarks, PIN codes, distances, or apartment society names were guessed on area pages; verify any specific locality landmarks/complexes the client wants highlighted before publishing.
