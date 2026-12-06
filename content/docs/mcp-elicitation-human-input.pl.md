---
title: "MCP Elicitation: dane od człowieka dla bezpieczniejszych przepływów pracy agentów"
metaTitle: "MCP Elicitation: dane od człowieka dla bezpieczniejszych"
date: 2026-05-23
lastmod: 2026-11-28
weight: 134
category: "Architecture"
description: "MCP Elicitation pozwala serwerom żądać ustrukturyzowanych danych od użytkownika przez klienta. Dowiedz się, kiedy pomaga, o co nie może pytać i jak projektować bezpieczne agenty."
metaDescription: "MCP Elicitation jest już ogólnie dostępne (GA) w Claude i Claude Code (listopad 2026). Dowiedz się, jak działa elicitation/create, jak łączy się z Tasks i czego unikać."
summary: "Praktyczny przewodnik po MCP Elicitation, ustrukturyzowanych danych od użytkownika, przepływach accept/decline/cancel, projektowaniu human-in-the-loop i implikacjach dla AEO."
keywords:
  - MCP Elicitation
  - elicitation/create
  - agenty human in the loop
  - dane użytkownika MCP
  - bezpieczeństwo przepływów pracy agentów
---

# MCP Elicitation: dane od człowieka dla bezpieczniejszych przepływów pracy agentów

MCP Elicitation pozwala serwerowi MCP żądać od użytkownika ustrukturyzowanych informacji za pośrednictwem klienta w trakcie działania przepływu pracy. Jest to przydatne, gdy agent potrzebuje brakujących szczegółów, ale nie powinno być używane do informacji wrażliwych. Dobre projektowanie elicitation czyni przepływy pracy agentów bezpieczniejszymi, ponieważ użytkownicy mogą akceptować, odrzucać lub anulować żądania zamiast być popychanymi przez ukrytą automatyzację.

## Czym jest MCP Elicitation

