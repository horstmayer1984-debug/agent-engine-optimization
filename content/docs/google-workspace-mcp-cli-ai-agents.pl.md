---
title: "Serwery MCP i CLI Google Workspace dla agentów AI: terminy, OAuth i zarządzanie"
metaTitle: "Google Workspace MCP i CLI dla agentów AI (terminy 2027)"
date: 2026-12-03
weight: 264
category: "Guide"
description: "Co programiści i administratorzy muszą wiedzieć o ogłoszeniu Google z 24 listopada 2026 r. dotyczącym serwerów MCP i CLI Workspace: egzekwowanie od 1 lutego 2027 r., rozliczenia Scaled od 1 kwietnia 2027 r., OAuth is_agentic i HITL."
metaDescription: "Google Workspace wymaga od agentów AI korzystania z serwerów MCP lub Workspace CLI zamiast REST od 1 lutego 2027 r., z rozliczeniami Scaled od 1 kwietnia 2027 r. i flagą OAuth is_agentic."
summary: "Podsumowanie aktualizacji Google Workspace z 24 listopada 2026 r.: zarządzane serwery MCP i CLI zastępujące bezpośredni dostęp REST dla agentów AI, terminy na 2027 r., flaga OAuth is_agentic, potwierdzenia człowieka i logi audytu."
keywords:
  - Google Workspace MCP serwer
  - Google Workspace CLI
  - is_agentic OAuth
  - agenty AI Workspace 2027
  - human-in-the-loop Workspace
  - zarządzanie MCP
---

# Serwery MCP i CLI Google Workspace dla agentów AI: terminy, OAuth i zarządzanie

