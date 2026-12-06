---
title: "Cloudflare Search, Agent i Training Crawlers: Co powinny zrobić zespoły AEO"
metaTitle: "Cloudflare Search vs Agent vs Training Crawlers"
date: 2026-07-02
weight: 188
category: "Analysis"
description: "Cloudflare dzieli teraz ruch AI na crawlerów Search, Agent i Training. Dowiedz się, co to oznacza dla AEO, robots.txt i dostępu crawlerów."
metaDescription: "Cloudflare dzieli teraz ruch AI na crawlerów Search, Agent i Training. Dowiedz się, co to oznacza dla AEO, robots.txt i dostępu crawlerów."
summary: "Praktyczny przewodnik AEO po taksonomii ruchu AI Cloudflare z lipca 2026 r. dla crawlerów Search, Agent i Training."
keywords:
  - Cloudflare Search Agent Training crawlers
  - taksonomia crawlerów AI
  - dostęp crawlerów agentowych
  - kontrola ruchu AI
  - polityka crawlerów AEO
---

# Cloudflare Search, Agent i Training Crawlers: Co powinny zrobić zespoły AEO

Wprowadzone przez Cloudflare w lipcu 2026 r. mechanizmy kontroli ruchu AI dzielą zautomatyzowany ruch AI na trzy praktyczne kategorie: Search, Agent oraz Training. Dla zespołów AEO kluczową zmianą jest to, że polityka wobec crawlerów nie może już być prostym wyborem „zezwól AI” albo „zablokuj AI”. Widoczność w wyszukiwarkach, wykonywanie zadań przez agentów oraz trenowanie modeli wymagają teraz osobnych reguł.

## Co zmieniło się w lipcu 2026 r.

