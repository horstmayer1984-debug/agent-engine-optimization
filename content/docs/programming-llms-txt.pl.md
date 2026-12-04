---
title: "Jak poprawnie napisać llms.txt, aby agenty AI natychmiast znalazły Twoją stronę"
metaTitle: "Jak napisać llms.txt dla agentów AI"
date: 2026-04-12
weight: 62
category: "Guide"
description: "llms.txt to najprostszy i najbardziej wydajny mechanizm odkrywania przez agenty. Dokładna struktura, zasady treści, dynamiczne generowanie dla dużych witryn i integracja."
metaDescription: "Dowiedz się, jak napisać llms.txt dla agentów AI, w tym poznaj strukturę, zasady treści, dynamiczne generowanie i integrację ze schematami."
summary: "llms.txt informuje agenty AI, co oferuje Twoja witryna i jak z nią wchodzić w interakcję. Ten przewodnik obejmuje dokładny format, zasady treści, typowe błędy oraz dynamiczne generowanie dla dużych stron."
keywords:
  - przewodnik llms.txt
  - format llms.txt
  - jak napisać llms.txt
  - odkrywanie przez agenty llms.txt
  - wdrożenie llms.txt
---

llms.txt to najprostszy i najskuteczniejszy sposób, aby agenty AI odkryły Twoją witrynę. Jeden plik Markdown w katalogu głównym strony mówi agentom, co oferujesz, gdzie to znaleźć i jak z tego korzystać. Agenty sprawdzają obecność llms.txt przed przeszukaniem całej witryny, więc poprawne jego przygotowanie oznacza bycie odkrytym jako pierwszy.

## Dlaczego llms.txt jest niezbędny w 2026 roku

Agenty AI stosują hierarchię odkrywania, gdy trafiają na nową witrynę. Najpierw sprawdzają llms.txt. Następnie sprawdzają agent-card.json. Po trzecie szukają danych strukturalnych w HTML. Po czwarte próbują parsować surową treść strony.

Witryna bez llms.txt zmusza agenty do rozpoczęcia od kroku trzeciego lub czwartego, co jest wolniejsze, mniej niezawodne i bardziej podatne na niedokładną ekstrakcję. Witryna z jasnym llms.txt pozwala agentom zrozumieć pełny zakres Twojej oferty w jednym żądaniu.

Stripe, Cloudflare i Cursor już publikują pliki llms.txt. Witryny, które wdrożyły go wcześnie, raportują znacznie wyższe wskaźniki interakcji agentów oraz dokładniejsze cytowania w odpowiedziach generowanych przez AI.

## Dokładna struktura

llms.txt to plik Markdown. Używa nagłówków do organizowania informacji oraz zwykłego tekstu do opisów. Oto zalecana struktura:

**Linia 1: Nazwa witryny jako nagłówek H1.** Jedna linia, zwykły tekst.

**Sekcja 1: Co oferuje ta witryna.** Krótki akapit (2 do 3 zdań) opisujący Twój produkt, usługę lub treść w kategoriach faktów. Bez języka marketingowego. Określ, co robisz, dla kogo to jest i co czyni to użytecznym.

**Sekcja 2: Kluczowe strony.** Lista najważniejszych adresów URL z jednoliniowym opisem każdego z nich. Uwzględnij stronę główną, główne strony produktów lub usług, stronę cennika, dokumentację oraz wszelkie strony, na których agenty powinny szukać konkretnych informacji.

**Sekcja 3: Dostępne punkty końcowe (endpoints).** Jeśli Twoja witryna udostępnia punkty końcowe API lub narzędzia MCP, wymień je z krótkim opisem tego, co każde z nich robi, jakich danych wejściowych wymaga i co zwraca.

**Sekcja 4: Uwierzytelnianie.** Określ, jak agenty powinny się uwierzytelniać, lub wyraźnie zaznacz, że do dostępu tylko do odczytu uwierzytelnianie nie jest wymagane.

**Sekcja 5: Ograniczenia.** Limity zapytań (rate limits), polityki użytkowania, gwarancje świeżości danych oraz wszelkie restrykcje dotyczące tego, jak agenty powinny wchodzić w interakcję z Twoją witryną.

**Sekcja 6: Kontakt.** Jak zgłaszać błędy lub prosić o wyjaśnienia.

## Zasady tworzenia treści

Pisz pod ekstrakcję, a nie pod perswazję. Każde zdanie powinno zawierać fakt, który agent może wykorzystać. Usuń przymiotniki, które nie niosą informacji. Zastąp „nasza zaawansowana platforma” sformułowaniem „platforma do planowania oparta na API dla placówek medycznych”.

Ogranicz opisy do jednego lub dwóch zdań na pozycję. Agenty nie potrzebują akapitów. Potrzebują precyzyjnych twierdzeń, które mogą dopasować do zapytań użytkowników.

