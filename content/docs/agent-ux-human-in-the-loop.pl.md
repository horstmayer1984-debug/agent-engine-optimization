---
title: "Agent UX i projektowanie Human-in-the-Loop: budowanie interfejsów dla ludzi i agentów"
metaTitle: "Agent UX i projektowanie Human-in-the-Loop"
date: 2026-04-12
weight: 86
category: "Guide"
description: "Projektuj Agent UX z zatwierdzeniami, podglądami, odwracalnością i czytelną informacją zwrotną o statusie, aby ludzie mogli bezpiecznie nadzorować działania AI o dużym wpływie."
metaDescription: "Projektuj interfejsy dla ludzi i agentów AI z semantycznym HTML, zatwierdzeniami, ustrukturyzowaną informacją zwrotną, komunikatami statusu i wspólnymi przepływami pracy."
summary: "Nowoczesne interfejsy muszą obsługiwać dwie grupy odbiorców jednocześnie: użytkowników ludzkich i agenty AI. Projektowanie responsywne na agenty wykorzystuje semantyczny HTML, ustrukturyzowane punkty końcowe i pętle informacji zwrotnej, aby zadowolić obie strony."
keywords:
  - projektowanie agent UX
  - agenty human in the loop
  - projektowanie responsywne na agenty
  - projektowanie podwójnego interfejsu
  - przepływy zatwierdzania agentów
---

Projektowanie responsywne na agenty sprawia, że interfejsy działają jednocześnie dla dwóch grup odbiorców: użytkowników ludzkich przeglądających wizualnie oraz agentów AI parsujących strukturalnie. Najlepsze wdrożenia nie wymagają osobnych interfejsów. Budują jeden system obsługujący obie grupy dzięki czystej architekturze.

## Wyzwanie podwójnej publiczności

Strona produktu musi przekonać ludzkiego kupującego projektem wizualnym, opowieścią o marce i bodźcami emocjonalnymi. Ta sama strona musi poinformować agenta AI za pomocą ustrukturyzowanych specyfikacji, dokładnych cen i jawnej dostępności.

To nie są sprzeczne cele, ale są to różne cele. Błędem jest optymalizacja pod jedną grupę i zakładanie, że druga jest obsłużona.

Strona z pięknymi zdjęciami i przekonującą narracją, ale bez danych strukturalnych, służy ludziom i wyklucza agenty. Strona z surowymi punktami końcowymi JSON i bez projektu wizualnego służy agentom i wyklucza ludzi. Celem jest jednolita strona niosąca obie warstwy.

## Semantyczny HTML jako fundament

Agenty w większości przypadków ignorują treści renderowane przez JavaScript. Parsują surowy HTML. Elementy semantyczne (hierarchia nagłówków, elementy tabel, listy, formularze, przyciski) dostarczają informacji strukturalnych potrzebnych agentom.

Używaj natywnych elementów HTML zamiast ostylowanych divów. Element `button` informuje agenta, że istnieje klikalna akcja. `div` ostylowany tak, by wyglądał jak przycisk, nie mówi agentowi nic.

Dodawaj atrybuty `aria-label` tam, gdzie przeznaczenie elementu nie wynika wprost z jego treści. Agent parsujący Twoją stronę korzysta z tych samych praktyk dostępności, których używają czytniki ekranu.

Renderuj po stronie serwera wszystkie krytyczne treści. Jeśli nazwa produktu, cena i dostępność wymagają JavaScriptu do wyświetlenia, agenty ich nie zobaczą. [Przewodnik programowania stron dla agentów](/pl/docs/programming-websites-for-ai-agents/) omawia wymagania techniczne.

## Przepływy zatwierdzania Human-in-the-loop

Nie każda akcja agenta powinna kończyć się autonomicznie. Projektuj przepływy zatwierdzania, które zatrzymują się w celu potwierdzenia przez człowieka przy decyzjach wysokiego ryzyka.

Przepływ zatwierdzania ma trzy komponenty: agent proponuje akcję (wyświetlaną człowiekowi w jasnych, ustrukturyzowanych kategoriach), człowiek przegląda i zatwierdza lub odrzuca, a system wykonuje lub anuluje na podstawie decyzji człowieka.

Dla punktów końcowych Twojej witryny oznacza to wsparcie dla asynchronicznych przepływów pracy. Agent przesyła żądanie rezerwacji. Twój system zwraca status oczekujący z identyfikatorem zadania. Człowiek dokonuje przeglądu. Twój system aktualizuje status na potwierdzony lub odrzucony. Agent odpytuje identyfikator zadania i otrzymuje końcowy status.

Ten wzorzec sprawdza się przy zatwierdzaniu zakupów powyżej progu wydatków, składaniu dokumentów prawnych, modyfikacjach konta oraz każdej akcji korzystającej z ludzkiego osądu.