Oficjalna [specyfikacja MCP Elicitation](https://modelcontextprotocol.io/docs/concepts/elicitation) opisuje standardowy sposób, w jaki serwery żądają dodatkowych informacji od użytkownika za pośrednictwem klienta. Serwery wysyłają żądanie `elicitation/create` z komunikatem oraz ograniczonym schematem JSON dla oczekiwanej odpowiedzi.

Użytkownik może odpowiedzieć na trzy sposoby:

- zaakceptować z danymi (accept)
- odrzucić (decline)
- anulować (cancel)

Ten prosty model odpowiedzi ma znaczenie. Daje klientowi jasny sposób na utrzymanie kontroli po stronie użytkownika.

Powiązaną architekturę znajdziesz w artykułach [MCP vs API dla agentów](/pl/docs/mcp-vs-api-for-agents/), [UX agentów i projektowanie human-in-the-loop](/pl/docs/agent-ux-human-in-the-loop/) oraz [Autoryzacja MCP z OAuth](/pl/docs/mcp-authorization-oauth-ai-agents/).

## Dlaczego elicitation istnieje

Agenty często zaczynają z niepełnymi instrukcjami. Serwer może potrzebować jednego brakującego pola, zanim będzie mógł ukończyć zadanie.

Przykłady:

- „Do którego projektu powinno zostać przypisane to zgłoszenie?”
- „Jaki zakres dat powinien obejmować raport?”
- „Którego adresu wysyłki należy użyć?”
- „Na które środowisko powinno trafić wdrożenie?”
- „Którego zatwierdzonego dostawcę powinno użyć zamówienie?”

Bez standardowego przepływu wprowadzania danych serwery mogą wymyślać niespójne wzorce promptów lub prosić model o zgadywanie. Elicitation nadaje tej interakcji ustrukturyzowaną ścieżkę.

## Elicitation vs zwykłe pytania na czacie

| Cecha | Zwykłe pytanie na czacie | MCP Elicitation |
|---|---|---|
| Pochodzenie żądania | Asystent lub użytkownik | Serwer MCP przez klienta |
| Format odpowiedzi | Wolny tekst | Ustrukturyzowany schemat |
| Opcje użytkownika | Zazwyczaj odpowiedź lub ignorowanie | Accept, decline, cancel |
| Walidacja | Zależna od modelu | Klient może walidować pola |
| Postawa bezpieczeństwa | Różna | Specyfikacja ostrzega przed żądaniem danych wrażliwych |

Elicitation to nie jest zwykłe „zadaj użytkownikowi pytanie”. To ustandaryzowane żądanie ustrukturyzowanych danych wejściowych wewnątrz przepływu pracy agenta.

## Czego serwery nie powinny żądać

Specyfikacja MCP mówi, że serwery nie mogą używać elicitation do żądania informacji wrażliwych. W praktyce unikaj żądania:

- haseł
- kluczy prywatnych
- numerów kart płatniczych
- jednorazowych kodów dostępu
- surowych tokenów dostępu
- poufnych danych osobowych
- sekretów, które powinny znajdować się w bezpiecznym skarbcu

Jeśli przepływ pracy wymaga wrażliwej autoryzacji, użyj właściwego przepływu uwierzytelniania, a nie elicitation. [Warstwa wykonawcza](/pl/docs/execution-layer/) opiera się na godnych zaufania granicach.

## Dobre przypadki użycia

| Przypadek użycia | Dobre pole elicitation | Złe pole elicitation |
|---|---|---|
| Triage wsparcia | Poziom priorytetu | Hasło klienta |
| Wdrożenie | Środowisko docelowe | Klucz root chmury |
| Zakupy | Zatwierdzony dostawca | Pełny numer karty |
| Publikacja treści | Kategoria artykułu | Hasło administratora CMS |
| Planowanie podróży | Preferowane lotnisko | Skan paszportu |

Wzorzec jest prosty: pozyskuj preferencje i niewrażliwe wybory, a nie sekrety.

## Dostępność u klientów (listopad 2026)

Od listopada 2026 r. MCP Elicitation jest ogólnie dostępne (GA) w Claude oraz Claude Code, umożliwiając serwerom wywoływanie monitów `elicitation/create` bezpośrednio w trakcie aktywnych sesji użytkownika.

### Specyfikacja bazowa a rozszerzenia

Elicitation jest częścią bazowej specyfikacji MCP, a nie opcjonalnym eksperymentem, podczas gdy możliwości takie jak Tasks i Skills znajdują się w warstwie rozszerzeń MCP. Szerszy kontekst protokołów znajdziesz w artykułach [interfejsy agentów open-source](/pl/docs/open-source-agent-interfaces/), [UCP vs ACP vs MCP](/pl/docs/ucp-vs-acp-vs-mcp/) oraz [WebMCP dla stron gotowych na agenty](/pl/docs/webmcp-agent-ready-websites/).

### Jak Elicitation łączy się z Tasks

Gdy długotrwałe zadanie MCP (MCP Task) zatrzymuje się w stanie `input_required`, serwer może wysłać żądanie `elicitation/create`, aby zebrać brakujący parametr od użytkownika przed wznowieniem wykonania. Utrzymuje to asynchroniczne przepływy pracy w pełni audytowalnymi bez zmuszania modelu do zgadywania.

### Co właściciele witryn powinni zrobić teraz

- [ ] **Zdefiniuj niewrażliwe schematy elicitation:** Udostępniaj płaskie, prymitywne pola (daty, SKU, preferencje wysyłki), aby klienci tacy jak Claude mogli je czysto walidować.
- [ ] **Trzymaj sekrety w OAuth, a nie w elicitation:** Kieruj poświadczenia, karty płatnicze i tokeny przez dedykowane przepływy autoryzacji zamiast `elicitation/create`.
- [ ] **Łącz stany `input_required` z jasnymi etykietami:** Gdy zadanie asynchroniczne zatrzymuje się w oczekiwaniu na dane od człowieka, zwracaj zwięzłe monity oraz jawną obsługę accept/decline/cancel.

## Implikacje dla AEO

Elicitation jest ważne dla firm czytelnych dla agentów, ponieważ nie każda akcja może być w pełni autonomiczna. Czasami najlepszym doświadczeniem użytkownika jest wyraźna pauza:

„Mogę kontynuować, ale potrzebuję jednego zatwierdzonego wyboru”.

Strony internetowe i API, które się na to przygotowują, mogą publikować:

- jasne wymagania akcji
- dozwolone wartości parametrów
- reguły potwierdzania
- ścieżki eskalacji
- przykłady prawidłowych danych wejściowych
- komunikaty o błędach zrozumiałe dla agentów

Zamienia to niejasne formularze dla ludzi w przepływy pracy kompatybilne z agentami. Przewodnik [programowanie stron internetowych dla agentów AI](/pl/docs/programming-websites-for-ai-agents/) szerzej omawia te prace przygotowawcze.

## Lista kontrolna projektowania

1. Pytaj tylko o minimum brakujących informacji.
2. Pokaż, który serwer żąda informacji.
3. Używaj etykiet zrozumiałych dla użytkowników.
4. Waliduj dane wejściowe przed ich wysłaniem.
5. Oferuj opcje odrzucenia i anulowania.
6. Nigdy nie żądaj sekretów przez elicitation.
7. Loguj typ żądania, serwer i wynik.
8. Trzymaj akcje wysokiego ryzyka za potwierdzeniem.

## Często zadawane pytania

### Czy MCP Elicitation to formularz?

Może generować interfejs przypominający formularz, ale sam protokół definiuje ustrukturyzowany wzorzec żądania i odpowiedzi, a nie konkretny interfejs.

### Czy Elicitation może pytać o zagnieżdżone obiekty?

Specyfikacja ogranicza schematy do prostszych, płaskich struktur z wartościami prymitywnymi. Ułatwia to implementację po stronie klienta i zwiększa bezpieczeństwo.

### Czy Elicitation powinno zbierać dane płatnicze?

Nie. Poświadczenia płatnicze i inne sekrety powinny korzystać z bezpiecznych przepływów autoryzacji lub płatności, a nie z elicitation.

### Dlaczego ma to znaczenie dla właścicieli witryn?

Przepływy pracy gotowe na agenty potrzebują wyraźnych momentów, w których agenty mogą zapytać ludzi o brakujące wybory zamiast zgadywać. Elicitation nadaje temu wzorcowi standardowy kształt.

### Czy MCP Elicitation jest ogólnie dostępne w Claude?

Tak. Od listopada 2026 r. MCP Elicitation jest ogólnie dostępne (GA) zarówno w Claude, jak i w Claude Code, umożliwiając serwerom żądanie ustrukturyzowanych danych od użytkownika przez `elicitation/create`.

### Jak MCP Elicitation ma się do MCP Tasks i input_required?

Elicitation jest częścią bazowej specyfikacji MCP, podczas gdy Tasks to rozszerzenie MCP dla operacji długotrwałych. Gdy Task wchodzi w stan `input_required`, serwer może użyć `elicitation/create`, aby poprosić użytkownika o brakujące dane, a następnie wznowić działanie.

## Podsumowanie

MCP Elicitation to niewielka funkcja z ważną lekcją projektową: bezpieczne agenty powinny pytać jasno, gdy potrzebują danych od człowieka, a użytkownicy powinni mieć realną możliwość powiedzenia „nie”.
