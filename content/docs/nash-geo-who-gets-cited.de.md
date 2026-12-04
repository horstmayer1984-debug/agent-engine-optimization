---
title: "Nash-GEO: Spieltheoretische Erkenntnisse dazu, wer in der KI-Suche zitiert wird"
metaTitle: "Nash-GEO (arXiv:2612.00972): Wer in der KI-Suche zitiert wird"
date: 2026-12-03
weight: 262
category: "Research"
description: "Zusammenfassung von Nash-GEO (arXiv:2612.00972) von Zhang, Wang und Li: Warum belegendes Material reine Darstellungsmanipulation bei KI-Zitaten übertrifft."
metaDescription: "Nash-GEO (arXiv:2612.00972): Belegendes Material schlägt Darstellungsbearbeitung um 7,0 % und senkt den Manipulationsvorteil von 4,99 % auf 0,51 %."
summary: "Spieltheoretische Ergebnisse von Nash-GEO (arXiv:2612.00972, 1.12.2026): Umverteilung begrenzter Zitierplätze und quantitative Abstände zwischen Belegen und Manipulationsstrategien."
keywords:
  - Nash-GEO
  - arXiv 2612.00972
  - Generative Engine Optimization Forschung
  - KI-Zitate Spieltheorie
  - wer wird zitiert GEO
---

# Nash-GEO: Spieltheoretische Erkenntnisse dazu, wer in der KI-Suche zitiert wird

In dem Paper [Who Gets Cited? A Game-Theoretic Approach to Generative Engine Optimization (arXiv:2612.00972)](https://arxiv.org/abs/2612.00972) vom 1. Dezember 2026 modellieren Luyang Zhang, Jialu Wang und Beibei Li Generative Engine Optimization (GEO) als strategisches Spiel zwischen Publishern und generativen Suchplattformen.

## Warum statische GEO-Abwehrmechanismen scheitern

Generative Suche schafft für Publisher einen Anreiz, Inhalte auf Sichtbarkeit zu optimieren. Eine Quelle kann jedoch nicht nur durch besseren Inhalt mit belastbaren Belegen sichtbarer werden, sondern auch durch bloße Veränderung ihrer Darstellung. Wie Zhang, Wang und Li im Abstract darlegen, lassen sich **statische GEO-Regeln von Publishern ausnutzen (Arbitrage)**, sobald die feste Policy bekannt ist.

## Wie Nash-GEO funktioniert

Die Autoren stellen **Nash-GEO** vor, ein spieltheoretisches Verfahren zur Entwicklung von Plattform-Policies, die hilfreiches belegendes Material gegenüber reiner Darstellungsmanipulation belohnen. Die Plattform sucht aktiv nach Publisher-Änderungen, die unter der aktuellen Policy Zitier-Sichtbarkeit gewinnen, und verfeinert anhand dieser Reaktionen die eigene Policy.

Zwei theoretische Aussagen aus dem Abstract sind für [Generative Engine Optimization](/de/docs/generative-engine-optimization/) und die [AI Citation Strategy](/de/docs/ai-citation-strategy/) besonders relevant:

1. **Unwirksamkeit reiner Darstellungsänderungen nach Normalisierung:** Entfernt eine Plattform reine Darstellungsänderungen vor der Antwortgenerierung, verschaffen solche Bearbeitungen auf keiner Engine einen Zitiervorteil; sobald sie Kosten verursachen, lohnt sich reine Darstellungsmanipulation für keinen Publisher – unabhängig vom Verhalten anderer.
2. **Nullsummenspiel bei belegten Zitierplätzen:** Sind die verfügbaren Zitierpositionen voll besetzt, verteilt GEO Sichtbarkeit lediglich um, statt neue Gesamtsichtbarkeit zu schaffen – selbst wenn alle Publisher optimieren.

## Paper-Ergebnisse im Überblick: Belege vs. Darstellungsmanipulation

Über mehrere getestete generative Such-Engines hinweg berichten die Autoren in ihrem Abstract folgende Werte (*Paper-Ergebnisse* aus [arXiv:2612.00972](https://arxiv.org/abs/2612.00972)):

| Vergleich in arXiv:2612.00972 (Paper-Ergebnisse) | Gemessenes Ergebnis | Bedeutung für AEO & GEO |
|---|---|---|
| Belegendes Material vs. reine Darstellungsbearbeitung | Belegendes Material schlägt reine Darstellungsbearbeitung um **7,0 %** (mit Vorteil auf jeder getesteten Engine) | Investitionen in Primärdaten, Benchmarks und belastbare Nachweise schlagen Formatierungstricks |
| Manipulationsvorteil gegenüber belegendem Material (2 suchgenerierte Strategien) | Sinkt unter der Nash-GEO-Policy von **4,99 % auf 0,51 %** | Adaptive Plattform-Policies neutralisieren enge Manipulationstaktiken weitgehend |
| Manipulationsvorteil bei Einbeziehung weiterer Strategien | Sinkt unter der Nash-GEO-Policy von **4,99 % auf 2,32 %** | Breitere Tests bestätigen den deutlichen Rückgang des Manipulationsvorteils |

## Bedeutung für die AEO- und GEO-Praxis

Für Redaktionen und Dokumentations-Teams deckt sich das Paper-Ergebnis direkt mit der Leseebene von [Agent Engine Optimization](/de/docs/what-is-aeo/):

- Priorisieren Sie **verifizierbares belegendes Material** – eigene Messdaten, transparente Methodik, datierte Vergleichstabellen und direkte Primärquellenlinks – statt oberflächlicher Darstellungsmanipulation.
- Rechnen Sie damit, dass Suchsysteme zunehmend unempfindlicher gegen kosmetische Tricks werden und bei begrenzten Zitierplätzen stärker nach inhaltlicher Substanz filtern.
- Kombinieren Sie Zitierqualität mit breiterer Sichtbarkeitsanalyse in [Im KI-Suchgespräch sichtbar bleiben](/de/docs/ai-search-conversation/) und [Google AI-Modus in der Search Console](/de/docs/google-ai-mode-search-console-reporting/).

## Häufig gestellte Fragen

### Was ist Nash-GEO?

Nash-GEO ist ein in [arXiv:2612.00972](https://arxiv.org/abs/2612.00972) (1. Dezember 2026) von Luyang Zhang, Jialu Wang und Beibei Li vorgestelltes spieltheoretisches Verfahren zur Gestaltung von Plattform-Policies, die belegendes Material gegenüber Darstellungsmanipulation bevorzugen.

### Wie deutlich übertrifft belegendes Material laut Paper die reine Darstellungsbearbeitung?

Laut den Paper-Ergebnissen im Abstract schlägt belegendes Material reine Darstellungsbearbeitung um **7,0 %**, während die vorgeschlagene Policy den Manipulationsvorteil bei zwei suchgenerierten Strategien von **4,99 % auf 0,51 %** und beim Hinzukommen weiterer Strategien auf **2,32 %** senkt.
