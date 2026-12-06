---
title: "x402 vs ACP vs MPP: warstwa płatności, warstwa kasy, warstwa płatności maszynowych"
metaTitle: "x402 vs ACP vs MPP: porównanie protokołów"
date: 2026-05-08
weight: 261
category: "Architecture"
description: "Porównaj x402, ACP i MPP dla płatności agentów AI, w tym mikropłatności HTTP, kasy agentowej, sesji, streamingu, walut fiat i stablecoinów."
metaDescription: "Porównaj x402, ACP i MPP dla płatności agentów AI, w tym mikropłatności HTTP, kasy agentowej, sesji, streamingu, walut fiat i stablecoinów."
summary: "Praktyczny przewodnik po różnicach między x402, ACP i MPP dla handlu agentowego i płatności maszynowych."
keywords:
  - x402 vs ACP vs MPP
  - Machine Payments Protocol
  - Agentic Commerce Protocol
  - mikropłatności agentów AI
---

# x402 vs ACP vs MPP: warstwa płatności, warstwa kasy, warstwa płatności maszynowych

x402, ACP i MPP są często omawiane jako konkurenci, ale rozwiązują różne problemy płatnicze. x402 to lekki wzorzec rozliczeniowy dla zasobów HTTP. ACP to protokół kasy handlowej dla zakupów inicjowanych przez agenty. MPP to standard płatności maszynowych dla sesji, rozliczeń według zużycia (metered usage) i ciągłej aktywności agenta.

Najprostszym sposobem ich porównania jest pytanie, co kupuje agent.

Jeśli agent kupuje jedną odpowiedź API, pasuje x402. Jeśli agent kupuje produkt od sprzedawcy, pasuje ACP. Jeśli agent płaci wielokrotnie podczas trwającego zadania, bardziej interesujący staje się MPP.

## Główna różnica

| Pytanie | x402 | ACP | MPP |
|---|---|---|---|
| Co jest rozwiązywane? | Płatność za chronione zasoby HTTP | Kasa inicjowana przez agenta | Płatności maszynowe w czasie |
| Główny wzorzec kupującego | Klient API lub agent | Agent zakupowy działający dla użytkownika | Agent, usługa lub przepływ maszynowy |
| Najlepsza jednostka wartości | Jedno żądanie lub jeden zasób | Jedno zamówienie lub koszyk | Sesja, strumień, subskrypcja, zużycie |
| Model płatności | Zazwyczaj rozliczenie w stablecoinach | Kasa sprzedawcy i poświadczenia płatności | Fiat lub krypto przez sesje płatności maszynowych |
| Najlepszy przykład | Zapłać 0,01 USDC za wywołanie API | Kup produkt wewnątrz asystenta AI | Płać ciągle za użycie API |

## Co x402 robi dobrze

x402 jest atrakcyjny, ponieważ utrzymuje protokół blisko sieci web. Serwer może odpowiedzieć kodem HTTP 402 Payment Required, określić cenę i wymagania płatnicze, a następnie zweryfikować płatność przed udostępnieniem zasobu.

Dla przepływów pracy agentów jest to bardzo sprawne. Usuwa zakładanie konta, negocjowanie subskrypcji i przydzielanie kluczy API z drobnych transakcji cyfrowych.

Dobre przypadki użycia x402 obejmują:

1. Płatne narzędzia MCP
2. Płatne punkty końcowe danych
3. Wnioskowanie (inference) za żądanie
4. Raporty czytelne dla maszyn
5. Zapory płatnicze (paywalls) treści dostępnych dla agentów
6. Wywołania API, w których cena jest znana przed wykonaniem

Słabością nie jest elegancja techniczna. Słabością jest zakres. x402 nie opisuje całej ścieżki detalicznej, stanu koszyka, zwrotów, podatków, realizacji ani obsługi klienta.

## Co ACP robi dobrze

ACP został zbudowany dla handlu agentowego. OpenAI i Stripe opracowały go dla przypadków, w których asystent AI pomaga użytkownikowi odkryć, ocenić i kupić produkt od sprzedawcy.

Dokumentacja handlu agentowego Stripe wskazuje na współdzielone tokeny płatności, obsługę katalogu produktów oraz sprzedaż w kontekście. To inny problem niż x402. Zakup detaliczny to nie tylko płatność. Obejmuje stany magazynowe, warianty, wysyłkę, podatki, kwestie sprzedawcy rejestrowego (merchant of record), potwierdzenie zamówienia, anulowanie i zwroty.

ACP jest najsilniejszy wtedy, gdy agent działa wewnątrz konsumenckiego przepływu zakupowego.

## Co MPP robi dobrze

