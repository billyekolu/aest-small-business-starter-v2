# Decap CMS GitHub OAuth Worker (Cloudflare)

This Worker provides the OAuth proxy required by Decap CMS `backend: github` when hosting the site on cPanel.

## 1) Create GitHub OAuth App
GitHub → Settings → Developer settings → OAuth Apps → New OAuth App

- **Application name:** AEST CMS
- **Homepage URL:** `https://aestuganda.com`
- **Authorization callback URL:** `https://<your-worker-subdomain>.workers.dev/callback`

Save the **Client ID** and **Client Secret**.

## 2) Deploy Worker (Cloudflare)
From this folder:

```bash
npm create cloudflare@latest # optional, or use wrangler directly
npx wrangler deploy
npx wrangler secret put GITHUB_CLIENT_ID
npx wrangler secret put GITHUB_CLIENT_SECRET
```

`wrangler.toml` already sets allowed origins to:
- `https://aestuganda.com`
- `http://localhost:4321`

## 3) Update CMS config
In `public/admin/config.yml`, set:

```yml
backend:
  name: github
  repo: billyekolu/aest-small-business-starter-v2
  branch: main
  base_url: https://<your-worker-subdomain>.workers.dev
  auth_endpoint: auth
```

## 4) How publishing works
- CMS login uses GitHub OAuth via this Worker.
- CMS saves content by committing to GitHub.
- Your cPanel-hosted site updates after your deploy/build process pulls the latest GitHub commit and publishes the built `dist/`.
