# ToolTally: Site Architecture

**Niche:** Home improvement & construction calculators · **Market:** US first (imperial, with a metric toggle), then UK/AU and other languages
**Domain:** ToolTally.net selected, not yet purchased; use Cloudflare preview URLs until it is purchased and connected · **Revenue:** future Google AdSense
**Data:** Ahrefs Keywords Explorer + SERP Overview (US), pulled 2026-12-11 · Full page list: `sitemap.csv`

---

## 1. Site hierarchy

```
tooltally.net/
├── /concrete/                Concrete & Hardscape (hub)
│   ├── /concrete-calculator/           243K · KD 13
│   ├── /cubic-yard-calculator/          19K · KD 4
│   ├── /paver-calculator/              2.4K · KD 12
│   ├── /brick-calculator/              1.8K · KD 6
│   └── /retaining-wall-calculator/     1.4K · KD 9
├── /roofing/                 Roofing & Siding (hub)
│   ├── /roof-pitch-calculator/          11K · KD 6
│   ├── /rafter-calculator/             5.1K · KD 1
│   ├── /siding-calculator/             2.9K · KD 3
│   └── /shingle-calculator/            2.7K · KD 2
├── /carpentry/               Carpentry, Stairs & Decks (hub)
│   ├── /stair-calculator/               17K · KD 8
│   ├── /board-foot-calculator/          15K · KD 4
│   ├── /deck-calculator/               4.2K · KD 13
│   ├── /fence-calculator/              3.4K · KD 7
│   └── /lumber-calculator/             1.2K · KD 0
├── /interior/                Flooring & Walls (hub)
│   ├── /tile-calculator/               5.4K · KD 7
│   ├── /drywall-calculator/            4.5K · KD 12
│   ├── /wallpaper-calculator/          3.7K · KD 6
│   └── /flooring-calculator/           2.6K · KD 2
├── /landscaping/             Landscaping (hub)
│   ├── /gravel-calculator/              28K · KD 26
│   ├── /mulch-calculator/               19K · KD 14
│   ├── /topsoil-calculator/            3.1K · KD 2
│   └── /sod-calculator/                1.9K · KD 6
├── /guides/                  8 guides at launch (see §5)
├── /calculators/             A–Z index of every tool
└── /about/ /methodology/ /contact/ /privacy-policy/ /terms/ /disclaimer/
```

**Launch total:** 22 calculators + 5 hubs + 8 guides + home + guides hub + A–Z index + 6 trust/legal pages = **44 indexable pages**, plus `/404` (a noindex utility route), for **45 launch routes** in `sitemap.csv`.
**Phase 2:** 5 more calculators (pea gravel, roofing cost, concrete block, sonotube/footing, paint) and 7 guides.

> In the tree, the hub folders show which hub each tool belongs to. The real tool URLs sit at the root (see §2).

---

## 2. URL rules

| Rule | Decision | Why |
|---|---|---|
| **Tool URLs** | Flat, at the root: `/concrete-calculator/` | Short, keyword-exact slugs. A tool can move to another hub without a redirect. Max depth: 1. |
| **Hub URLs** | `/concrete/`, `/roofing/`, `/carpentry/`, `/interior/`, `/landscaping/` | One word per hub. They hold the topic grouping and the breadcrumbs. |
| **Guides** | `/guides/{question-slug}/` | Keeps informational content separate from tools. |
| **Format** | Lowercase, hyphenated, **trailing slash always**, no dates, no IDs, no stop-word stuffing | Consistency; no duplicates. |
| **Breadcrumbs** | Home › Concrete & Hardscape › Concrete Calculator | The hub appears in breadcrumbs even though the tool URL is flat. |
| **Units** | One URL per tool, with an imperial/metric toggle inside the tool. **No** `?unit=` URLs in the index. | Avoids duplicate pages. |
| **International (later)** | Subfolders: `/uk/`, `/au/`, `/fr/`, `/pt-br/`, with hreflang | Only create a localized page when the search and the units differ (e.g. UK "concrete calculator" in m³ with 25 kg bags; 14K · KD 0). |
| **Parameters** | Results shared via the `#` hash only, e.g. `#l=10&w=12&d=4` | Users can share results without creating crawlable duplicate URLs. |