MPP, wprowadzony przez Stripe i Tempo, został zbudowany dla płatności maszynowych, w których agent nie wykonuje tylko jednego wywołania. Może działać w ramach sesji, stale korzystać z zasobu lub płacić wielokrotnie w miarę postępu prac.

Dobrze przekłada się to na systemy autonomiczne. Agenty nie zawsze znają dokładną liczbę przyszłych wywołań. Mogą potrzebować budżetu, okna czasowego, limitu zapytań oraz rozliczenia po zakończeniu pracy.

MPP jest lepszym dopasowaniem koncepcyjnym dla:

1. Ciągłego użycia API
2. Subskrypcji agentów
3. Rozliczeń opartych na zużyciu
4. Strumieniowych płatności maszynowych
5. Delegowanego budżetu dla autonomicznego przepływu pracy

## Jak wszystkie trzy mogą współpracować

Realistyczny stos może używać więcej niż jednego protokołu.

Agent AI może odkryć sprzedawcę przez powierzchnię handlową, użyć ACP do kasy, polegać na AP2 lub kontrolach sieci kartowych do autoryzacji oraz zapłacić osobnemu dostawcy danych przez x402 lub MPP na etapie researchu.

W przepływie deweloperskim agent może wywoływać płatne narzędzia MCP przez x402 dla pojedynczych żądań, a następnie przełączyć się na MPP dla długotrwałego zadania z danymi wymagającego wielokrotnego użycia.

Ważną zasadą projektową jest rozdział odpowiedzialności (separation of concerns).

## Który protokół programiści powinni wdrożyć jako pierwszy?

| Prowadzisz | Zacznij od | Powód |
|---|---|---|
| Płatne API | x402 | Punkt końcowy może wycenić i zweryfikować każde żądanie |
| API SaaS z powtarzalnym użyciem | MPP | Liczą się sesje i rozliczenia według zużycia |
| Sklep e-commerce | ACP | Prawdziwym problemem jest ścieżka kasy |
| Rynek danych (marketplace) | x402 i MPP | Niektóre zasoby to zakupy jednorazowe, inne są mierzone |
| Platformę agentów AI | ACP, MPP i x402 | Różni sprzedawcy będą wymagać różnych trybów płatności |

## Uwagi wdrożeniowe AEO

Dla AEO wsparcie protokołu powinno być widoczne przed próbą płatności.

Dodaj stronę lub punkt końcowy czytelny dla maszyn, który określa:

1. Obsługiwane protokoły płatności
2. Akceptowane waluty lub szyny
3. Minimalną i maksymalną wielkość obciążenia
4. Politykę zwrotów lub cofnięć
5. Wymagania uwierzytelniania
6. Kody błędów
7. Reguły idempotentności
8. Ścieżkę kontaktu lub sporu

Zamienia to płatność z ukrytego zdarzenia przy kasie w możliwość czytelną dla agentów.

## Często zadawane pytania

**Czy MPP zastępuje x402?**
Nie bezpośrednio. MPP jest lepszy dla sesji i ciągłego użycia. x402 pozostaje czystszy dla prostych rozliczeń na poziomie żądania.

**Czy ACP jest tylko dla ChatGPT?**
ACP został zbudowany z OpenAI i Stripe dla handlu agentowego, ale protokół jest pozycjonowany jako otwarty standard handlowy, a nie funkcja wyłącznie dla ChatGPT.

**Czy sprzedawca może używać x402 i ACP razem?**
Tak. Sprzedawca może używać ACP do kasy, a x402 do płatnego dostępu do API, danych premium lub usług agentowych.

**Który protokół jest najlepszy dla mikropłatności w stablecoinach?**
x402 to najwyraźniejsze dopasowanie dla lekkich mikropłatności stablecoinowych przez HTTP. Stripe Machine Payments również obsługuje płatności maszynowe z rozliczeniem krypto w infrastrukturze Stripe.

## Źródła

Źródła podstawowe: [Dokumentacja x402](https://docs.x402.org/faq), [Ogłoszenie Linux Foundation x402 Foundation](https://www.linuxfoundation.org/press/linux-foundation-is-launching-the-x402-foundation-and-welcoming-the-contribution-of-the-x402-protocol), [Ogłoszenie Stripe ACP](https://stripe.com/newsroom/news/stripe-openai-instant-checkout), [Dokumentacja handlu agentowego Stripe](https://docs.stripe.com/agentic-commerce), [Dokumentacja Stripe Machine Payments](https://docs.stripe.com/payments/machine) oraz [Ogłoszenie Stripe MPP](https://stripe.com/blog/machine-payments-protocol).

## Powiązane przewodniki

* [architektura handlu agentowego](/pl/docs/agentic-commerce/)
* [protokoły płatności agentowych](/pl/docs/agent-payment-protocols-compared/)
* [warstwa wykonawcza](/pl/docs/execution-layer/)
