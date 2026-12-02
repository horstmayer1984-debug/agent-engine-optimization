---
title: "OpenAEO und die AEO-Agent-Skill-Welle im Dezember 2026"
metaTitle: "OpenAEO & AEO-Agent-Skill-Welle im Dezember 2026"
date: 2026-12-02
lastmod: 2026-12-02
weight: 216
category: "Analysis"
description: "Ausgewogene Analyse zu OpenAEO von Jam, dem unabhängigen Sulat-Test auf Resend, Marmalade, OpenSEO, Graphed, Suede Open GEO und der eGEOagents-Scoring-Warnung."
metaDescription: "OpenAEO von Jam, Sulats Resend-Test, Marmalade, OpenSEO, Graphed und Suede Open GEO: Was die AEO-Agent-Skill-Welle im Dezember 2026 wirklich leistet."
summary: "Eine evidenzbasierte Bewertung von OpenAEO (wespreadjam/openaeo) und der Ende November bis Anfang Dezember 2026 erschienenen Welle von Open-Source-AEO- und AI-Visibility-Skills, inklusive unabhängiger Testergebnisse, Kostenvergleichen und Scoring-Fallstricken."
keywords:
  - OpenAEO
  - AEO Agent Skills
  - wespreadjam openaeo
  - AI Visibility Skills
  - Marmalade AEO
  - OpenSEO MCP
  - eGEOagents GEO Score
  - Agent Engine Optimization Tools
---

# OpenAEO und die AEO-Agent-Skill-Welle im Dezember 2026

Zwischen dem 25. November und dem 2. Dezember 2026 erreichte eine Welle von Open-Source-Skills für Agent Engine Optimization (AEO) und AI Visibility GitHub – angeführt von Jams MIT-lizenziertem **OpenAEO** (`wespreadjam/openaeo`). Statt Prompt-Tests hinter SaaS-Dashboards ab 100+ USD pro Monat zu verschließen, laufen diese Skills direkt in Coding-Agents wie Claude Code und OpenAI Codex. Unabhängige Tests und frühe Bug-Reports zeigen jedoch klare Grenzen bei Web-Search-Konfiguration, laufendem Tracking und aggregierten Scores.

## OpenAEO von Jam: Fähigkeiten und dokumentierte Grenzen

