---
title: "Przewodnik interoperacyjności protokołów handlu agentowego"
metaTitle: "Przewodnik interoperacyjności protokołów handlu agentowego"
date: 2026-05-25
weight: 159
category: "Architecture"
description: "Porównaj, jak UCP, AP2, MCP, A2A, x402 oraz warstwy zaufania sieci kartowych współdziałają w odkrywaniu, koszyku, płatności i realizacji."
metaDescription: "Porównaj, jak UCP, AP2, MCP, A2A, x402 oraz warstwy zaufania sieci kartowych współdziałają w odkrywaniu, koszyku, płatności i realizacji."
summary: "Praktyczna mapa interoperacyjności dla protokołów handlu agentowego, pokazująca różnice między odkrywaniem, kontekstem, autoryzacją, płatnością, koordynacją i realizacją."
keywords:
  - interoperacyjność protokołów handlu agentowego
  - UCP AP2 MCP A2A x402
  - protokoły handlu agentowego
  - architektura handlu AI
  - protokoły płatności agentów
---

# Przewodnik interoperacyjności protokołów handlu agentowego

Handel agentowy nie będzie działał na jednym protokole. UCP pomaga systemom handlowym współdziałać, AP2 obsługuje weryfikowalną autoryzację płatności, MCP udostępnia narzędzia i kontekst, A2A koordynuje agenty, x402 obsługuje natywne maszynowe żądania płatności, a warstwy zaufania sieci kartowych dodają kontrolę tożsamości i płatności. Trendem jest interoperacyjność, a nie monopol jednego protokołu.

## Dlaczego nakładanie się protokołów jest naturalne

Handel ma wiele etapów cyklu życia. Odkrywanie, koszyk, płatność, realizacja, zwrot, uwierzytelnianie i koordynacja agentów to różne problemy.

Nie należy oczekiwać, że jeden protokół rozwiąże je wszystkie.

Istniejąca strona [UCP vs ACP vs MCP](/pl/docs/ucp-vs-acp-vs-mcp/) porównuje trzy główne wzorce. Ta strona mapuje szerszy stos handlu agentowego.

## Mapa ról protokołów

| Protokół lub warstwa | Główna rola | Etap handlu |
|---|---|---|
| UCP | Możliwości handlowe, koszyk, kasa, interoperacyjność posprzedażowa | Od odkrywania przez cykl życia zamówienia |
| AP2 | Weryfikowalna autoryzacja płatności i mandaty | Intencja, kasa, płatność |
| MCP | Dostęp do narzędzi i kontekstu | Wewnętrzne i zewnętrzne przepływy pracy agentów |
| A2A | Koordynacja agent–agent | Agenty kupującego, sprzedawcy, platformy i usług |
| x402 | Natywny dla HTTP wzorzec żądania i rozliczenia płatności | Płatności API, treści i maszynowe |
| Verifiable Intent / TAP / Agent Pay | Zaufanie, tożsamość, tokenizacja i rozliczalność | Autoryzacja i ryzyko płatnicze |

[Porównanie protokołów płatności agentów](/pl/docs/agent-payment-protocols-compared/) wyjaśnia stronę płatniczą bardziej szczegółowo.

## Przykładowy przepływ

Zakup agentowy może wyglądać następująco:

1. Agent odkrywa produkty poprzez strony, pliki produktowe, schema lub możliwości katalogu UCP.
2. Agent porównuje opcje, wykorzystując ustrukturyzowane dane produktów i polityk.
3. Agent tworzy koszyk przez UCP lub API sprzedawcy.
4. Intencja użytkownika jest przechwytywana przez mandaty w stylu AP2 lub porównywalną warstwę zaufania.
5. Płatność odbywa się przez karty, portfele, x402, stablecoiny lub kredyt konta.
6. Zdarzenia realizacji aktualizują agenta po przejściu przez kasę.
7. Dowody sporne łączą intencję użytkownika, działanie agenta, koszyk, płatność i dostawę.

To wyjaśnia, dlaczego [Agent Engine Optimization](/pl/docs/what-is-aeo/) wymaga pracy zarówno nad warstwą odczytu, jak i warstwą wykonawczą.

## Czego sprzedawcy nie powinni robić

Nie czekaj, aż jeden standard „wygra”. Zamiast tego projektuj wewnętrzne systemy wokół stabilnych koncepcji:

- tożsamość produktu
- intencja użytkownika
- stan koszyka
- autoryzacja płatności
- tożsamość agenta
- polityka sprzedawcy
- status zamówienia
- ścieżka audytu

Następnie mapuj te koncepcje na protokoły w miarę ich dojrzewania.

## Lista kontrolna interoperacyjności

| Obiekt wewnętrzny | Potrzeba na styku z protokołem |
|---|---|
| Produkt | Schema, plik produktowy, API katalogu, UCP |
| Koszyk | Koszyk UCP lub API koszyka sprzedawcy |
| Intencja | Mandat AP2 lub Verifiable Intent |
| Płatność | AP2, token karty, portfel, x402, kredyt konta |
| Agent | Tożsamość, uwierzytelnianie, polityka |
| Zamówienie | Zdarzenia realizacji i API statusu |
| Audyt | Współdzielona ścieżka dowodowa |

Strona [dowodów spornych w handlu agentowym](/pl/docs/agentic-commerce-dispute-evidence/) omawia warstwę audytu.

## Często zadawane pytania

### Czy UCP zastąpi AP2?

Nie. UCP i AP2 rozwiązują różne problemy. UCP skupia się na interoperacyjności handlu; AP2 skupia się na bezpiecznej autoryzacji płatności i mandatach.

### Czy x402 konkuruje z AP2?

Czasami mogą pojawiać się w tej samej rozmowie o płatnościach, ale się różnią. x402 to natywne dla HTTP negocjowanie płatności; AP2 dotyczy autoryzacji i weryfikowalnej intencji wokół płatności agentów.

### Gdzie pasuje MCP?

MCP pomaga agentom korzystać z narzędzi i kontekstu. Może wspierać przepływy handlowe, ale nie zastępuje protokołów kasy ani płatności.

### Co sprzedawcy powinni wdrożyć jako pierwsze?

Zacznij od spójności obiektów wewnętrznych: produkt, koszyk, intencja, płatność, polityka, zamówienie i audyt. Integracje protokołów stają się potem łatwiejsze.

## Źródła

Główne źródła: [dokumentacja UCP](https://ucp.dev/), [dokumentacja AP2](https://ap2-protocol.org/), [aktualizacja Google UCP i AI commerce](https://blog.google/products-and-platforms/products/shopping/shopping-updates-google-marketing-live/), [dokumentacja Model Context Protocol](https://modelcontextprotocol.io/docs/concepts/tools), [ogłoszenie Cloudflare x402](https://blog.cloudflare.com/x402/) oraz [Mastercard Verifiable Intent](https://www.mastercard.com/europe/en/news-and-trends/stories/2026/verifiable-intent.html).
