---
title: "Wywoływanie narzędzi w smolagents: lekcje AEO od agentów Hugging Face"
metaTitle: "Wywoływanie narzędzi smolagents i AEO"
date: 2026-06-28
weight: 179
category: "Guide"
description: "Hugging Face smolagents pokazuje, jak działają agenty oparte na kodzie i agenty wywołujące narzędzia. Dowiedz się, co to oznacza dla stron internetowych czytelnych dla agentów."
metaDescription: "Hugging Face smolagents pokazuje, jak działają agenty oparte na kodzie i agenty wywołujące narzędzia. Dowiedz się, co to oznacza dla stron internetowych"
summary: "Praktyczny przewodnik po smolagents z perspektywy AEO, obejmujący CodeAgent, ToolCallingAgent, schematy, piaskownice oraz narzędzia na stronach internetowych."
keywords:
  - wywoływanie narzędzi smolagents
  - Hugging Face smolagents
  - CodeAgent vs ToolCallingAgent
  - narzędzia agentów AEO
  - schematy narzędzi agentów AI
---

# Wywoływanie narzędzi w smolagents: lekcje AEO od agentów Hugging Face

smolagents ma znaczenie dla AEO, ponieważ wyraźnie pokazuje różnicę między agentami opartymi na kodzie a agentami wywołującymi ustrukturyzowane narzędzia. Strony internetowe, które udostępniają jasne narzędzia, schematy i bezpieczne ścieżki wykonania, będą łatwiejsze w obsłudze dla obu typów agentów niż strony opierające się na wizualnym zgadywaniu.

## Czym jest smolagents

Dokumentacja Hugging Face opisuje [smolagents](https://huggingface.co/docs/smolagents/index) jako bibliotekę Pythona open-source do budowania agentów z minimalną liczbą abstrakcji. Dokumentacja wyróżnia dwa główne typy agentów: `CodeAgent`, który zapisuje akcje jako kod, oraz `ToolCallingAgent`, który używa ustrukturyzowanych wywołań narzędzi w stylu JSON.

Wtyczka GitHub ujawniła również ekosystem agentów Hugging Face, w tym [huggingface/agents-course](https://github.com/huggingface/agents-course). Wtyczka Hugging Face wskazała także [First Agent Template Space](https://hf.co/spaces/agents-course/First_agent_template), oznaczony tagami związanymi ze smolagents i narzędziami.

## CodeAgent vs ToolCallingAgent dla AEO

| Typ agenta | Jak działa | Wymaganie wobec strony |
|---|---|---|
| CodeAgent | Generuje kod do wywoływania narzędzi lub obliczeń | Jasne przykłady, bezpieczne piaskownice, deterministyczne wyniki |
| ToolCallingAgent | Emituje ustrukturyzowane wywołania narzędzi | Nazwy narzędzi, schematy JSON, walidacja, komunikaty o błędach |
| Agent przeglądarkowy | Obsługuje strony wizualne | Semantyczny UI, etykiety, stabilne formularze, jasne stany |

Strategia AEO powinna wspierać wszystkie trzy tam, gdzie to istotne: dokumentację dla agentów kodujących, schematy dla wywołujących narzędzia oraz dostępny UI dla agentów przeglądarkowych.

## Co publikować dla agentów wywołujących narzędzia

1. Nazwy narzędzi opisujące akcję.
2. Schematy wejściowe z polami wymaganymi.
3. Schematy wyjściowe ze stanami sukcesu i błędu.
4. Limity zapytań i zasady uwierzytelniania.
5. Zasady zatwierdzania przez człowieka.
6. Przykłady zgodne z zachowaniem produkcyjnym.
7. Notatki o wersjach, gdy narzędzia się zmieniają.

Wskazówki na poziomie protokołu znajdziesz w [Zasoby MCP vs Narzędzia vs Prompty](/pl/docs/mcp-resources-tools-prompts/) oraz [MCP vs API dla agentów](/pl/docs/mcp-vs-api-for-agents/).

## Implikacje dla stron internetowych

smolagents nie jest narzędziem do optymalizacji stron. Jest sygnałem pokazującym, jak myślą twórcy agentów. Nie chcą niejasnych stron. Potrzebują konkretnych akcji.

| Typ strony | Ulepszenie gotowości na agenty |
|---|---|
| Dokumentacja API | Dodaj przykłady operacji, błędy i stany uwierzytelniania. |
| Strona cennika | Opublikuj limity planów w tabeli porównawczej. |
| Strona e-commerce | Udostępnij warianty, stany magazynowe, cenę, wysyłkę i zwroty. |
| Strona wsparcia | Kieruj zgłoszenia według typu i wymaganych danych. |

Praktycznym celem jest [warstwa wykonawcza](/pl/docs/execution-layer/): agenty powinny przechodzić od czytania strony do ukończenia ograniczonego zadania z walidacją i odzyskiwaniem po błędzie.

## Często zadawane pytania

### Czy smolagents jest tylko dla programistów?

Biblioteka jest dla programistów, ale implikacje dotyczą marketerów, zespołów produktowych i właścicieli dokumentacji, ponieważ agenty potrzebują lepszych interfejsów stron internetowych.

### Czy strona internetowa powinna udostępniać kod Pythona dla agentów?

Zazwyczaj nie. Publiczne strony powinny udostępniać stabilne dane, API, dokumentację i narzędzia. Wykonywanie kodu należy do kontrolowanych środowisk.

### Co jest bezpieczniejsze: agenty kodujące czy wywołania narzędzi JSON?

Ustrukturyzowane wywołania narzędzi są zazwyczaj łatwiejsze do walidacji. Agenty kodujące mogą być bardziej elastyczne, ale wymagają silnej izolacji w piaskownicy (sandboxing).

### Jak to się ma do AEO?

AEO sprawia, że treści i akcje są łatwiejsze dla agentów do odkrycia, zinterpretowania, wykonania i zweryfikowania.

## Źródła

Źródła podstawowe: [dokumentacja smolagents](https://huggingface.co/docs/smolagents/index), [referencja agentów smolagents](https://huggingface.co/docs/smolagents/reference/agents), [repozytorium kursu agentów Hugging Face](https://github.com/huggingface/agents-course) oraz [First Agent Template Space](https://hf.co/spaces/agents-course/First_agent_template).
