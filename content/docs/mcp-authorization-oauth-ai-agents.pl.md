---
title: "Autoryzacja MCP: OAuth dla agentów AI"
metaTitle: "Autoryzacja MCP dla agentów AI: przewodnik OAuth"
date: 2026-05-17
weight: 114
category: "Architecture"
description: "Autoryzacja MCP określa, jak agenty AI uzyskują dostęp do ograniczonych narzędzi przez HTTP. Poznaj OAuth, metadane chronionych zasobów oraz implikacje dla AEO."
metaDescription: "Autoryzacja MCP określa, jak agenty AI uzyskują dostęp do ograniczonych narzędzi przez HTTP. Poznaj OAuth, metadane chronionych zasobów oraz implikacje dla"
summary: "Praktyczny przewodnik po autoryzacji MCP dla agentów AI, obejmujący przepływy OAuth, metadane chronionych zasobów, rejestrację klientów, zakresy (scopes) i gotowość AEO."
keywords:
  - autoryzacja MCP
  - MCP OAuth
  - autoryzacja agentów AI
  - metadane chronionych zasobów
  - kontrola dostępu agentów
---

# Autoryzacja MCP: OAuth dla agentów AI

Autoryzacja MCP ma znaczenie, ponieważ narzędzia agentów często wymagają ograniczonego dostępu. Publiczne narzędzia można odkrywać swobodnie, ale rzeczywiste przepływy pracy potrzebują tożsamości, zgody, zakresów (scopes) i ścieżek audytu. Specyfikacja autoryzacji MCP wyjaśnia, w jaki sposób transporty MCP oparte na HTTP mogą wykorzystywać autoryzację w stylu OAuth dla ograniczonych serwerów MCP.

## Co mówi specyfikacja MCP

Specyfikacja autoryzacji Model Context Protocol definiuje możliwości autoryzacji na poziomie transportu dla transportów opartych na HTTP. Obecna specyfikacja odwołuje się do OAuth, metadanych chronionych zasobów, dynamicznej rejestracji klientów oraz wymagań bezpieczeństwa.

Główne źródła:

