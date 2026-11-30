# Resource Lighting & Energy — Design System

Premium industrial visual identity for the RLE corporate website redesign. Inspired by high-end engineering reference compositions (cinematic photography, Swiss grid, sharp UI) while preserving RLE’s own brand colors, logo, and voice.

---

## Design intent

RLE should feel like an **established energy-engineering firm**, not a SaaS product or a marketing template.

| Do | Don’t |
| --- | --- |
| Cinematic industrial / facility photography | Cartoon illustrations, stock-lifestyle fluff |
| Oversized, tightly tracked grotesk headlines | Soft, rounded “friendly” display fonts |
| Carbon ↔ off-white section rhythm | Purple gradients, cream-serif editorial clichés |
| Thin hairline dividers & sharp rectangles | Glassmorphism, heavy shadows, pill buttons |
| One restrained accent (RLE cyan) | Multi-color badge clusters, glow effects |
| Subtle fade / reveal motion | Bounce, parallax noise, distracting loops |

---

## Brand sources

Tokens are derived from the existing RLE logo and Elementor theme kit—not invented:

| Token | Value | Source |
| --- | --- | --- |
| RLE Cyan | `#00B6CC` | Logo + `--e-global-color-3a087d8` |
| RLE Cyan Dark | `#006F7C` | Elementor kit |
| RLE Green | `#59BE84` | Logo leaf mark |
| Carbon / ink | `#070808`–`#27292D` | Industrial surfaces + kit dark |
| Off-white | `#F8F8F6` | Warm-neutral paper field |

Accent usage rule: **cyan for primary CTAs, focus rings, and the 10×10 accent mark only.** Green is secondary—reserved for sustainability moments, never competing with cyan in the same control cluster.

---

## Color palette

### Surfaces

```
--carbon-950   #070808   Immersive heroes, footer
--carbon-900   #0C0D0E   Deep panels
--carbon-800   #141516   Dark sections
--carbon-700   #1C1E21   Elevated dark UI
--carbon-600   #27292D   Legacy kit dark
--offwhite-50  #F8F8F6   Default page ground
--offwhite-100 #F2F2EF   Muted bands
--offwhite-200 #E8E8E3   Soft rules / fills
--white        #FFFFFF   Cards-as-planes, light sections
```

### Text

```
--ink-950  #0C0D0E   Primary on light
--ink-800  #1F2124   Strong secondary
--ink-600  #5A5E66   Body secondary
--ink-500  #6F747C   Labels / meta
--ink-400  #8B9098   Dark-surface secondary
--ink-300  #B4B8BF   Dark-surface body
--ink-200  #D6D8DC   Dark-surface muted
```

### Borders

```
Light:  rgba(12,13,14,0.10) / 0.18 strong
Dark:   rgba(255,255,255,0.12) / 0.22 strong
```

### Semantic

```
--accent         #00B6CC
--accent-hover   #00A3B8
--focus-ring     #00B6CC
```

---

## Typography

### Families

| Role | Family | Why |
| --- | --- | --- |
| Display | **Archivo** (`--font-display`) | Condensed industrial grotesk; strong at oversized sizes |
| Body / UI | **Instrument Sans** (`--font-body`) | Clean, technical, distinct from Inter/Roboto defaults |

Loaded via `next/font` in `src/app/layout.tsx`.

### Scale

| Class | Size | Weight | Tracking | Use |
| --- | --- | --- | --- | --- |
| `.text-display-2xl` | clamp 2.75–5.5rem | 700 | −0.045em | Hero headlines |
| `.text-display-xl` | clamp 2.25–4rem | 700 | −0.04em | Page titles |
| `.text-display-lg` | clamp 1.875–3rem | 650 | −0.035em | Section titles |
| `.text-display-md` | clamp 1.5–2rem | 600 | −0.03em | Sub-sections |
| `.text-display-sm` | clamp 1.25–1.5rem | 600 | −0.02em | Card / mobile nav titles |
| `.text-body-lg` | clamp 1.0625–1.1875rem | 400 | −0.01em | Lead paragraphs |
| `.text-body` | 1rem | 400 | 0 | Default copy |
| `.text-body-sm` | 0.875rem | 400–600 | slight + | Meta, buttons, nav |
| `.text-label` | 0.75rem | 600 | 0.08em | Eyebrows (uppercase) |
| `.text-stat` | clamp 1.5–2.25rem | 700 | −0.03em | Metric values |

**Line height:** Display ~0.95–1.15 (tight). Body ~1.55–1.65.

---

## Spacing & layout

### Scale (4px base)

`1 2 3 4 5 6 8 10 12 16 20 24 32` → `0.25rem` … `8rem`

### Section padding

```
--section-y:     clamp(4.5rem, 10vw, 8rem)
--section-y-sm:  clamp(3rem, 6vw, 5rem)
```

### Container

```
Default max: 72rem (1152px)
Wide max:    84rem (1344px)
Gutter:      1.25rem → 2rem (md) → 2.5rem (xl)
```

### Grid language

