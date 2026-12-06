---
title: "Portfele agentowe i zarządzanie wydatkami: jak agenty AI płacą bezpiecznie"
metaTitle: "Portfele agentowe i zarządzanie wydatkami"
date: 2026-05-25
weight: 153
category: "Architecture"
description: "Dowiedz się, jak portfele agentowe, limity wydatków, tokenizacja, ścieżki audytu i kontrole polityk czynią płatności agentów AI bezpieczniejszymi dla sprzedawców i użytkowników."
metaDescription: "Dowiedz się, jak portfele agentowe, limity wydatków, tokenizacja, ścieżki audytu i kontrole polityk czynią płatności agentów AI bezpieczniejszymi dla"
summary: "Praktyczny przewodnik po portfelach agentowych i zarządzaniu wydatkami, obejmujący Fireblocks, AP2, Mastercard Agent Pay, delegowane uprawnienia, stablecoiny i kontrole audytu."
keywords:
  - portfele agentowe
  - zarządzanie wydatkami
  - płatności agentów AI
  - portfele delegowane
  - kontrole płatności agentowych
---

# Portfele agentowe i zarządzanie wydatkami: jak agenty AI płacą bezpiecznie

Portfele agentowe pozwalają agentom AI płacić w ramach reguł ustalonych przez użytkownika lub organizację. Zarządzanie wydatkami (spend governance) to warstwa kontrolna: budżety, limity sprzedawców, zakresy tokenów, logi audytu, kontrole zgodności oraz cofanie uprawnień. Bez tych kontroli płatności agentowe są zbyt ryzykowne dla rutynowego handlu.

## Dlaczego portfele się zmieniają

Ludzki portfel zakłada, że człowiek zatwierdza każdy zakup. Portfel agentowy zakłada, że osoba lub firma deleguje ograniczone uprawnienia oprogramowaniu.

Tworzy to nowy problem projektowy:

- Agent potrzebuje wystarczających uprawnień, aby ukończyć zadanie.
- Użytkownik potrzebuje pewności, że agent nie przekroczy budżetu.
- Sprzedawca potrzebuje dowodu, że agent ma prawo kupić.
- Wydawca, PSP lub dostawca portfela potrzebuje ścieżki audytu.

Fireblocks Agentic Payments Suite oraz Mastercard Agent Pay wskazują na tę zmianę.

## Kontrole zarządzania wydatkami

| Kontrola | Przykład |
|---|---|
| Limit kwotowy | Agent może wydać maksymalnie 50 dolarów na zakup |
| Zakres sprzedawców | Agent może kupować wyłącznie od zatwierdzonych dostawców |
| Zakres kategorii | Agent może kupować artykuły biurowe, ale nie elektronikę |
| Okno czasowe | Uprawnienia wygasają po siedmiu dniach |
| Zakres celu | Agent może uzupełniać zapasy jednej rodziny SKU |
| Próg zatwierdzenia | Wymagany przegląd przez człowieka powyżej limitu |
| Cofnięcie uprawnień | Użytkownik może wyłączyć token agenta lub dostęp do portfela |
| Ścieżka audytu | Każda akcja rejestruje intencję, płatność i wynik |

Te kontrole są kluczowe dla [warstwy wykonawczej](/pl/docs/execution-layer/).

## Tokeny kartowe vs portfele stablecoinowe

| Model | Mocna strona | Ograniczenie |
|---|---|---|
| Tokenizacja sieci kartowych | Znana akceptacja sprzedawców, kontrole wydawcy, zasady sporów | Wymaga tożsamości agenta i sygnałów autoryzacji |
| Portfel stablecoinowy | Programowalne rozliczenia i przepływy natywne dla maszyn | Wymaga zgodności, przechowywania (custody) i kontroli uzgodnień |
| Kredyt konta | Przydatny dla SaaS i API | Ograniczony do jednej platformy |
| Przelew bankowy / szyny czasu rzeczywistego | Dobry na rynkach z szybkimi płatnościami z konta | Dostępność i logika zwrotów różnią się |

[Porównanie protokołów płatności agentów](/pl/docs/agent-payment-protocols-compared/) mapuje warstwę protokołów. Ta strona skupia się na warstwie kontroli portfela.

## Konsekwencje dla sprzedawców

Sprzedawcy powinni spodziewać się większej liczby transakcji, w których:

- agent działa w imieniu użytkownika
- instrument płatniczy ma ograniczony zakres
- żądanie zawiera dowód intencji
- limity polityk wpływają na autoryzację
- spory zależą od logów agenta

Oznacza to, że systemy kasy powinny przechowywać więcej kontekstu niż zwykła autoryzacja kartowa.

## Co przygotować teraz

1. Dodaj pola dla tożsamości agenta i referencji autoryzacji.
2. Rejestruj zdarzenia koszyka, płatności i realizacji razem.
3. Zdecyduj, które produkty mogą być kupowane przez delegowane agenty.
4. Zdefiniuj kategorie wysokiego ryzyka wymagające potwierdzenia przez człowieka.
5. Przejrzyj reguły antyfraudowe pod kątem transakcji pochodzących od agentów.
6. Utrzymuj stany zwrotu środków i anulowania w formie czytelnej maszynowo.

Artykuł o [Fireblocks Agentic Payments Suite](/pl/docs/fireblocks-agentic-payments-suite/) omawia jeden przykład infrastruktury.

## Często zadawane pytania

### Czy portfel agentowy to zwykły portfel cyfrowy?

Nie. To delegowany portfel lub konfiguracja płatnicza, w której agent AI może działać w ramach jawnych limitów.

### Czy portfele agentowe mogą używać kart?

Tak. Mastercard opisuje tokeny agentowe i Agent Pay dla płatności w sieciach kartowych o ograniczonym zakresie. AP2 zawiera również przykłady dla kart i x402.

### Czy portfele agentowe mogą używać stablecoinów?

Tak. Fireblocks opisuje portfele agentowe do płatności stablecoinami w ramach zdefiniowanych limitów i ścieżek audytu.

### Jakie jest największe ryzyko?

Nieograniczone uprawnienia. Portfele agentowe potrzebują ścisłych limitów wydatków, zakresu celu, możliwości cofnięcia uprawnień i niezawodnych logów.

## Źródła

Główne źródła: [ogłoszenie Fireblocks Agentic Payments Suite](https://www.prnewswire.com/news-releases/fireblocks-joins-x402-foundation-launches-agentic-payments-suite-302777251.html), [dokumentacja AP2](https://ap2-protocol.org/), [Mastercard Verifiable Intent](https://www.mastercard.com/europe/en/news-and-trends/stories/2026/verifiable-intent.html) oraz [biała księga Mastercard o zakupach wspomaganych AI](https://www.mastercard.com/content/dam/mccom/eu/news-and-trends/business-thought-leadership/digital-payments/pdfs/Get_ready_for_AI-powered_shopping_experiences.pdf).
