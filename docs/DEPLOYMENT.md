# Deployment

The portfolio is a static site: `npm run build` produces `dist/`, which any static host can serve. No server, database or environment secrets are needed.

**Nothing has been deployed.** Publishing is your decision and your action.

## Before deploying

```powershell
npm install
npm run check        # typecheck + lint + tests + build, all must pass
```

Choose your final URL and pass it as `SITE_URL`. That emits the canonical link, absolute Open Graph URLs, `sitemap.xml` and a `Sitemap:` line in `robots.txt`. Without it, those are omitted rather than pointing at a placeholder.

## Option A — Vercel

1. Push the project to your own GitHub repository (see README → "Publishing to GitHub").
2. On vercel.com → *Add New Project* → import the repository.
3. Framework preset: **Vite**. Build command: `npm run build`. Output directory: `dist`.
4. *Environment Variables* → add `SITE_URL` = your production URL, e.g. `https://girish-portfolio.vercel.app`.
5. Deploy. Redeploy after changing `SITE_URL`.

## Option B — Netlify (new site)

Create a **new** Netlify site for this project. Don't reuse the old portfolio site.

1. *Add new site* → *Import an existing project* → choose the repository.
2. Build command `npm run build`, publish directory `dist`.
3. *Site configuration → Environment variables* → `SITE_URL`.

## Option C — GitHub Pages

All asset paths are absolute (`/images/...`). Pages only works at a domain root: a `<user>.github.io` repository or a custom domain. Project pages served from `/<repo>/` would need a Vite `base` change, which this project does not include.

## After deploying — checklist

- [ ] Open the site on desktop and phone; the hero portrait loads.
- [ ] GitHub, LinkedIn and Instagram links open the correct profiles in a new tab.
- [ ] `https://<your-domain>/robots.txt` and `/sitemap.xml` exist (if `SITE_URL` was set).
- [ ] Share the URL in a LinkedIn post preview to confirm the Open Graph image.
- [ ] Add the site URL to your GitHub profile and LinkedIn "Contact info".

## Caching

Files in `dist/assets/` have content hashes and can be cached long-term (`Cache-Control: public, max-age=31536000, immutable`). Vercel and Netlify do this automatically. `index.html` should not be cached long-term.
