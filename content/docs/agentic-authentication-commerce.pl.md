---
title: "Uwierzytelnianie agentowe dla handlu: FIDO, AP2 i Verifiable Intent"
metaTitle: "Uwierzytelnianie agentowe dla handlu"
date: 2026-05-25
lastmod: 2026-11-28
weight: 152
category: "Architecture"
description: "Dowiedz się, jak powstaje uwierzytelnianie agentowe dla handlu, jak FIDO, AP2 i Verifiable Intent wspierają zakupy delegowane oraz co powinni przygotować sprzedawcy."
metaDescription: "Dlaczego dzielenie poświadczeń zawodzi w przypadku agentów AI oraz jak FIDO, AP2 i Verifiable Intent umożliwiają zakupy delegowane — z zasadami odpowiedzialności banków w USA z listopada 2026 r."
summary: "Przewodnik po uwierzytelnianiu agentowym w handlu, obejmujący grupy robocze FIDO, mandaty AP2, Mastercard Verifiable Intent, tożsamość, prywatność i zaufanie sprzedawców."
keywords:
  - uwierzytelnianie agentowe handel
  - uwierzytelnianie agentowe FIDO
  - Verifiable Intent
  - płatności agentów AP2
  - tożsamość agentów handel
---

# Uwierzytelnianie agentowe dla handlu: FIDO, AP2 i Verifiable Intent

Uwierzytelnianie agentowe to warstwa zaufania, która dowodzi, że użytkownik upoważnił agenta AI do działania. Ma znaczenie, ponieważ w handlu krążą prawdziwe pieniądze, zapasy, lojalność i odpowiedzialność. AP2, Verifiable Intent oraz prace FIDO nad uwierzytelnianiem agentowym zbiegają się wokół jednej kluczowej potrzeby: uczynienia delegowanej intencji jawną, weryfikowalną, prywatną i audytowalną.

## Dlaczego zwykłe logowanie nie wystarcza

Tradycyjna kasa zakłada obecność człowieka. Loguje się, klika kup, uwierzytelnia i płaci. Handel agentowy to zmienia. Agent może wyszukiwać, budować koszyk i realizować zakup w ramach reguł użytkownika.

Rodzi to nowe pytania:

- Kto upoważnił agenta?
- Co dokładnie agent mógł zrobić?
- Czy użytkownik był obecny, czy nieobecny?
- Czy sprzedawca otrzymał tę samą intencję, którą przekazał użytkownik?
- Jakie dowody istnieją w przypadku zakwestionowania transakcji?