1 lipca 2026 r. Cloudflare ogłosiło [nowe opcje ruchu AI dla wszystkich klientów](https://blog.cloudflare.com/content-independence-day-ai-options/). Nowe mechanizmy klasyfikują automatyzację związaną z AI według celu:

| Kategoria | Co oznacza | Znaczenie dla AEO |
|---|---|---|
| Search | Crawlowanie lub indeksowanie treści w celu późniejszego odnalezienia | Zazwyczaj warto zezwolić na publicznych stronach odkrywania |
| Agent | Automatyzacja kierowana przez użytkownika, która odwiedza witrynę, aby wykonać zadanie | Wymaga bezpiecznego dla akcji UX, uprawnień i obsługi błędów |
| Training | Crawlowanie treści w celu trenowania lub dostrajania modeli | Często wymaga osobnej decyzji prawnej, licencyjnej lub monetyzacyjnej |

Cloudflare informuje, że opcje te są dostępne dla wszystkich klientów, w tym użytkowników planu Free. Ma to znaczenie, ponieważ zarządzanie crawlerami przestaje być funkcją wyłącznie dla przedsiębiorstw i staje się standardową decyzją wydawniczą.

## Dlaczego ma to znaczenie dla Agent Engine Optimization

Tradycyjne SEO traktowało crawlery głównie jako indeksatory. AEO musi traktować zautomatyzowanych odwiedzających jako różnych aktorów:

- crawler wyszukiwarki, który pomaga użytkownikom odkryć stronę
- silnik odpowiedzi, który może cytować lub streszczać stronę
- agent przeglądarkowy, który może klikać, porównywać lub przesyłać formularze
- crawler treningowy, który może przyswajać treść bez odsyłania ruchu z powrotem

Właśnie dlatego [Agent Engine Optimization](/pl/docs/what-is-aeo/) oddziela [warstwę odczytu (Read Layer)](/pl/docs/answer-engine-optimization/) od [warstwy wykonawczej (Execution Layer)](/pl/docs/execution-layer/). Crawlery Search należą głównie do warstwy odczytu. Crawlery Agent znajdują się bliżej warstwy wykonawczej.

## Domyślna zmiana zaplanowana na 15 września 2026 r.

Cloudflare ogłosiło również zaplanowaną zmianę domyślną dla nowych domen dołączających do Cloudflare 15 września 2026 r. W przypadku stron utrzymywanych z reklam kategorie Training i Agent będą domyślnie blokowane, natomiast Search pozostanie domyślnie dozwolony.

Szczegół, którego zespoły AEO nie powinny przeoczyć: wielozadaniowe crawlery mogą zostać objęte najbardziej restrykcyjną wybraną regułą. Cloudflare wyraźnie zaznacza, że crawlery łączące Search z Training mogą zostać zablokowane, gdy właściciel witryny zdecyduje się zablokować Training.

Stwarza to realne ryzyko SEO. Wydawca może chcieć zablokować trenowanie, ale przypadkowo ograniczyć crawlera, który wspiera również odkrywanie w wyszukiwarce.

## Zalecana polityka crawlerów według typu strony

| Typ strony | Search | Agent | Training | Uwagi |
|---|---:|---:|---:|---|
| Publiczna strona główna | Zezwól | Zazwyczaj zezwól | Zdecyduj zależnie od modelu biznesowego | Utrzymuj rozpoznawalność marki |
| Strony produktowe | Zezwól | Zezwól z limitami szybkości | Zazwyczaj ogranicz lub licencjonuj | Dane produktowe muszą być aktualne |
| Dokumentacja | Zezwól | Zezwól | Zdecyduj | Agenci potrzebują dokumentacji do wykonywania zadań |
| Koszyk / Checkout | Ogranicz | Zezwól tylko przy silnej kontroli | Blokuj | Liczą się zasady płatności i tożsamości |
| Płatne analizy / badania | Ewentualnie zezwól na fragmenty | Ogranicz | Blokuj lub monetyzuj | Rozważ streszczenia i treści za paywallem |
| Narzędzia wewnętrzne | Blokuj | Tylko po uwierzytelnieniu | Blokuj | Brak wartości dla publicznych crawlerów |

Warto połączyć to z [AI Crawlers i robots.txt](/pl/docs/ai-crawlers-robots-txt/) oraz [Cloudflare AI Crawl Control](/pl/docs/cloudflare-ai-crawl-control/).

## Lista kontrolna wdrożenia

1. Wypisz najważniejsze typy publicznych stron.
2. Zdecyduj, które strony wymagają odkrywalności w wyszukiwarkach.
3. Zdecyduj, gdzie agenci kierowani przez użytkownika powinni móc działać.
4. Oddziel w zapisach polityki wykorzystanie treningowe od wyszukiwania.
5. Sprawdź ustawienia kontroli ruchu AI Cloudflare, jeśli witryna działa za Cloudflare.
6. Zweryfikuj, czy istniejące reguły zapory sieciowej nie blokują znanych źródeł odesłań AI lub agentów.
7. Monitoruj wolumen crawlowania i odesłania po zmianie reguł.

Nie kopiuj listy blokad konkurencji. Serwis medialny, centrum dokumentacji SaaS, sklep e-commerce i firma udostępniająca API mają zupełnie inną ekspozycję i potrzeby monetyzacyjne.

## Błąd AEO, którego należy unikać

Największym błędem jest traktowanie „crawlera AI” jako jednej intencji. Agent przeglądarkowy próbujący kupić produkt dla użytkownika to nie to samo co crawler treningowy pobierający treści do ulepszania modelu. Jeśli oba zostaną zablokowane jedną regułą, witryna może ochronić treść, ale straci konwersje wspierane przez agentów.

## Często zadawane pytania

### Czy każda witryna powinna zezwalać crawlerom Search?

Większość publicznych witryn powinna zezwalać renomowanym crawlerom Search na indeksowalnych stronach. Wyjątkiem są adresy URL prywatne, płatne, objęte ograniczeniami prawnymi lub o niskiej wartości.

### Czy należy zezwalać crawlerom Agent?

Tylko tam, gdzie agent może bezpiecznie wykonywać zadania korzystne dla użytkownika. Strony tylko do odczytu są prostsze niż koszyki, formularze, zmiany konta czy zakupy.

### Czy crawlowanie Training jest złe dla AEO?

Nie automatycznie. Niektóre marki mogą je akceptować ze względu na widoczność lub umowy licencyjne. Inne mogą je ograniczać, ponieważ nie generuje bezpośrednich odesłań.

### Czy blokowanie Training może zaszkodzić SEO?

Może, jeśli crawler ma wiele zastosowań, a infrastruktura stosuje najbardziej restrykcyjną kategorię. Aktualizacja Cloudflare z lipca 2026 r. sprawia, że to ryzyko jest jeszcze bardziej wyraźne.

## Źródła

Źródło główne: [Cloudflare: Your site, your rules](https://blog.cloudflare.com/content-independence-day-ai-options/). Dodatkowy kontekst wdrożeniowy: [Dokumentacja Cloudflare AI Crawl Control](https://developers.cloudflare.com/ai-crawl-control/).
