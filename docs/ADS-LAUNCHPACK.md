# Google Ads Launchpack — AMJ Safety Net (Hyderabad)

**Website:** `https://amjsafetynets.in`  
**Business Name:** AMJ Safety Net  
**Proprietor:** Kambala Prasad  
**City / State:** Hyderabad, Telangana  
**Primary Phone (Call + WhatsApp):** `+91 99892 80951` (`9989280951`)  
**Secondary Phone (Call Only):** `+91 91821 93282` (`9182193282`)  

> **Rule Reminder:** All claims, warranties, discounts, stats, ratings, and credentials remain OFF until written client confirmation is stored in `lib/data/*` and documentary proof is archived. Review [`docs/ADS-SAFETY.md`](./ADS-SAFETY.md) before enabling any campaign.

---

## 1. Account & Pre-Launch Safety Gate

- **Do NOT launch paid campaigns** until [`docs/ADS-SAFETY.md`](./ADS-SAFETY.md) is 100% signed off:
  - Business identity (`AMJ Safety Net`), proprietor (`Kambala Prasad`), phone numbers (`+91 99892 80951`, `+91 91821 93282`), city (`Hyderabad, Telangana`), and address `[CONFIRM WITH CLIENT]` match identically across website, billing profile, advertiser identity documents, and Google Business Profile (when added).
  - Lead form email delivery (`RESEND_API_KEY` or `SMTP_*` + `LEAD_TO_EMAIL`) tested live in production so `/api/lead` never falls back to `503`.
  - Tracking environment variables (`NEXT_PUBLIC_GA4_ID`, `NEXT_PUBLIC_ADS_ID`, `NEXT_PUBLIC_GSC_VERIFICATION`) configured in Vercel with zero reused IDs from other properties.

---

## 2. Campaign Structure & Location Targeting Plan

Start focused across **three primary residential corridors** `[CONFIRM WITH CLIENT]` before scaling city-wide:

| Ad Campaign / Geo Group | Target Locality | PIN Codes (Mark `[VERIFY]` Before Launch) | Presence Setting |
| :--- | :--- | :--- | :--- |
| Search — West Tech Corridor | Gachibowli (plus adjacent Financial District / Nanakramguda) | `500032` `[VERIFY]` | **Presence: People in or regularly in your targeted locations** |
| Search — West Residential Hub | Kondapur (plus adjacent Hafeezpet / Botanical Garden Rd) | `500084` `[VERIFY]` | **Presence** (do NOT select "Presence or interest") |
| Search — North-West High-Density | Kukatpally (plus KPHB Colony / Nizampet edge) | `500072` `[VERIFY]` | **Presence** |

> **Area Page Note:** While `AREAS_CONFIRMED = false`, point Search ad Final URLs to the **6 confirmed service pages** (`https://amjsafetynets.in/<service-slug>`), not `noindex` area pages. Once the client confirms the service localities and `AREAS_CONFIRMED` is enabled, dedicated local landing pages can be paired.

---

## 3. Keyword Themes, Match Types & Negative Keywords

### Ad Group Themes (Phrase + Exact Match Only at Launch)

| Ad Group | Landing Page | Sample Exact `[keyword]` & Phrase `"keyword"` Terms |
| :--- | :--- | :--- |
| **Balcony Safety Nets** | `/balcony-safety-nets` | `[balcony safety nets hyderabad]`, `"balcony safety net installation"`, `[apartment balcony nets near me]`, `"balcony safety net fitting"` |
| **Children Safety Nets** | `/children-safety-nets` | `[children safety nets hyderabad]`, `"child balcony safety net"`, `[kids safety net for balcony]`, `"staircase child safety net"` |
| **Pet Safety Nets** | `/pet-safety-nets` | `[pet safety nets hyderabad]`, `"cat safety net for balcony"`, `[dog balcony safety net]`, `"pet balcony enclosure"` |
| **Pigeon Safety Nets** | `/pigeon-safety-nets` | `[pigeon safety nets hyderabad]`, `"pigeon net for balcony"`, `"anti bird net installation"`, `[utility balcony bird net]` |
| **Balcony Invisible Grills** | `/balcony-invisible-grills` | `[balcony invisible grills hyderabad]`, `"invisible grill for balcony"`, `"ss316 invisible grill"` |
| **Window Invisible Grills** | `/window-invisible-grills` | `[window invisible grills hyderabad]`, `"invisible grill for windows"`, `"sliding window invisible grill"` |

