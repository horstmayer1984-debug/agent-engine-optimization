# Drafts

Unpublished articles. Hugo and the validators ignore this folder.

`dach-ecommerce-ai-readiness-benchmark`: data comes from
`dach-brand-intelligence/benchmark/benchmark_data.json`. Do not take the tracking values from that file: the rules
skipped googletagmanager.com when a consent banner was detected, so they are too low. Before publishing:

1. Move the files to `content/docs/` and remove `draft: true`.
2. Add the six missing translations (es, pt, ja, ru, zh, pl), translated from English.
3. Update `llms.txt` and the agent manifest, then run both validators.

Drafts from 2027-01-01, based on the Search Console export of 2026-12-13 (queries with purchase intent):

- `aeo-agency`: new page for "aeo agency" and "aeo agentur". Shops stay with `aeo-agencies-ecommerce`.
- `audit-rewrite`: replaces the text of `content/docs/audit.md`, same URL. A second audit page would compete with it.
  The old page promises delivery times and reports that nobody can order, because the site has no contact.
- `aeo-checker`: new page for "aeo checker", "aeo checking tool" and "aeo test". Links to the self-assessment.
- `confirm-widget/`: double opt-in page, see its README.

Before publishing, follow the three steps above for each page and check the external links.

Publish `aeo-agency` before or together with `audit-rewrite`, because the audit page links to it. The layouts contain no
`noindex` support yet, so the confirmation page must not go live before that is added.
