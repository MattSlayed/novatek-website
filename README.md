# NOVATEK Website

Marketing site for **NOVATEK LLC** - a South African AI and operations-intelligence implementation company. Built with Vite, React, TypeScript, Tailwind CSS, and Framer Motion. Deploys to Cloudflare Workers (static assets) via GitHub.

## Stack

| Layer | Tool |
|---|---|
| Build | Vite 5 + SWC |
| UI | React 18 + TypeScript 5 |
| Routing | react-router-dom 6 |
| Styling | Tailwind CSS 3 (brand tokens in `tailwind.config.ts`) |
| Motion | Framer Motion 11 |
| Icons | lucide-react |
| Hosting | Cloudflare Workers static assets (static SPA), plus one Worker route for the contact form |

## Local development

> [!IMPORTANT]
> **OneDrive note** - if this folder lives inside OneDrive, exclude `node_modules/` from sync. OneDrive's file-locking can corrupt large dependency trees. Either move the project outside OneDrive, or right-click `node_modules` after install → "Free up space" / "Always keep on this device" → unselect, and turn off sync for that folder.

```bash
# 1. Install dependencies (first time only)
npm install

# 2. Start the dev server
npm run dev               # → http://localhost:5173

# 3. Production build (also typechecks)
npm run build

# 4. Preview the production build
npm run preview           # → http://localhost:4173

# 5. Typecheck only
npm run typecheck
```

## Project layout

```
novatek-website/
├── public/                    # Static assets served as-is
│   ├── favicon.svg            # Brand favicon (gradient N-mark)
│   ├── og-image.png           # Social card, home
│   ├── og-novaflow.png        # Social card, /novaflow
│   ├── _headers               # Security + cache headers
│   ├── robots.txt
│   └── sitemap.xml
├── worker/                    # Cloudflare Worker: /api/enquiry (contact form)
│   ├── index.ts               # Routes /api/*; everything else is static assets
│   └── enquiry.ts             # Validation, Turnstile check, email to info@
├── src/
│   ├── components/            # Layout shell + reusable UI
│   │   ├── Logo.tsx
│   │   ├── Nav.tsx
│   │   ├── Footer.tsx
│   │   └── ui/                # Primitives (Button, Stat, Section, ...)
│   ├── sections/              # Home page composition blocks
│   │   ├── Hero.tsx
│   │   ├── About.tsx
│   │   ├── Services.tsx
│   │   ├── Integrations.tsx
│   │   ├── Platforms.tsx      # All five products, with maturity labels
│   │   ├── BusinessBrain.tsx
│   │   ├── Novaflow.tsx       # Flow-assets division band
│   │   ├── CaseStudies.tsx
│   │   ├── Team.tsx
│   │   ├── Compliance.tsx
│   │   ├── Faq.tsx            # Mirrored into the FAQPage JSON-LD
│   │   ├── CtaStrip.tsx
│   │   ├── Contact.tsx
│   │   ├── Marquee.tsx
│   │   └── visuals/
│   │       ├── BusinessBrainOrbit.tsx
│   │       └── NovaflowWaves.tsx
│   ├── pages/
│   │   ├── Home.tsx           # Single-page scroll narrative
│   │   ├── BusinessBrainPage.tsx  # /businessbrain deep-dive
│   │   └── NovaflowPage.tsx   # /novaflow deep-dive
│   ├── data/
│   │   └── site.ts            # Single source of truth for site copy
│   ├── lib/
│   │   ├── motion.ts          # Easing curves + reusable variants
│   │   └── utils.ts           # cn() helper, scroll utilities
│   ├── App.tsx                # Router shell
│   ├── main.tsx               # Entry point
│   └── index.css              # Tailwind + base + components layers
├── tailwind.config.ts         # Brand palette (navy/cobalt/charcoal/slate ramps)
├── vite.config.ts
├── tsconfig.json + .app/.node
└── package.json
```

## Editing content

All site copy, stats, services, case studies, and capabilities live in **`src/data/site.ts`**. Edit there - not in section components. Copy is validated against **NOVATEK Business Plan v3.0** (27 July 2026) and the BusinessBrain Feasibility Review v1.4 (NVT-BB-CFR-001).

Three conventions that are easy to break:

- **Section numbering is derived, not written.** The `01 /` ... `11 /` eyebrows come from the `homeSections` manifest in `site.ts` via `eyebrowFor(id)`. To add or reorder a section, edit the manifest - never hard-code a number.
- **The FAQ exists twice and must match.** `faqs[]` in `site.ts` renders the visible accordion, and the same six answers are mirrored into the `FAQPage` JSON-LD in `index.html`. Google requires FAQ markup to reflect visible content, and the accordion keeps answers in the DOM when collapsed for exactly that reason. Change one, change the other.
- **Service copy exists twice too.** `services[]` and the JSON-LD `hasOfferCatalog` in `index.html` must stay in lockstep.