- [Specyfikacja autoryzacji MCP](https://modelcontextprotocol.io/specification/2025-11-25/basic/authorization)
- [Mapa drogowa MCP 2026](https://modelcontextprotocol.io/development/roadmap)
- [Przewodnik MCP vs API w tym serwisie](/pl/docs/mcp-vs-api-for-agents/)

## Dlaczego autoryzacja jest kwestią AEO

[Warstwa wykonawcza](/pl/docs/execution-layer/) nie jest użyteczna, jeśli każda akcja jest publiczna lub jeśli każda akcja wymaga od człowieka ręcznego kopiowania poświadczeń. Agenty potrzebują kontrolowanego dostępu.

Przykłady:

- agent zakupowy sprawdza ceny kontraktowe
- agent wsparcia odczytuje status zgłoszenia
- agent turystyczny modyfikuje rezerwację
- agent finansowy pobiera faktury
- agent programistyczny otwiera narzędzie wdrożeniowe

Każdy przepływ pracy potrzebuje jasnej odpowiedzi: w imieniu kogo działa agent, co może zrobić, jak długo trwa dostęp i w jaki sposób można go cofnąć?

## Publiczny MCP vs ograniczony MCP

| Typ serwera MCP | Przykład | Potrzeba autoryzacji |
|---|---|---|
| Publiczny tylko do odczytu | Katalog produktów, wyszukiwanie dokumentacji, publiczne ceny | Zazwyczaj brak |
| Publiczna akcja | Zapis na newsletter, publiczne zapytanie ofertowe | Niskotarciowe mechanizmy przeciw nadużyciom |
| Odczyt w zakresie użytkownika | Dane konta, status zamówienia | OAuth i zgoda użytkownika |
| Zapis w zakresie użytkownika | Rezerwacja, płatność, anulowanie | Silne zakresy, potwierdzenie, logi audytu |
| Narzędzie administratora | Wdrożenie, ustawienia rozliczeń | Zatwierdzenie przez człowieka i ścisła polityka |

Większość firm powinna zacząć od publicznych narzędzi tylko do odczytu lub publicznych akcji niskiego ryzyka, zanim udostępni narzędzia w zakresie użytkownika.

## Kluczowe pojęcia autoryzacji

| Pojęcie | Znaczenie dla agentów |
|---|---|
| Właściciel zasobu | Użytkownik lub organizacja, w imieniu której działa agent |
| Klient MCP | Klient agenta żądający dostępu |
| Serwer autoryzacji | System wydający tokeny |
| Metadane chronionych zasobów | Informacje czytelne dla maszyn o serwerach autoryzacji |
| Zakres (Scope) | Konkretne uprawnienie, np. odczyt zamówień lub utworzenie rezerwacji |
| Token dostępu | Poświadczenie używane do żądania MCP |

Pojęcia te nie są nowe, ale agenty czynią je ważniejszymi, ponieważ aktorem nie zawsze jest już człowiek w przeglądarce.

## Lista kontrolna wdrożenia

1. Sklasyfikuj narzędzia MCP według ryzyka.
2. Oddziel publiczne narzędzia odkrywania od narzędzi ograniczonych.
3. Definiuj zakresy według akcji, a nie według szerokich obszarów produktu.
4. Publikuj metadane autoryzacji tam, gdzie klienci mogą je odkryć.
5. Używaj krótkotrwałych tokenów dla akcji wyższego ryzyka.
6. Loguj tożsamość agenta, tożsamość użytkownika, nazwę narzędzia, podsumowanie danych wejściowych i status wyniku.
7. Dodaj potwierdzenie przez człowieka dla akcji nieodwracalnych lub kosztownych.

[Przewodnik po obserwowalności i barierach ochronnych agentów](/pl/docs/agent-observability-guardrails/) rozwija ten temat w kierunku monitorowania operacyjnego.

## Przykładowe projektowanie zakresów

| Zły zakres | Lepsze zakresy |
|---|---|
| `account_access` | `orders.read`, `orders.cancel`, `invoices.read` |
| `booking` | `availability.read`, `booking.create`, `booking.cancel` |
| `admin` | `users.invite`, `billing.read`, `settings.update` |

Agenty działają lepiej, gdy zakresy są jawne. Zespoły bezpieczeństwa pracują lepiej, gdy zakresy mapują się na akcje biznesowe.

## Wymagania dokumentacyjne AEO

Jeśli Twoja witryna oferuje ograniczone narzędzia MCP, publiczna dokumentacja powinna wyjaśniać:

- jakie narzędzia istnieją
- które narzędzia są publiczne
- które wymagają autoryzacji
- jakie zakresy są wymagane
- czy wymagany jest krok potwierdzenia przez człowieka
- jak działają logi i cofanie dostępu

Dodaj linki do tej dokumentacji w [llms.txt](/pl/docs/programming-llms-txt/), aby agenty mogły odkryć model dostępu przed próbą wywołania narzędzi.

## Częste błędy

| Błąd | Dlaczego zawodzi |
|---|---|
| Jeden szeroki token dla wszystkich narzędzi | Zbyt duża sprawczość i słaba audytowalność |
| Brak publicznej dokumentacji możliwości | Agenty nie mogą zaplanować dostępu |
| Długotrwałe tokeny dla akcji zapisu | Większe szkody w razie przejęcia |
| Brak ścieżki cofnięcia dostępu | Użytkownicy nie mogą zatrzymać delegowanego dostępu |
| Traktowanie tożsamości agenta jak tożsamości użytkownika | Rozmywa odpowiedzialność |

## Często zadawane pytania

### Czy każdy serwer MCP potrzebuje OAuth?

Nie. Publiczne serwery tylko do odczytu mogą nie wymagać autoryzacji. Narzędzia ograniczone lub w zakresie użytkownika zazwyczaj jej potrzebują.

### Czy autoryzacja MCP jest gotowa do produkcji?

Specyfikacja istnieje i ewoluuje. Zespoły powinny śledzić bieżącą wersję i weryfikować kompatybilność klient/serwer przed użyciem produkcyjnym.

### Czym są metadane chronionych zasobów?

To metadane, które pomagają klientom MCP zidentyfikować serwery autoryzacji powiązane z chronionym zasobem.

### Jak wpływa to na AEO?

Agenty chętniej korzystają z usług, które jasno opisują dostępne narzędzia, uprawnienia i przepływy dostępu.

### Czy agenty powinny otrzymywać dostęp administratora?

Wyłącznie w ściśle kontrolowanych środowiskach wewnętrznych z silnym logowaniem, zatwierdzaniem i możliwością cofnięcia dostępu.

## Powiązane przewodniki

* [Bezpieczne interfejsy dla agentów: wzmacnianie API, MCP i WebMCP](/pl/docs/agent-security-secure-interfaces/)
* [Przegląd bezpieczeństwa agentów](/pl/docs/agent-security/)
* [Interfejsy agentów Open Source: MCP i WebMCP](/pl/docs/open-source-agent-interfaces/)