Aktualizuj llms.txt za każdym razem, gdy dodajesz, usuwasz lub zmieniasz istotną funkcję. Nieaktualny llms.txt opisujący funkcje, których już nie oferujesz, jest gorszy niż brak llms.txt, ponieważ powoduje, że agenty próbują wykonać akcje zakończone błędem.

## Dynamiczne generowanie dla dużych witryn

Witryny z setkami produktów lub często zmieniającym się stanem magazynowym powinny generować llms.txt dynamicznie, zamiast utrzymywać go ręcznie.

Zbuduj skrypt, który odpytuje bazę danych produktów, wyodrębnia aktualne podsumowanie katalogu, listuje aktywne punkty końcowe API z konfiguracji tras (routes) i zapisuje wynik jako plik Markdown. Uruchamiaj ten skrypt według harmonogramu (codziennie dla większości stron, co godzinę dla stron o dużej rotacji zapasów).

W przypadku witryn opartych na Hugo możesz generować llms.txt w ramach procesu budowania, tworząc niestandardowy format wyjściowy (custom output format), który renderuje dane treści jako Markdown.

## Integracja llms.txt ze znacznikami schema

llms.txt i znaczniki schema pełnią role uzupełniające. llms.txt zapewnia odkrywanie na poziomie całej witryny (co oferuje cała strona). Znaczniki schema dostarczają szczegółów na poziomie pojedynczej strony (co zawiera konkretna podstrona).

Odwołaj się do llms.txt ze swoich znaczników schema, umieszczając go w schemacie WebSite jako cel `potentialAction`. Odwołuj się do najważniejszych stron oznaczonych schematem w sekcji kluczowych stron pliku llms.txt.

Tworzy to dwuwarstwowy system odkrywania: agenty zaczynające od llms.txt szybciej znajdują strony ze znacznikami schema, a agenty zaczynające od konkretnej strony mogą przejść do llms.txt po pełny obraz witryny.

## Porównanie: z llms.txt vs bez llms.txt

| Metryka | Bez llms.txt | Z llms.txt |
|---|---|---|
| Wskaźnik odkrywania przez agenty | Poniżej 10 procent | Do 80 procent |
| Czas do pierwszej interakcji agenta | Dni (wymaga indeksowania) | Sekundy (odczyt jednego pliku) |
| Dokładność ekstrakcji | Zmienna (zależy od jakości strony) | Wysoka (ustrukturyzowany przegląd) |
| Wskaźnik powrotów agentów | Niski | Znacznie wyższy |

## Typowe błędy

Pisanie llms.txt jako tekstu marketingowego. Agenty nie reagują na perswazję. Reagują na ustrukturyzowane fakty. Każda linia powinna odpowiadać na konkretne pytanie o to, co potrafi Twoja witryna.

Wypisywanie każdej strony w witrynie. llms.txt to nie sitemap. Uwzględnij tylko strony najważniejsze dla interakcji z agentami. Dla witryny liczącej 500 stron llms.txt powinien wskazywać od 10 do 30 kluczowych stron.

Zapominanie o aktualizacji. Plik llms.txt odwołujący się do wycofanych punktów końcowych lub nieistniejących produktów aktywnie szkodzi zaufaniu agentów.

[Przewodnik wdrażania AEO](/pl/docs/implement-aeo/) omawia, jak llms.txt wpisuje się w szerszą ścieżkę optymalizacji.

---

## Często zadawane pytania

**Gdzie dokładnie należy umieścić llms.txt?**
W katalogu głównym Twojej domeny: twojadomena.pl/llms.txt. Agenty szukają go pod tą dokładną ścieżką, podobnie jak robots.txt.

**Jakiego formatu powinien używać llms.txt?**
Markdown. Używaj nagłówków dla sekcji i zwykłego tekstu dla opisów. Bez HTML, bez JSON, bez niestandardowych formatów.

**Jak długi powinien być llms.txt?**
Od jednej do dwóch stron zwięzłego tekstu. Wystarczająco długi, aby objąć kluczową ofertę i punkty końcowe. Wystarczająco krótki, aby agent mógł go przetworzyć w jednym odczycie.

**Czy llms.txt powinien zawierać informacje o cenach?**
Tak, jeśli Twój cennik jest publiczny. Uwzględnij ceny bazowe, model cenowy (za stanowisko, za zużycie, ryczałt) oraz informację, gdzie znaleźć szczegółowy cennik.

**Czy mogę mieć różne pliki llms.txt dla różnych subdomen?**
Tak. Każda subdomena powinna mieć własny plik llms.txt opisujący konkretne możliwości tej subdomeny.

## Powiązane przewodniki

* [Protokoły agentów AI](/pl/docs/protocols/)
* [warstwa wykonawcza](/pl/docs/execution-layer/)

## Źródła podstawowe

* [Google guidance for generative AI features](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)
* [Google Search Essentials](https://developers.google.com/search/docs/essentials)