Claims that must not appear on this site: the funding requirement and its tiers, any figure from the plan's sections 8.3 or 8.4, the anchor retainer value, gross margin, SaaS unit economics, NOVAFLOW's divisional cash ceiling or kill criteria, and the anchor client's name. Those are funder-only or awaiting consent.

## Brand discipline

- **Colors:** `tailwind.config.ts` mirrors `brand.css`. Never use `#000` - use `navy.500` or `charcoal`. Cobalt is an accent, not a fill.
- **Logo:** `<Logo />` renders the SVG N-mark + wordmark with `gradient | navy | cobalt | white` variants.
- **Motion:** Restrained - tween + `ease.out` only. No springs. See `src/lib/motion.ts`.
- **Punctuation:** No em-dashes anywhere in copy or comments. Use a hyphen, or restructure. En-dashes inside numeric ranges (`15-20 hours`) are fine.
- **Accessibility:** WCAG 2.1 AA. Don't remove focus rings; respect `prefers-reduced-motion`.

## Deploying to Cloudflare Workers

Deployment is driven by `wrangler.jsonc`, which declares this as an **assets-only Worker**: there is no `main` entry point, so Cloudflare serves `./dist` directly.

`not_found_handling: "single-page-application"` makes any unmatched path serve `index.html` with a `200`, so React Router can take over. This replaces the Pages-era `/* /index.html 200` rule that used to live in `public/_redirects`.

`public/_headers` ships security + cache defaults; Vite copies it into `dist/`, where Workers reads it.

### One-time setup

1. Push this repo to GitHub (see *Git setup* below).
2. In the Cloudflare dashboard → **Workers & Pages** → **Create** → **Workers** → **Connect to Git**.
3. Select the `novatek-website` repository.
4. **Build settings:**
   - **Build command:** `npm run build`
   - **Deploy command:** `npx wrangler deploy` (production branch) / `npx wrangler versions upload` (preview branches)
   - **Root directory:** `/` (default)

The `name` field in `wrangler.jsonc` must match the Worker in your dashboard, or uploads will target the wrong Worker.

### Contact form (one-time setup)

The query form on the contact section posts to `/api/enquiry`, handled by `worker/index.ts` and `worker/enquiry.ts`. The Worker runs only for `/api/*` (`run_worker_first` in `wrangler.jsonc`); every other path is still served straight from `./dist`. The form is hidden until a Turnstile site key is set at build time, so the site works as before until these steps are done.

1. **Turnstile.** In the Cloudflare dashboard, create a Turnstile widget for `novatekllc.co.za` and `www.novatekllc.co.za`.
   - Set the **site key** as a build variable named `VITE_TURNSTILE_SITE_KEY` (Worker > Settings > Build > Variables).
   - Set the **secret key** as a Worker secret: `npx wrangler secret put TURNSTILE_SECRET_KEY`.
2. **Email sending.** Onboard `novatekllc.co.za` to Cloudflare Email Service for sending, so `website@novatekllc.co.za` (`ENQUIRY_FROM_ADDRESS` in `wrangler.jsonc`) can send. Verify `info@novatekllc.co.za` as a destination address. The `send_email` binding is locked to that one address.
   - **Check before changing DNS:** our mail is on Google Workspace. Do not replace the domain's existing MX records; onboarding for sending should only need the SPF/DKIM records Cloudflare shows. Confirm nothing in the dashboard proposes to change MX.
3. **Test.** Send a query from a phone and from a desktop browser, and confirm it lands in info@ (not spam) with the visitor's address as Reply-To.

Local testing: copy `.env.example` to `.env.local` and `.dev.vars.example` to `.dev.vars` (both use Cloudflare's always-pass test keys), then `npm run build && npx wrangler dev`.

If something is not configured, `/api/enquiry` answers 503 and the form shows the email address and phone number instead, so a query is never silently lost.

### Validating deploy config locally

```bash
npx wrangler deploy --dry-run    # validates wrangler.jsonc + resolves ./dist, uploads nothing
```

### Custom domain

In the Worker → **Settings** → **Domains & Routes** → add `novatekllc.co.za`. Cloudflare handles DNS automatically if your domain is on Cloudflare; otherwise add the CNAME they show you.

## Git setup

The first commit is created locally without pushing. To publish:

```bash
# Option A - with the GitHub CLI
gh auth login                                     # if you haven't already
gh repo create novatek-website --public --source . --remote origin --push

# Option B - manually
# 1) Create an empty repo at https://github.com/new (DON'T initialize with README)
# 2) Then:
git remote add origin git@github.com:YOUR_USERNAME/novatek-website.git
git branch -M main
git push -u origin main
```

## Lineage

This site supersedes the prior pure-HTML/CSS/JS draft (v1.2) and the print-first company-profile + 8-poster suite that lived under `Company Profile and Posters/`. Those artefacts remain in the parent folder as historical reference. The brand tokens and content data carry forward; the framework choice (React + Framer Motion) does not.

---

© NOVATEK LLC (Pty) Ltd. B-BBEE Level 1 · POPIA compliant · Data stored in South Africa.
