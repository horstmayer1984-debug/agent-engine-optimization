---
title: "GEO-Audits, lokale B2B-Portale und BFSG-Abmahnungen: Wochenpuls (26.12.2026 bis 02.01.2027)"
metaTitle: "GEO-Audits, B2B-Portale & BFSG-Puls (Januar 2027)"
date: 2027-01-02
weight: 270
category: "Research"
description: "Fünf zentrale X- und Web-Diskussionen von Ende Dezember 2026 zu GEO-Audits, Kritik an llms.txt, lokalen B2B-Verzeichnissen, BFSG-Abmahnungen im DACH-Raum und der AEO-Begriffsspaltung."
metaDescription: "Wochenanalyse AEO/GEO (26.12.2026 bis 02.01.2027): llms.txt-Kritik, ChatGPT-Zitationsverluste, BFSG-Daten, lokale Portale und Trennung von Read- und Execution-Layer."
summary: "Kompakte Auswertung der letzten Woche 2026 auf X und im Web: Warum 5.000-Dollar-Checklisten in der Kritik stehen, weshalb wiederholbare Prompt-Messungen zählen, was BFSG-Zahlen wirklich zeigen und wie Read- und Execution-Layer sauber getrennt werden."
keywords:
  - GEO-Audit 2027
  - Agent Engine Optimization
  - llms.txt
  - BFSG-Abmahnung DACH
  - lokale B2B-Verzeichnisse KI-Suche
  - ChatGPT Shopping Zitationen
  - Read-Layer vs Execution-Layer
---

# GEO-Audits, lokale B2B-Portale und BFSG-Abmahnungen: Wochenpuls (26.12.2026 bis 02.01.2027)

*Rein technische Vorprüfung öffentlich abrufbarer Daten, keine Rechtsberatung. Ausgewerteter Zeitraum: 26.12.2026 bis 02.01.2027.*

Zwischen Ende Dezember 2026 und den ersten Januartagen 2027 verdichtet sich die öffentliche Debatte auf X und in Fachartikeln auf eine klare Linie: **pauschale Checklisten verlieren Glaubwürdigkeit, belastbare Nachweise gewinnen an Wert**. Ob bei GEO-Audits, lokalen B2B-Portalen oder Barrierefreiheitsprüfungen im DACH-Raum: Der Markt verlangt reproduzierbare Fundstellen statt vager Ampelwerte.

| Datum | Thema | Zentrale Beobachtung | Gefahr oder Chance |
| --- | --- | --- | --- |
| 28. bis 29.12. | GEO-Audits & `llms.txt` | Kritik an 5.000-Dollar-Checklisten; Google Search/AIO ignorieren `llms.txt` | **Gefahr:** Grünes Signal abhängig von `/llms.txt` wirkt wie Theater |
| 27. bis 28.12. | Wiederholmessung & Grounding | Unbranded-Prompts, Presence/Accuracy/Citability, Zitationsverlust nach Bot-Sperren | **Chance:** Share of Voice, Quellenabgleich und Top-Zitationsdomains |
| 16. bis 31.12. | BFSG-Abmahnungen (DACH) | Weiter kein deutsches Urteil; Fokus liegt auf konkreten Einzelmängeln | **Gefahr:** Prozentwerte als "BFSG-sicher" zu verkaufen ist angreifbar |
| 28.12. | Drittportale & Zitationen | LinkedIn-`/company/`-Seiten fallen aus AI Overviews; Nischenverzeichnisse dominieren | **Chance:** Zitationsdomains nach Typ splitten und `sameAs`/NAP prüfen |
| 30.12. | Agentic Commerce & AEO | Forderung nach 5-Prompt-Kauf-Audit; Spaltung zwischen Answer- und Execution-Layer | **Gefahr:** Read-Layer und Execution-Layer zu vermischen zerstört Vertrauen |

## 1. Checklisten-Müdigkeit rund um `llms.txt` und 5.000-Dollar-Audits