> **Broad Match Ban (Weeks 1–3):** Do NOT run Broad Match on low budgets; keep campaigns on **Exact** and tight **Phrase** match until Search Terms data is reviewed.

### Shared Negative Keyword List (Apply Day 1)

- **DIY / E-commerce / Material-Only:** `amazon`, `flipkart`, `meesho`, `indiamart`, `wholesale`, `manufacturer`, `factory`, `dealer`, `roll price`, `kg price`, `raw material`, `mesh cloth`, `mosquito`, `mosquito net`, `pleated mesh`, `cricket net`, `football net`, `golf net`, `sports net`, `badminton`, `cloth hanger`, `ceiling clothes hanger`, `pulley dryer`, `bird spikes` *(excluded unconfirmed services)*
- **Jobs / Courses / Unrelated Queries:** `job`, `jobs`, `vacancy`, `salary`, `training`, `course`, `pdf`, `images`, `download`, `free`, `cheap`, `repair kit`
- **Out-of-City Locations:** `bangalore`, `bengaluru`, `chennai`, `mumbai`, `pune`, `delhi`, `noida`, `gurgaon`, `visakhapatnam`, `vizag`, `vijayawada`, `kolkata`, `ahmedabad`
- **Competitor Brand Exclusions:** `[Populate weekly from Search Terms report — never bid on competitor brand names]`

---

## 4. Assets: Sitelinks, Callouts & Call Assets

### Sitelink Extensions (Max 25-char Link Text)
1. **Balcony Safety Nets** — `/balcony-safety-nets` ("Nylon & HDPE apartment netting. On-site measurement in Hyderabad.")
2. **Balcony Invisible Grills** — `/balcony-invisible-grills` ("Nylon-coated SS316 cable systems for clear apartment views.")
3. **Pigeon Safety Nets** — `/pigeon-safety-nets` ("Seal wash balconies & AC ledges cleanly against roosting birds.")
4. **Book Site Survey** — `/contact` ("Call +91 99892 80951 or submit your measurement request.")

### Callout Extensions (Confirmed Facts Only — Max 25 chars)
- `Free On-Site Measurement` *(only if site visit has no fee — `[CONFIRM WITH CLIENT]`)* -> fallback if unconfirmed: `On-Site Balcony Survey`
- `Nylon & HDPE Swatch Check`
- `SS316 Coated Cable Systems`
- `Serving Hyderabad Flats`

### Call Asset
- Primary Call Asset: `+91 99892 80951` (set Call Reporting ON if Google Ads forwarding is enabled and allowed in region; link to business verification).

---

## 5. Ad Copy Variants (3 Variants × 6 Services)

> **Copy Rules Strictly Enforced:**
> - **NO** warranty duration or discount % (both `warrantyYears=null` and `OFFER.active=false` right now). Enable warranty/offer headlines ONLY after written client sign-off and config activation.
> - **BANNED phrases:** "No.1", "Best", "100% safe", "100% guaranteed", any unconfirmed certification/recognition claim, fake countdowns, or fabricated review counts.

### Service 1: Balcony Safety Nets (`/balcony-safety-nets`)
- **Variant A (Direct Service):**
  - H1: `Balcony Safety Nets Hyderabad` | H2: `On-Site Balcony Measurement` | H3: `AMJ Safety Net`
  - D1: `Taut nylon & HDPE safety nets measured and fitted cleanly for Hyderabad apartment balconies.`
  - D2: `Call Kambala Prasad at +91 99892 80951 to schedule your home survey & itemized quote.`
- **Variant B (Process Focus):**
  - H1: `Apartment Balcony Safety Nets` | H2: `Nylon & HDPE Swatch Options` | H3: `Call +91 99892 80951`
  - D1: `Inspect clear nylon and UV-stabilized HDPE swatches right beside your balcony railing.`
  - D2: `Measure, quote, fit, and check—transparent installation process across Hyderabad flats.`
- **Variant C (Local Clarity):**
  - H1: `Balcony Netting Fitment` | H2: `Served Across Hyderabad` | H3: `Request On-Site Estimate`
  - D1: `Full-height balcony enclosures without blocking room daylight or natural breeze.`
  - D2: `Message on WhatsApp or book an appointment directly with AMJ Safety Net today.`

