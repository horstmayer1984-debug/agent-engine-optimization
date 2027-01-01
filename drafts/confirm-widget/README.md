# Confirmation widget (draft, not live)

`aeo_confirm_widget.html` is an unchanged copy from `hygiene-aeo-checker/out/hugo_embed/`. It confirms an email address
after a click (POST). Loading the page alone confirms nothing, so mail scanners cannot trigger it.

Do not publish before all points are settled:

1. `https://api.agent-engine-optimization.com` runs and answers `/api/v1/lead-confirm`. This was not tested.
2. The privacy page names the data, purpose, retention period, mail provider and API host, and there is a legal notice.
   The site currently says it offers no personal contact.
3. The target path exists. The mail links to `/check/confirm/` and `/de/check/bestaetigen/`. Hugo builds only `/docs/...` for
   content, so the page needs its own `url` in the front matter.
4. The page is `noindex`, missing from sitemap and `llms.txt`, and sends `Referrer-Policy: no-referrer`, because the
   confirmation token is part of the address.
5. Move the HTML to `layouts/shortcodes/aeo-confirm.html` and check that `noindex` is supported by the layout.
