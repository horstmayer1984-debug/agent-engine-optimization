# Design-Audit: agent-engine-optimization.com

**Geprüftes Repository:** `c:\Users\User10\Documents\agent-engine-optimization` (Branch: `main`, sauberer Arbeitsbaum, Hugo `v0.147.0+extended`, Theme: `themes/hugo-book`)  
**Prüfbasis:** Statische Analyse der Templates (`layouts/`), Styles (`assets/_custom.scss`, `static/fonts/fonts.css`), Konfiguration (`config.toml`) und generierten HTML-Dateien (`public/index.html`, `public/docs/what-is-aeo/index.html`).

---

## 1. Kurzfazit

`agent-engine-optimization.com` besitzt eine solide technische Basis mit selbstgehosteten Webfonts, sauberer semantischer H1–H3-Hierarchie, vollständigem Dark/Light-Mode-Setup und starker AEO/SEO-Instrumentierung (JSON-LD, `hreflang`, `llms.txt`, `sitemap.xml`). Gleichzeitig weist das Design deutliche Schwächen bei Kontrast, Barrierefreiheit und visueller Zurückhaltung auf: Die Variable `--text-dim` verfehlt im Light Mode mit bis zu **2,34:1** (Tabellenköpfe, Footer, Datum) die WCAG-AA-Anforderungen deutlich, `:focus-visible` fehlt auf Buttons und `<summary>`, und `@media (prefers-reduced-motion: reduce)` existiert nicht. Zudem zeigen sich typische AI-Template-Muster wie pulsierende Status-Pills („Framework 2026“, „AEO Agent Ready“), Gradient-CTAs mit Glow-Schatten, überdimensionierte Hero-Headlines (`70,4px` bei `16px` Fließtext) und fehlende Mehrsprach-Parität auf den lokalisierten Startseiten (`de`, `es`, `pt`, `ja` fehlen `.foundation-grid` und `.topic-grid`).

---

## 2. Hallmark-Audit (Floor / Reflex / Finish)

### Floor (Mindeststandards)
- **Kontrast (verletzt):**
  - `--text-dim` im Light Mode (`#94a3b8` in `assets/_custom.scss:12`) auf `--bg` (`#f8fafc`) = **2,45:1**, auf `--bg-subtle` (`#f1f5f9`, z. B. `thead th`, `.compare th`, `.cmd-palette-footer`) = **2,34:1**, auf `--bg-elevated` (`#ffffff`, z. B. `.site-footer`, `.book-footer a`) = **2,56:1**. Alle Werte unterschreiten WCAG AA (4,5:1).
  - `--text-dim` im Dark Mode (`#64748b` in `assets/_custom.scss:51`) auf `--bg-elevated` (`#0d121f`) = **3,93:1**, auf `--bg` (`#07090e`) = **4,18:1** (ebenfalls unter 4,5:1 für kleinen Text).
  - `--text` (`18,57:1` Light / `19,03:1` Dark) und `--text-muted` (`7,24:1` Light / `7,77:1` Dark) bestehen problemlos.
- **Fokus-Indikatoren (verletzt):**
  - `a:focus-visible` ist definiert (`assets/_custom.scss:120-124`), aber `.cmd-palette-btn`, `.theme-toggle`, `.action-btn`, `.copy-code-btn` sowie `summary` besitzen keine `:focus-visible`-Regel.
  - `.cmd-palette-input-wrap input` setzt `outline: none;` (`assets/_custom.scss:1171`) ohne sichtbaren Fokus-Ersatz auf dem Container.
- **Reduced Motion (verletzt):**
  - Keine `@media (prefers-reduced-motion: reduce)`-Regel im gesamten `assets/`- oder `layouts/`-Verzeichnis. `html { scroll-behavior: smooth; }` (`assets/_custom.scss:91`) sowie `transform: translateY(-2px)` / `translateX(4px)` auf Hover (`.text-link`, `.topic-strip a`, `.protocol-row`, `.foundation-item`, `.subpage-nav a`, `.resource-card`) laufen uneingeschränkt.
