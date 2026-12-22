# AEST — Small Business Starter v2 (Astro)

Independent static website variant for **AEST** based on [Small Business Starter v2](https://github.com/alancuenca/small-business-starter-v2) (MIT).

## Stack
- Astro 7 (static)
- Tailwind CSS v4
- Sveltia CMS (Git-based CMS at `/admin/`)
- pnpm

## Setup
```bash
pnpm install
pnpm dev      # http://localhost:4321
pnpm build    # static output -> dist/
pnpm preview
pnpm test     # Playwright (requires browsers installed)
```

## CMS (Sveltia CMS + Additions)
The CMS is served at `/admin/` and manages content in this GitHub repo.

### Auth / user management (Sveltia CMS Additions)
Configured for **Sveltia CMS Additions** (`auth_type: additions`) to support admin-managed username/password accounts (no GitHub account required for editors).

Setup (official): https://sveltiacms.app/en/docs/additions/setup

1. Deploy Sveltia CMS Additions Worker (Cloudflare) and set `ADMIN_SECRET` (keep private).
2. Turn on the Worker Production URL.
3. Set `backend.base_url` in `public/admin/config.yml` to the Additions Worker URL.
4. Open `/admin/` -> **Use Admin Secret** -> run setup wizard (creates first admin + GitHub App + installs on this repo).
5. In CMS Administration, add allowed domains (`aestuganda.com`, `www.aestuganda.com`, `localhost`) and create editor/viewer users.

Notes:
- Keep secrets in Cloudflare/GitHub only (never in repo/chat).
- The old Sveltia Authenticator worker/app and `tools/decap-oauth-worker/` are kept for rollback until Additions is verified.

## CMS-managed content
- `src/data/siteData.json` — business info, nav, products, reviews, about/team, footer
- `src/data/gallery.json` — gallery photos
- `src/data/videos.json` — YouTube videos
- `src/data/privacy.json`, `src/data/terms.json` — legal pages
- `src/content/blog/` — news/posts (Markdown)

## Key files
- `public/admin/config.yml` — Sveltia CMS config
- `src/config/brand.ts` — brand identity/fonts
- `src/styles/theme.css` — design tokens
- `src/config/images.ts` — image config/fallbacks
- `astro.config.mjs` — Astro config

## Deployment notes
- Public site is static (`output: static`), suitable for standard static web hosting (`dist/`).
- CMS content changes are committed to GitHub; the live site updates after your deploy/build process publishes the latest built `dist/` to your hosting web root.
- Contact page currently uses a Tally embed (Netlify Forms markup kept commented in code for reference).

## Migration note
Migrated from Decap CMS to Sveltia CMS. Decap OAuth worker files are retained temporarily in `tools/decap-oauth-worker/` until Sveltia auth is fully verified in production.
