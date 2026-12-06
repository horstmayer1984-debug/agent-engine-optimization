---
title: "Atrybucja w handlu agentowym: pomiar poleceń AI i intencji"
metaTitle: "Przewodnik po atrybucji w handlu agentowym"
date: 2026-05-25
weight: 151
category: "Guide"
description: "Dowiedz się, jak handel agentowy zmienia atrybucję, dlaczego polecenia AI są trudniejsze do zmierzenia i co sprzedawcy powinni rejestrować na etapie odkrywania, koszyka i kasy."
metaDescription: "Dowiedz się, jak handel agentowy zmienia atrybucję, dlaczego polecenia AI są trudniejsze do zmierzenia i co sprzedawcy powinni rejestrować na etapie"
summary: "Praktyczny przewodnik po atrybucji w handlu agentowym, obejmujący polecenia AI, kontekst UCP, sesje pochodzące od agentów, dane o intencjach, luki analityczne i metryki AEO."
keywords:
  - atrybucja w handlu agentowym
  - śledzenie poleceń AI
  - kontekst UCP
  - analityka handlu agentowego
  - atrybucja zakupów AI
---

# Atrybucja w handlu agentowym: pomiar poleceń AI i intencji

Atrybucja w handlu agentowym to praktyka łączenia rekomendacji, koszyka lub sesji kasy wspomaganej przez AI z powrotem z agentem, powierzchnią, intencją użytkownika i wynikiem sprzedawcy. Jest trudniejsza niż klasyczne śledzenie poleceń, ponieważ decyzja użytkownika może ukształtować się wewnątrz systemu AI, zanim w ogóle dojdzie do zwykłej wizyty na stronie internetowej.

## Dlaczego atrybucja się zmienia

Klasyczna analityka e-commerce zakłada, że kupujący klika link, trafia na stronę, przegląda, dodaje do koszyka i kupuje. Handel agentowy przełamuje tę ścieżkę. Agent może badać produkty, porównywać oferty, budować koszyk i wysłać do sprzedawcy dopiero końcową akcję lub polecenie.

Badania sprzedawców prowadzone przez PayPal wskazują, że firmy przygotowują się na systemy AI wpływające na odkrywanie, zanim kupujący dotrze na stronę. Google również ujmuje UCP i Universal Cart jako infrastrukturę dla handlu agentowego na powierzchniach Google.

Dlatego [pomiar AEO](/pl/docs/aeo-kpis-measurement/) potrzebuje czegoś więcej niż pozycji i kliknięć.

## Co sprzedawcy powinni przypisywać

| Sygnał | Dlaczego to ma znaczenie |
|---|---|
| Źródło AI lub powierzchnia agenta | Pokazuje, gdzie nastąpiło odkrycie |
| Kategoria intencji użytkownika | Odróżnia badanie, koszyk, ponowne zamówienie, wsparcie lub zwrot |
| ID produktów pokazane agentowi | Łączy ekspozycję katalogu ze sprzedażą |
| Źródło utworzenia koszyka | Ujawnia, czy koszyk powstał na stronie, czy poza nią |
| Przekazanie do kasy | Pokazuje, gdzie sfinalizowano zakup |
| Referencja mandatu lub autoryzacji | Łączy intencję z płatnością tam, gdzie jest to obsługiwane |
| Wynik realizacji | Łączy transakcje pochodzące od agentów z dostawą i zwrotami |

Model [pięciu poziomów handlu agentowego](/pl/docs/five-levels-agentic-commerce/) jest przydatny, ponieważ dojrzałość atrybucji zmienia się na każdym poziomie.

## Problem tagów UTM

Tagi UTM nadal pomagają, gdy asystent AI wysyła użytkownika na stronę. Są jednak słabe, gdy agent nie kieruje po prostu odwiedzającego.

Ścieżki agentowe mogą wymagać:

- podpisanych obiektów kontekstu
- referencji koszyka
- list kandydatów produktowych
- identyfikatorów mandatów
- stanu zgody
- identyfikatorów platformy
- potwierdzenia merchant-of-record

Jest to bliższe śledzeniu transakcji niż śledzeniu kampanii.

## Metryki AEO dla handlu agentowego

| Metryka | Co Ci mówi |
|---|---|
| Sesje polecone przez agenty | Jak często systemy AI wysyłają ruch |
| Wskaźnik koszyków pochodzących od agentów | Czy agenty potrafią skutecznie budować koszyki |
| Pokrycie katalogu strukturalnego | Jaka część zapasów jest czytelna maszynowo |
| Ukończenie kasy przez agenty | Czy przekazanie lub natywna kasa działa |
| Wskaźnik odrzuceń polityk | Czy polityki blokują transakcje agentów |
| Wskaźnik wyjątków posprzedażowych | Czy zamówienia od agentów generują więcej zwrotów lub zgłoszeń wsparcia |

Powiąż te metryki z [warstwą wykonawczą](/pl/docs/execution-layer/), a nie tylko z raportowaniem treści.

## Lista kontrolna wdrożenia

1. Zachowaj zwykłe śledzenie poleceń i UTM.
2. Dodaj w analityce nazwy zdarzeń pochodzących od agentów.
3. Rejestruj user-agent, zweryfikowany status bota i platformę źródłową tam, gdzie są dostępne.
4. Przechowuj źródło koszyka i ścieżkę przekazania koszyka.
5. Mapuj identyfikatory produktów do danych udostępnianych w plikach produktowych, schema i API.
6. Śledź błędy kasy osobno dla sesji pochodzących od agentów.
7. Łącz dane o zamówieniach, zwrotach i wsparciu z powrotem z kontekstem źródłowym.

Przewodnik po [Universal Commerce Protocol](/pl/docs/universal-commerce-protocol/) wyjaśnia, gdzie pasuje wymiana kontekstu handlowego.

## Często zadawane pytania

### Czy polecenia AI są widoczne w Google Analytics?

Niektóre są widoczne jako zwykłe strony odsyłające lub ruch z kampanii. Inne mogą pojawiać się jako ruch bezpośredni, ruch botów, partnerski lub pośredniczony przez platformę, chyba że integracja zachowuje kontekst.

### Czy atrybucja to tylko problem marketingowy?

Nie. W handlu agentowym atrybucja wpływa również na oszustwa, dowody sporne, politykę sprzedawcy i wsparcie posprzedażowe.

### Jaką pierwszą metrykę warto dodać?

Śledź sesje pochodzące od agentów i rozpoczęcia koszyka osobno od zwykłego ruchu organicznego, płatnego i bezpośredniego.

### Jak to się ma do AEO?

AEO musi udowodnić, że infrastruktura czytelna dla agentów generuje odkrywalność, aktywność koszykową, ukończone akcje i niezawodne wyniki.

## Źródła

Główne źródła: [ustalenia PayPal Agentic Commerce Pulse](https://www.paypal.com/us/brc/article/agentic-commerce-pulse-report-findings), [PayPal o witrynach AI](https://www.paypal.com/us/brc/article/ai-storefront-what-merchants-need-to-know) oraz [aktualizacja Google UCP i Universal Cart](https://blog.google/products-and-platforms/products/shopping/shopping-updates-google-marketing-live/).