- **Mobiles Layout (überwiegend erfüllt, kleine Schwächen):**
  - Responsive Breakpoints bei `1100px`, `768px` und `760px` (`assets/_custom.scss:1540-1653`), `overflow-x: hidden` auf `body` und `min-width: 0` auf Grid-Kindern.
  - `.architecture-diagram svg` erzwingt `min-width: 680px` (`assets/_custom.scss:1079`), was auf Mobilgeräten horizontales Scrollen innerhalb des Diagramm-Containers erfordert.
- **No-JS-Lesbarkeit (überwiegend erfüllt):**
  - Hauptinhalte, Tabellen, Inhaltsverzeichnis (`.on-page-toc`) und `<details>/<summary>`-FAQs sind reines HTML und ohne JavaScript vollständig lesbar.
  - Interaktive Steuerelemente ohne JS-Fallback (`.cmd-palette-btn`, `.theme-toggle`, `#copy-markdown-btn`) bleiben im DOM sichtbar, obwohl sie ohne JS funktionslos sind.

### Reflex (AI-Template-Tells & generische Muster)
- **Dekorative Status-Pills mit Leuchtpunkt:** `.hero-side-label` („Framework 2026“ mit grünem Glow-Punkt `#10b981` und `box-shadow`, `assets/_custom.scss:618-642`) sowie `.agent-readiness-bar .agent-tag` („AEO Agent Ready“, `assets/_custom.scss:1504-1526`).
- **Generischer Indigo/Violett-Gradient + Glow:** `--accent-gradient: linear-gradient(135deg, #2563eb 0%, #7c3aed 100%)` auf `.brand-mark`, `.text-link.primary`, `.site-nav .cta` und `layouts/partials/architecture-svg.html`, kombiniert mit `--accent-glow`-Schatten.
- **Überladene Card-/Badge-Optik:** Nummern-Präfixe (`01`–`08`) auf `.topic-strip`, `.foundation-index`, `.subpage-nav` und Pill-Badges (`.action-pill`, `.cmd-result-badge`).
- **Inkonsistente Sprach-Parität (`layouts/index.html`):** Die englische Startseite enthält `.foundation-grid` (4 Karten) und `.topic-grid` (8 Themenblöcke), während `ja`, `de`, `pt` und `es` diese Sektionen komplett auslassen und in `.protocol-panel` (`.es-protocol-row`) auf die Icons verzichten.

### Finish (Feinschliff & Typografie)
- Selbstgehostete WOFF2-Fonts (`Inter`, `Plus Jakarta Sans`, `IBM Plex Mono`) sind sauber eingebunden (`static/fonts/fonts.css`), allerdings liegen ungenutzte `fraunces-latin*.woff2`-Dateien in `static/fonts/`.
- `layouts/partials/docs/header.html` und `footer.html` enthalten Inline-Styles als Fallback, während `layouts/baseof.html` eigene `.site-nav`/`.site-footer`-Klassen nutzt (doppelte Header-/Footer-Pflege).

---

## 3. Prüfung gegen alle 13 Design-Regeln (@koppkev)

