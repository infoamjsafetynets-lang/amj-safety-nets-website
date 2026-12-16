# AMJ Safety Net — Design System & Typography

## Brand Color Tokens

| Token | Hex Value | Usage |
| --- | --- | --- |
| Primary Deep Ocean | `#0B4F6C` | Hero backgrounds, footer, primary nav accents, focus rings, dark cards |
| Deep Ocean Shade | `#07384D` | Hover states, footer sub-bands, gradient depth |
| Accent Coral | `#F26B5B` | High-visibility CTA buttons, hero emphasis underline, highlight pills |
| Highlight Mist | `#E8F3F6` | Soft tinted cards, eyebrows, badge pills, subtle section surfaces |
| Body Ink | `#1F2933` | Primary headings, body copy, dark text on Coral (`#F26B5B`) buttons |
| Muted Slate | `#4B5563` | Supporting paragraphs on white/surface backgrounds |
| Canvas White | `#FFFFFF` | Primary page background and elevated cards |
| Surface Off-White | `#FAFAFA` | Alternating section backgrounds |
| WhatsApp Green | `#25D366` | WhatsApp action buttons (paired with `#141920` dark text) |

## WCAG AA Contrast Verification
- `#FFFFFF` on `#0B4F6C`: **~8.77:1** (passes AAA)
- `#E8F3F6` on `#0B4F6C`: **~7.87:1** (passes AAA)
- `#1F2933` on `#FFFFFF` / `#FAFAFA`: **~14.7:1** (passes AAA)
- `#0B4F6C` on `#E8F3F6`: **~7.87:1** (passes AAA)
- `#1F2933` on `#F26B5B` (Accent Coral buttons/badges): **~5.15:1** (passes WCAG AA; white text is never placed on `#F26B5B`)
- `#141920` on `#25D366` (WhatsApp buttons): **~9.8:1** (passes AAA)
- `#4B5563` on `#FFFFFF` / `#FAFAFA`: **~7.5:1** (passes AAA)

## Typography (`next/font/google`)
- **Heading Font**: `Outfit` (`--font-heading`, variable font) — applied to `h1`–`h4` and `.font-heading`.
- **Body Font**: `Manrope` (`--font-body`, variable font) — applied to body copy, navigation, forms, and UI controls.
