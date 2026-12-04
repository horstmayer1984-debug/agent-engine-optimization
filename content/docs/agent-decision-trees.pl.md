---
title: "Deterministyczne drzewa decyzyjne: jak agenty AI oceniają Twoją stronę przed podjęciem działania"
metaTitle: "Drzewa decyzyjne dla agentów AI: przewodnik oceny AEO"
date: 2026-04-14
weight: 92
category: "Architecture"
description: "Agenty AI uruchamiają ścisłe drzewa decyzyjne typu zaliczone/niezaliczone przed transakcją. Jakie deterministyczne pytania zadają, co powoduje natychmiastowe wykluczenie i jak przejść ocenę."
metaDescription: "Dowiedz się, jakie testy zaliczone/niezaliczone wykonują agenty AI przed działaniem, co powoduje wykluczenie i jak ułatwić zatwierdzenie Twojej witryny."
summary: "Agenty nie przeglądają stron i nie podejmują decyzji intuicyjnie. Wykonują deterministyczne drzewa decyzyjne ze ścisłymi kryteriami zaliczone/niezaliczone. Oblanie jednego testu sprawia, że agent przechodzi do konkurencji."
keywords:
  - drzewa decyzyjne agentów
  - deterministyczna ocena agentów
  - kryteria zaliczone niezaliczone agentów
  - mapowanie możliwości agentów
  - kryteria wykluczenia agentów
  - ocena machine to machine
---

Agenty AI nie oceniają Twojej strony internetowej tak jak ludzie. Nie przeglądają jej, nie wyrabiają sobie wrażenia i nie budują stopniowo zaufania. Wykonują deterministyczne drzewa decyzyjne ze ścisłymi kryteriami zaliczone/niezaliczone w każdym węźle. Oblanie jednego testu przerywa proces. Agent przechodzi do kolejnego dostawcy bez żadnego wyjaśnienia.

Zrozumienie tych drzew decyzyjnych stanowi różnicę między byciem wybranym a cichym wykluczeniem.

## Sześć pytań, które zadaje każdy agent

### Pytanie 1: Co potrafi ten system?

Agent sprawdza obecność manifestu możliwości. W wdrożeniach UCP jest to plik JSON pod adresem `/.well-known/ucp`. W wdrożeniach MCP są to schematy narzędzi i zasobów zwracane przez serwer. W prostszych konfiguracjach jest to plik `llms.txt` lub Agent Card.

Jeśli agent nie potrafi ustalić, co obsługuje Twój system, całkowicie Cię pomija. Nie ma punktów za częściowe spełnienie wymagań. Albo możliwości są zadeklarowane, albo nie.

Warunek zaliczenia: czytelna maszynowo deklaracja obsługiwanych akcji, typów danych i możliwości transakcyjnych.

Warunek niezaliczenia: brak manifestu, brak schematu, brak `llms.txt`. Agent nie ma możliwości ustalenia, co oferujesz.

### Pytanie 2: Jakie dane wejściowe są wymagane?

Gdy agent wie już, co potrafisz zrobić, sprawdza, czy posiada wymagane dane wejściowe do uruchomienia akcji. Twój system musi dostarczać jasny schemat oczekiwanych wartości wejściowych: typy danych, pola wymagane i opcjonalne, reguły walidacji oraz dopuszczalne zakresy.

Warunek zaliczenia: każdy punkt końcowy lub akcja ma udokumentowany schemat wejściowy z typami, ograniczeniami i przykładami.

Warunek niezaliczenia: wymagania wejściowe są niejasne, nieudokumentowane lub możliwe do odkrycia wyłącznie metodą prób i błędów.

### Pytanie 3: Czy bieżący stan jest weryfikowalny?

Agent nie ufa statycznej treści strony. Musi zweryfikować kluczowy stan w czasie rzeczywistym.

Czy cena jest jednoznaczna i aktualna? Ludzkie sformułowania takie jak „cena na zapytanie” lub „już od” powodują natychmiastowe wykluczenie w transakcjach unikających ryzyka. Agent potrzebuje dokładnej liczby ważnej w określonym oknie czasowym.

Czy stan magazynowy jest weryfikowany w czasie rzeczywistym? Agent wysyła wywołanie API. Zbuforowany kod HTML z napisem „w magazynie” jest bezwartościowy, jeśli faktyczny zapas wyczerpał się dwie godziny temu.

Czy polityki są ustrukturyzowane i czytelne maszynowo? Polityki zwrotów, warunki wysyłki, zasady anulowania. Jeśli istnieją wyłącznie jako akapity tekstu na stronie prawnej, agent nie potrafi ich niezawodnie przeanalizować. Wymagane są tagi Schema.org Action oraz ustrukturyzowane deklaracje polityk.

Warunek zaliczenia: weryfikowalny w czasie rzeczywistym stan dla każdego kluczowego parametru transakcji.

Warunek niezaliczenia: nieaktualne dane, niejednoznaczne ceny, nieustrukturyzowane polityki lub dowolny parametr wymagający interpretacji zamiast parsowania.

### Pytanie 4: Jaki stan jest gwarantowany po wykonaniu akcji?

Agent potrzebuje deterministycznych gwarancji co do tego, co wydarzy się po wykonaniu działania. Jeśli prześle zakup, czy otrzyma potwierdzenie z identyfikatorem zamówienia? Jeśli zarezerwuje wizytę, czy otrzyma potwierdzony przedział czasowy? Jeśli akcja się nie powiedzie, czy otrzyma ustrukturyzowany błąd wyjaśniający przyczynę?

Warunek zaliczenia: każdy punkt końcowy akcji zwraca deterministyczny wynik (sukces ze szczegółami potwierdzenia lub porażkę z określoną klasyfikacją błędu).