24 listopada 2026 roku Google ogłosił ogólną dostępność (GA) hostowanych przez Google **serwerów Model Context Protocol (MCP) dla Workspace** oraz oficjalnego narzędzia **Google Workspace CLI**, wraz ze standaryzowanymi poziomami użycia i nowymi kontrolami administracyjnymi ([Google Workspace Updates Blog, 24 listopada 2026 r.](https://workspaceupdates.googleblog.com/2026/11/mcp-servers-cli-standardized-usage-tiers-now-available.html)). Dla zespołów AEO i inżynieryjnych wyznacza to konkretne wymagania interfejsowe i terminy odejścia od bezpośrednich wywołań REST przez agenty.

## Serwery MCP i Workspace CLI zastępują bezpośrednie REST API dla agentów AI

Google wskazuje wprost, że **agenty AI lub podobne narzędzia dostępowe muszą używać serwerów MCP Workspace lub Workspace CLI** do odczytu i zapisu danych Workspace zamiast bezpośredniego wywoływania interfejsów REST API ([Google Workspace Updates, 24 listopada 2026 r.](https://workspaceupdates.googleblog.com/2026/11/mcp-servers-cli-standardized-usage-tiers-now-available.html)):

- **Serwery MCP Workspace:** oparte na otwartym standardzie MCP serwery zarządzane przez Google, pozwalające agentom chmurowym i webowym wywoływać gotowe narzędzia w Gmailu, Dysku Google, Dokumentach, Arkuszach, Prezentacjach, Kalendarzu, Czacie oraz Zadaniach (wkrótce także Google Keep).
- **Workspace CLI:** interfejs wiersza poleceń dla terminali deweloperskich, maszyn wirtualnych i piaskownic kontenerowych, wyposażony w spakietowane umiejętności agentów, dynamiczne wykrywanie poleceń i logowanie z ograniczonym zakresem.

Według Google dedykowane warstwy MCP i CLI zmniejszają zużycie tokenów oraz opóźnienia w porównaniu z pobieraniem surowych danych wiersz po wierszu przez REST i centralizują kontrolę bezpieczeństwa.

## Kluczowe daty i poziomy użycia

| Kamień milowy | Data | Co się zmienia |
|---|---|---|
| Ogłoszenie i wdrożenie GA | **24 listopada 2026 r.** | Serwery MCP Workspace, Workspace CLI, kontrole HITL/audytu oraz poziomy Standard i Scaled ruszają w 2-tygodniowym wdrożeniu |
| Techniczne egzekwowanie dla agentów AI | **1 lutego 2027 r.** | Agenty AI muszą korzystać z serwerów MCP Workspace lub Workspace CLI zamiast bezpośrednich wywołań Workspace REST API |
| Start rozliczeń poziomu Scaled | **1 kwietnia 2027 r.** | Rozpoczyna się naliczanie opłat w poziomie **Scaled** za zużycie powyżej dziennych limitów darmowych (API Gmaila, Kalendarza i Dysku oraz Workspace CLI i serwery MCP); projekty bez akcji przechodzą na limity poziomu Standard |

Google podaje także, że ponad **99% aktywnych deweloperów** mieści się w bezpłatnych limitach poziomu **Standard**, a projekty używane wyłącznie wewnętrznie mogą zostać oznaczone przez administratorów jako wewnętrzne.

## Nowe mechanizmy: flaga OAuth `is_agentic`, potwierdzenia człowieka i logi audytu

Aby zapewnić organizacjom pełną widoczność i kontrolę nad danymi, Google wprowadził trzy główne mechanizmy:

1. **Flaga klienta OAuth `is_agentic`:** w konsoli Google Cloud programiści konfigurujący klientów OAuth 2.0 dla agentów AI muszą zaznaczyć opcję **„Use this client for an AI-powered agent (`is_agentic`)”** (utrzymując tradycyjne funkcje nieagentowe na osobnym kliencie OAuth), dzięki czemu agenty zewnętrzne identyfikują się podczas autoryzacji i mogą być zarządzane w konsoli administratora.
2. **Potwierdzenia przez człowieka (*Human-in-the-loop*, HITL):** administratorzy mogą w sekcji *Bezpieczeństwo > Kontrola API* ustawiać reguły wymagające potwierdzenia użytkownika przy wrażliwych operacjach w narzędziach AI firm trzecich, takich jak odczyt plików zewnętrznych czy udostępnianie danych, pozostawiając rutynowe czynności (np. tworzenie wersji roboczych) bez zbędnych przerw.
3. **Logi audytu administratora i automatyczne DLP:** istniejące reguły DLP poziomu użytkownika działają automatycznie podczas pracy agenta, a **logi audytu administratora** rejestrują działania agentów i potwierdzenia użytkowników obok wymogów nowego Workspace AI Tools Addendum ograniczającego długotrwałe przechowywanie danych i scraping API.

Więcej o architekturze bezpieczeństwa znajdziesz w materiałach [Autoryzacja MCP przez OAuth dla agentów AI](/pl/docs/mcp-authorization-oauth-ai-agents/), [Bezpieczne interfejsy: API, MCP i WebMCP](/pl/docs/agent-security-secure-interfaces/) oraz [Dostęp i tożsamość agentów](/pl/docs/agent-security-agent-access-and-identity/).

## Często zadawane pytania

### Czy agenty AI będą mogły wywoływać bezpośrednio REST API Google Workspace w 2027 roku?

Nie. Zgodnie z [komunikatem Google z 24 listopada 2026 r.](https://workspaceupdates.googleblog.com/2026/11/mcp-servers-cli-standardized-usage-tiers-now-available.html) agenty AI muszą korzystać z serwerów MCP Workspace lub Workspace CLI zamiast bezpośrednich wywołań REST API, a **techniczne egzekwowanie rozpoczyna się 1 lutego 2027 r.**

### Czym jest `is_agentic` w konfiguracji OAuth Google Workspace?

`is_agentic` to opcja klienta OAuth 2.0 (*„Use this client for an AI-powered agent (`is_agentic`)”*) w Google Cloud console, która jednoznacznie oznacza klientów używanych przez agenty AI, umożliwiając administratorom Workspace zarządzanie uprawnieniami, wymuszanie potwierdzeń użytkownika i przegląd logów audytu.
