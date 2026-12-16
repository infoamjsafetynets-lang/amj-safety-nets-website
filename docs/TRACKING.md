# Analytics, Verification & Conversion Tracking — AMJ Safety Net

All tracking tags and Search Console verification tokens are **strictly environment-driven**. Zero inherited GTM, GA4, Ads, or verification IDs exist in the codebase.

## 1. Environment Variables
| Variable | Purpose | Behavior When Unset |
| :--- | :--- | :--- |
| `NEXT_PUBLIC_SITE_URL` | Canonical origin (defaults to `https://amjsafetynets.in`) | Uses default apex origin |
| `NEXT_PUBLIC_GSC_VERIFICATION` | Google Search Console HTML meta verification token | Meta tag omitted |
| `NEXT_PUBLIC_GA4_ID` | GA4 Measurement ID (`G-...`) | Script omitted |
| `NEXT_PUBLIC_ADS_ID` | Google Ads Conversion Tag (`AW-...`) | Script omitted |

`components/TrackingProvider.tsx` loads `https://www.googletagmanager.com/gtag/js` **once** only when `NEXT_PUBLIC_GA4_ID` or `NEXT_PUBLIC_ADS_ID` is non-empty, preventing duplicate script tags.

## 2. Attribution Persistence (`lib/tracking.ts`)
- On navigation, `captureAttributionFromUrl()` saves `utm_source`, `utm_medium`, `utm_campaign`, `utm_term`, `utm_content`, and `gclid` into `sessionStorage` (`amj_attribution_v1`).
- Every conversion helper returns safely as a no-op if `window.gtag` is unavailable.

## 3. Tracked Conversion Events
| Event | Trigger | Payload Fields |
| :--- | :--- | :--- |
| `phone_click` | Any `tel:` anchor click | `page`, `phone_number` (records which number was clicked), optional `service`, `locality`, `source`, plus `utm_*` & `gclid` |
| `whatsapp_click` | Any `wa.me/` anchor click | `page`, optional `service`, `locality`, `source`, plus `utm_*` & `gclid` |
| `form_submit` | Fired **only** on HTTP `200` (`ok: true`) response from `/api/lead` | `page`, `service`, `locality`, plus `utm_*` & `gclid` |