---

## 3. Keyword map and cannibalization decisions

The rule: **one primary keyword per page**. Variants with the same parent topic or overlapping search results go on the **same page** as an H2 section or FAQ, not on a page of their own.

| Keyword | Decision | Evidence (Ahrefs, 2026-12-11) |
|---|---|---|
| concrete slab / bag / yards / volume / cost calculator | **Merge into `/concrete-calculator/`** (as tabs: Slab, Footing, Column, Bags, Cost) | Ahrefs parent topic for all of them = "concrete calculator" |
| how many bags of concrete do I need (4.4K) | **FAQ on `/concrete-calculator/`** | Parent topic = concrete calculator |
| cubic yard calculator (19K) | **Separate page** | Its own parent topic. The top results (CalculatorSoup cubic-yards page, elmwoodbark) don't overlap with the concrete calculator results. |
| rafter calculator vs roof pitch calculator | **Separate pages, cross-linked** | Only 1 shared URL in the top 10 (mycarpentry.com). Rafter results are rafter-length pages (roofsnap, vcalc). |
| shingle vs roofing calculator | **Separate pages.** Shingle = materials (launch); roofing = cost (phase 2) | Partial overlap: calculator.net ranks #1 for both, but the other results differ. Roofing has KD 28 and cost intent. |
| pea gravel vs gravel | **Separate page, phase 2** | Its own parent topic. 6 of the top 8 results are pea-gravel-specific pages (concalculator, omnicalculator/pea-gravel…) |
| how much mulch do I need (3.6K) | **Merge into `/mulch-calculator/`** as an H2 + FAQ | 4 of the top 10 URLs are the same (calculatorsoup, landscapecalculator, calculator.net, mulchcenter) |
| how to calculate board feet (3.1K) | **Merge into `/board-foot-calculator/`** ("How to calculate board feet" section) | Parent topic = board foot calculator |
| stair stringer / deck stair / stair tread | **Merge into `/stair-calculator/`** | Parent topic = stair calculator |
| deck board / deck material / deck cost | **Merge into `/deck-calculator/`** | Parent topic = deck calculator |
| fence cost / picket / post / wood fence | **Merge into `/fence-calculator/`** (picket count is part of the result) | Mostly parent topic = fence calculator. "fence picket calculator" has its own parent, so watch it, but it's 1.1K and covered by the tool. |
| concrete cost per yard (7.1K + 4.4K) | **Guide**, not the calculator | Its own parent topic ("how much is concrete per yard"), informational intent |

---

## 4. Navigation

**Header** (desktop, 6 items + search):
`Logo | Concrete | Roofing | Carpentry | Interior | Landscaping | Guides | 🔍 Search calculators`

- Each menu item opens a mega-menu listing that hub's tools.
- **Mobile:** a hamburger menu with the search field at the top, then hubs ordered by traffic (Concrete, Landscaping, Carpentry, Roofing, Interior), then Guides.
- No sign-up or CTA button. The goal is page views, so the main "action" is always the **next calculator**.

**Footer** (4 columns):

| Popular calculators | Hubs | Guides | Company |
|---|---|---|---|
| Concrete, Gravel, Mulch, Stair, Board Foot, Cubic Yard, Roof Pitch | 5 hubs + All Calculators A–Z | Top 5 guides | About · Methodology · Contact · Privacy · Terms · Disclaimer · Cookie settings |

---

## 5. Guides (launch)

