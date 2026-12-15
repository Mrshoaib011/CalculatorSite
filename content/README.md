# ToolTally content files

These JSON files are the repository-backed editorial layer for the public Astro build.

- site.json stores editable navigation, homepage, footer, and SEO defaults.
- calculators.json stores safe text overrides keyed by calculator slug. Formula functions remain in src/lib/calculators.ts.
- guides.json stores guide title, answer, section, FAQ, source, and related-tool overrides keyed by guide slug.
- blog.json stores Blog records. Only records with status: "published" are public and indexable.
- drafts.json stores non-public draft records.

The files are schema-shaped JSON, not executable content. Long-form body fields accept Markdown, which is sanitized before rendering in the admin preview. The admin Worker may write only these allow-listed paths on the configured non-production content branch.

The public site keeps its formulas and launch copy in `src/data/`. The admin editor loads those effective public defaults first, then layers any saved JSON overrides on top. Empty override files therefore do not produce blank editor fields; they mean “use the current public default until an editor saves an override.”
