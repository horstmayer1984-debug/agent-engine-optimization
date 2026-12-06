---
title: "MCP Resources vs Tools vs Prompts: praktyczna różnica"
metaTitle: "MCP Resources vs Tools vs Prompts: praktyczna różnica"
date: 2026-05-23
weight: 245
category: "Guide"
description: "Porównaj zasoby (resources), narzędzia (tools) i prompty (prompts) w MCP. Dowiedz się, co robi każda funkcja, kiedy jej używać i jak projektować jaśniejsze integracje agentów."
metaDescription: "Porównaj zasoby (resources), narzędzia (tools) i prompty (prompts) w MCP. Dowiedz się, co robi każda funkcja, kiedy jej używać i jak projektować jaśniejsze"
summary: "Praktyczne porównanie zasobów, narzędzi i promptów MCP dla programistów budujących systemy czytelne dla agentów oraz integracje Model Context Protocol."
keywords:
  - MCP resources
  - MCP tools
  - MCP prompts
  - funkcje Model Context Protocol
  - integracje agentów
---

# MCP Resources vs Tools vs Prompts: praktyczna różnica

Zasoby MCP (resources) dostarczają kontekst, narzędzia (tools) wykonują akcje, a prompty (prompts) dostarczają instrukcje wielokrotnego użytku. Różnica ma znaczenie, ponieważ słaby projekt MCP czyni agenty zawodnymi: dane nie powinny być udostępniane jako akcje, akcje nie powinny być ukrywane w promptach, a prompty nie powinny zastępować ustrukturyzowanych definicji możliwości.

## Krótka wersja