| Guide URL | Primary keyword (vol · KD) | Links to |
|---|---|---|
| /guides/how-to-build-a-deck/ | how to build a deck (11K · 0) | deck, stair, board foot, concrete |
| /guides/concrete-cost-per-yard/ | how much is a yard of concrete (7.1K · 1) + per yard (4.4K) | concrete, cubic yard |
| /guides/privacy-fence-cost-per-foot/ | 6-foot privacy fence cost per foot (6.7K · 3) | fence, lumber |
| /guides/how-thick-is-drywall/ | how thick is drywall (4.1K · 4) | drywall |
| /guides/how-long-does-concrete-take-to-dry/ | (4.1K · 1) | concrete |
| /guides/how-to-lay-sod/ | how to lay sod (4.0K · 1) | sod, topsoil |
| /guides/how-many-stairs-in-a-flight/ | (3.0K · 0) | stair |
| /guides/how-to-pour-a-concrete-slab/ | (2.8K · 2) | concrete, cubic yard |

**Phase 2 guides:** how to install vinyl plank flooring (8.0K), laminate flooring (6.8K), how to tile a shower (3.5K), how to build a fence (3.4K), how to build a retaining wall (3.2K), how to hang drywall (2.9K), what is topsoil (2.8K).

> Guides are more exposed to AI Overviews than calculators. They're there for topical authority and internal links into the tools, and to give AdSense enough content to approve the site. Calculators remain the traffic engine.

---

## 6. Internal linking rules

1. **Hub → tools:** every hub links to all of its calculators and its guides with a card grid. Anchor = calculator name.
2. **Tool → hub:** via breadcrumbs, plus one in-text link.
3. **Tool → related tools:** a **"Next step in your project"** box with 3–4 links, in the order a real project happens:
   - **Deck project:** deck → stair → board foot → concrete (footings)
   - **Patio project:** paver → gravel (base) → retaining wall → concrete
   - **Garden project:** topsoil → sod → mulch → cubic yard
   - **Roof project:** roof pitch → rafter → shingle → siding
   - **Room renovation:** drywall → tile / flooring → wallpaper
4. **Tool → guide:** 1–2 contextual links in the explanation section, e.g. a link to "how long concrete takes to dry" from the concrete calculator's curing section.
5. **Guide → tools:** at least 2 links per guide, including a **prominent calculator box** near the top ("Calculate how much you need →").
6. **Minimum inbound links:** every launch tool and guide has **≥ 3 contextual inbound links**, checked in `sitemap.csv` (`links_in_count`), not counting nav or footer.
7. **Anchor text:** descriptive and varied (e.g. "concrete calculator", "work out how many bags you need", "cubic yards"). No exact-match anchor repeated across the whole site.
8. **No orphans:** the `/calculators/` A–Z index links to every tool. The XML sitemap lists every indexable page and excludes the `/404` utility route.

---

## 7. User journey (built for page views, not sales)

```
Google search ("stair calculator")
   → Tool page: inputs above the fold → instant result + diagram
   → Ad slot BELOW the result (never above the inputs, to avoid CLS)
   → "Next step in your project" (deck calculator, board foot…)
   → Explanation, formula, worked example, FAQ
   → Related guide
```

**KPIs:** pages per session, return visits (bookmarking), CTR from Search Console per tool, AdSense RPM per page.
**Bookmark / share:** a "Copy link to these results" button using the hash URL, plus "Print material list".

---

## 8. Page templates

| Template | Required sections |
|---|---|
| **Calculator** | H1 + one-line answer · tool (unit toggle, 3+ inputs, waste %) · result with material list, bag/box count, optional cost · diagram · ad · "Next step" box · How it works (formula) · Worked example · Tips/mistakes · FAQ (3–6) · Sources & last updated · Related guides |
| **Hub** | H1 · short intro · tool cards grid · project bundles · guides list · FAQ |
| **Guide** | H1 · short answer box (40–60 words) · calculator CTA box · steps/sections · table · FAQ · author/reviewer + date |
| **Trust** | About (who builds and checks the tools) · Methodology (every formula and its source: manufacturer bag yields, ACI, IRC stair rules) · Contact |