### Service 2: Children Safety Nets (`/children-safety-nets`)
- **Variant A:** H1: `Children Safety Nets Hyderabad` | H2: `Balconies, Stairs & Windows` | H3: `AMJ Safety Net` — D1: `Close-grid netting laced cleanly across apartment balconies, windows, and duplex stairs.` / D2: `Schedule a site survey in Hyderabad with Kambala Prasad at +91 99892 80951.`
- **Variant B:** H1: `Child Balcony Safety Netting` | H2: `Tightly Laced Mesh Borders` | H3: `Call +91 99892 80951` — D1: `Perimeter-laced nylon or HDPE nets fitted onto solid concrete frames without clutter.` / D2: `Inspect sample mesh grades at home and receive an itemized written estimate.`
- **Variant C:** H1: `Stair & Balcony Child Nets` | H2: `Measured On Site In Hyderabad` | H3: `Speak Directly With Us` — D1: `Practical fall-barrier enclosures custom-measured to your exact railing and window size.` / D2: `Call or WhatsApp AMJ Safety Net for fast residential survey scheduling.`

### Service 3: Pet Safety Nets (`/pet-safety-nets`)
- **Variant A:** H1: `Pet Safety Nets Hyderabad` | H2: `Cat & Dog Balcony Enclosures` | H3: `AMJ Safety Net` — D1: `Heavy braided HDPE & tight-grid balcony netting tailored for indoor cats and dogs.` / D2: `Book an on-site apartment survey with AMJ Safety Net on +91 99892 80951.`
- **Variant B:** H1: `Cat Balcony Nets For Flats` | H2: `Zero-Gap Edge Lacing` | H3: `Call +91 99892 80951` — D1: `Floor-to-ceiling perimeter lacing closes side openings along railings and AC niches.` / D2: `Compare thicker cord gauges in person during your Hyderabad measurement visit.`
- **Variant C:** H1: `Apartment Pet Balcony Mesh` | H2: `Tidy Concrete Anchoring` | H3: `Request A Home Visit` — D1: `Keep playful pets safely inside high-floor balconies without darkening living spaces.` / D2: `Direct consultation and clear written quotes before fitting work starts.`

### Service 4: Pigeon Safety Nets (`/pigeon-safety-nets`)
- **Variant A:** H1: `Pigeon Safety Nets Hyderabad` | H2: `Balconies, Wash Areas & Shafts` | H3: `AMJ Safety Net` — D1: `Exclude roosting pigeons from wash balconies, utility shafts, and AC outdoor units.` / D2: `Clean mesh installation that preserves ventilation. Call +91 99892 80951.`
- **Variant B:** H1: `Anti-Bird Balcony Netting` | H2: `Keep Utility Bays Clean` | H3: `On-Site Survey Available` — D1: `Tightly sealed perimeter bird screens stop nesting behind pipes and drying racks.` / D2: `Schedule a site check across Hyderabad apartments with AMJ Safety Net.`
- **Variant C:** H1: `Utility & AC Pigeon Nets` | H2: `Unrestricted Airflow` | H3: `WhatsApp Balcony Photos` — D1: `Discreet netting routes cleanly around split-AC condensers and utility plumbing lines.` / D2: `Contact +91 99892 80951 for measured installation and honest pricing.`

### Service 5: Balcony Invisible Grills (`/balcony-invisible-grills`)
- **Variant A:** H1: `Balcony Invisible Grills` | H2: `Nylon-Coated SS316 Cables` | H3: `Hyderabad Apartments` — D1: `Sleek vertical SS316 cable barriers mounted in extruded aluminium tracks for clear views.` / D2: `View wire gauges in person—book an apartment survey with AMJ Safety Net.`
- **Variant B:** H1: `SS316 Balcony Grills Hyderabad` | H2: `Minimal Visual Footprint` | H3: `Call +91 99892 80951` — D1: `Weather-resistant stainless cables preserve exterior facade symmetry without iron bars.` / D2: `Measured per opening width & height with an itemized estimate before fitting.`
- **Variant C:** H1: `Invisible Grills For Balconies` | H2: `Easy Wipe-Down Care` | H3: `AMJ Safety Net` — D1: `Smooth protective nylon sleeve over marine-grade SS316 core resists rain rusting.` / D2: `Call or message Kambala Prasad to arrange a site survey in Hyderabad.`