[Dokumentacja AP2](https://ap2-protocol.org/) ujmuje to jako potrzebę weryfikowalnej intencji i ścieżek audytu.

### Dlaczego delegowanie poświadczeń jest teraz odpowiedzialnością prawną (listopad 2026 r.)

Pod koniec 2026 roku główne amerykańskie instytucje finansowe przeszły od zniechęcania do dzielenia się hasłami do uczynienia z tego wyraźnej granicy umownej i odpowiedzialnościowej. Umowa Digital Services Agreement JPMorgan Chase (obowiązująca od 27 października 2026 r.) zabrania zewnętrznemu AI używania poświadczeń logowania klientów i ogranicza dostęp do zatwierdzonych API, podczas gdy Online Access Agreement Wells Fargo (obowiązująca od 24 listopada 2026 r.) ostrzega, że korzystanie z zewnętrznych agentów AI odbywa się „NA WŁASNE RYZYKO” i pozostawia klienta odpowiedzialnym za nieautoryzowane, niezamierzone lub błędne działania.

Czyni to delegowanie oparte na standardach niezbędnym. Zamiast przekazywać agentowi ludzkie hasło, prace FIDO nad uwierzytelnianiem agentowym, mandaty AP2 firmy Google oraz Verifiable Intent firmy Mastercard dają sprzedawcom i bankom kryptograficzny dowód zakresu, tożsamości i zgody użytkownika — łącząc architektury [AEO dla usług finansowych](/pl/docs/aeo-for-financial-services/), [bezpieczeństwa i tożsamości agentów](/pl/docs/agent-security-agent-access-and-identity/) oraz [AP2 vs x402](/pl/docs/ap2-vs-x402/).

## Co robi FIDO

FIDO Alliance ogłosiło prace nad zaufanymi interakcjami agentów AI i handlem. Obejmuje to grupę roboczą Agentic Authentication Technical Working Group skupioną na tym, jak użytkownicy mogą delegować działania agentom AI z silnym uwierzytelnianiem, prywatnością i bezpieczeństwem.

Google ogłosiło również przekazanie AP2 do FIDO, a framework Verifiable Intent firmy Mastercard jest włączany do tej samej ścieżki standaryzacyjnej.

Dla sprzedawców sygnał jest jasny: tożsamość agenta i delegowane uwierzytelnianie stają się infrastrukturą handlową.

## AP2 vs Verifiable Intent vs FIDO

| Warstwa | Rola |
|---|---|
| AP2 | Protokół autoryzacji płatności z mandatami kasy i płatności |
| Verifiable Intent | Warstwa zaufania łącząca tożsamość, intencję i akcję w zapisie chroniącym prywatność |
| FIDO | Organizacja standaryzacyjna dla uwierzytelniania i powiązanych prac nad interakcjami agentowymi |
| Systemy sprzedawcy | Egzekwowanie polityk, kasy, realizacji zamówień i decyzji wsparcia |

Łączy się to z [AP2 vs x402](/pl/docs/ap2-vs-x402/) oraz [Visa TAP vs Mastercard Agent Pay](/pl/docs/visa-tap-mastercard-agent-pay/).

## Konsekwencje wdrożeniowe dla sprzedawców

Sprzedawcy powinni przygotować się do przechowywania i walidacji:

- tożsamości agenta lub zweryfikowanego statusu agenta
- statusu autoryzacji użytkownika
- zakresu intencji
- referencji koszyka
- referencji mandatu płatniczego
- decyzji polityki
- zdarzeń audytu ze znacznikiem czasu
- stanów cofnięcia i anulowania

To nie jest tylko funkcja płatnicza. Wpływa na wsparcie, oszustwa, zwroty, lojalność i zgodność z przepisami.

## Tabela gotowości uwierzytelniania

| Pytanie sprzedawcy | Dlaczego to ma znaczenie |
|---|---|
| Czy potrafimy odróżnić sesję ludzką od sesji agenta? | Polityka i ryzyko różnią się |
| Czy potrafimy zweryfikować, kto upoważnił agenta? | Zakupy delegowane wymagają dowodu |
| Czy widzimy zakres intencji? | Agenty muszą pozostać w ramach ograniczeń |
| Czy potrafimy przechowywać dowody audytowe? | Spory wymagają faktów |
| Czy użytkownicy mogą cofnąć uprawnienia agenta? | Kontrola musi pozostać po stronie użytkownika |

Strona [dowodów spornych w handlu agentowym](/pl/docs/agentic-commerce-dispute-evidence/) wchodzi głębiej w warstwę audytu.

## Często zadawane pytania

### Czy uwierzytelnianie agentowe to to samo co uwierzytelnianie płatności?

Nie. Uwierzytelnianie płatności weryfikuje czynność płatniczą. Uwierzytelnianie agentowe musi również weryfikować delegację, zakres, tożsamość agenta i intencję użytkownika.

### Dlaczego FIDO ma znaczenie?

FIDO ma doświadczenie w budowaniu otwartych standardów uwierzytelniania. Jego nowe grupy robocze mogą pomóc handlowi agentowemu uniknąć rozdrobnionych, własnościowych systemów zaufania.

### Czy jest to gotowe dla każdego sprzedawcy?

Jeszcze nie. Większość sprzedawców powinna najpierw przygotować dane produktowe, polityki i obserwowalność kasy, jednocześnie monitorując adopcję AP2, Verifiable Intent i FIDO.

### Jak wpływa to na AEO?

Agenty potrzebują zaufanych ścieżek wykonania. Uwierzytelnianie jest jedną z bramek między czytelną treścią a bezpiecznym działaniem.

### Dlaczego użytkownicy nie mogą po prostu podać swoich danych logowania agentowi zakupowemu lub bankowemu AI?

Dzielenie się poświadczeniami narusza główne regulaminy usług i przenosi pełną odpowiedzialność na użytkownika. Pod koniec 2026 roku zarówno JPMorgan Chase (od 27 października 2026 r.), jak i Wells Fargo (od 24 listopada 2026 r.) zaktualizowały swoje umowy tak, aby klienci ponosili pełne ryzyko za nieautoryzowane, niezamierzone lub błędne działania podjęte przez zewnętrzne agenty AI używające ich loginów.

## Źródła

Główne źródła: [FIDO o zaufanych interakcjach agentów AI](https://fidoalliance.org/fido-alliance-to-develop-standards-for-trusted-ai-agent-interactions/), [przekazanie Google AP2 do FIDO](https://blog.google/products-and-platforms/platforms/google-pay/agent-payments-protocol-fido-alliance/), [dokumentacja AP2](https://ap2-protocol.org/) oraz [Mastercard Verifiable Intent](https://www.mastercard.com/europe/en/news-and-trends/stories/2026/verifiable-intent.html).