| Regel | Status | Fundstelle & gemessene CSS-Werte |
| :--- | :--- | :--- |
| **1. Kleine, einheitliche Typo-Skala** | **verletzt** | `body`: `16px` (`assets/_custom.scss:100`); `.hero h1`: `clamp(2.8rem, 6vw, 4.4rem)` = `44,8px–70,4px` (`:645`, Faktor 4,4× zum Fließtext); `h1` (Docs): `clamp(2.4rem, 5vw, 3.4rem)` = `38,4px–54,4px` (`:344`); `.section-title`: `clamp(2rem, 4vw, 2.9rem)` = `32px–46,4px` (`:851`). |
| **2. Card-Titel kleiner als Section-Headings** | **erfüllt** | `.section-title`: `32px–46,4px` (`:851`), `h2`: `1.55rem` = `24,8px` (`:353`). Cards: `.foundation-item h3` `1.35rem` (`21,6px`, `:894`), `.resource-card strong` `1.25rem` (`20px`, `:580`), `.topic-strip strong` `1.15rem` (`18,4px`, `:833`), `.subpage-nav strong` `1.12rem` (`17,92px`, `:544`). |
| **3. Fließtext 400, Headings 400 oder 500** | **verletzt** | `body` nutzt `400`, aber `h1–h6` setzen `font-weight: 700` (`:340`), `h1` und `.hero h1` `800` (`:346, :647`), `.section-title` `700` (`:853`), `h3` und `.foundation-item h3` `600` (`:362, :896`). |
| **4. Aufrechte Headings, keine Italics** | **erfüllt** | Kein `font-style: italic` auf `h1–h6` oder `.section-title`; `static/fonts/fonts.css` lädt ausschließlich `font-style: normal`. |
| **5. Card-Text 1px kleiner als Fließtext** | **erfüllt** | Fließtext `16px` (`:100`); Card-Texte liegen bei `0.92rem` (`14,72px`, `.foundation-item p` `:899`, `.resource-card span` `:586`, `.topic-grid a` `:957`) bzw. `0.88rem` (`14,08px`, `.protocol-row span` `:770`, `.subpage-nav span` `:550`) – etwas kleiner als exakt `15px`, aber in der Hierarchie stimmig. |
| **6. Button-Text 1px kleiner als Nachbartext** | **verletzt** | `.text-link` hat `0.92rem` (`14,72px`, `:691`) neben `16px` Copy, aber `.site-nav .cta` hat `0.86rem` (`13,76px`, `:229`) – identisch zu den Nav-Links. `.action-btn` (`:1332`) und `.cmd-palette-btn` (`:1098`) fallen auf `0.72rem` (`11,52px`) ab. |
| **7. Engeres Letter-Spacing bei größerer Schrift** | **erfüllt** | `body`: `0`, `h3`: `-0.015em` (`:362`), `h2`: `-0.025em` (`:356`), `.section-title`: `-0.03em` (`:854`), `h1`: `-0.035em` (`:347`), `.hero h1`: `-0.04em` (`:648`). |
| **8. Enge Line-Height bei großen Headings** | **erfüllt** | `.hero h1`: `1.02` (`:646`), `h1`: `1.05` (`:345`), `.section-title`: `1.08` (`:852`), `h2`: `1.2` (`:354`). |
| **9. Großzügiger vertikaler Abstand zwischen Sektionen** | **erfüllt** | `section { padding: clamp(64px, 8vw, 96px) 0; }` (`:839`, ergibt `128px–192px` Abstand zwischen Sektionen), `.hero { padding: clamp(52px, 7vw, 84px) 0 40px; }` (`:605`). |
| **10. Ausbalancierte umbrochene Headings (keine Waisen)** | **verletzt** | Kein `text-wrap: balance` auf `h1`, `h2`, `h3`, `.section-title` oder `.subpage-hero h1` in `assets/_custom.scss`. |
| **11. Dekorative Labels, Badges, redundante Buttons entfernen** | **verletzt** | `.hero-side-label` (`:618-642`, Pill + grüner Glow-Punkt), `.agent-readiness-bar .agent-tag` (`:1504-1526`, Pill + grüner Glow-Punkt), `.action-pill` (`:1354`), `.cmd-result-badge` (`:1237`), `.page-meta::before`-Balken (`:465`). Redundante Audit-/Checker-CTAs in Header, Hero, CTA-Band und Footer. |
| **12. Eine Sans-Serif für Body, eine Font-Familie für alle Headings** | **verletzt** | Body nutzt `--font-body` (`Inter`, `:23`), Headings nutzen `--font-display` (`Plus Jakarta Sans`, `:22`), **Ausnahme:** `.topic-grid h3` (`assets/_custom.scss:947-955`) überschreibt `h3` mit `--font-mono` (`IBM Plex Mono`). |
| **13. Hochwertige echte Fotos bevorzugen** | **nicht anwendbar** | Technische Dokumentations- und Protokoll-Website: Inline-SVG-Icons und das 3-Spalten-Architekturdiagramm (`layouts/partials/architecture-svg.html`) sind fachlich angemessen. |