Am 30. November 2026 veröffentlichte Jam (`@spreadjam`) [OpenAEO auf GitHub](https://github.com/wespreadjam/openaeo) unter der MIT-Lizenz. Bis zum 2. Dezember 2026 erreichte das Repository **754 Stars** und **79 Forks**. Es bündelt einen AEO-Audit-Workflow sowohl als Claude-Code-Plugin als auch als portables `SKILL.md` für andere Coding-Agents.

In der Praxis führt OpenAEO eine strukturierte vierteilige Prüfung durch:

* **Kaufintentions-Prompts:** Erstellt und bewertet 20–30 realistische Käuferfragen statt generischer Markensuchen.
* **Dreiteilige Sichtbarkeits-Aufschlüsselung:** Trennt reine **Erwähnungen (Mentions)**, **Zitationen (Citations)** mit verlinkten Quellen und explizite **Empfehlungen (Recommendations)**.
* **Faktenprüfung gegen die Live-Website:** Gleicht Aussagen von KI-Modellen mit der Live-Website der Marke ab, um veraltete Preise, Tariflimits oder fehlerhafte Canonicals aufzudecken.
* **Crawler-Zugriffsprüfung:** Kontrolliert, ob KI-Bots zentrale Seiten abrufen können.

Gleichzeitig sollten Teams bei der Bewertung von OpenAEO zwischen nachprüfbarem Repository-Verhalten und kommerzieller Positionierung unterscheiden:

* **Vom Anbieter gemeldete Skalierung:** Jam nennt **29.025 KI-Antworten aus 40 Audits** als herstellerseitig gemeldete Benchmark-Daten; diese aggregierten Zahlen wurden nicht unabhängig geprüft.
* **Follow-Wall-Verteilung:** Die Begleitseite unter `openaeo.spreadjam.com` schaltet den Zugang hinter eine Social-Follow-Wall, obwohl das zugrunde liegende MIT-Repository öffentlich auf GitHub liegt.
* **Einmal-Audit vs. kontinuierliches Monitoring:** OpenAEO ist ein manueller Punkt-in-Zeit-Skill. Laufendes Tracking, Zeitpläne und historische Trendlinien bleiben Teil von Jams kostenpflichtiger Plattform (am 25. November 2026 von `@jia_seed` ab **144 USD/Monat** im Einstiegstarif gestartet).

## Unabhängiger Sulat-Test auf Resend (1. Dezember 2026)

Am 1. Dezember 2026 veröffentlichte JP Caparas einen unabhängigen Test (Sulat), bei dem OpenAEO in **Codex 0.172.0** (mit GPT-6.2 Sol) gegen **Resend** lief. Der Test zeigt sowohl die Stärken von Agent-Skill-Audits als auch, wie Konfigurationsfehler Ergebnisse verzerren können.

Der erste Claude-Durchlauf startete ohne aktiviertes Web-Search-Flag, was die Prüfung aktueller Antworten einschränkte. Nach korrekter Konfiguration mit dem Skill lief der Codex-Durchlauf in **7 Minuten und 47 Sekunden** durch, wertete **49 Claude-Antworten** aus und deckte **drei verifizierte faktische und technische Befunde** im öffentlichen Auftritt von Resend auf:

1. **Domain-Limit im Free-Tarif:** KI-Antworten nannten 1 Domain im Free-Tarif von Resend, während die Live-Website **3 Domains** dokumentierte.
2. **API-Rate-Limit:** KI-Antworten gaben 5 Anfragen pro Sekunde an, während die Live-Dokumentation **10 req/s** auswies.
3. **Defektes Canonical bei Customer Story:** Eine Customer-Story-Seite enthielt ein Canonical-Tag, das auf eine **404**-URL verwies.

Der Resend-Test belegt, dass ein Open-Source-Skill konkrete, behebbare Abweichungen in unter acht Minuten aufdecken kann – vorausgesetzt, der zugrunde liegende Agent hat Live-Websuche aktiviert.

## Die AEO-Skill-Welle vom 25. November bis 2. Dezember 2026

OpenAEO erschien zeitgleich mit mehreren konkurrierenden Open-Source-Skills und CLI-Tools für AI Visibility und AEO:

* **Marmalade (`AlexjComeau/marmalade`, 29. Nov. 2026 – 78 Stars):** Setzt auf lokales, wiederkehrendes Tracking über **6 KI-Engines**. Der Befehl `marmalade audit` funktioniert ohne API-Key; für laufendes Prompt-Tracking über einen Treg-API-Key kosten 50 wöchentliche Prompts rund **4,80 USD/Monat** gegenüber Jams **144 USD/Monat**.
* **OpenSEO (`every-app/open-seo`, MIT – 29.488 Stars):** Eine umfassende Open-Source-SEO-Suite mit MCP-Server und AI-Visibility-Skills. Am 2. Dezember 2026 mit klarem AEO-Fokus neu gestaltet, leitet es Checks über DataForSEO und OpenRouter zu **unter 1 Cent pro Check**.
* **Graphed Marketing Skills (`graphed-inc/marketing-skills`, Cody Schneider, 30. Nov.–1. Dez. 2026 – 308 Stars):** Bündelt die Skills `ai-seo-tool` und `ai-search` mit Anbindung an DataForSEO, Google Search Console (GSC), GA4 und Cloro für Teams, die klassische Such-Telemetrie mit KI-Antwortprüfungen verbinden.
* **Suede Open GEO 0.1.1 (`JasonColapietro/open-geo`, 27.–29. Nov. 2026 – 0 Stars am 2. Dez.):** Liefert **23 MIT-lizenzierte Skills** für GEO-Workflows, stand in der ersten Woche aber noch am Anfang der Verbreitung.
* **Kleinere lokale Experimente:** Entwickler teilten zudem schlanke Prototypen wie die **Glasser `/ai-visibility`-Demo** (40 Antworten in unter 2 Minuten für **0,195 USD**) und das lokale Repository **`ai-visibility-skills`** (1 Star am 2. Dez.).

### Vergleich der AEO- und AI-Visibility-Skills (Dezember 2026)

| Tool / Repository | Stars (2. Dez. 2026) | Lizenz / Modell | Primärer Fokus | Kosten & Key-Anforderung | Wesentliche Einschränkung |
|---|---|---|---|---|---|
| **OpenAEO** (`wespreadjam/openaeo`) | 754 (79 Forks) | MIT (`SKILL.md` + Claude-Code-Plugin) | 20–30 Käuferfragen, Mention/Citation/Rec-Split, Live-Faktencheck, Crawler-Check | Kostenloser Skill; Jam-Plattform ab 144 USD/Monat | Manuelle Einmal-Läufe; Follow-Wall auf `openaeo.spreadjam.com`; erfordert Web-Search-Flag |
| **Marmalade** (`AlexjComeau/marmalade`) | 78 | Open-Source-CLI/Skill | Lokales Tracking über 6 KI-Engines + schlüsselloses `marmalade audit` | ~4,80 USD/Monat für 50 wöchentliche Prompts (Treg-API-Key) | Kleinere Community als OpenAEO; Tracking benötigt Treg-Key |
| **OpenSEO** (`every-app/open-seo`) | 29.488 | MIT (SEO-Suite + MCP + Skills) | Vollständiges technisches SEO + am 2. Dez. neu gestaltete AEO-Checks | <0,01 USD/Check über DataForSEO / OpenRouter | Breite SEO-Oberfläche; erfordert DataForSEO-/OpenRouter-Keys |
| **Graphed Marketing Skills** (`graphed-inc/marketing-skills`) | 308 | Open-Source-Agent-Skills | `ai-seo-tool` und `ai-search` integriert mit GSC und GA4 | API-Kosten für DataForSEO / Cloro + Google-Properties | Abhängig von externen SEO-/Analytics-APIs |
| **Suede Open GEO 0.1.1** (`JasonColapietro/open-geo`) | 0 | MIT (23 Skills) | Modulare GEO-Prompt- und Content-Readiness-Skills | Kostenloses lokales Skill-Paket | Frühes 0.1.1-Release mit minimaler Community-Validierung |

## Methodische Warnung: eGEOagents PR #100 und Summen-Scores

Während neue Skills AI Visibility schnell in Kennzahlen pressen wollen, lieferte **eGEOagents PR #100** (gemergt am 27. November 2026) eine wichtige Warnung vor einzelnen Summen-Scores. Die Maintainer **entfernten die einzelne Ausgabe `GEO score: N/100`**, nachdem sich zeigte, dass Scores künstlich *stiegen*, obwohl ein Parser-Bug zentrale Definitionen und Quellenlinks aus den geprüften Seiten verwarf.

Für AEO-Teams ist die Konsequenz eindeutig: Ein synthetischer Score von 0–100 kann defekte Zitationen, fehlende strukturierte Daten oder abgeschnittene Definitionen verdecken. Belastbare Audits sollten überprüfbare Einzelprüfungen ausgeben – etwa Crawler-HTTP-Status, Canonical-Integrität, Faktengenauigkeit gegen Live-Dokumente sowie getrennte Mention- und Citation-Zahlen, genau wie im Resend-Test gezeigt.

## So nutzen Sie die neue Skill-Welle verantwortungsvoll

* [ ] **Web-Search- und Crawler-Flags zuerst prüfen:** Verifizieren Sie vor dem Vertrauen auf ein Agent-Skill-Audit, dass Ihr Coding-Agent Live-Websuche tatsächlich aktiviert hat und nicht nur Trainingsdaten abfragt.
* [ ] **Einmal-Diagnose und laufendes Tracking trennen:** Nutzen Sie MIT-Skills wie OpenAEO, `marmalade audit` oder OpenSEO für schnelle Pre-Release- und Faktenchecks; ergänzen Sie günstige geplante Läufe oder Analytics-Attribution für wöchentliche Trendlinien.
* [ ] **Fakten statt nur Markenerwähnungen auditieren:** Vergleichen Sie Modellaussagen zu Preisen, Rate Limits und Tarifen mit Ihrer Live-Dokumentation und beheben Sie technische Blocker wie 404-Canonicals.
* [ ] **Black-Box-Scores von 0–100 ablehnen:** Verlangen Sie Rohbelege (exakte Prompts, zitierte URLs und extrahierte Fakten), damit Parser-Fehler keinen Summenwert künstlich aufblähen.

## Weiterführende Leitfäden

* [AEO Readiness Audit](/de/docs/audit/)
* [Paid vs. Cited in ChatGPT: Ads, Organic & Attribution](/de/docs/paid-vs-cited-in-chatgpt/)
* [AEO KPIs: Agent Engine Optimization messen](/de/docs/aeo-kpis-measurement/)
* [Open Source für Agent Engine Optimization (AEO)](/de/docs/open-source/)

---

## FAQ

### Was ist OpenAEO und wer hat es entwickelt?

OpenAEO ist ein MIT-lizenziertes AEO-Audit-Skill (`wespreadjam/openaeo`), das am 30. November 2026 von Jam (`@spreadjam`) veröffentlicht wurde. Es führt 20–30 Käuferfragen aus, trennt Erwähnungen, Zitationen und Empfehlungen, gleicht KI-Aussagen mit der Live-Website einer Marke ab und prüft den Crawler-Zugriff.

### Wie schnitt OpenAEO im unabhängigen Sulat-Test ab?

In JP Caparas' Sulat-Test vom 1. Dezember 2026 mit Codex 0.172.0 (GPT-6.2 Sol) auf Resend dauerte der Skill-gestützte Lauf 7 Minuten und 47 Sekunden über 49 Claude-Antworten und deckte drei verifizierte Probleme auf: Domain-Limits im Free-Tarif (3 statt 1 behauptet), API-Rate-Limits (10 req/s statt 5 behauptet) und ein Customer-Story-Canonical auf eine 404-URL.

### Wie schneiden Marmalade, OpenSEO und Graphed im Vergleich zu Jams bezahlter Plattform ab?

Jams bezahlte Plattform startet bei 144 USD/Monat für kontinuierliches Tracking, während Marmalade (`AlexjComeau/marmalade`) rund 4,80 USD/Monat für 50 wöchentliche Prompts über 6 Engines per Treg-API-Key schätzt (plus schlüssellosem `marmalade audit`). OpenSEO (`every-app/open-seo`) kostet unter 1 Cent pro Check über DataForSEO/OpenRouter, und Graphed (`graphed-inc/marketing-skills`) verknüpft KI-Suchprüfungen mit GSC und GA4.

### Warum hat eGEOagents PR #100 seinen 0–100 GEO-Score entfernt?

In PR #100 vom 27. November 2026 entfernte eGEOagents seinen einzelnen `GEO score: N/100`, weil ein Parser-Bug dazu führte, dass Scores stiegen, während gleichzeitig zentrale Definitionen und Quellenlinks verworfen wurden – ein Beleg dafür, dass aufgeschlüsselte, prüfbare Einzelchecks sicherer sind als Summen-Scores.

## Primärquellen

* Jam auf GitHub: [wespreadjam/openaeo](https://github.com/wespreadjam/openaeo) (30. November 2026)
* Alex Comeau auf GitHub: [AlexjComeau/marmalade](https://github.com/AlexjComeau/marmalade) (29. November 2026)
* Every auf GitHub: [every-app/open-seo](https://github.com/every-app/open-seo) (AEO-Neugestaltung 2. Dezember 2026)
* Graphed auf GitHub: [graphed-inc/marketing-skills](https://github.com/graphed-inc/marketing-skills) (30. November–1. Dezember 2026)
* Jason Colapietro auf GitHub: [JasonColapietro/open-geo](https://github.com/JasonColapietro/open-geo) (27.–29. November 2026)
