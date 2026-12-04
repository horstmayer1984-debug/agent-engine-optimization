---
title: "Nash-GEO: wnioski z teorii gier o tym, kto jest cytowany w wyszukiwaniu generatywnym"
metaTitle: "Nash-GEO (arXiv:2612.00972): kto zyskuje cytowania w AI"
date: 2026-12-03
weight: 262
category: "Research"
description: "Podsumowanie pracy Nash-GEO (arXiv:2612.00972) autorstwa Zhanga, Wanga i Li: dlaczego materiał dowodowy przewyższa kosmetyczne triki prezentacyjne w cytowaniach AI."
metaDescription: "Wyniki Nash-GEO (arXiv:2612.00972): materiał dowodowy przewyższa samą edycję prezentacji o 7,0% i redukuje przewagę manipulacji z 4,99% do 0,51%."
summary: "Wnioski z teorii gier dla Nash-GEO (arXiv:2612.00972, 1 grudnia 2026 r.): redystrybucja ekspozycji przy stałych slotach cytowań oraz ilościowa przewaga dowodów nad manipulacją formą."
keywords:
  - Nash-GEO
  - arXiv 2612.00972
  - badania Generative Engine Optimization
  - teoria gier cytowania AI
  - kto jest cytowany GEO
---

# Nash-GEO: wnioski z teorii gier o tym, kto jest cytowany w wyszukiwaniu generatywnym

W publikacji [Who Gets Cited? A Game-Theoretic Approach to Generative Engine Optimization (arXiv:2612.00972)](https://arxiv.org/abs/2612.00972), zgłoszonej 1 grudnia 2026 roku, autorzy Luyang Zhang, Jialu Wang i Beibei Li modelują optymalizację pod silniki generatywne (GEO) jako grę strategiczną między wydawcami a platformami wyszukiwania generatywnego.

## Dlaczego statyczne mechanizmy obrony przed GEO zawodzą

Wyszukiwanie generatywne motywuje wydawców do optymalizacji stron pod widoczność w cytowaniach. Źródło może jednak zyskać widoczność zarówno przez dodanie wiarygodnego materiału dowodowego, jak i przez samą zmianę sposobu prezentacji bez poprawy treści merytorycznej. Jak wskazują Zhang, Wang i Li w abstrakcie, **statyczne zasady obrony przed GEO mogą być wykorzystywane arbitrażowo** przez wydawców, gdy stała polityka stanie się znana.

## Jak działa Nash-GEO

Autorzy proponują **Nash-GEO** — opartą na teorii gier metodę projektowania polityk platformowych, w której platforma wyszukuje edycje wydawców zwiększające ekspozycję cytowań przy obecnej polityce i wykorzystuje te odpowiedzi do jej udoskonalania.

Dwa wyniki teoretyczne z abstraktu niosą bezpośrednie konsekwencje dla [Generative Engine Optimization](/pl/docs/generative-engine-optimization/) oraz [strategii cytowań AI](/pl/docs/ai-citation-strategy/):

1. **Neutralizacja zmian czysto prezentacyjnych:** jeśli platforma usuwa edycje prezentacyjne przed generowaniem odpowiedzi, sama zmiana formy nie daje **żadnej przewagi cytowania** na żadnym silniku; jeśli edycja wiąże się z jakimkolwiek kosztem, żaden wydawca nie zyskuje na samej manipulacji prezentacją niezależnie od działań konkurentów.
2. **Gra o sumie zerowej po zapełnieniu miejsc:** gdy pozycje cytowań są zajęte, GEO **redystrybuuje istniejącą ekspozycję zamiast tworzyć nową** — nawet gdyby optymalizowali wszyscy wydawcy.

## Wyniki z publikacji: dowody merytoryczne vs manipulacja prezentacją

W przekroju ocenianych silników generatywnych w [arXiv:2612.00972](https://arxiv.org/abs/2612.00972) autorzy raportują w abstrakcie następujące miary (*wyniki z publikacji*):

| Porównanie w arXiv:2612.00972 (wyniki pracy) | Zmierzony wynik | Znaczenie dla AEO i GEO |
|---|---|---|
| Materiał dowodowy vs sama edycja prezentacji | Dodanie materiału dowodowego przewyższa samą edycję prezentacji o **7,0%**, z przewagą na każdym badanym silniku | Inwestycja w dane pierwotne, pomiary i weryfikowalne źródła wygrywa z kosmetyką formatu |
| Przewaga manipulacji nad materiałem dowodowym (2 strategie wygenerowane wyszukiwaniem) | Spada z **4,99% do 0,51%** przy polityce Nash-GEO | Adaptacyjne polityki platform skutecznie neutralizują wąskie taktyki manipulacyjne |
| Przewaga manipulacji po dodaniu kolejnych strategii | Spada z **4,99% do 2,32%** przy polityce Nash-GEO | Szersze testy potwierdzają istotny spadek przewagi manipulacji |

## Co to oznacza dla strategii AEO i GEO

Dla zespołów wydawniczych i dokumentacji technicznej wnioski te bezpośrednio potwierdzają zasady warstwy odczytu w [Agent Engine Optimization](/pl/docs/what-is-aeo/):

- Stawiaj na **weryfikowalny materiał dowodowy** — własne pomiary, przejrzyste metodyki, datowane tabele i bezpośrednie odnośniki do źródeł pierwotnych — zamiast powierzchownych sztuczek formatowania.
- Zakładaj, że silniki generatywne będą coraz odporniejsze na kosmetyczne zmiany i bardziej selektywne wobec twardych dowodów przy ograniczonych miejscach cytowań.
- Łącz jakość dowodów z praktykami opisanymi w [Jak być słyszalnym w rozmowie wyszukiwania AI](/pl/docs/ai-search-conversation/) oraz [Google AI Mode w Search Console](/pl/docs/google-ai-mode-search-console-reporting/).

## Często zadawane pytania

### Czym jest Nash-GEO?

Nash-GEO to oparta na teorii gier metoda projektowania polityk przedstawiona w pracy [arXiv:2612.00972](https://arxiv.org/abs/2612.00972) (1 grudnia 2026 r.) przez Luyanga Zhanga, Jialu Wanga i Beibei Li, premiująca użyteczny materiał dowodowy ponad manipulację prezentacją w cytowaniach wyszukiwania generatywnego.

### O ile materiał dowodowy przewyższa edycję prezentacji według tej pracy?

Według wyników opisanych w abstrakcie pracy dodanie materiału dowodowego przewyższa samą edycję prezentacji o **7,0%**, a proponowana polityka obniża przewagę manipulacji nad materiałem dowodowym z **4,99% do 0,51%** dla dwóch strategii wygenerowanych wyszukiwaniem oraz do **2,32%** przy testowaniu dodatkowych strategii.
