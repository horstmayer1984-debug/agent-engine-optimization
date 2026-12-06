---
title: "Dowody sporne w handlu agentowym: ścieżki audytu dla zakupów AI"
metaTitle: "Dowody sporne w handlu agentowym"
date: 2026-05-25
weight: 157
category: "Analysis"
description: "Dowiedz się, dlaczego handel agentowy potrzebuje lepszych dowodów spornych, jak AP2 i Verifiable Intent tworzą ścieżki audytu oraz co powinni rejestrować sprzedawcy."
metaDescription: "Dowiedz się, dlaczego handel agentowy potrzebuje lepszych dowodów spornych, jak AP2 i Verifiable Intent tworzą ścieżki audytu oraz co powinni rejestrować"
summary: "Przewodnik po dowodach spornych w handlu agentowym, obejmujący ścieżki audytu, Verifiable Intent, mandaty, chargebacki, logi sprzedawców i kontrolę użytkownika."
keywords:
  - dowody sporne w handlu agentowym
  - chargebacki zakupów AI
  - ścieżka audytu AP2
  - spór Verifiable Intent
  - dowody płatności agentów
---

# Dowody sporne w handlu agentowym: ścieżki audytu dla zakupów AI

Dowody sporne w handlu agentowym to zapis potwierdzający, co użytkownik autoryzował, czego zażądał agent, co zwrócił sprzedawca, jaka płatność została zatwierdzona i co zostało zrealizowane. W miarę jak agenty zyskują uprawnienia zakupowe, sprzedawcy i operatorzy płatności potrzebują ścieżek audytu wyjaśniających transakcje bez polegania na domysłach.

## Dlaczego spory zmieniają się wraz z agentami AI

Klasyczny e-commerce ma widoczne kliknięcie człowieka. Handel agentowy może go nie mieć. Użytkownik może wydać ogólne polecenie, agent może je zinterpretować, a zakup może nastąpić później w ramach określonej polityki.

Rodzi to nowe pytania sporne:

- Czy użytkownik autoryzował tę kategorię?
- Czy agent zmieścił się w budżecie?
- Czy sprzedawca zmienił koszyk?
- Czy płatność była powiązana z końcowym koszykiem?
- Czy użytkownik był obecny, czy nieobecny?
- Czy dostawa została zrealizowana?

Zarówno AP2, jak i Verifiable Intent skupiają się na tym, aby intencja i autoryzacja były możliwe do udowodnienia.

## Warstwy dowodów

| Warstwa | Potrzebny dowód |
|---|---|
| Instrukcja użytkownika | Na co pozwolił użytkownik |
| Działanie agenta | Czego zażądał agent |
| Odpowiedź sprzedawcy | Koszyk, cena, opłaty, warunki i dostępność |
| Autoryzacja płatności | Mandat płatniczy lub dowód poświadczenia |
| Realizacja | Stan wysyłki, dostawy, zwrotu pieniędzy, zwrotu towaru |
| Decyzja polityki | Dlaczego sprzedawca zaakceptował, odrzucił lub eskalował |

Łączy się to z [uwierzytelnianiem agentowym](/pl/docs/agentic-authentication-commerce/) oraz [portfelami agentowymi](/pl/docs/agentic-wallets-spend-governance/).

## AP2 i mandaty

Dokumentacja AP2 opisuje mandaty kasy i mandaty płatności jako weryfikowalne poświadczenia cyfrowe. Kluczową ideą jest to, że system potrafi zachować kryptograficzny zapis intencji, koszyka oraz autoryzacji płatności.

Nie eliminuje to wszystkich sporów. Zmienia jednak standard dowodowy. Zamiast pytać, kto kliknął, ekosystem może zapytać, co zostało autoryzowane i czy transakcja była z tym zgodna.

## Mastercard Verifiable Intent

Mastercard opisuje Verifiable Intent jako warstwę zaufania łączącą tożsamość, intencję i akcję w zapisie chroniącym prywatność. Została zaprojektowana tak, aby dostarczać dowód, na którym użytkownicy, sprzedawcy i wydawcy mogą polegać, jeśli coś pójdzie nie tak.

Dla sprzedawców oznacza to, że gotowość na spory zaczyna się przed pobraniem płatności. Zaczyna się w momencie kształtowania intencji i warunków koszyka.

## Lista kontrolna logowania sprzedawcy

1. Tożsamość lub źródło agenta.
2. Referencja autoryzacji użytkownika.
3. Zakres i ograniczenia intencji.
4. Pozycje koszyka, podatki, wysyłka i opłaty.
5. Znacznik czasu ważności ceny.
6. Referencja autoryzacji płatności.
7. Decyzja polityki i kod przyczyny.
8. Status realizacji.
9. Zdarzenia zwrotu towaru i zwrotu pieniędzy.
10. Kontakty ze wsparciem i eskalacje.

Przewodnik po [silniku polityk agentowych sprzedawcy](/pl/docs/merchant-agent-policy-engine/) wyjaśnia logowanie polityk.

## Często zadawane pytania

### Czy spory w handlu agentowym to wyłącznie spory płatnicze?

Nie. Mogą dotyczyć niewłaściwych produktów, błędnie zinterpretowanej intencji, nieudanych dostaw, sporów o zwroty, rozbieżności lojalnościowych lub nieautoryzowanej delegacji.

### Czy AP2 może zapobiegać chargebackom?

Żaden protokół nie zapobiega wszystkim sporom. AP2 może poprawić ścieżkę dowodową dla autoryzacji i rozliczalności.

### Dlaczego Verifiable Intent ma znaczenie?

Zapewnia odporny na manipulację zapis tego, co użytkownik autoryzował i jak zadziałał agent, co może wspierać zaufanie i rozstrzyganie sporów.

### Co sprzedawcy powinni logować w pierwszej kolejności?

Zacznij od referencji intencji, zawartości koszyka, ważności ceny, autoryzacji płatności, decyzji polityki oraz statusu realizacji.

## Źródła

Główne źródła: [dokumentacja AP2](https://ap2-protocol.org/), [przekazanie Google AP2 do FIDO](https://blog.google/products-and-platforms/platforms/google-pay/agent-payments-protocol-fido-alliance/), [Mastercard Verifiable Intent](https://www.mastercard.com/europe/en/news-and-trends/stories/2026/verifiable-intent.html) oraz [standardy FIDO dla zaufanych agentów AI](https://fidoalliance.org/fido-alliance-to-develop-standards-for-trusted-ai-agent-interactions/).