## Ustrukturyzowane interfejsy informacji zwrotnej

Zarówno ludzie, jak i agenty muszą zgłaszać problemy. Zgłaszają je jednak inaczej.

Informacja zwrotna od człowieka: pole komentarza, ocena gwiazdkowa, zgłoszenie wsparcia. Nieustrukturyzowana, bogata w kontekst, wymagająca interpretacji.

Informacja zwrotna od agenta: ustrukturyzowany punkt końcowy przyjmujący adres URL strony, oczekiwane dane, faktycznie znalezione dane oraz klasyfikację błędu. Nie wymaga interpretacji.

Zbuduj oba. Formularz opinii dla ludzi na widocznej stronie. Punkt końcowy informacji zwrotnej dla agentów udokumentowany w `llms.txt` i Agent Card. Oba zasilają ten sam proces doskonalenia poprzez Twoje [pętle informacji zwrotnej](/pl/docs/agent-feedback-loops/).

## Punkty końcowe WebSocket dla sesji na żywo

Standardowe REST API sprawdzają się przy interakcjach bezstanowych. Wieloetapowe przepływy pracy agentów zyskują na połączeniach WebSocket utrzymujących stan sesji.

Punkt końcowy WebSocket pod adresem `/ws/agent-session` pozwala agentowi utrzymywać kontekst w sekwencji akcji: przeglądanie produktów, zawężanie wyboru, sprawdzanie dostępności najlepszego wyboru i finalizacja zakupu. Każdy krok odbywa się na tym samym połączeniu ze współdzielonym stanem.

Dla równoległego doświadczenia ludzkiego: ta sama bazowa logika sesji może napędzać prowadzony przepływ zakupowy w interfejsie przeglądarki, wykorzystując tę samą logikę biznesową przez inny interfejs.

## Projektowanie pod łagodną degradację

Twój interfejs powinien działać na każdym poziomie możliwości: pełne doświadczenie przeglądarkowe człowieka (JavaScript, CSS, obrazy, interakcja), ograniczone doświadczenie przeglądarkowe (wolne połączenie, brak JavaScriptu), doświadczenie agenta (surowy HTML, dane strukturalne, punkty końcowe) oraz podstawowe doświadczenie agenta (sama treść tekstowa HTML).

Każda warstwa obsługuje innego klienta. Projektuj tak, aby usunięcie warstwy nie psuło warstw poniżej niej. Jeśli JavaScript zawiedzie, HTML nadal powinien zawierać istotne informacje. Jeśli punkty końcowe nie działają, HTML nadal powinien być czytelny.

Przewodnik [wdrożenia AEO](/pl/docs/implement-aeo/) omawia strukturę warstwy treści.

---

## Często zadawane pytania

**Czym jest projektowanie responsywne na agenty?**
Podejście do projektowania interfejsów, które obsługuje zarówno użytkowników ludzkich, jak i agenty AI poprzez jedną architekturę. Semantyczny HTML zapewnia warstwę czytelną dla agentów. Projekt wizualny zapewnia warstwę dla ludzi. Oba korzystają z tych samych danych bazowych.

**Czy potrzebuję osobnych interfejsów dla agentów?**
Zazwyczaj nie. Jedna dobrze ustrukturyzowana strona z semantycznym HTML, znacznikami schema i udokumentowanymi punktami końcowymi obsługuje obie grupy odbiorców. Osobne interfejsy stają się istotne dopiero przy złożonych przepływach transakcyjnych.

**Jaka jest rola human-in-the-loop w AEO?**
Zapewnia siatkę bezpieczeństwa dla działań agentów wysokiego ryzyka. Agent proponuje, człowiek zatwierdza, system wykonuje. Buduje to zaufanie i zapobiega kosztownym błędom ze strony w pełni autonomicznych systemów.

**W czym pomagają agentom punkty końcowe WebSocket?**
Utrzymują stan sesji w wieloetapowych przepływach pracy, zapobiegając utracie kontekstu między kolejnymi wywołaniami REST. Jest to szczególnie przydatne w przepływach zakupowych i złożonych interakcjach usługowych.

**Czy powinienem nadać priorytet UX dla ludzi czy UX dla agentów?**
Obu. Jeśli musisz wybrać punkt wyjścia, UX dla ludzi z semantycznym HTML daje Ci obie grupy odbiorców. Punkty końcowe specyficzne dla agentów (MCP, WebSocket) można dodawać stopniowo.

## Główne źródła

* [NIST AI Risk Management Framework](https://www.nist.gov/itl/ai-risk-management-framework)
* [Dokumentacja Schema.org](https://schema.org/docs/documents.html)