---

## 9. Schema plan

| Page type | JSON-LD |
|---|---|
| Home | `WebSite` (with SearchAction) + `Organization` |
| Hub, Guides hub, A–Z | `CollectionPage` + `ItemList` + `BreadcrumbList` |
| Calculator | `WebApplication` (applicationCategory: UtilitiesApplication, isAccessibleForFree, offers price 0) + `FAQPage` + `BreadcrumbList` |
| Guide | `Article` (author, dateModified) + `BreadcrumbList` (+ `FAQPage` when visible FAQs exist) |
| About / Contact | `AboutPage` / `ContactPage` + `Organization` |

> FAQ rich results now show for few sites, but the markup still helps search engines and AI systems understand the page. Only mark up FAQs that are visible on the page.

---

## 10. Adding new pages without duplication

- **Data-driven:** each calculator is defined in one config file (inputs, formulas, units, bag/box sizes, related tools, FAQs). New tools reuse the same template.
- **Before adding a page:** check the Ahrefs parent topic and the top-10 overlap. If ≥ 3 URLs overlap with an existing tool, add a section to that tool instead.
- **Cost variants** (e.g. "concrete driveway cost calculator") go first as a **cost tab** in the existing tool. Give one its own page only if its SERP is clearly different.
- **Localized pages:** only when the units, product sizes and search results differ. Never machine-translated copies.
- **Every new tool** must get ≥ 3 inbound links (its hub, 2 related tools) on the day it's published.

---

## 11. Brand, domain, stack, and deployment

- **Brand:** ToolTally. Use this name consistently in the page title, header, footer, metadata, and About page.
- **Planned domain:** ToolTally.net is selected but has not been purchased. Until it is purchased and connected, use the Cloudflare preview URL for review. Do not set production canonical URLs or publish an XML sitemap pointing to an unowned domain.
- **Framework:** Astro with static generation and TypeScript for calculator logic.
- **Code source:** GitHub repository `Mrshoaib011/CalculatorSite`. The current setup branch is `setup/tooltally-astro-cloudflare`; inspect the live repository state before making changes.
- **Hosting:** the repository's existing Wrangler configuration deploys Astro static assets through Cloudflare Workers. Keep that configuration. Do not switch to Cloudflare Pages unless the repository has since been intentionally migrated.
- **Preview workflow:** GitHub branch → Cloudflare Workers Builds → preview URL. Keep the default branch as production and use the setup branch for previews. Do not merge or deploy to production as part of the initial build.
- **Cost:** use free/open-source dependencies and the existing Cloudflare free hosting path. Do not add a paid service, database, account requirement, or backend unless a calculator demonstrably needs one.
- **Launch scope:** implement the 22 calculator rows, five hubs, eight launch guides, home, A–Z index, and the six trust/legal pages marked `launch` in `sitemap.csv`. Keep rows marked `phase 2` out of the launch navigation, generated pages, and XML sitemap.

## 12. User interface and calculator experience

