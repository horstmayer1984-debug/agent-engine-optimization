---
title: "Przepływy pracy API Arazzo dla agentów AI"
metaTitle: "Przepływy pracy API Arazzo dla agentów AI: Przewodnik AEO"
date: 2026-05-17
weight: 223
category: "Architecture"
description: "Arazzo definiuje czytelne dla maszyn przepływy pracy API na bazie OpenAPI. Dowiedz się, dlaczego ma to znaczenie dla agentów AI, MCP i SEO warstwy wykonania."
metaDescription: "Arazzo definiuje czytelne dla maszyn przepływy pracy API na bazie OpenAPI. Dowiedz się, dlaczego ma to znaczenie dla agentów AI, MCP i SEO warstwy wykonania."
summary: "Praktyczny przewodnik po Arazzo dla agentów AI, wyjaśniający opisy przepływów pracy, sekwencjonowanie OpenAPI, kryteria sukcesu i wzorce wdrożenia AEO."
keywords:
  - specyfikacja Arazzo
  - przepływy pracy API dla agentów AI
  - OpenAPI Arazzo
  - API gotowe na agentów
  - SEO warstwy wykonania
---

# Przepływy pracy API Arazzo dla agentów AI

Arazzo ma znaczenie dla AEO, ponieważ OpenAPI opisuje pojedyncze operacje API, ale agenci często potrzebują całych przepływów pracy. Zadanie rezerwacji, wyceny, zakupu lub wdrożenia może wymagać kilku wywołań API w odpowiedniej kolejności. Arazzo daje zespołom czytelny dla maszyn sposób opisywania tych sekwencji.

## Czym jest Arazzo

OpenAPI Initiative opisuje Arazzo jako specyfikację służącą do wyrażania sekwencji wywołań API oraz ich zależności w celu osiągnięcia określonego rezultatu. Uzupełnia ono OpenAPI, zamiast je zastępować.

Źródła pierwotne:

- [OpenAPI Initiative: Specyfikacja Arazzo](https://www.openapis.org/arazzo-specification)
- [Specyfikacja Arazzo](https://spec.openapis.org/arazzo/latest.html)
- [Specyfikacja OpenAPI](https://spec.openapis.org/oas/v3.1.0.html)

## Dlaczego samo OpenAPI nie wystarcza

OpenAPI doskonale opisuje punkty końcowe. Informuje programistę lub maszynę, jakie operacje istnieją, jakie parametry przyjmują i jakie odpowiedzi zwracają.

Jednak wiele rzeczywistych zadań wymaga kolejności:

1. Wyszukaj dostępne usługi.
2. Wybierz jedną usługę.
3. Sprawdź dostępne terminy.
4. Utwórz rezerwację.
5. Potwierdź rezerwację.

Jeśli agent widzi tylko pojedyncze punkty końcowe, musi sam wywnioskować sekwencję. Może to działać w prostych API, ale staje się kruche, gdy w grę wchodzą zależności, tokeny, stan lub reguły walidacji.

## OpenAPI vs Arazzo vs MCP

| Warstwa | Główne zadanie | Korzyść dla agenta |
|---|---|---|
| OpenAPI | Opisuje operacje API | Zrozumienie dostępnych punktów końcowych |
| Arazzo | Opisuje przepływy pracy między operacjami | Zrozumienie, jak ukończyć zadanie |
| MCP | Udostępnia wywoływalne narzędzia i zasoby | Wywoływanie akcji przez interfejs agenta |

[Przewodnik MCP vs API](/pl/docs/mcp-vs-api-for-agents/) wyjaśnia warstwę narzędziową. Arazzo pomaga udokumentować logikę przepływu pracy stojącą za tymi narzędziami.

## Gdzie Arazzo pasuje w AEO

AEO jest najsilniejsze wtedy, gdy agenci mogą przejść przez następującą sekwencję:

1. Odkrycie usługi.
2. Zrozumienie możliwości.
3. Odczytanie ograniczeń.
4. Wykonanie przepływu pracy.
5. Weryfikacja wyniku.

Arazzo wspiera kroki od 2 do 5, czyniąc wieloetapowe przepływy pracy jawnymi. Jest szczególnie użyteczne dla [warstwy wykonania](/pl/docs/execution-layer/), gdzie agent musi zrobić coś więcej niż tylko pobrać treść.

## Mocne przypadki użycia

| Przypadek użycia | Dlaczego Arazzo pomaga |
|---|---|
| Kasa e-commerce | Koszyk, wysyłka, podatki, płatność i potwierdzenie następują po sobie |
| Zapytanie ofertowe B2B | Kwalifikowalność, konfiguracja, wycena i wysłanie zależą od siebie |
| Rezerwacja podróży | Dostępność, zasady taryfowe, dane pasażera i potwierdzenie są uporządkowane |
| Onboarding SaaS | Konfiguracja przestrzeni roboczej, użytkownika, rozliczeń i uprawnień ma zależności |
| Eskalacja wsparcia | Utworzenie zgłoszenia, klasyfikacja, załącznik i routing wymagają stanu |
| Przepływ finansowy | Ujawnienia, kwalifikowalność i zgoda muszą nastąpić przed akcją |

[Lista kontrolna aplikacji webowych gotowych na agentów](/pl/docs/agent-ready-web-apps/) omawia sposób projektowania leżącej u podstaw powierzchni produktu.

## Co zawrzeć w przepływie pracy Arazzo

Co najmniej udokumentuj:

- cel przepływu pracy
- wymagane dane wejściowe
- uporządkowane kroki
- źródłowe operacje OpenAPI
- zależności między krokami
- kryteria sukcesu
- dane wyjściowe
- stany błędów
- oczekiwania dotyczące ponawiania i idempotentności

Kryteria sukcesu są szczególnie ważne. Agenci muszą wiedzieć, co oznacza „gotowe”.

## Przykładowy kształt przepływu pracy

Dla API rezerwacji wizyt:

| Krok | Operacja | Wyjście używane później |
|---|---|---|
| 1 | `list_services` | `service_id` |
| 2 | `list_available_slots` | `slot_id` |
| 3 | `create_booking` | `booking_id` |
| 4 | `get_booking` | potwierdzony status |

Bez dokumentacji przepływu pracy agent może najpierw wywołać niewłaściwy punkt końcowy lub pominąć krok potwierdzenia.

## Ścieżka wdrożenia

1. Uporządkuj swój dokument OpenAPI.
2. Wybierz trzy przepływy pracy o wysokiej wartości.
3. Napisz opisy Arazzo dla tych przepływów pracy.
4. Przetestuj je za pomocą agenta lub silnika uruchamiającego przepływy.
5. Podlinkuj dokumenty przepływów z dokumentacji API oraz `llms.txt`.
6. Opakuj te same przepływy jako narzędzia MCP tam, gdzie to przydatne.

Utrzymuje to system na solidnych podstawach: OpenAPI opisuje operacje, Arazzo opisuje sekwencjonowanie, a MCP udostępnia wywoływalne narzędzia.

## Często zadawane pytania

### Czy Arazzo zastępuje OpenAPI?

Nie. Uzupełnia OpenAPI, opisując przepływy pracy wykorzystujące operacje OpenAPI.

### Czy Arazzo jest tylko dla agentów AI?

Nie. Jest przydatne do dokumentacji, generowania SDK, testowania i zgodności. Agenci AI to jeden z mocnych przypadków użycia.

### Czy potrzebuję Arazzo przed MCP?

Nie zawsze. W przypadku prostych narzędzi MCP może wystarczyć. W przypadku wieloetapowych przepływów pracy Arazzo pomaga uczynić proces jawnym.

### Jaki jest aspekt SEO?

Arazzo nie jest czynnikiem rankingowym. Poprawia gotowość warstwy wykonania, czyniąc przepływy pracy czytelnymi dla maszyn.

### Które przepływy pracy należy udokumentować jako pierwsze?

Zacznij od przepływów pracy powiązanych z przychodami, rozwiązywaniem zgłoszeń wsparcia, rezerwacjami, onboardingiem lub akcjami wrażliwymi na zgodność.
