# Confirmation widget (draft, not live)

`aeo_confirm_widget.html` is a copy from `hygiene-aeo-checker/out/hugo_embed/` with one change: the wording "1-Seiten" / "1-page" was removed.
A fresh copy brings the old wording back. It confirms an email address
after a click (POST). Loading the page alone confirms nothing, so mail scanners cannot trigger it.

Do not publish before all points are settled:

1. `https://api.agent-engine-optimization.com` runs and answers `/api/v1/lead-confirm`. This was not tested.
2. The privacy page names the data, purpose, retention period, mail provider and API host, and there is a legal notice.
   The site currently says it offers no personal contact, and `content/docs/privacy.de.md` says it processes no personal
   data. With the widget that is no longer true. Link the privacy page next to the button and state the purpose there.
3. The target path exists. The mail links to `/check/confirm/` and `/de/check/bestaetigen/`. Hugo builds only `/docs/...` for
   content, so the page needs its own `url` in the front matter.
4. The page is `noindex`, missing from sitemap and `llms.txt`, and contains
   `<meta name="referrer" content="no-referrer">`, because the token is part of the address. GitHub Pages allows no own
   HTTP headers. Remove the token from the address with `history.replaceState` after reading it.
5. Move the HTML to `layouts/shortcodes/aeo-confirm.html` and check that `noindex` is supported by the layout.