- Prefer **12-column** mental model (`lg:grid-cols-12`).
- Separate units with **1px hairlines**, not cards-in-shadows.
- Allow large empty regions; do not fill every cell.
- Nav items and stat bars use **vertical rules** between columns.

### Radius

**All corners are 0.** Buttons, images, inputs, and panels are sharp rectangles. Do not reintroduce `rounded-*` utilities except for true circles (e.g. avatar stacks if required).

---

## Components

Path: `src/components/ui/`

### `Button`

| Variant | Surface | Use |
| --- | --- | --- |
| `primary` | White fill | Primary action on dark heroes |
| `secondary` | Ghost + white border | Secondary on dark |
| `accent` | RLE cyan | High-priority CTA (nav, footer, forms) |
| `ghost` | Light border on light | Tertiary on light |
| `inverse` | Carbon fill | Primary on light sections |

Sizes: `sm` (40px) · `md` (48px) · `lg` (56px).

Supports `href` (Next `Link` or external) or native `<button>`. Includes `:focus-visible` cyan ring and slight active scale.

### `Container`

Centers content with gutters. Widths: `default` | `wide` | `narrow` | `full`.

### `Section`

Page band with tone + padding.

| Tone | Background |
| --- | --- |
| `light` | White |
| `muted` | Off-white 50 |
| `dark` | Carbon 800 |
| `carbon` | Carbon 950 |

Optional `bordered` adds hairline top/bottom.

### `SectionHeading`

Composition: optional **accent mark** + eyebrow label + display title + body description. Align `left` | `center`. Tone `light` | `dark`.

### `MediaImage`

Next `Image` inside `.media-frame` with aspect presets (`video`, `photo`, `square`, `portrait`, `hero`, `auto`) and overlays:

- `cinematic` — vertical vignette for heroes
- `side` — left-weighted gradient for split layouts

Photography guidance: prefer real RLE facility / project imagery; darken with overlays rather than flat color fills.

---

## Navigation

`src/components/layout/Header.tsx`

- Fixed, full-bleed; **transparent** over dark heroes until scroll, then solid white.
- Desktop: logo · link rail with **vertical hairlines** · phone · accent CTA.
- Dropdowns: sharp white panels, row dividers, no shadow bloat (soft 8% elevation only).
- Mobile: full-height drawer under header; accordion for Services / About.
- Focus and `aria-expanded` states included.

Logo: `public/brand/rle-logo.svg` via `Logo` (`tone="light"` inverts for dark headers).

---

## Footer

`src/components/layout/Footer.tsx`

Carbon-950 corporate footer:

- Brand blurb + phone / email / LinkedIn
- Services list (hairline stacked links)
- Company links
- Consultation CTA
- Legal bar

---

## Iconography

**Lucide React**, stroke width **1.25**, monochrome (`text-ink-*` or white). No filled brand icons in UI chrome. Avoid emoji and multi-color SVG ornaments from the legacy WordPress theme.

---

## Motion

Library: **Motion** (`motion` package) when animating React trees.

Principles:

1. Prefer opacity + short translate (8–16px), `ease-out` curves (`--ease-out-expo` / `--ease-out-quart`).
2. Durations: fast 150ms · base 280ms · slow 500ms.
3. Honor `prefers-reduced-motion` (global CSS kill-switch already applied).
4. Max ~2–3 intentional motions per viewport (e.g. hero copy fade, header state, section reveal)—never continuous decoration.

---

## Accessibility

- Visible `:focus-visible` ring using `--focus-ring` (cyan).
- Text contrast: ink-950 on off-white / white; ink-300+ on carbon for body.
- Mobile nav locks body scroll; controls expose `aria-expanded` / `aria-controls`.
- Decorative images use empty/`aria-hidden` patterns carefully; content photos always have meaningful `alt`.
- Do not rely on color alone for state—pair with borders, labels, or icons.

---

## File map

```
DESIGN_SYSTEM.md                 ← this document
public/brand/rle-logo.svg
public/brand/hero-placeholder.svg
src/app/globals.css              ← tokens, type scale, media helpers
src/app/layout.tsx               ← fonts + metadata
src/components/ui/
  Button.tsx
  Container.tsx
  Section.tsx
  SectionHeading.tsx
  MediaImage.tsx
src/components/layout/
  Header.tsx
  Footer.tsx
  Logo.tsx
  SiteShell.tsx
src/data/navigation.ts
src/lib/utils.ts                 ← cn()
```

---

## Implementation checklist for new pages

1. Wrap with `SiteShell` (set `transparentHeader={false}` on light-first pages).
2. Start dark immersive heroes with `MediaImage` + overlay + `text-display-2xl`.
3. Alternate `Section` tones (`carbon` / `muted` / `light`)—avoid long same-tone stacks.
4. Use `SectionHeading` with accent mark; one job per section.
5. CTAs: cyan for conversion, white/ghost for secondary on dark.
6. Prefer hairline grids over card chrome.
7. Keep accent cyan rare; never decorate with gradient blobs or glass panels.