Am 28.12. kritisierte [@ChadSE0](https://teapaw.org/ChadSE0) auf X teure 5.000-Dollar-"AI-Visibility-Audits" als Checklisten-Theater und riet ausdrücklich dazu, `llms.txt` und reine PageSpeed-100-Ziele wegzulassen. Entscheidend seien stattdessen GSC-Generative-AI-Daten, Bing-Copilot-Grounding und **welche Nischenverzeichnisse die Modelle tatsächlich zitieren**. Am 29.12. stützte Seg/Resoneo diese Einschätzung: Allein auf Google-Seiten wurden 957 `llms.txt`-Dateien gefunden, dennoch ignorieren Google Search und AI Overviews sie.

- **Gefahr für automatisierte Prüfer:** Ein Discovery-Check (wie `geo_discovery_files`) wirkt wie genau diese oberflächliche Checkliste, sobald ein grüner Ampelstatus an [`/llms.txt`](/de/docs/llms-txt-vs-robots-txt/) gekoppelt ist.
- **Praktische Konsequenz:** `llms.txt` als optionale Hygiene für einzelne Agenten-Workflows ausweisen, niemals als primäres Sichtbarkeits- oder Ranking-Kriterium.

## 2. Wiederholbare GEO-Messung schlägt statische PDFs

Am 27.12. aktualisierte [Flinty](https://www.flinty.ai/resources/geo-audit) die eigene GEO-Methodik anhand dreier Prinzipien: Kundenfragen ohne Markennamen, Wiederholungsmessungen und eine saubere Trennung zwischen **Presence, Accuracy und Citability**.

Parallel dokumentierte [@spreadjam](https://xitter.gq/spreadjam) am 28.12. auf X einen starken Rückgang bei ChatGPT Shopping: Amazon-Zitationen fielen nach Crawler-Sperren von **61,7 % auf 2,6 %**, zurück blieben **Markennennungen ohne Produkt-URL**. Am selben Tag betonte [Chris Tweten](https://www.dailyseobrief.com/social), Preise und Limits aus ChatGPT-Antworten direkt gegen verlässliche Quellseiten zu prüfen.

- **Chance für automatisierte Prüfer:** Prompt-basiertes Monitoring (Share of Voice, Halluzinations-Befunde ab Konfidenz >= 85 und Top-Zitationsdomains) trennt echte Überwachung von einmaligen Agentur-PDFs.

## 3. BFSG-Abmahnungen im DACH-Raum: Datierte Mängel statt Ampelprozenten

Am 31.12. hielt [BFSG-Radar](https://bfsgradar.de/ratgeber/bfsg-abmahnung-was-tun) fest, dass weiterhin **kein deutsches Urteil** zu BFSG-Abmahnungen vorliegt. Bekannt bleiben zwei Wellen (~600 € und 2.706,18 € inklusive K3-Prüfbericht). In der 60-Shop-Stichprobe zeigten sich als häufigste technische Befunde:

- **Kontrastmängel:** 52 %
- **Namenlose / leere Links:** 40 %
- **Fehlender Alt-Text:** 28 %
- **Fehlende Barrierefreiheitserklärung:** 21 bis 25 %

Die Jahresbilanz von [Casoon](https://insights.casoon.de/artikel/bfsg-abmahnungen-marktueberwachung-stand-2026/) (16.12.) nennt rund 500 Nachforderungen der Marktüberwachungsstelle (MLBF), aber **keine belegte Massenwelle**.

- **Gefahr für automatisierte Prüfer:** Ein Ampelwert mit dem Label "BFSG-sicher" ist fachlich und rechtlich angreifbar. Der Markt kauft **datierte, reproduzierbare Fundstellen** (leerer Link, Kontrastwert, fehlender Alt-Text, fehlende Erklärung), keine abstrakten Prozentzahlen.

## 4. Drittportale und lokale Verzeichnisse dominieren KI-Zitationen

Am 28.12. berichtete [Glenn Gabe](https://www.dailyseobrief.com/social), dass LinkedIn-`/company/`-Seiten nach den jüngsten Core-Updates aus Google AI Overviews herausfallen. Zusammen mit dem Verzeichnis-Hinweis von @ChadSE0 ergibt sich ein klares Muster: KI-Systeme zitieren häufig **Drittportale und lokale B2B-Branchenbücher** statt der eigenen Firmenwebsite.

- **Chance für automatisierte Prüfer:** Zitationsdomains im Monitoring nach Typ aufschlüsseln (**eigene Domain / Google / LinkedIn / lokales Branchenverzeichnis**) und `sameAs`- sowie NAP-Abweichungen (Name, Adresse, Telefon) direkt gegen diese zitierten Quellen abgleichen.

## 5. Agentic Commerce und die AEO-Begriffsspaltung

Am 30.12. forderte [Seijin Jung](https://www.dailyseobrief.com/social) für 2027 ein **Agentic-Commerce-Audit** mit fünf unbranded Kaufprompts. Das trifft auf eine anhaltende Begriffsspaltung: HubSpot (17.12.) nutzt "AEO" für Answer-Engine-Sichtbarkeit, während [Agent Engine Optimization](/de/docs/what-is-aeo/) den [Execution-Layer](/de/docs/execution-layer/) (APIs, MCP, Checkout) in den Mittelpunkt stellt.

- **Gefahr für automatisierte Prüfer:** Wer ein "AEO-Audit" verkauft, ohne den **Read-Layer** (Crawler-Zugriff, SSR-Extrahierbarkeit, Schema) klar vom **Execution-Layer** (APIs, MCP-Server, autonomer Checkout) zu trennen, landet in derselben Kritik wie die 5.000-Dollar-Checklisten. Deterministische Crawler-Checks (`geo_crawler_access` mit Trennung von Such- und Trainings-Bots) liefern einen belastbaren Read-Layer; MCP oder Checkout sollten erst behauptet werden, wenn sie real geprüft sind.

## Konkrete Prioritäten für technische Audit-Teams

1. **`llms.txt` von der Gesamtbewertung entkoppeln:** Als Zusatzinformation ausweisen, nicht als Ranking-Kriterium.
2. **Unbranded-Prompt-Serien über die Zeit messen:** Presence, Accuracy (Preis- und Regel-Halluzinationen) sowie klickbare Citability (URL vorhanden vs. reine Nennung) trennen.
3. **Datierte Barrierefreiheits-Nachweise liefern:** Konkrete DOM-Selektoren, Kontrastwerte, fehlende Alt-Attribute und den Status der Erklärung samt klarem Hinweis auf fehlende Rechtsberatung ausgeben.
4. **Zitationsdomains nach Entitätstyp segmentieren:** Eigene Domain gegen Google, LinkedIn und lokale B2B-Portale stellen und `sameAs`/NAP-Brüche markieren.
5. **Audit-Ebenen ehrlich benennen:** Read-Layer-Audits ([AEO Readiness Audit](/de/docs/audit/)) explizit von Execution-Layer-Integrationen (API/MCP/Checkout) abgrenzen.

## Häufig gestellte Fragen

### Verbessert `llms.txt` die Sichtbarkeit in Google AI Overviews?

Aktuelle Beobachtungen liefern keinen Beleg dafür, dass Google Search oder AI Overviews `llms.txt` als Ranking- oder Zitationssignal nutzen. Sinnvoll ist die Datei als schlanker Index für spezialisierte Agenten, nicht als SEO-Haupthebel.

### Gibt es in Deutschland aktuell eine Massenwelle an BFSG-Abmahnungen?

Mit Stand 31.12.2026 dokumentieren öffentlich zugängliche Quellen weiterhin kein deutsches Urteil und keine belegte Massenwelle. Marktüberwachung (~500 MLBF-Nachforderungen) und Scanner-Stichproben konzentrieren sich auf konkrete technische Mängel wie Kontrast, leere Links, fehlende Alt-Texte und fehlende Erklärungen.

### Wie sollten Teams ein AEO-Audit 2027 abgrenzen?

Der **Read-Layer** (Crawler-Rechte, SSR-HTML-Extrahierbarkeit, Entitäts-Schema, Zitations-Monitoring) sollte klar vom **Execution-Layer** (typisierte APIs, WebMCP/MCP-Tools und agentischer Checkout) getrennt werden.

## Fazit

Die letzte Woche 2026 sendet ein klares Signal: Automatisierte Audits gewinnen Vertrauen, wenn sie genau das messen, was Modelle und Prüfstellen real auswerten: **sauberen Crawler-Zugriff, wiederholbare Unbranded-Zitationen, Konsistenz mit Drittverzeichnissen und datierte Mängelnachweise**, ohne Checklistenpunkte zu Konformitätsgarantien aufzublasen.
