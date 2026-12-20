---
title: "Agent Fix Generator: twórz llms.txt, robots.txt i JSON-LD"
metaTitle: "Agent Fix Generator: generator llms.txt, robots.txt i JSON-LD"
description: "Jak darmowy Agent Fix Generator tworzy pliki czytelne dla maszyn, których potrzebują agenci AI: llms.txt, reguły robots.txt, JSON-LD i manifest agenta."
metaDescription: "Jak darmowy Agent Fix Generator tworzy pliki czytelne dla maszyn, których potrzebują agenci AI: llms.txt, reguły robots.txt, JSON-LD i manifest agenta."
summary: "Darmowe narzędzie przeglądarkowe generujące llms.txt, reguły robots.txt dla agentów AI, JSON-LD i manifest agenta."
keywords:
  - "Agent Fix Generator"
  - "generator llms.txt"
  - "robots.txt agenci AI"
  - "generator JSON-LD"
  - "manifest agenta"
date: 2026-12-19
weight: 267
category: "Tool"
---

# Agent Fix Generator

[Agent Fix Generator](/pl/tools/agent-fix-generator.html) to darmowe narzędzie przeglądarkowe, które zamienia dane strony w pliki czytelne dla maszyn, których szukają agenci AI. Wszystko działa w przeglądarce: bez konta, wysyłania i serwera.

## Co generuje

- **llms.txt**: krótkie, czytelne dla maszyn podsumowanie strony z danymi kontaktowymi, produktami lub usługami i wpisami FAQ.
- **Reguły robots.txt**: jawne zezwolenia lub blokady dla GPTBot, ClaudeBot, PerplexityBot, Google-Extended i CCBot.
- **JSON-LD**: Organization, WebSite, oferty Product i FAQPage w jednym bloku do skopiowania.
- **Manifest agenta**: szablon `.well-known/agent-manifest.json` z możliwościami i danymi kontaktowymi.

## Jak używać

1. Otwórz [generator](/pl/tools/agent-fix-generator.html).
2. Podaj markę, URL, dane kontaktowe i krótki opis.
3. Zdecyduj, które agenty AI mogą czytać Twoją stronę.
4. Dodaj do trzech produktów lub usług i do trzech wpisów FAQ.
5. Skopiuj lub pobierz każdy plik i opublikuj go w sugerowanej ścieżce.

## Gdzie umieścić pliki

- `llms.txt` w katalogu głównym: `https://your-domain.example/llms.txt`
- `robots.txt` w katalogu głównym, połączony z istniejącymi regułami
- JSON-LD w `<head>` odpowiednich stron
- `agent-manifest.json` w `/.well-known/agent-manifest.json`

## Ograniczenia

Generator nie indeksuje strony i nie sprawdza, co już opublikowano. To narzędzie do budowy, nie audyt. Aby ocenić obecny stan, użyj [Testera gotowości AEO](/pl/tools/aeo-readiness-checker.html) lub [Audytu gotowości AEO](/pl/docs/audit/).

## Następne kroki

- Sprawdź, czy agent naprawdę wykona zadanie, w [Symulatorze zadań agenta](/pl/tools/agent-task-simulator.html).
- Przeczytaj [przewodnik wdrożenia AEO](/pl/docs/implement-aeo/), aby poznać pełną warstwę wykonawczą.
