# AEST — Small Business Starter v2 (Astro)

Independent static website variant for **AEST** based on [Small Business Starter v2](https://github.com/alancuenca/small-business-starter-v2) (MIT).

## Stack
- Astro 7 (static)
- Tailwind CSS v4
- Decap CMS (local visual editing workflow)
- pnpm

## Setup
```bash
pnpm install
pnpm dev      # http://localhost:4321
pnpm build    # static output -> dist/
pnpm preview
pnpm test     # Playwright (requires browsers installed)
```

## CMS (local)
```bash
pnpm cms      # terminal 1 (decap-server)
pnpm dev      # terminal 2
```
Open `http://localhost:4321/admin/`.  
CMS edits `src/data/siteData.json`, `src/data/privacy.json`, `src/data/terms.json`, and blog posts in `src/content/blog/`.

## Key files
- `src/config/brand.ts` — brand identity/fonts
- `src/styles/theme.css` — design tokens
- `src/data/siteData.json` — business/content (single source of truth)
- `src/config/images.ts` — image config
- `public/admin/config.yml` — Decap CMS config

## Notes
- Public site is static (`output: static`), no server/DB/Frappe.
- Contact form retains template's Netlify Forms markup; submission depends on Netlify hosting (documented limitation).
- Business details are placeholders/TBD (no fabricated real business info).
- Playwright browsers may need: `pnpm exec playwright install chromium`.
