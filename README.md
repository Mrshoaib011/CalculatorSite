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