---

## 4. Befunde

| Nr. | Seite | Fundstelle | Quelle | Problem | Vorschlag | Aufwand | Risiko für AEO/SEO |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | Alle Seiten | `assets/_custom.scss:12, 51, 395, 500, 923, 1020, 1266` | Hallmark Floor (Kontrast) | `--text-dim` (`#94a3b8` Light / `#64748b` Dark) erreicht auf `--bg`, `--bg-subtle` und `--bg-elevated` nur 2,34:1–2,56:1 (Light) bzw. 3,93:1–4,18:1 (Dark). Tabellenköpfe, Footer-Links und Datumsangaben scheitern an WCAG AA. | `--text-dim` im Light Mode auf `#475569` oder `#526075` (≥ 4,5:1) und im Dark Mode auf `#94a3b8` / `#8596ab` anheben. | klein | keins |
| 2 | Alle Seiten | `assets/_custom.scss:120-124, 1171, 1278, 1324, 1409` | Hallmark Floor (Fokus) | Buttons (`.theme-toggle`, `.cmd-palette-btn`, `.action-btn`, `.copy-code-btn`) und `<summary>` haben kein `:focus-visible`; `#cmd-input` hat `outline: none` ohne Ersatz. | Globales `button:focus-visible, summary:focus-visible` mit `2px solid var(--accent)` ergänzen; `.cmd-palette-input-wrap:focus-within` hervorheben. | klein | keins |
| 3 | Alle Seiten | `assets/_custom.scss:91, 693-714, 750-755, 818-823, 879-884` | Hallmark Floor (Motion) | Kein `@media (prefers-reduced-motion: reduce)`; `smooth` scrolling und Hover-Transforms laufen immer. | `@media (prefers-reduced-motion: reduce)`-Block ergänzen, der `scroll-behavior: auto`, `transition: none` und `transform: none` setzt. | klein | keins |
| 4 | Startseite & Docs | `assets/_custom.scss:340-362, 643-652, 849-856` | Regel 1 & Regel 3 | `h1` (`44,8–70,4px`, `800`) und `.section-title` (`32–46,4px`, `700`) erzeugen einen 4,4×-Sprung zum `16px`-Fließtext und nutzen fette Weights statt 400/500. | Typo-Skala auf kompaktere Größen (z. B. `h1` max. `2.75rem`, `.section-title` max. `2rem`) und `font-weight: 500` für Headings kalibrieren. | mittel | keins |
| 5 | Startseite & Docs | `assets/_custom.scss:337-362, 849-856` | Regel 10 | Fehlende `text-wrap: balance;` auf Headings begünstigt einzelne Waisenwörter bei mehrzeiligen Titeln (besonders in `de`, `es`, `pt`). | `text-wrap: balance;` auf `h1, h2, h3, .section-title, .subpage-hero h1` setzen. | klein | keins |
| 6 | Startseite & Docs | `assets/_custom.scss:618-642, 1354-1364, 1504-1526` | Hallmark Reflex & Regel 11 | Dekorative Status-Pills („Framework 2026“, „AEO Agent Ready“) mit leuchtenden Punkten sowie Pill-Badges und redundante Audit/Checker-Buttons wirken wie ein KI-Template. | Leuchtpunkte, Box-Glows und Pill-Rahmen entfernen; Kicker schlicht typografisch setzen; CTAs in Header/Hero/Footer auf je eine klare Aktion reduzieren. | mittel | gering (Texte/Links für Checker & `llms.txt` erhalten) |
| 7 | Startseite | `assets/_custom.scss:691, 229, 1098, 1332` | Regel 6 | Button-Schriftgrößen sind inkonsistent: `.site-nav .cta` (`0.86rem`) ist gleich groß wie Links, Utility-Buttons (`0.72rem`) sind 4,5px kleiner als Fließtext. | Button-Texte einheitlich auf `calc(1rem - 1px)` (`15px` bzw. `0.9375rem`) neben `16px`-Text abstimmen. | klein | keins |
| 8 | Startseite | `assets/_custom.scss:947-955` | Regel 12 | `.topic-grid h3` nutzt `--font-mono` statt `--font-display` und bricht die einheitliche Heading-Schriftfamilie. | `.topic-grid h3` auf `var(--font-display)` in `1rem–1.05rem` umstellen (wie andere Card-Headings). | klein | keins |
| 9 | Startseite (`de`, `es`, `pt`, `ja`) | `layouts/index.html:86-380` | Hallmark Reflex (Parität) | Lokalisierte Startseiten (`ja`, `de`, `pt`, `es`) lassen `.foundation-grid` und `.topic-grid` weg und nutzen `.es-protocol-row` ohne SVG-Icons. | `.foundation-grid`, `.topic-grid` und Icon-Zeilen aus dem EN-Template in alle 4 Sprachvarianten übernehmen (oder Template vereinheitlichen). | groß | gering (interne Verlinkung stärkt `de/es/pt/ja`) |
| 10 | Startseite (Mobil) | `assets/_custom.scss:1073-1083` | Hallmark Floor (Mobil) | `.architecture-diagram svg` erzwingt `min-width: 680px` und erfordert auf Smartphones horizontales Scrollen im Container. | Für `< 760px` ein vertikales Stack-Layout (oder responsive HTML/CSS-Karten statt breitem SVG) bereitstellen. | mittel | keins |
| 11 | Docs-Header / Assets | `layouts/partials/docs/header.html`, `footer.html`, `static/fonts/fraunces-*` | Hallmark Finish | Ungenutzte `fraunces-latin*.woff2` liegen in `static/fonts/`; `docs/header.html` & `footer.html` duplizieren Inline-Styles außerhalb von `baseof.html`. | Ungenutzte Fraunces-Dateien bereinigen (falls nicht mehr benötigt) und Fallback-Header/Footer konsolidieren. | klein | keins |

