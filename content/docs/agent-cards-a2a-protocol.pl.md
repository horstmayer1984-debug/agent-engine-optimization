---
title: "Agent Cards i protokół A2A dla stron gotowych na agenty"
metaTitle: "Agent Cards i protokół A2A dla stron gotowych na agenty"
date: 2026-04-12
weight: 63
category: "Architecture"
description: "Jak Agent Cards i protokół A2A pomagają autonomicznym agentom odkrywać możliwości, bezpiecznie współpracować i wchodzić w interakcje ze stronami gotowymi na agenty."
metaDescription: "Jak Agent Cards i protokół A2A pomagają autonomicznym agentom odkrywać możliwości, bezpiecznie współpracować i wchodzić w interakcje ze stronami gotowymi na"
summary: "Agent Cards informują inne agenty, co potrafi Twoja strona. Protokół A2A umożliwia bezpośrednią wymianę zadań między agentami. Razem sprawiają, że Twoja witryna staje się odkrywalna i gotowa do współpracy w wieloagentowych przepływach pracy."
keywords:
  - agent card json
  - protokół A2A
  - protokół agent-to-agent
  - współpraca agentów
  - wdrożenie agent card
  - odkrywanie wieloagentowe
---

Agent Cards oraz protokół A2A (Agent-to-Agent) pozwalają zaprogramować stronę internetową tak, aby autonomiczne agenty mogły ją odkrywać i z nią współpracować bez konieczności ręcznego budowania każdej integracji. Agent Card opisuje, co potrafi Twoja witryna. Protokół A2A określa, w jaki sposób agenty wymieniają się zadaniami i wynikami.

Razem sprawiają, że Twoja strona staje się aktywnym uczestnikiem wieloagentowych przepływów pracy, a nie pasywnym punktem końcowym odpytywanym w izolacji przez pojedyncze agenty.

## Co zawiera Agent Card

Agent Card to plik JSON (`agent-card.json`) umieszczony w katalogu głównym witryny. Pełni rolę czytelnego maszynowo manifestu możliwości, który informuje inne agenty: kim jesteś, co potrafisz robić, jak się uwierzytelnić oraz jakie protokoły obsługujesz.

Podstawowe pola to: `name` (nazwa Twojej usługi), `description` (jednozdaniowy opis działania usługi), `url` (bazowy adres URL), `capabilities` (ustrukturyzowana lista akcji, które witryna może wykonać), `protocols` (obsługiwane standardy komunikacji, takie jak MCP, REST, A2A), `authentication` (sposób uwierzytelniania agentów) oraz `contact` (adres do zgłaszania problemów).

Każda możliwość na liście zawiera nazwę, opis, schemat wejściowy (input schema) oraz schemat wyjściowy (output schema). Na tej podstawie agenty decydują, czy Twoja strona może pomóc w realizacji ich bieżącego zadania.

## Dlaczego Agent Cards mają znaczenie dla odkrywalności

W wieloagentowym przepływie pracy agent koordynujący musi znaleźć usługi zdolne do obsługi określonych podzadań. Bez Agent Cards koordynator musiałby zgadywać na podstawie treści strony. Dzięki Agent Cards odczytuje ustrukturyzowany manifest i podejmuje świadomą decyzję o routingu w milisekundach.

Agent Cards umożliwiają także rekomendacje. Agent, który pomyślnie skorzystał z Twojej witryny, może przekazać Twój plik Agent Card innym agentom potrzebującym podobnych możliwości. Tworzy to mechanizm odkrywania oparty na rekomendacjach w ramach ekosystemu agentów.

## Podstawy protokołu A2A

Protokół A2A standaryzuje sposób wymiany zadań między agentami. Jeden agent wysyła żądanie zadania (co należy zrobić, jakie dane wejściowe są dostępne, jakie ograniczenia obowiązują). Agent odbierający przetwarza zadanie i zwraca ustrukturyzowany wynik.

Protokół obsługuje zarządzanie cyklem życia zadania: utworzenie zadania, aktualizacje statusu, zakończenie oraz błędy. Wspiera również zadania długotrwałe, w których wynik nie jest dostępny natychmiast.

Dla Twojej witryny wdrożenie A2A oznacza udostępnienie punktów końcowych zadań, które przyjmują ustrukturyzowane żądania i zwracają ustrukturyzowane odpowiedzi. Format jest zgodny ze specyfikacją A2A firmy Google z typowanymi obiektami zadań i wyliczeniami statusów.

## Wdrożenie krok po kroku

### Krok 1: Utwórz agent-card.json

Napisz plik JSON zawierający opis usługi i jej możliwości. Opisz precyzyjnie, co robi każda funkcja, jakich danych wejściowych wymaga i jakie wyniki zwraca. Umieść plik w katalogu głównym domeny.

### Krok 2: Dodaj punkty końcowe zadań A2A

Udostępnij punkty końcowe przyjmujące żądania zadań i zwracające wyniki. Minimalne wdrożenie wymaga: `POST /a2a/tasks` (utworzenie nowego zadania), `GET /a2a/tasks/{id}` (sprawdzenie statusu zadania) oraz `GET /a2a/tasks/{id}/result` (pobranie ukończonego wyniku).

### Krok 3: Połącz z MCP

