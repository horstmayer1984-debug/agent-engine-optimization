Self-hosted webfonts
====================

These files replace the previous Google Fonts CDN request.

Families and files
------------------
- Plus Jakarta Sans (variable, weights 400-800): plus-jakarta-sans-latin.woff2, plus-jakarta-sans-latin-ext.woff2
- Fraunces (variable, weights 400-600): fraunces-latin.woff2, fraunces-latin-ext.woff2
- Inter (variable, weights 400-600): inter-latin.woff2, inter-latin-ext.woff2, inter-cyrillic.woff2
- IBM Plex Mono (500 and 600): ibm-plex-mono-500-*.woff2, ibm-plex-mono-600-*.woff2, including cyrillic subsets
- Japanese and Chinese pages do not self-host CJK files. The CSS stack names system CJK fonts so those glyphs are not forced through the Latin webfonts.

Source
------
Downloaded from the Google Fonts CSS API (latin and latin-ext subsets) on 2026-11-19.

License
-------
Plus Jakarta Sans, Fraunces, Inter and IBM Plex Mono are licensed under the SIL Open Font License 1.1.
See https://openfontlicense.org/ for the full license text.

The fonts are loaded through /fonts/fonts.css with font-display: swap.