---

## 5. Top 5 der wichtigsten Verbesserungen (priorisiert)

1. **WCAG-AA-Kontrast für `--text-dim` herstellen** (`assets/_custom.scss:12, 51`): Sofortiger Barrierefreiheits- und Lesbarkeitsgewinn für Tabellenköpfe, Footer und Metadaten im Light- und Dark-Mode.
2. **`:focus-visible` und `prefers-reduced-motion` ergänzen** (`assets/_custom.scss`): Schließt kritische Tastatur- und Motion-Lücken ohne visuelles Risiko.
3. **Typo-Skala, Heading-Weights (400/500) und `text-wrap: balance` kalibrieren** (`assets/_custom.scss:337-362, 645, 851`): Nimmt der Seite die übergroßen AI-Display-Proportionen und verhindert Waisenwörter in allen 5 Sprachen.
4. **Dekorative Status-Pills, Glow-Effekte und CTA-Redundanzen abbauen** (`assets/_custom.scss:618-642, 1504-1526`, `layouts/index.html`): Ersetzt „Framework 2026“- und „AEO Agent Ready“-Pills durch ruhige, redaktionelle Typografie.
5. **Template-Parität für `de`, `es`, `pt`, `ja` herstellen** (`layouts/index.html`): Überträgt die englische Startseiten-Struktur (`.foundation-grid`, `.topic-grid`, Icon-Zeilen) auf alle lokalisierten Startseiten.

---

## 6. Drei Stilrichtungen (ohne Code)

### Richtung A: Redaktionelles Protokoll-Journal (Editorial Minimal)
Ruhige, papiernahe Anmutung ohne Farbverläufe, Glows oder Status-Pills. Überschriften bleiben kompakt und mit Gewicht 500 gesetzt, Kicker erscheinen als schlichter Text ohne Pill-Rahmen oder Leuchtpunkte, und Karten setzen auf feine Haarlinien statt tiefer Schlagschatten.  
*Löst:* Hallmark Reflex (entfernt Gradient/Glow-AI-Tells), Regel 1 & 3 (kompakte Skala, Gewicht 500), Regel 11 (keine dekorativen Pills), Regel 12 (einheitliche Display-Schrift).