Model Context Protocol ma kilka funkcji serwera. Trzy najważniejsze są udokumentowane jako [resources](https://modelcontextprotocol.io/docs/concepts/resources), [tools](https://modelcontextprotocol.io/docs/concepts/tools) oraz [prompts](https://modelcontextprotocol.io/docs/concepts/prompts).

Używaj ich w ten sposób:

- resources: „Oto kontekst, który możesz przeczytać”.
- tools: „Oto coś, co możesz zrobić”.
- prompts: „Oto szablon przepływu pracy, który użytkownik może wybrać”.

Szerszy kontekst znajdziesz w artykułach [MCP vs API dla agentów](/pl/docs/mcp-vs-api-for-agents/), [MCP Registry](/pl/docs/mcp-registry-guide/) oraz [przewodnik deweloperski po AEO](/pl/docs/developers-guide-aeo/).

## Tabela porównawcza

| Funkcja | Najlepsze zastosowanie | Kto zazwyczaj ją inicjuje | Przykład |
|---|---|---|---|
| Resources | Udostępnianie danych i kontekstu | Klient lub aplikacja hosta | Plik, schemat, katalog produktów, README |
| Tools | Wykonywanie akcji lub obliczeń | Model, pod kontrolą użytkownika/klienta | Utwórz zgłoszenie, odpytaj bazę danych, oblicz wycenę |
| Prompts | Oferowanie powtarzalnych przepływów pracy | Polecenie lub wybór kontrolowany przez użytkownika | „Przejrzyj ten kod” lub „Przygotuj notatki do wydania” |

Ten podział utrzymuje integracje w zrozumiałej formie. Agenty mogą lepiej rozumować, gdy granice możliwości są oczywiste.

## Do czego służą zasoby MCP (resources)

Zasoby służą do dostarczania kontekstu. Specyfikacja MCP mówi, że zasoby pozwalają serwerom udostępniać dane, takie jak pliki, schematy baz danych lub informacje specyficzne dla aplikacji. Każdy zasób ma URI i może zawierać metadane, takie jak typ MIME, rozmiar, tytuł i adnotacje.

Dobre przykłady zasobów:

- `file:///project/README.md`
- schemat bazy danych
- migawka katalogu produktów
- dokumentacja endpointu API
- bieżąca konfiguracja projektu
- dokument polityki

Zasoby powinny być na tyle stabilne, aby model mógł je zbadać lub się do nich odwołać. Ich odczyt nie powinien zmieniać stanu biznesowego.

## Do czego służą narzędzia MCP (tools)

Narzędzia służą do wykonywania akcji. Oficjalna specyfikacja narzędzi mówi, że serwery MCP mogą udostępniać narzędzia, które modele językowe mogą wywoływać w celu interakcji z zewnętrznymi systemami, takimi jak API, bazy danych czy obliczenia.

Dobre przykłady narzędzi:

- `create_issue`
- `get_order_status`
- `calculate_shipping_quote`
- `search_inventory`
- `submit_refund_request`
- `run_lighthouse_audit`

Narzędzia potrzebują schematów, walidacji, limitów zapytań, kontroli dostępu i logów audytu. Strona [bariery ochronne i obserwowalność agentów](/pl/docs/agent-observability-guardrails/) jest tu szczególnie istotna.

## Do czego służą prompty MCP (prompts)

Prompty to szablony wielokrotnego użytku. Pomagają użytkownikom lub klientom uruchomić znany przepływ pracy z argumentami. Prompt może zbierać instrukcje do przeglądu kodu, szkicowania treści, onboardingu lub triage'u wsparcia.

Prompty są przydatne, gdy:

- przepływ pracy jest powtarzalny
- użytkownik powinien go celowo wybrać
- wzorzec instrukcji zyskuje na spójności
- wynik jest bardziej językowy niż akcyjny

Nie ukrywaj wykonania w promptach. Jeśli coś zmienia stan, należy to umieścić w narzędziu z potwierdzeniem i logowaniem.

## Błędy projektowe, których należy unikać

| Błąd | Dlaczego powoduje problemy | Lepszy projekt |
|---|---|---|
| Udostępnianie akcji jako zasobów | Odczyt danych może wywołać skutki uboczne | Używaj narzędzi do akcji |
| Używanie promptów jako wrapperów API | Model może luźno wnioskować parametry | Użyj narzędzia ze schematem |
| Umieszczanie całego kontekstu w opisach narzędzi | Opisy stają się przeładowane | Udostępniaj zasoby |
| Robienie zasobu z każdego pliku | Zbyt duży szum kontekstowy | Priorytetyzuj istotne zasoby |
| Brak schematu wyjściowego dla narzędzi | Trudniejsza walidacja wyników po stronie klienta | Używaj ustrukturyzowanych wyjść tam, gdzie to możliwe |

## Implikacje dla AEO

Strony czytelne dla agentów mierzą się z tym samym problemem projektowym co serwery MCP: oddzielenie treści, instrukcji i akcji.

Na przykład:

- strona cennika to publiczny kontekst przypominający zasób
- API realizacji zamówienia to akcja przypominająca narzędzie
- przewodnik kupującego to pomoc w przepływie pracy przypominająca prompt

Wyraźne rozdzielenie pomaga agentom AI zrozumieć, co mogą przeczytać, co mogą polecić, a co mogą wykonać. To praktyczny fundament [Agent Engine Optimization](/pl/docs/what-is-aeo/).

## Lista kontrolna wdrożenia

1. Wypisz wszystko, co agent może przeczytać.
2. Wypisz każdą akcję, którą agent może wykonać.
3. Wypisz powtarzalne przepływy pracy, które użytkownicy mogą wywoływać.
4. Przypisz każdy element do zasobu, narzędzia lub promptu.
5. Dodaj schematy dla narzędzi.
6. Dodaj użyteczne metadane dla zasobów.
7. Utrzymuj prompty pod kontrolą użytkownika.
8. Udokumentuj uprawnienia i ryzyka.

## Często zadawane pytania

### Czy jeden serwer MCP może udostępniać zasoby, narzędzia i prompty?

Tak. Wiele użytecznych serwerów udostępnia wszystkie trzy elementy, ale każda funkcja powinna mieć jasną rolę.

### Czy zasoby są bezpieczniejsze niż narzędzia?

Zazwyczaj tak, ponieważ zasoby są przeznaczone do odczytu kontekstu. Nadal jednak mogą ujawnić wrażliwe dane, jeśli kontrola dostępu jest słaba.

### Czy prompty powinny być wywoływane automatycznie przez model?

Prompty są zazwyczaj projektowane tak, aby były kontrolowane przez użytkownika lub jawnie wybierane. Automatyczne działania powinny być obsługiwane ostrożnie poprzez narzędzia i uprawnienia.

### Jaka jest najważniejsza zasada projektowania MCP?

Trzymaj skutki uboczne w narzędziach, kontekst w zasobach, a instrukcje wielokrotnego użytku w promptach.

## Podsumowanie

Dobre projektowanie MCP to przede wszystkim czyste granice. Gdy zasoby, narzędzia i prompty wykonują swoje własne zadania, agenty stają się łatwiejsze do obdarzenia zaufaniem, debugowania i ulepszania.
