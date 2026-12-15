# ToolTally admin setup

The public site remains static and public. The /admin/ page and /api/admin/* endpoints are protected by the Worker and intentionally fail closed until the following setup is complete.

## 1. Cloudflare Access

Create one Access application for the preview Worker host covering:

- /admin/*
- /api/admin/*

Use an Allow policy for the one explicit admin email only. Do not use a broad email-domain rule. The Access JWT must be sent to the Worker as Cf-Access-Jwt-Assertion.

Set these Worker variables:

- ADMIN_EMAIL: the exact allowed email address.
- ADMIN_ORIGIN: the exact preview origin, for example https://setup-tooltally-astro-cloudflare-tooltally.dasgeer786.workers.dev.
- CF_ACCESS_TEAM_DOMAIN: the Access team URL, such as https://your-team.cloudflareaccess.com.
- CF_ACCESS_AUD: the Access application audience tag.

The Worker validates the issuer, audience, expiry, signature, email claim, and request origin on every admin request.

## 2. Repository-scoped GitHub App

Create or use a GitHub App installed only on Mrshoaib011/CalculatorSite. Grant the minimum repository permission needed for this workflow:

- Contents: Read and write

Pull request permission is optional if PR creation is added later. The admin Worker currently writes only the configured preview content branch; publishing to main remains a deliberate GitHub pull-request step.

Set these Worker variables:

- GITHUB_REPOSITORY=Mrshoaib011/CalculatorSite
- GITHUB_APP_ID
- GITHUB_INSTALLATION_ID
- GITHUB_APP_PRIVATE_KEY
- GITHUB_API_URL=https://api.github.com
- CONTENT_BRANCH=setup/tooltally-astro-cloudflare

Store the private key with Cloudflare Worker Secrets. Never put it in browser JavaScript, local storage, Git, a public environment variable, content JSON, or logs.

Example dashboard or CLI secret names:

    wrangler secret put GITHUB_APP_PRIVATE_KEY
    wrangler secret put GITHUB_APP_ID
    wrangler secret put GITHUB_INSTALLATION_ID

The commands are instructions only and are not run as part of this repository change.

## 3. Publishing workflow

1. Open the admin panel on the preview URL after Access and Worker variables are configured.
2. Save a draft to content/drafts.json, or save preview-published content to the non-production branch.
3. Let Cloudflare Workers Builds create the preview.
4. Review the preview URL and the content diff.
5. Open a pull request from setup/tooltally-astro-cloudflare to main when ready.

The Worker refuses main as CONTENT_BRANCH. It does not run Wrangler deploy and it does not silently push production.

## 4. SEO and domain guardrails

Leave PUBLIC_SITE_URL empty until ToolTally.net is purchased and connected. Preview pages remain noindex, robots.txt disallows crawling, and the production sitemap returns no URLs until a non-preview origin is configured.

The Blog hub is intentionally noindex and hidden from navigation while content/blog.json has no published articles. A Blog article becomes indexable only after it has a title, excerpt, body, status published, and a real related content/source record where needed.
