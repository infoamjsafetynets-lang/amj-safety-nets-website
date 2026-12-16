# Lead Delivery & `/api/lead` Safety Guide — AMJ Safety Net

## 1. Environment Variables
| Variable | Default / Status | Description |
| :--- | :--- | :--- |
| `LEAD_TO_EMAIL` | `info.amjsafetynets@gmail.com` | Destination inbox for website site-visit requests |
| `RESEND_API_KEY` | Required in production | API key from Resend (`https://resend.com`) |
| `LEAD_FROM_EMAIL` | `AMJ Safety Net <onboarding@resend.dev>` | Verified sender identity on `amjsafetynets.in` once DNS DKIM/SPF records are added |

## 2. Production Safety Behavior
- **When `RESEND_API_KEY` is missing in production (`NODE_ENV === "production"`):**
  - `/api/lead` returns **HTTP `503`** (never reports fake success without email delivery).
  - `components/LeadForm.tsx` displays `"Please call or WhatsApp us"` with direct Call (`+91 99892 80951`) and WhatsApp buttons.
- **When `SITE.email` is blank:**
  - `LeadForm.tsx` hides the form and shows direct Call / WhatsApp CTAs.
- **In local development (`NODE_ENV !== "production"`):**
  - Valid submissions without `RESEND_API_KEY` log a sanitized summary to the server console and return HTTP `200` (`mode: "dev_log"`).

## 3. Built-in Spam & Input Protections
- Shared client + server validation (`lib/validation.ts`) enforcing Indian 10-digit mobile numbers (`^[6-9]\d{9}$`), valid service slugs, and listed localities.
- Hidden honeypot field (`website`) silently discards automated bot fills without dispatching mail.
- In-memory IP rate limiting (max 5 requests per 10-minute window per client IP; returns HTTP `429` with `Retry-After`).

## 4. Resend Sender Setup Steps
1. Add domain `amjsafetynets.in` inside Resend and publish the supplied SPF/DKIM DNS TXT/CNAME records.
2. Set `RESEND_API_KEY`, `LEAD_TO_EMAIL=info.amjsafetynets@gmail.com`, and `LEAD_FROM_EMAIL="AMJ Safety Net <leads@amjsafetynets.in>"` in hosting environment variables.
3. Submit a test inquiry on `/contact#quote-form` and confirm delivery to `info.amjsafetynets@gmail.com`.