### Richtung B: Technische Spezifikation (Precision Docs)
Klare, kontraststarke Dokumentationsästhetik nach Vorbild moderner RFC- und API-Referenzen: ein einzelner sachlicher Blauton als Akzent, hohe Kontraste auch in Tabellenköpfen und Fußzeilen, einheitliche Button-Größen knapp unter Fließtext und ein klares vertikales Architekturdiagramm für Mobilgeräte.  
*Löst:* Hallmark Floor (Kontrast, Fokus, Mobil-Diagramm), Regel 6 (konsistente Button-Größen), Regel 10 (`text-wrap: balance`), Regel 11 (Abbau redundanter CTAs).

### Richtung C: Nordisches Infrastruktur-Studio (Warm Structural)
Leicht wärmerer neutraler Hintergrund mit reduzierter Sättigung, großzügigem Weißraum zwischen Sektionen und klarer visueller Gleichbehandlung aller fünf Sprachen auf der Startseite. Verzichtet auf Neon-Akzente und ersetzt sie durch typografische Hierarchie und ruhige Flächenkontraste.  
*Löst:* Hallmark Reflex & Finish (ruhigere Farbtemperatur, einheitliche Startseiten über alle Sprachen), Regel 1, 3, 11 & 12.

---

## 7. Geschützte AEO- & SEO-Elemente (nicht verändern/entfernen)

- **Sprachen & `hreflang`:** `config.toml` (`en`, `es`, `pt`, `de`, `ja`) und `layouts/partials/hreflang.html` (inkl. `x-default`).
- **Canonical, Titel & Meta-Description:** `layouts/index.html:10-20`, `layouts/partials/docs/html-head.html:8-42` (Präzedenz `metaDescription` → `description` → `summary` → Site-Description), `layouts/partials/opengraph.html:1-55`.
- **Robots & Sitemap:** `layouts/partials/extend-head.html:2`, `layouts/robots.txt`, `config.toml:7, 70-73` (`enableRobotsTXT`, `sitemap.xml`), sowie absichtliches `noindex` in `static/{,de/,es/,pt/,ja/}docs/aeo-readiness-checker/index.html`.
- **JSON-LD & FAQ-Schema:** `layouts/index.html:28-78` (`Organization`, `WebSite`, `WebPage`, `FAQPage`), `layouts/partials/extend-head.html:29-69` (`Article`, `BreadcrumbList`, `CollectionPage`, `FAQPage`), `layouts/partials/faq-schema.html`.
- **Überschriften-Struktur (H1–H3):** Single-H1-Logik in `layouts/docs/single.html:3-7` und `layouts/list.html:3-7` sowie verifizierte H1–H3-Hierarchie in `public/index.html` und `public/docs/what-is-aeo/index.html`.
- **Maschinenlesbare AEO-Dateien:** `static/llms.txt`, `static/{de,es,pt,ja}/llms.txt`, `layouts/index.llmsfull.txt` (`LLMSFULL` in `config.toml:57-64`), `static/.well-known/agent-manifest.json`.

---

## 8. Was nicht geprüft werden konnte

- **Live-Browser-Rendering / Computed Styles (Puppeteer / Playwright / DevTools):** Da keine Browser-Automatisierung für gerenderte Seiten ausgeführt wurde, basieren alle Pixel-, Kontrast- und Layout-Angaben auf statischer CSS-/HTML-Analyse (`assets/_custom.scss`, `public/*.html`) sowie rechnerischer WCAG-Kontrastprüfung. Dynamische Zustände wie geöffnetes `#cmd-palette`-Modal, `:hover`/`:focus`-Zustände im Live-DOM, tatsächlicher Zeilenumbruch auf schmalen Viewports (`375px`) und Webfont-Ladeverhalten (FOUT/FOIT) wurden nicht visuell im Browser verifiziert.
- **Vollständige Validierungsläufe:** `scripts/validate_content.py` und `scripts/validate_seo.py` wurden nicht ausgeführt, da im Rahmen dieses reinen Audit-Auftrags keine Quelldateien geändert wurden.
