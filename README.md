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

## CMS (Sveltia CMS)
The CMS is served at `/admin/` and manages content in this GitHub repo.

### Local editing
```bash
pnpm dev
```
Open `http://localhost:4321/admin/`.

Sveltia CMS uses its own local workflow (no `decap-server` proxy). For GitHub-backed editing, sign in with a GitHub account/token as configured in Sveltia CMS.

### Production auth (Sveltia CMS Authenticator)
This project is configured to use **Sveltia CMS Authenticator** (Cloudflare Worker + GitHub App) for GitHub backend auth.

1. Register a GitHub App and deploy the authenticator:
   - https://github.com/sveltia/sveltia-cms-auth
2. Set Worker environment variables:
   - `GITHUB_CLIENT_ID`
   - `GITHUB_CLIENT_SECRET` (secret)
   - `ALLOWED_DOMAINS` = `aestuganda.com,www.aestuganda.com,localhost,cms.netlify.com`
3. Install the GitHub App on this repo (`billyekolu/aest-small-business-starter-v2`) with permissions:
   - Contents: Read & write
   - Metadata: Read
   - Pull requests: Read & write
4. Update `public/admin/config.yml` `backend.base_url` with your Worker URL.

The previous Decap OAuth worker is kept in `tools/decap-oauth-worker/` for reference/rollback during migration.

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
- Public site is static (`output: static`), suitable for cPanel hosting (`dist/`).
- CMS content changes are committed to GitHub; the live site updates after your deploy/build process publishes the latest built `dist/` to cPanel.
- Contact page currently uses a Tally embed (Netlify Forms markup kept commented in code for reference).

## Migration note
Migrated from Decap CMS to Sveltia CMS. Decap OAuth worker files are retained temporarily in `tools/decap-oauth-worker/` until Sveltia auth is fully verified in production.
