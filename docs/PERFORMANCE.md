# Performance & Accessibility Report — AMJ Safety Net

**Measurement Environment:** Production Next.js 16.2.9 build (`next build --webpack`, `next start`) probed via headless Chrome + Lighthouse CLI (`chrome --headless=new --remote-debugging-port=9229`) on Moto G Power simulated slow 4G (mobile) and broadband (desktop).

---

## 1. Before vs. After Lighthouse Scores

### Mobile (Simulated Moto G Power / 4G Throttling)

| Page | Phase | Perf | A11y | BP | SEO | LCP | CLS | TBT |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| Home (`/`) | **Before** | 92 | 100 | 100 | 100 | 3.3 s | 0.005 | 50 ms |
| Home (`/`) | **After** | **92** | **100** | **100** | **100** | 3.4 s | 0.005 | 50 ms |
| Service (`/balcony-safety-nets`) | **Before** | 93 | 100 | 100 | 100 | 3.2 s | 0 | 50 ms |
| Service (`/balcony-safety-nets`) | **After** | **95** | **100** | **100** | **100** | **2.9 s** | 0 | 60 ms |
| Area (`/safety-nets-gachibowli`) | **Before** | 95 | 100 | 100 | 69\* | 2.8 s | 0 | 30 ms |
| Area (`/safety-nets-gachibowli`) | **After** | **95** | **100** | **100** | 69\* | 2.8 s | 0 | 30 ms |
| Contact (`/contact`) | **Before** | 97 | 100 | 100 | 100 | 2.5 s | 0.004 | 40 ms |
| Contact (`/contact`) | **After** | **96** | **100** | **100** | **100** | 2.6 s | 0.004 | 90 ms |

### Desktop (1280px Broadband)

| Page | Phase | Perf | A11y | BP | SEO | LCP | CLS | TBT |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| Home (`/`) | **Before** | 100 | 100 | 100 | 100 | 0.6 s | 0.001 | 0 ms |
| Home (`/`) | **After** | **100** | **100** | **100** | **100** | 0.7 s | 0.001 | 0 ms |
| Service (`/balcony-safety-nets`) | **Before** | 100 | 100 | 100 | 100 | 0.7 s | 0 | 0 ms |
| Service (`/balcony-safety-nets`) | **After** | **100** | **100** | **100** | **100** | **0.6 s** | 0.001 | 0 ms |
| Area (`/safety-nets-gachibowli`) | **Before** | 100 | 100 | 100 | 69\* | 0.6 s | 0 | 0 ms |
| Area (`/safety-nets-gachibowli`) | **After** | **100** | **100** | **100** | 69\* | 0.6 s | 0 | 0 ms |
| Contact (`/contact`) | **Before** | 100 | 100 | 100 | 100 | 0.5 s | 0.001 | 0 ms |
| Contact (`/contact`) | **After** | **100** | **100** | **100** | **100** | 0.5 s | 0.001 | 0 ms |

> \* **Note on Area Page SEO = 69:** Intentional while `AREAS_CONFIRMED = false` in `lib/constants.ts`, because all 12 locality pages and 18 combo pages carry `<meta name="robots" content="noindex, nofollow">` until the client confirms real coverage zones in writing. All indexable routes score **100** on SEO.

---

## 2. Optimizations Applied

1. **Below-the-Fold Dynamic Imports (`app/page.tsx`):** Converted `EstimateWidget` and `FAQ` to `next/dynamic` imports with fixed minimum-height skeleton placeholders (`min-h-[420px]` and `min-h-[360px]`), trimming initial hydration work while preserving `CLS <= 0.005`.
2. **Deferred Carousel Preload (`components/HeroSlider.tsx`):** Delayed mounting the hidden second hero slide until `2.5 s` after mount (or immediate user interaction), preventing a second hero image request from competing with the LCP frame during initial 4G load while keeping `priority` on the first frame only (`sizes="100vw"`).
3. **WebP Image Compression (`public/images/amj-*.webp`):** Re-encoded heavy WebP assets via `sharp` (`max 840px`, `quality: 56`, `effort: 6`, EXIF stripped), cutting `amj-balcony-net-exterior.webp` from 217 KB to 65 KB, `amj-children-net-railing.webp` from 90 KB to 46 KB, `amj-facade-bird-netting.webp` from 309 KB to 50 KB, and improving mobile Service LCP from `3.2 s` (`93`) to `2.9 s` (`95`).
4. **Card `sizes` Tuning (`components/ServiceCard.tsx`):** Tightened responsive `sizes` to `(max-width: 640px) 90vw, (max-width: 1024px) 46vw, 380px` with `loading="lazy"`.
5. **Variable Font Loading (`app/layout.tsx`):** Loaded variable Google Fonts (`Outfit` and `Manrope`) via `next/font/google` with `display: "swap"`, eliminating layout jump and FOUT.

---

## 3. WCAG 2.1 AA Contrast Check

| Foreground / Background Pair | Palette Role | Ratio | Status |
| :--- | :--- | :---: | :---: |
| `#FFFFFF` on `#0B4F6C` | White on Deep Ocean | 8.94:1 | PASS AA |
| `#E8F3F6` on `#0B4F6C` | Mist on Deep Ocean | 7.91:1 | PASS AA |
| `#0B4F6C` on `#FFFFFF` | Deep Ocean on White | 8.94:1 | PASS AA |
| `#0B4F6C` on `#E8F3F6` | Deep Ocean on Mist | 7.91:1 | PASS AA |
| `#1F2933` on `#F26B5B` | Dark Ink on Accent Coral | 4.94:1 | PASS AA |
| `#1F2933` on `#FFFFFF` | Body Ink on White | 14.76:1 | PASS AA |
| `#4B5563` on `#FFFFFF` | Slate Copy on White | 7.56:1 | PASS AA |
| `#4B5563` on `#E8F3F6` | Slate Copy on Mist | 6.69:1 | PASS AA |
| `#1F2933` on `#25D366` | Dark Ink on WhatsApp | 7.44:1 | PASS AA |
