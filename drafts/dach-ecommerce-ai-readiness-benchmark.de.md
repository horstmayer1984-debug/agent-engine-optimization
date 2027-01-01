---
title: "DACH-Benchmark zur KI-Bereitschaft: Was 32 Handels-Startseiten zeigen"
metaTitle: "DACH-Benchmark 2026: KI-Bereitschaft im E-Commerce"
date: 2026-12-27
draft: true
weight: 269
category: "Analysis"
description: "Eigene Messung an 32 Handels-Startseiten aus Deutschland, Österreich und der Schweiz: llms.txt, JSON-LD und Zugang für Bots."
metaDescription: "Eigene Messung an 32 Handels-Startseiten aus DACH: llms.txt, JSON-LD und Zugang für deklarierte Bots."
summary: "Anonymisierte eigene Messung von 32 Handels-Startseiten aus DACH vom 20. Dezember 2026, mit absoluten Zahlen, Unsicherheit und klaren Grenzen."
keywords:
  - DACH E-Commerce Benchmark
  - KI-Bereitschaft Onlineshop
  - llms.txt Verbreitung
  - JSON-LD Onlineshop
---

# DACH-Benchmark zur KI-Bereitschaft: Was 32 Handels-Startseiten zeigen

Am 20. Dezember 2026 wollten wir 50 bekannte Handelswebsites aus Deutschland, Österreich und der Schweiz mit automatischen, passiven Aufrufen der Startseite prüfen. Für 32 davon liegen brauchbare Ergebnisse vor. Die Ergebniszahlen stammen aus dem letzten Lauf dieses Tages, die Angabe zur Wiederholbarkeit aus allen Läufen des Tages. Sie erscheinen nur als Summen.

**Beleggrad: SEEN.** Jede Zahl auf dieser Seite haben wir selbst gemessen. Einordnungen sind als solche gekennzeichnet.

## Zwei Kern-Erkenntnisse

### 1. Strukturierte Daten sind verbreitet, llms.txt nicht

- **20 von 32 Startseiten (62,5 %)** boten keine `llms.txt` an.
- **5 von 32 Startseiten (15,6 %)** hatten keinen lesbaren JSON-LD-Block.

Unsere Einordnung: Der etablierte Standard ist auf den meisten Startseiten angekommen, die neuere Konvention nicht. `llms.txt` ist weiterhin eine junge Konvention, und dieser Benchmark belegt nicht, dass sie Rankings oder Zitate verbessert. Den Unterschied erklärt der Leitfaden [llms.txt und robots.txt](/de/docs/llms-txt-vs-robots-txt/).

### 2. Jede dritte Website ließ sich nicht messen

**16 von 50 Websites (32,0 %)** lieferten unserem deklarierten Prüfprogramm keine Seite: Neun antworteten mit HTTP 403, fünf mit Verbindungsfehlern, zwei mit einer Zeitüberschreitung. Zwei weitere lieferten eine Seite ohne verwertbaren Inhalt und wurden ausgeschlossen.

Unsere Einordnung: Andere deklarierte Bots könnten auf ähnliche Grenzen stoßen. Einzelne KI-Crawler haben wir nicht getestet. Wer von Agenten gefunden werden will, sollte neben dem Markup auch die Firewall-Regeln prüfen. Mehr dazu unter [KI-Crawler und robots.txt](/de/docs/ai-crawlers-robots-txt/).

## Alle Ergebnisse

| Signal | Anzahl | Anteil | 95-%-Intervall |
|---|---|---|---|
| Keine `llms.txt` | 20 von 32 | 62,5 % | 45,3 bis 77,1 % |
| Kein JSON-LD auf der Startseite | 5 von 32 | 15,6 % | 6,9 bis 31,8 % |
| Website nicht messbar | 16 von 50 | 32,0 % | 20,8 bis 45,8 % |

## Methodik und Grenzen

{{< callout >}}
Rein technische Vorprüfung öffentlich abrufbarer Daten, keine Rechtsberatung.
{{< /callout >}}

- **Auswahl:** 50 bekannte Handelswebsites, von Hand gewählt. Die Stichprobe ist nicht repräsentativ für alle Shops der Region.
- **Umfang:** nur die Startseite, je Lauf ein Aufruf mit Chromium, keine Klicks, keine Formulare. Produktseiten können JSON-LD enthalten, das wir nicht gesehen haben.
- **Rücksicht:** Die `robots.txt` wurde beachtet, das Prüfprogramm wies sich mit eigenem User-Agent aus, zwischen den Websites lag eine Pause.
- **Wiederholbarkeit:** Alle 32 Websites wurden an diesem Tag mehrfach geprüft. Die Ergebnisse zu JSON-LD und `llms.txt` waren bei jeweils 31 von 32 Websites in allen Läufen gleich.
- **Tracking:** Wir haben in diesem Lauf auch auf Tracking geprüft, veröffentlichen die Zahlen aber nicht. Die Regeln haben Skripte von googletagmanager.com nicht gemeldet, wenn ein Consent-Banner erkannt wurde. Die Werte wären zu niedrig.
- **Unsicherheit:** Bei 32 Websites sind die 95-%-Intervalle breit.
- **Anonymität:** Wir nennen keine Websites und veröffentlichen keine Einzelergebnisse.

## So prüfen Sie Ihre eigene Website

1. Rufen Sie `/llms.txt` auf Ihrer Domain auf. Kommt eine Fehlerseite, entscheiden Sie, ob Sie die Datei anbieten möchten.
2. Suchen Sie im Quelltext der Startseite und einer Produktseite nach `application/ld+json`.
3. Öffnen Sie Ihre Startseite in einem privaten Fenster mit aktivem Netzwerk-Tab und klicken Sie nicht auf das Banner. Achten Sie auf Anfragen an Analyse- oder Werbedienste.
4. Prüfen Sie in den Firewall-Protokollen, ob deklarierte Bots HTTP 403 erhalten.

Der kostenlose [AEO-Bereitschaftstest](/de/tools/aeo-readiness-checker.html) führt Sie im Browser durch die einzelnen Punkte. Für die nächsten Schritte hilft die [AEO- und SEO-Checkliste](/de/docs/aeo-seo-checklist/).

## Häufig gestellte Fragen

### Ist dieser Benchmark repräsentativ?

Nein. Er umfasst 32 bekannte Handelswebsites, die von Hand gewählt wurden. Er zeigt eine Momentaufnahme und keinen Marktdurchschnitt.

### Schadet eine fehlende llms.txt der Sichtbarkeit?

Das kann dieser Benchmark nicht beantworten. Gemessen wurde, ob die Datei vorhanden ist oder auf der Startseite genannt wird, nicht ihre Wirkung.

### Welche Websites wurden geprüft?

Wir veröffentlichen keine Namen, weil eine automatische Prüfung der Startseite im Einzelfall falsch liegen kann.
