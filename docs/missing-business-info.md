# Missing Business Information — AMJ Safety Net

Consolidated list of items still `[CONFIRM WITH CLIENT]` or `[VERIFY]` before enabling live claims, opening area pages to indexing, or launching Google Ads.

| Category | Field | Current State in Code | Needed From Client |
| :--- | :--- | :--- | :--- |
| **Business Identity** | Exact Legal / Shop Name | `"AMJ Safety Net"` in `lib/data/site.ts` | Confirm `"AMJ Safety Net"` vs `"AMJ Safety Nets"` on shop board, invoices, and registration |
| **Address** | Full Street Address & PIN Code | `streetAddress: null`, `postalCode: null` (shows `Kharmanghat, Hyderabad, Telangana`) | Exact physical street/door address & PIN code matching registration / utility proof |
| **GBP** | Google Business Profile | `gbpUrl: null` (omitted per client instruction) | Client declined GBP details right now; share only if client later provides & confirms GBP |
| **Schema Founder** | `founder` Person in JSON-LD | `founderConfirmed: false` | Written approval to expose `"Kambala Prasad"` in `LocalBusiness` JSON-LD |
| **Phone 2** | `+91 91821 93282` WhatsApp | `hasWhatsApp: false` (call-only) | Confirm if WhatsApp is active on secondary number |
| **Hours & Tax IDs** | Opening hours, GSTIN, Udyam | `null` (hidden) | Provide business hours and GSTIN/Udyam if registered |
| **Service Areas** | 19 Hyderabad Localities (~50 km from Kharmanghat) + 18 Priority Combos | `AREAS_CONFIRMED = true` (all 19 localities & 18 combos indexed in `sitemap.xml`) | Confirm exact street address in Kharmanghat or request any extra suburb pages beyond these 19 hubs |
| **Claims & Offers** | Warranty years/terms, discounts, counts | `warrantyYears: null`, `OFFER.active = false`, `PRICING_CONFIRMED = false` | Written warranty terms, offer terms + end date, or rate card if desired |
| **Real Media** | Site photos, logo, completed projects | 25 temporary WebPs, placeholder SVG logo, `COMPLETED_PROJECTS = []` | Real AMJ installation photos + written permission for `/projects` |
| **Env Secrets** | `RESEND_API_KEY`, `NEXT_PUBLIC_GSC_VERIFICATION`, `NEXT_PUBLIC_GA4_ID`, `NEXT_PUBLIC_ADS_ID` | Empty / optional | Supply keys in hosting env vars for live form delivery & conversion import |
