---
title: "Jak wdrożyć x402 na swojej stronie lub w API dla płatności agentów"
metaTitle: "Wdrażanie płatności agentów x402"
date: 2026-04-12
weight: 71
category: "Architecture"
description: "Przewodnik krok po kroku po dodawaniu middleware płatności x402 do strony lub API. Obejmuje format odpowiedzi 402, walidację płatności i integrację z llms.txt."
metaDescription: "Dodaj middleware płatności x402 z odpowiedziami 402, walidacją, integracją llms.txt oraz Agent Cards dla płatności agentów AI."
summary: "x402 sprawia, że Twoje API staje się natychmiast monetyzowalne dla agentów. Gdy agent żąda treści lub mocy obliczeniowej, serwer zwraca 402, agent płaci w USDC, a dostęp zostaje przyznany. Oto przewodnik wdrożeniowy."
keywords:
  - wdrożenie x402
  - middleware x402
  - implementacja HTTP 402
  - API płatności agentów
  - przewodnik deweloperski x402
  - mikropłatności USDC API
---

Wdrożenie x402 sprawia, że Twoja strona internetowa lub API staje się natychmiast monetyzowalne dla agentów. Gdy agent AI żąda treści lub mocy obliczeniowej, Twój serwer zwraca HTTP 402 z ustrukturyzowanymi warunkami płatności. Agent płaci w USDC. Dostęp zostaje przyznany. Wszystko w jednym bezstanowym cyklu żądania i odpowiedzi HTTP.

## Wdrożenie w pięciu krokach

### Krok 1: Dodaj middleware sprawdzające płatność

Wstaw middleware przed chronionymi endpointami. Sprawdza ono nagłówek X-PAYMENT w przychodzących żądaniach. Jeśli nagłówek jest obecny i prawidłowy, żądanie przechodzi dalej. Jeśli go brakuje lub jest niewystarczający, middleware zwraca odpowiedź 402.

To middleware znajduje się pomiędzy serwerem WWW a logiką biznesową. Nie zmienia sposobu, w jaki endpointy działają wewnętrznie.

### Krok 2: Ustrukturyzuj odpowiedź 402

Gdy brakuje płatności, zwróć kod statusu 402 z treścią JSON zawierającą: price (wymagana kwota), currency (USDC), chain (blockchain do zapłaty, domyślnie Base), payee (Twój adres portfela), description (do czego płatność daje dostęp) oraz expiry (jak długo warunki płatności pozostają ważne).

Ustrukturyzowana odpowiedź jest tym, co pozwala agentom na automatyczną płatność. Zwykłe 402 bez tej treści JSON nie daje agentowi nic, na czym mógłby pracować.

### Krok 3: Waliduj przychodzące płatności

Gdy agent ponawia żądanie z nagłówkiem X-PAYMENT, zweryfikuj płatność on-chain. Użyj Coinbase Developer Platform SDK lub bezpośredniego wywołania RPC, aby potwierdzić, że płatność została dokonana na właściwy adres, na właściwą kwotę i w właściwej sieci.

Walidacja powinna zakończyć się w ramach cyklu życia żądania. Nie każ agentowi czekać na osobny przepływ potwierdzenia.

### Krok 4: Przyznaj dostęp i zapisz transakcję

Po zwalidowaniu płatności przetwórz pierwotne żądanie normalnie i zwróć odpowiedź. Zapisz transakcję: identyfikator agenta, zapłaconą kwotę, użyty endpoint, zwróconą odpowiedź oraz znacznik czasu.

Logi te zasilają Twoje [pętle informacji zwrotnej](/pl/docs/agent-feedback-loops/) i analitykę przychodów.

### Krok 5: Opublikuj endpointy x402 w plikach odkrywania

Dodaj swoje płatne endpointy do pliku llms.txt wraz z informacją o cenach. Uwzględnij je na liście możliwości w agent-card.json z zaznaczonym wymogiem płatności. Jeśli masz serwer MCP, dodaj pole payment_required do odpowiednich opisów narzędzi.

Dzięki temu agenty odkrywają nie tylko to, co potrafi Twoja strona, ale także ile kosztuje skorzystanie z każdej funkcji.

## Łączenie x402 z płatnościami kartą