Jeśli masz już serwer MCP, Twoje punkty końcowe zadań A2A mogą wewnętrznie delegować pracę do narzędzi MCP. Warstwa A2A obsługuje komunikację między agentami, podczas gdy MCP odpowiada za faktyczne wykonanie narzędzi.

### Krok 4: Zarejestruj publicznie

Dodaj swój plik Agent Card do rejestrów MCP i katalogów agentów, aby agenty spoza Twojej bezpośredniej sieci mogły odkryć Twoją usługę.

## Współpraca w czasie rzeczywistym przez WebSockets

Standardowe wzorce żądanie-odpowiedź sprawdzają się przy prostych zadaniach. Wieloetapowe przepływy pracy wymagające współpracy zyskują na połączeniach WebSocket.

Punkt końcowy WebSocket pod adresem `/ws/agent-collaboration` pozwala dwóm agentom utrzymywać stałe połączenie w przypadku procesów wymagających dwukierunkowych negocjacji: sprawdzania wielu terminów dostępności, porównywania opcji czy dostosowywania parametrów na podstawie wyników pośrednich.

Jest to szczególnie przydatne w handlu elektronicznym, gdzie agent musi zarezerwować zapasy, sprawdzić opcje dostawy, zastosować reguły rabatowe i potwierdzić autoryzację płatności w skoordynowanej sekwencji.

## Sandboxing agentów dla bezpieczeństwa

Gdy zewnętrzne agenty wykonują zadania w Twojej infrastrukturze, sandboxing uniemożliwia im dostęp do zasobów wykraczających poza przyznany zakres uprawnień.

Sandboxing oparty na WASM uruchamia operacje przesłane przez agenty w izolowanych środowiskach ze zdefiniowanymi limitami pamięci, limitami CPU oraz ograniczeniami dostępu do sieci.

Dla większości witryn sandboxing staje się istotny wtedy, gdy udostępniasz punkty końcowe przyjmujące złożone dane wejściowe lub pozwalasz agentom uruchamiać własną logikę w Twoim systemie.

## Porównanie: MCP vs A2A

| Aspekt | MCP | A2A |
|---|---|---|
| Cel | Komunikacja agent–narzędzie | Komunikacja agent–agent |
| Odkrywanie | Schematy narzędzi | Agent Cards |
| Wzorzec interakcji | Pojedyncze żądanie–odpowiedź | Cykl życia zadania ze śledzeniem statusu |
| Najlepsze zastosowanie | Bezpośrednie wywoływanie narzędzi | Wieloetapowe przepływy pracy oparte na współpracy |
| Twoje wdrożenie | Serwer JSON-RPC | Punkty końcowe zadań oraz Agent Card |

Oba protokoły wzajemnie się uzupełniają. MCP obsługuje narzędzia. A2A obsługuje współpracę między agentami korzystającymi z tych narzędzi.

Artykuł o [wieloagentowym AEO](/pl/docs/multi-agent-aeo/) wyjaśnia, jak orkiestrowane przepływy pracy zależą od tych protokołów. Przewodnik [MCP vs API dla agentów](/pl/docs/mcp-vs-api-for-agents/) szczegółowo omawia warstwę dostępu do narzędzi.

---

## Często zadawane pytania

**Ile czasu zajmuje utworzenie Agent Card?**
Trzydzieści minut dla podstawowego pliku Agent Card z 3 do 5 możliwościami. Struktura JSON jest prosta i przejrzysta.

**Czy potrzebuję zarówno MCP, jak i A2A?**
Niekoniecznie. Zacznij od MCP, jeśli Twoim głównym celem jest wywoływanie Twoich narzędzi przez agenty. Dodaj A2A, gdy chcesz, aby agenty współpracowały z Twoją usługą jako równorzędny partner w wieloagentowych przepływach pracy.

**Jaka jest różnica między Agent Card a llms.txt?**
`llms.txt` to czytelny dla ludzi i maszyn przegląd witryny w formacie Markdown. Agent Card to ściśle czytelny maszynowo manifest możliwości w formacie JSON. Oba służą odkrywaniu, ale Agent Cards są bardziej ustrukturyzowane i specyficzne dla protokołu.

**Czy agenty mogą odkryć moją stronę bez Agent Card?**
Tak, poprzez `llms.txt`, znaczniki schema lub bezpośrednie indeksowanie stron. Agent Card przyspiesza odkrywanie i umożliwia współpracę A2A, ale nie jest jedyną ścieżką odkrycia.

**Czy A2A jest przeznaczone tylko dla dużych przedsiębiorstw?**
Nie. Każda witryna udostępniająca akcje, które mogą wykonywać agenty, zyskuje na A2A. Nawet niewielka usługa z punktem końcowym rezerwacji może uczestniczyć w wieloagentowych przepływach pracy dzięki prostemu plikowi Agent Card i punktowi końcowemu zadań.

## Powiązane przewodniki

* [Architektura handlu agentowego](/pl/docs/agentic-commerce/)

## Główne źródła

* [Specyfikacja protokołu A2A](https://github.com/a2aproject/A2A/blob/main/docs/specification.md)
* [Specyfikacja Model Context Protocol](https://modelcontextprotocol.io/specification/2025-06-18/basic/index)