Warunek niezaliczenia: niejednoznaczne odpowiedzi, potwierdzenia w języku naturalnym bez danych strukturalnych lub punkty końcowe zwracające sukces bez weryfikowalnego dowodu.

### Pytanie 5: Czy atrybuty zgadzają się między źródłami?

Agenty porównują dane z wielu źródeł. Jeśli Twoja cena w Google Merchant Center różni się od odpowiedzi API, albo znaczniki schema pokazują inną dostępność niż manifest UCP, agent wykrywa niespójność.

Niespójności nie powodują jedynie zamieszania. Powodują wykluczenie. Agent, który nie może zaufać Twoim danym, nie przeprowadzi transakcji przez Twój system.

Warunek zaliczenia: identyczne wartości ceny, dostępności, specyfikacji i polityk we wszystkich źródłach czytelnych maszynowo (znaczniki schema, odpowiedzi API, pliki produktowe, manifest UCP).

Warunek niezaliczenia: jakakolwiek rozbieżność między źródłami danych.

### Pytanie 6: Czy akcję można bezpiecznie powtórzyć?

Agenty ponawiają próby w przypadku błędu. Jeśli po przesłaniu zakupu wystąpi przekroczenie limitu czasu sieci, agent wyśle to samo żądanie ponownie. Twój system musi obsłużyć to bez tworzenia zduplikowanych zamówień, podwójnych obciążeń lub uszkodzonego stanu.

Warunek zaliczenia: idempotentne punkty końcowe transakcji, w których to samo żądanie daje ten sam wynik niezależnie od tego, ile razy zostanie wysłane.

Warunek niezaliczenia: nieidempotentne punkty końcowe, w których ponowne próby tworzą duplikaty.

## Drzewo decyzyjne w praktyce

Agent ocenia te pytania sekwencyjnie. Każde „niezaliczone” natychmiast przerywa ocenę:

Możliwości zadeklarowane? Nie → wykluczenie. Dane wejściowe udokumentowane? Nie → wykluczenie. Stan weryfikowalny w czasie rzeczywistym? Nie → wykluczenie. Wyniki deterministyczne? Nie → wykluczenie. Dane spójne między źródłami? Nie → wykluczenie. Ponowne próby bezpieczne? Nie → wykluczenie.

Dopiero gdy wszystkie sześć testów zakończy się powodzeniem, agent przechodzi do realizacji transakcji.

## Dlaczego różni się to od oceny ludzkiej

Człowiek kupujący toleruje niejednoznaczność. „Cena na zapytanie” oznacza, że zadzwoni. „Zazwyczaj wysyłamy w ciągu 3 do 5 dni” jest wystarczająco precyzyjne. Zagmatwana polityka zwrotów zostaje pobieżnie przejrzana i zaakceptowana.

Agent nie toleruje żadnej z tych rzeczy. Każda niejednoznaczność jest warunkiem niezaliczenia. Każde „zazwyczaj” jest nieokreślone. Każda nieustrukturyzowana polityka jest niemożliwa do sparsowania. Agent działa w logice binarnej: zweryfikowany lub wykluczony.

Dlatego strony, które wyglądają świetnie dla ludzi, mogą otrzymać zero punktów od agentów. Projekt wizualny, reputacja marki i perswazyjne teksty nie mają żadnej wagi w deterministycznym drzewie decyzyjnym.

Przewodnik po [warstwie wykonawczej](/pl/docs/execution-layer/) wyjaśnia wymagania infrastrukturalne. Przewodnik [wdrożenia AEO](/pl/docs/implement-aeo/) omawia ścieżkę optymalizacji krok po kroku.

---

## Często zadawane pytania

**Czym jest deterministyczne drzewo decyzyjne w AEO?**
Ścisła sekwencja testów zaliczone/niezaliczone, którą agent wykonuje przed zawarciem transakcji z Twoją witryną. Każdy test ocenia konkretne wymaganie (możliwości, dane wejściowe, stan, wyniki, spójność, idempotentność). Oblanie dowolnego testu powoduje natychmiastowe wykluczenie.

**Jaki jest najczęstszy powód wykluczania witryny przez agenty?**
Nieustrukturyzowane lub niejednoznaczne ceny. „Cena na zapytanie”, „już od” albo ceny różniące się między znacznikami schema a odpowiedziami API powodują natychmiastowe wykluczenie.

**Jak sprawdzić, czy moja strona przechodzi ocenę agenta?**
Zasymuluj sześć pytań ręcznie. Czy potrafisz znaleźć swoją deklarację możliwości? Czy wszystkie dane wejściowe są udokumentowane? Czy możesz zweryfikować stan przez wywołanie API? Czy wszystkie źródła danych zwracają identyczne wartości? Wykonuj ten test co miesiąc.

**Czym jest manifest możliwości?**
Czytelny maszynowo plik deklarujący, co potrafi Twój system. W UCP: `/.well-known/ucp`. W MCP: schematy narzędzi i zasobów. W prostszych konfiguracjach: `llms.txt` lub `agent-card.json`.

**Dlaczego idempotentność ma tak duże znaczenie?**
Ponieważ agenty ponawiają próby po błędzie. Przekroczenie limitu czasu nie oznacza, że akcja się nie powiodła. Jeśli Twój punkt końcowy tworzy zduplikowane zamówienie przy ponownej próbie, agent wyrządził realną szkodę. Idempotentne punkty końcowe bezpiecznie obsługują ponowne próby, zwracając ten sam wynik dla tego samego żądania.

## Powiązane przewodniki

* [Architektura handlu agentowego](/pl/docs/agentic-commerce/)

## Główne źródła

* [NIST AI Risk Management Framework](https://www.nist.gov/itl/ai-risk-management-framework)
* [Dokumentacja Schema.org](https://schema.org/docs/documents.html)
