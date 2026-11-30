# Resource Lighting & Energy — Website Redesign (Executive Demo)

Production-build-ready **Next.js** redesign of [resourcele.com](https://resourcele.com) for internal executive demonstration on Vercel.

**This is not the live website.** Forms do not submit. Search engines are instructed not to index. Do not point production DNS at this deployment without explicit approval.

---

## Quick start

```bash
cd rle-website
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

| Script | Purpose |
| --- | --- |
| `npm run dev` | Local development (Turbopack) |
| `npm run build` | Production build |
| `npm run start` | Serve the production build (`npx next start -p 3000`) |
| `npm run lint` | ESLint |
| `npx tsc --noEmit` | TypeScript check |

Node.js 20+ recommended. No environment secrets are required for the demo.

---

## Demo mode (always on)

Controlled by `src/lib/demo.ts`:

- **`DEMO_MODE = true`** — contact form validates client-side only; no network / CRM / email submission
- **Demo disclosure banner** on every page (`DemoBanner`) with link to the live site
- **`robots: noindex, nofollow`** in root metadata
- **No analytics, Facebook SDK, reCAPTCHA, or third-party tracking scripts**
- CO-OP video posters are static (YouTube embeds disabled for the demo)

---

## Architecture

```
rle-website/
├── public/                 # Brand, media, team portraits, service imagery
├── src/
│   ├── app/                # App Router pages & layouts
│   ├── components/
│   │   ├── contact/        # Contact form (demo-safe)
│   │   ├── home/           # Homepage sections
│   │   ├── layout/         # Header, Footer, SiteShell, DemoBanner
│   │   ├── pages/          # Shared page helpers (legal, CTA)
│   │   ├── team/           # Team / CO-OP sections
│   │   └── ui/             # Design-system primitives
│   ├── data/               # Navigation, services, team, copy
│   └── lib/                # demo flags, tokens, cn()
├── DESIGN_SYSTEM.md        # Visual language & component rules
├── vercel.json             # Framework hint for Vercel
└── next.config.ts          # Images, redirects, Turbopack CSS
```

**Stack:** Next.js 16 · React 19 · TypeScript · Tailwind CSS 4 · Motion · Lucide

**Design system:** Industrial cinematic photography, Swiss grid, sharp (0) corners, Archivo + Instrument Sans, RLE cyan `#00B6CC` as the sole accent. See `DESIGN_SYSTEM.md`.

### Primary routes

| Path | Purpose |
| --- | --- |
| `/` | Marketing homepage |
| `/services` | Service index |
| `/services/[slug]` | Seven service detail pages |
| `/process` | Engagement process |
| `/about` | Company |
| `/about/leadership` | President & CEO |
| `/about/team` | Staff by department |
| `/showcase` | Facility / project gallery (demo imagery) |
| `/contact` | Contact + demo form |
| `/privacy`, `/terms` | Legal (demo summaries) |

Legacy WordPress-style paths redirect via `next.config.ts` (e.g. `/contact-us` → `/contact`).

---

## Deployment (Vercel) — approval required before public go-live

1. Create a **private** Vercel project from this `rle-website` directory (not the parent folder with HTTrack downloads).
2. Framework preset: **Next.js** (`vercel.json` already set).
3. Build command: `npm run build` · Output: Next default.
4. Prefer a **password-protected** or team-only preview URL for the executive demo.
5. Confirm `robots` remains noindex and the demo banner is visible.
6. **Do not** attach the `resourcele.com` domain or change live DNS without written approval.

Optional: set `NEXT_PUBLIC_SITE_URL` in Vercel if you need `metadataBase` to match the preview host (see `.env.example`). The demo runs without any env vars.

---

## QA checklist (verified for this build)

- Production build, ESLint, and `tsc --noEmit` pass
- Desktop / laptop / tablet / mobile layouts (1920 → 375)
- Sticky demo banner + header; mobile drawer with accordion
- Internal nav, footer, and service links resolve
- Contact form validation + demo success state (no outbound submit)
- Skip link, focus rings, `aria-*` on key controls
- Noindex metadata; no tracking integrations
- Horizontal overflow checked on homepage

---

## Known limitations

1. **Demo-only** — not a CMS; content is static TypeScript modules.
2. **Form** — validates and acknowledges locally; does not email or write to a backend.
3. **Showcase** — uses curated facility photography as atmosphere, not named client case studies.
4. **CO-OP videos** — posters only; embeds disabled to avoid third-party tracking in the demo.
5. **Legal pages** — condensed for presentation; confirm with counsel before production use.
6. **Parent folders** (`HLE Download/`, `extracted_content/`) are research artifacts and must **not** be committed or deployed with the app.

---

## Repository hygiene

- Keep the git root at `rle-website/` (or deploy only this folder).
- `.gitignore` excludes `.env*`, `.vercel`, `node_modules`, `.next`.
- Do not add API keys, Gravity Forms secrets, or the full HTTrack mirror.

---

## Brand & design reference

- Live brand: Resource Lighting & Energy (cyan / green logo marks)
- Visual inspiration: premium industrial engineering sites (cinematic hero, hairline grids, restrained accent)
- Tokens & component rules: `DESIGN_SYSTEM.md`
