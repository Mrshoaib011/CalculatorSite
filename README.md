# ToolTally

Minimal Astro site prepared for Cloudflare Workers Static Assets.

## Commands

```sh
npm install
npm run dev
npm run build
npm run cf:deploy
```

The production build is written to `dist/`, which Wrangler serves through the
Workers Static Assets configuration in `wrangler.jsonc`. `workers_dev` and
`preview_urls` remain enabled for the temporary `workers.dev` preview address.

`PUBLIC_SITE_URL` is intentionally unset. Set it only when an approved public
origin is available; no `ToolTally.net` canonical URL is configured.

## Content admin

The public site is still statically generated. Editorial overrides live in
content/, with calculator logic remaining in src/lib/calculators.ts.

- /admin/ is a mobile-friendly editor for site copy, hubs, calculators,
  guides, Blog articles, SEO fields, drafts, and preview-published records.
- The Worker protects /admin/* and /api/admin/* with Cloudflare Access and
  server-side JWT checks.
- GitHub is the content source of truth. The Worker can write only the
  configured non-production branch through a repository-scoped GitHub App.
- Drafts remain in content/drafts.json; preview-published changes still need
  a pull request before main.

Complete the manual setup in docs/admin-setup.md. Until the Access and
GitHub App variables are configured, the admin route is intentionally
fail-closed.
