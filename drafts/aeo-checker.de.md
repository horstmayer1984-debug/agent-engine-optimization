---
title: "AEO-Checker: Teste deine Website in 15 Minuten"
metaTitle: "AEO-Checker: Website in 15 Minuten testen"
date: 2027-01-01
draft: true
weight: 271
category: "Tool"
description: "Sechs Prüfungen mit Browser und Terminal, dazu eine kostenlose Selbsteinschätzung. Ohne Anmeldung und ohne versprochene Punktzahl."
metaDescription: "Sechs Prüfungen mit Browser und Terminal, dazu eine kostenlose Selbsteinschätzung. Ohne Anmeldung und ohne versprochene Punktzahl."
summary: "AEO-Test zum Selbermachen: Zugang für Crawler, Roh-HTML, kanonische Adresse, strukturierte Daten, Fakten und Antwort."
keywords:
  - "AEO-Checker"
  - "AEO-Test"
  - "AEO-Score verbessern"
  - "Website auf KI-Suche prüfen"
---

# AEO-Checker: Teste deine Website in 15 Minuten

Diese sechs Prüfungen zeigen häufige technische Hindernisse für KI-Systeme. Eine Firewall oder ein CDN, das einzelne Bots sperrt, erkennen sie nicht. Das zeigen deine Serverprotokolle. Du brauchst einen Browser und ein Terminal. Für einen schnellen Überblick gibt es die [kostenlose Selbsteinschätzung](/de/tools/aeo-readiness-checker.html). Sie stellt Fragen und ruft deine Website nicht ab.

Ersetze `https://www.example.com/page` durch deine eigene Adresse. Teste nur Websites, für die du verantwortlich bist.

## 1. Dürfen Crawler hinein?

```bash
curl -s https://www.example.com/robots.txt
```

Suche nach `OAI-SearchBot`, `PerplexityBot`, `Googlebot` und `User-agent: *`. Ob du Trainings-Crawler wie `GPTBot` sperrst, ist eine eigene Entscheidung. OpenAI [beschreibt seine Crawler getrennt](https://developers.openai.com/api/docs/bots).

## 2. Lädt die Seite?

```bash
curl -sIL https://www.example.com/page | grep -i -E "^HTTP|^location|^x-robots-tag"
```

Gut ist: Status 200 nach höchstens einer Weiterleitung und kein `noindex`. Die Regel kann auch im HTML stehen:

```bash
curl -sL https://www.example.com/page | grep -i -o '<meta[^>]*robots[^>]*>'
```

## 3. Steht der Inhalt im HTML?

```bash
curl -sL https://www.example.com/page | grep -c "ein Satz aus deiner Seite"
```

Das Ergebnis `0` heißt: Der Satz fehlt im ausgelieferten HTML. Wahrscheinlich braucht die Seite JavaScript, um ihn anzuzeigen.

## 4. Ist die Adresse eindeutig?

```bash
curl -sL https://www.example.com/page | grep -o '<link[^>]*canonical[^>]*>'
```

Richtig ist eine Zeile mit genau der Adresse, die in der Suche erscheinen soll.

## 5. Stimmen die strukturierten Daten?

Prüfe die Seite mit dem [Schema.org-Validator](https://validator.schema.org/). Vergleiche danach Name, Preis, Währung und Verfügbarkeit mit der sichtbaren Seite. Gültige, aber falsche Daten sind schlechter als keine.

## 6. Beantwortet die Seite ihre Frage?

Lies nur die Überschrift und den ersten Absatz. Beantworten sie die Frage, nach der gesucht wird? Wenn nicht, gehört die Antwort nach oben.

## So liest du das Ergebnis

| Ergebnis | Nächster Schritt |
|---|---|
| Prüfung 1 oder 2 scheitert | Zuerst beheben. Ohne ladbare Seite hilft alles andere nicht |
| Prüfung 3 scheitert | Hauptinhalt im HTML ausliefern |
| Prüfung 4 oder 5 scheitert | Vorlage berichtigen, dann eine zweite Seite testen |
| Nur Prüfung 6 scheitert | Text überarbeiten |
| Alles in Ordnung | Mit [dem Audit](/de/docs/audit/) tiefer prüfen |

## Was ein AEO-Score aussagt

Eine Punktzahl fasst die Prüfungen zusammen, die ein Werkzeug ausgewählt hat. Zwei Werkzeuge können dieselbe Seite verschieden bewerten. Nutze sie, um dieselbe Seite über die Zeit zu vergleichen, nicht als Versprechen für Sichtbarkeit.

## Häufige Fragen

### Bringt mich ein gutes Ergebnis in ChatGPT?

Das kann keine Prüfung versprechen. Sie zeigt nur technische Hindernisse.

### Brauche ich llms.txt?

Für diesen Test nicht. Die Datei ist eine junge Konvention, und uns ist kein Beleg bekannt, dass sie Rankings oder Zitate verbessert. Mehr dazu unter [llms.txt und robots.txt](/de/docs/llms-txt-vs-robots-txt/).