Płatności kartami agentowymi firmy Nevermined (uruchomione 9 kwietnia 2026 r.) umożliwiają agentom płacenie z delegowanym upoważnieniem Visa lub Mastercard, podczas gdy sprzedawcy otrzymują rozliczenie za pośrednictwem standardowych procesorów płatności, takich jak Stripe czy Adyen.

To podejście hybrydowe pozwala akceptować zarówno mikropłatności kryptowalutowe (dla agentów z portfelami), jak i tradycyjne płatności kartą (dla agentów z delegowanym upoważnieniem do karty) przez ten sam endpoint.

## Porównanie: tradycyjna monetyzacja API vs x402

| Metoda | Czas konfiguracji | Tarcie dla agenta | Model przychodowy | Minimalna opłacalna płatność |
|---|---|---|---|---|
| Klucze API z subskrypcjami | Dni | Wysokie (tworzenie konta) | Opłaty miesięczne | Dolary miesięcznie |
| x402 | Godziny | Zero | Płatność za żądanie | Ułamki centa |

## Częste błędy

Zwracanie zwykłego 402 bez ustrukturyzowanej treści JSON. Agenty nie mogą płacić automatycznie, jeśli nie otrzymają ustrukturyzowanych warunków płatności. Zawsze dołączaj pełną specyfikację JSON.

Niepublikowanie endpointów x402 w plikach odkrywania. Jeśli agenty nie wiedzą, że endpoint wymaga płatności przed jego wywołaniem, odpowiedź 402 wygląda jak błąd, a nie okazja do transakcji.

Ustawianie zbyt wysokich cen dla zastosowań mikropłatności. Siła x402 polega na umożliwianiu płatności, które wcześniej były zbyt małe do przetworzenia. Zapytanie o dane kosztujące 5 dolarów otrzyma mniej wywołań od agentów niż takie, które kosztuje 0,01 dolara i skaluje się wolumenem.

[Przegląd x402](/pl/docs/x402-agent-payments/) wyjaśnia kontekst strategiczny. [Lista kontrolna aplikacji webowych gotowych dla agentów](/pl/docs/agent-ready-web-apps/) obejmuje szerszą konfigurację deweloperską.

---

## Często zadawane pytania

**Ile czasu zajmuje wdrożenie x402?**
Podstawowe middleware dla pojedynczego endpointu zajmuje od 1 do 2 godzin. Dodanie walidacji płatności i logowania zajmuje kolejne 2 do 4 godzin. Pełna integracja z llms.txt i Agent Cards zajmuje jeden dzień.

**Które języki programowania mają dostępne middleware x402?**
Node.js, Python, Go oraz Cloudflare Workers mają gotowe middleware. Protokół jest na tyle prosty, że można go zaimplementować w dowolnym języku, który potrafi zwracać odpowiedzi HTTP i wykonywać wywołania RPC.

**Czy potrzebuję portfela kryptowalutowego?**
Tak, aby otrzymywać płatności. Prosty portfel USDC w sieci Base jest wystarczający. Otrzymane USDC możesz wymienić na walutę fiat za pośrednictwem dowolnej giełdy lub procesora płatności obsługującego rozliczenia w stablecoinach.

**Czy mogę ustawić różne ceny dla różnych endpointów?**
Tak. Każdy endpoint może zwracać własną odpowiedź 402 z inną wyceną. Proste zapytanie o dane może kosztować 0,001 dolara, podczas gdy złożone obliczenie kosztuje 1 dolara.

**Co jeśli agent nie obsługuje x402?**
Agent otrzymuje odpowiedź 402, której nie potrafi przetworzyć, i przechodzi dalej. Możesz zaoferować alternatywne metody dostępu (klucze API, subskrypcje) dla klientów nieobsługujących x402, utrzymując x402 jako główną ścieżkę płatności dla agentów.

---

*Ten artykuł omawia protokoły płatności i infrastrukturę kryptowalutową wyłącznie w celach edukacyjnych i informacyjnych. Nie stanowi porady finansowej. Zobacz nasze [Zastrzeżenie prawne](/pl/docs/disclaimer/), aby zapoznać się z pełnymi warunkami.*

## Główne źródła

* [Dokumentacja Coinbase x402](https://docs.cdp.coinbase.com/x402/welcome)
* [Repozytorium specyfikacji x402](https://github.com/x402-foundation/x402)