- Create a polished, practical home-improvement utility brand. Use a calm neutral surface, high-contrast dark text, and a restrained construction-orange accent. Define reusable color, spacing, typography, border, and shadow tokens. Avoid a generic admin-dashboard look, excessive gradients, and decorative animation.
- Make the site mobile-first and responsive. On the home page, show a clear search field, five hub cards, and popular calculators. Search should help visitors find tools by name and common task.
- Keep each calculator's inputs easy to scan and grouped by purpose. Use explicit labels, unit selectors, examples, and inline validation. Do not rely on placeholders as labels or browser alert dialogs for errors.
- Support imperial and metric units inside the same calculator URL. Convert values consistently when users switch units. Provide clear, reset, and copy/share controls where appropriate.
- Show the result close to the inputs and label every quantity and unit. Where relevant, report material quantities, waste allowance, and optional estimated cost separately. Explain assumptions and rounding.
- Add a simple, accessible diagram when it clarifies dimensions or layout. Use lightweight inline SVG and provide a text equivalent; do not add large decorative images that slow calculator pages.
- Keep all formulas deterministic and in client-side code. Put each calculator's calculation logic in a small, named function separate from UI rendering. Document formula sources, material-yield assumptions, and safety/code limitations on the page.
- Keep the primary calculator usable without sign-up, cookies, or a backend. Store inputs locally only when it helps the user; do not transmit measurements to a server.
- Follow accessible keyboard navigation, visible focus, semantic headings, sufficient contrast, reduced-motion preferences, and WCAG AA color contrast.
- Reserve any future ad space below the result and prevent layout shifts. Do not place ads above calculator inputs or result content, and do not add ad scripts before the site is approved for them.

## 13. SEO and launch guardrails

- Build only the paths and page types listed as `launch` in `sitemap.csv`. The CSV is the source of truth for URLs, titles, primary keywords, phases, and internal-link targets.
- Keep tool URLs flat at the root and preserve the trailing-slash convention. Hubs, guides, breadcrumbs, related-tool links, and the A–Z index must use the paths in the CSV.
- Add unique title and description metadata, canonical handling, breadcrumbs, and only the structured data specified in §9. Structured data must match content visible on the page; do not invent ratings, reviews, authors, or credentials.
- Do not publish thin placeholder pages. Each calculator needs a working tool, formula explanation, worked example, useful FAQs, sources/assumptions, and links to related tools and guides as defined by the architecture.
- Preview URLs are for review, not production canonicals. Keep the preview noindex. Add the production canonical host and production XML sitemap only after ToolTally.net is purchased, connected, and explicitly configured.
- Keep `/404` available as a useful error page, but mark it noindex and exclude it from the XML sitemap.
- Preserve existing working Astro, Wrangler, Git, and Cloudflare configuration unless a concrete incompatibility requires a change. Explain any required change before applying it.

## 14. Content admin and publishing

- The public build remains statically generated by Astro. Editable copy is stored in repository-backed JSON under content/: site.json, calculators.json, guides.json, blog.json, and drafts.json.
- Calculator formulas remain named client-side functions in src/lib/calculators.ts. The editor can change labels, help text, formula explanations, assumptions, FAQs, sources, and related links, but it cannot execute code or change the calculation function.
- /blog/ and /blog/{slug}/ are separate editorial routes. Blog records require a slug, title, excerpt, Markdown body, category, status, and a useful related tool or guide before publication. No empty Blog hub is linked publicly or included in the sitemap.
- /admin/ is a mobile-friendly editorial interface. /api/admin/* is a Worker route, not a public Astro endpoint. Both are protected by Cloudflare Access plus server-side verification of the Access JWT, allowed email, request origin, content schema, and non-production branch.
- GitHub is the source of truth for public content. The Worker uses a repository-scoped GitHub App with Contents read/write permission and keeps the private key in Cloudflare Worker Secrets. It refuses main as the content branch.
- Draft saves write to content/drafts.json. Preview-published saves write only to CONTENT_BRANCH; publishing to production requires a reviewed pull request to main.
- Markdown is escaped and rendered through the small safe renderer in src/lib/markdown.ts; scripts, event-handler attributes, JavaScript URLs, and arbitrary HTML are not allowed.
- PUBLIC_SITE_URL remains empty until ToolTally.net is purchased and connected. Preview pages are noindex, preview robots disallow crawling, and the sitemap endpoint emits no URLs until a production origin is configured. /404 remains noindex and is excluded.
- docs/admin-setup.md is the exact manual setup guide for Access, the repository-scoped GitHub App, Worker variables, secrets, and the preview-to-PR workflow.