### Service 6: Window Invisible Grills (`/window-invisible-grills`)
- **Variant A:** H1: `Window Invisible Grills` | H2: `SS316 Cables For Flats` | H3: `AMJ Safety Net Hyderabad` — D1: `Slim window cable grills let breezes flow while keeping rooms open and bright.` / D2: `Fitted cleanly alongside sliding frames—call +91 99892 80951 for a survey.`
- **Variant B:** H1: `Apartment Window Cable Grills` | H2: `Non-Intrusive Track Fitment` | H3: `Book Home Measurement` — D1: `Narrow aluminium tracks anchor onto window reveals without blocking slider channels.` / D2: `Compare wire thickness samples on site and get a clear written quote.`
- **Variant C:** H1: `Bedroom Window Safety Grills` | H2: `Sleek SS316 Wire Spacing` | H3: `Hyderabad Survey` — D1: `Modern alternative to heavy painted iron bars for upper-floor bedroom windows.` / D2: `Contact AMJ Safety Net via phone, WhatsApp, or our online measurement form.`

---

## 6. Landing Page Mapping & Message Match

| Ad Group | Final URL | H1 / Hero Alignment Check |
| :--- | :--- | :--- |
| Balcony Safety Nets | `https://amjsafetynets.in/balcony-safety-nets` | Headline matches "Balcony Safety Nets in Hyderabad" |
| Children Safety Nets | `https://amjsafetynets.in/children-safety-nets` | Headline matches "Children Safety Nets in Hyderabad" |
| Pet Safety Nets | `https://amjsafetynets.in/pet-safety-nets` | Headline matches "Pet Safety Nets in Hyderabad" |
| Pigeon Safety Nets | `https://amjsafetynets.in/pigeon-safety-nets` | Headline matches "Pigeon Safety Nets in Hyderabad" |
| Balcony Invisible Grills | `https://amjsafetynets.in/balcony-invisible-grills` | Headline matches "Balcony Invisible Grills in Hyderabad" |
| Window Invisible Grills | `https://amjsafetynets.in/window-invisible-grills` | Headline matches "Window Invisible Grills in Hyderabad" |

---

## 7. Conversion Tracking Setup (GA4 -> Google Ads Import)

1. Verify `lib/tracking.ts` fires clean events on `NEXT_PUBLIC_GA4_ID`:
   - `phone_click` (records which phone number was tapped: primary `9989280951` vs secondary `9182193282`)
   - `whatsapp_click` (records source section + stored `gclid` / UTM parameters)
   - `form_submit` (fires strictly on `200 OK` response from `/api/lead`)
2. Mark `phone_click`, `whatsapp_click`, and `form_submit` as **Key Events** in GA4 Admin.
3. Link the GA4 property to Google Ads and import all three Key Events (`Primary` vs `Secondary` bid goal decided with client; avoid double-counting if Ads Call Asset also tracks calls).
4. Verify end-to-end firing with **Google Tag Assistant** & GA4 **DebugView** on desktop + mobile before allocating spend.

---

## 8. Budget & 2–3 Week Test Plan `[CONFIRM WITH CLIENT]`

- **Daily Test Budget:** `[CONFIRM WITH CLIENT]` (recommended starter split: ~60% Balcony / Children / Pigeon Nets, ~40% Balcony / Window Invisible Grills).
- **Bidding Strategy (Weeks 1–2):** Maximize Clicks with a conservative max CPC cap `[CONFIRM WITH CLIENT]` to collect real Hyderabad Search Terms cleanly without overpaying. Switch to Maximize Conversions only once 15–30 clean tracked leads accumulate in a 30-day window.
- **2–3 Week Pause / Adjustment Criteria:**
  - **Pause keyword** if it spends `> 2×` target cost per lead with `0` tracked actions (`phone_click`, `whatsapp_click`, `form_submit`).
  - **Add negatives every 48 hours** during Week 1 for any DIY, e-commerce, job, or out-of-city search queries.
  - **Pause ad group** if CTR stays `< 2%` after 500+ impressions despite tight phrase/exact negatives, or if actual phone inquiries fail to match the requested service.
