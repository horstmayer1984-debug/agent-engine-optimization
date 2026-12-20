---
title: "Agent Fix Generator: llms.txt, robots.txt und JSON-LD erstellen"
metaTitle: "Agent Fix Generator: llms.txt, robots.txt und JSON-LD erstellen"
description: "Wie der kostenlose Agent Fix Generator die maschinenlesbaren Dateien erzeugt, die KI-Agenten brauchen: llms.txt, robots.txt-Regeln, JSON-LD und ein Agent-Manifest."
metaDescription: "Wie der kostenlose Agent Fix Generator die maschinenlesbaren Dateien erzeugt, die KI-Agenten brauchen: llms.txt, robots.txt-Regeln, JSON-LD und ein Agent-Manifest."
summary: "Kostenloses Browser-Werkzeug für llms.txt, robots.txt-Regeln für KI-Agenten, JSON-LD und ein Agent-Manifest."
keywords:
  - "Agent Fix Generator"
  - "llms.txt Generator"
  - "robots.txt KI-Agenten"
  - "JSON-LD Generator"
  - "Agent-Manifest"
date: 2026-12-19
weight: 267
category: "Tool"
---

# Agent Fix Generator

Der [Agent Fix Generator](/de/tools/agent-fix-generator.html) ist ein kostenloses Browser-Werkzeug, das aus Ihren Website-Angaben die maschinenlesbaren Dateien erzeugt, nach denen KI-Agenten suchen. Alles läuft in Ihrem Browser: kein Konto, kein Upload, kein Server.

## Was er erzeugt

- **llms.txt**: eine kurze, maschinenlesbare Zusammenfassung Ihrer Website mit Kontaktdaten, Produkten oder Leistungen und FAQ-Einträgen.
- **robots.txt-Regeln**: explizite Erlaubnis- oder Sperreinträge für GPTBot, ClaudeBot, PerplexityBot, Google-Extended und CCBot.
- **JSON-LD**: Organization, WebSite, Produktangebote und FAQPage in einem kopierbaren Block.
- **Agent-Manifest**: eine Vorlage für `.well-known/agent-manifest.json` mit Fähigkeiten und Kontaktdaten.

## So verwenden Sie ihn

1. Öffnen Sie den [Generator](/de/tools/agent-fix-generator.html).
2. Tragen Sie Marke, URL, Kontaktdaten und eine kurze Beschreibung ein.
3. Entscheiden Sie, welche KI-Agenten Ihre Website lesen dürfen.
4. Fügen Sie bis zu drei Produkte oder Leistungen und bis zu drei FAQ-Einträge hinzu.
5. Kopieren oder laden Sie jede Datei herunter und veröffentlichen Sie sie am vorgeschlagenen Pfad.

## Wohin die Dateien gehören

- `llms.txt` ins Wurzelverzeichnis: `https://ihre-domain.example/llms.txt`
- `robots.txt` ins Wurzelverzeichnis, zusammengeführt mit bestehenden Regeln
- JSON-LD in den `<head>` der relevanten Seiten
- `agent-manifest.json` unter `/.well-known/agent-manifest.json`

## Grenzen

Der Generator durchsucht Ihre Website nicht und prüft nicht, was bereits veröffentlicht ist. Er ist ein Bauwerkzeug, kein Audit. Für eine Bestandsaufnahme nutzen Sie den [AEO-Bereitschaftstest](/de/tools/aeo-readiness-checker.html) oder das [AEO-Readiness-Audit](/de/docs/audit/).

## Nächste Schritte

- Prüfen Sie mit dem [Agent Task Simulator](/de/tools/agent-task-simulator.html), ob ein Agent eine Aufgabe tatsächlich erledigen kann.
- Lesen Sie den [AEO-Umsetzungsleitfaden](/de/docs/implement-aeo/) für die vollständige Ausführungsschicht.
