---
title: "Przewodnik po audycie Agentic Browsing w Lighthouse"
metaTitle: "Audyt Agentic Browsing w Lighthouse: przewodnik AEO"
date: 2026-05-17
weight: 241
category: "Guide"
description: "Chrome Lighthouse zawiera teraz eksperymentalne testy agentic browsing. Dowiedz się, co oznaczają audyty llms.txt, WebMCP i gotowości dla agentów."
metaDescription: "Chrome Lighthouse zawiera teraz eksperymentalne testy agentic browsing. Dowiedz się, co oznaczają audyty llms.txt, WebMCP i gotowości dla agentów."
summary: "Praktyczny przewodnik po audytach agentic browsing w Chrome Lighthouse, obejmujący testy llms.txt, widoczność narzędzi WebMCP, punktację i kolejne kroki AEO."
keywords:
  - Lighthouse agentic browsing
  - audyt llms.txt
  - audyt WebMCP
  - SEO dla przeglądania agentowego
  - audyt AEO
---

# Przewodnik po audycie Agentic Browsing w Lighthouse

Kategoria agentic browsing w Chrome Lighthouse ma znaczenie, ponieważ wprowadza testy gotowości dla agentów do głównego nurtu narzędzi audytowych dla programistów. Obecne testy są eksperymentalne, ale sygnalizują kierunek rozwoju sieci: agenty AI potrzebują podsumowań czytelnych dla maszyn, odkrywalnych narzędzi oraz deterministycznych powierzchni interakcji.

## Co się zmieniło

Chrome for Developers dokumentuje teraz audyty Lighthouse dla agentic browsing. Udokumentowane testy obejmują audyt `llms.txt` oraz audyt informacyjny dla zarejestrowanych narzędzi WebMCP. Chrome wskazuje, że kategoria jest eksperymentalna i oparta na proponowanych standardach, więc należy ją traktować jako wczesną warstwę diagnostyczną, a nie ostateczny wynik.

Główne źródła:

- [Chrome: audyt Lighthouse llms.txt](https://developer.chrome.com/docs/lighthouse/agentic-browsing/llms-txt)
- [Chrome: punktacja agentic browsing w Lighthouse](https://developer.chrome.com/docs/lighthouse/agentic-browsing/scoring)
- [Chrome: audyt zarejestrowanych narzędzi WebMCP](https://developer.chrome.com/docs/lighthouse/agentic-browsing/registered-webmcp-tools)

## Co sprawdzają audyty

| Audyt | Co oznacza | Praktyczna reakcja AEO |
|---|---|---|
| llms.txt | Sprawdza, czy katalog główny witryny udostępnia podsumowanie czytelne dla maszyn | Opublikuj zwięzły `llms.txt` z kluczowymi linkami |
| Zarejestrowane narzędzia WebMCP | Wymienia narzędzia udostępniane przez stronę agentom przeglądarkowym | Dodaj jasne nazwy i opisy narzędzi dla akcji |
| Kategoria Agentic browsing | Pokazuje sygnały gotowości (pass/fail i informacyjne) | Używaj jej jako technicznej listy kontrolnej, nie wyniku rankingowego |

Dokumentacja Chrome dotycząca `llms.txt` wprowadza ważne rozróżnienie: brakujący plik może zostać oznaczony jako Not Applicable, ponieważ plik jest opcjonalny, ale błędy serwera są flagowane. Oznacza to, że zepsuty `llms.txt` jest gorszy niż brak pliku.

## Dlaczego to ma znaczenie dla AEO

[Audyt gotowości AEO](/pl/docs/audit/) już teraz sprawdza odkrywanie, warstwę odczytu, warstwę wykonawczą oraz zaufanie. Lighthouse dodaje przyjazny dla programistów sposób wychwytywania części tych sygnałów w znanym środowisku narzędziowym.

Nie zastępuje on pełnego audytu AEO. Pomaga programistom zweryfikować konkretne elementy techniczne:

- Czy katalog główny witryny serwuje `llms.txt` czysto?
- Czy akcje strony są widoczne jako narzędzia WebMCP?
- Czy eksperymentalne sygnały gotowości dla agentów są widoczne podczas testów w przeglądarce?

## Jak przygotować llms.txt

Na potrzeby agentic browsing plik `llms.txt` powinien być krótki i użyteczny. Nie jest to klon mapy witryny.

Praktyczny plik powinien zawierać:

- cel witryny
- kluczowe pojęcia
- najlepsze strony startowe
- kluczowe narzędzia lub usługi
- zasoby czytelne dla maszyn
- datę aktualizacji

[Przewodnik po llms.txt](/pl/docs/programming-llms-txt/) wyjaśnia, jak go ustrukturyzować. Główna zasada jest prosta: pomóż agentowi zrozumieć, co przeczytać najpierw.

## Jak przygotować narzędzia WebMCP

Audyt zarejestrowanych narzędzi WebMCP ma charakter informacyjny. Jeśli nie zarejestrowano żadnych narzędzi, lista jest pusta. Nie jest to automatycznie błąd, ale ujawnia, czy strona udostępnia akcje w sposób przyjazny dla agentów przeglądarkowych.

Dobre pierwsze narzędzia to między innymi:

- zamów audyt
- umów wizytę
- poproś o wycenę
- dodaj do koszyka
- sprawdź dostępność
- wyślij zgłoszenie wsparcia
- porównaj produkty

[Przewodnik WebMCP](/pl/docs/webmcp-agent-ready-websites/) omawia, kiedy stosować narzędzia na poziomie strony zamiast serwerowego MCP.

## Sugerowany przepływ pracy

| Krok | Akcja | Wynik |
|---|---|---|
| 1 | Uruchom Lighthouse na stronie głównej i ważnych szablonach | Bazowe sygnały agentic browsing |
| 2 | Napraw błędy odpowiedzi `llms.txt` | Stabilne podsumowanie czytelne dla maszyn w katalogu głównym |
| 3 | Dodaj WebMCP do jednej strony akcji niskiego ryzyka | Widoczne zarejestrowane narzędzie |
| 4 | Uruchom ponownie Lighthouse | Potwierdzenie wykrycia |
| 5 | Dodaj logi po stronie serwera dla akcji agentów | Warstwa pomiarowa |

Ten przepływ pracy łączy walidację techniczną z [warstwą wykonawczą](/pl/docs/execution-layer/). Zaliczenie audytu jest mniej ważne niż udowodnienie, że agent potrafi ukończyć użyteczne zadanie.

## Czego nie robić

Nie dodawaj fałszywego pliku `llms.txt` tylko po to, by zaliczyć test. Nie rejestruj ogólnych narzędzi WebMCP takich jak `submit_form` bez sensownego opisu. Nie wystawiaj akcji wysokiego ryzyka tylko dlatego, że istnieje audyt.

Najlepsze wdrożenie agentic browsing jest nudne: przejrzysta treść, stabilne akcje, jawne uprawnienia i dobre logi.

## Często zadawane pytania

### Czy wynik agentic browsing w Lighthouse jest czynnikiem rankingowym?

Żadne oficjalne źródło tak nie twierdzi. Traktuj go jako eksperymentalny sygnał gotowości, a nie czynnik rankingowy Google.

### Czy llms.txt jest wymagany?

Dokumentacja Chrome mówi, że jest obecnie opcjonalny. Brakujący plik może zostać oznaczony jako Not Applicable, podczas gdy błędy serwera mogą zostać oflagowane.

### Czy powinienem dodać WebMCP do każdego formularza?

Nie. Zacznij od akcji o wysokiej wartości i niskim ryzyku, w których wykonanie przez agenta pomoże użytkownikom.

### Czym różni się to od zwykłego audytu SEO?

Tradycyjne audyty SEO skupiają się na indeksowalności, szybkości, metadanych i treści. Audyty agentic browsing skupiają się na tym, czy agenty potrafią zrozumieć witrynę i na niej działać.

### Co należy mierzyć po wdrożeniu?

Śledź akcje wywołane przez agenty, ukończenia formularzy, błędy, nieprawidłowe żądania oraz strony, które agenty czytają przed podjęciem działania.
