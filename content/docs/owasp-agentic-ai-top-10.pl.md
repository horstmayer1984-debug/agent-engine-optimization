---
title: "OWASP Agentic AI Top 10 i bezpieczeństwo AEO"
metaTitle: "OWASP Agentic AI Top 10 i bezpieczeństwo AEO"
date: 2026-05-17
weight: 249
category: "Guide"
description: "OWASP Agentic AI Top 10 wyjaśnia zagrożenia związane z autonomicznymi agentami. Dowiedz się, jak zespoły AEO powinny zarządzać sprawczością, narzędziami, pamięcią i kontrolą."
metaDescription: "OWASP Agentic AI Top 10 wyjaśnia zagrożenia związane z autonomicznymi agentami. Dowiedz się, jak zespoły AEO powinny zarządzać sprawczością, narzędziami"
summary: "Praktyczny przewodnik bezpieczeństwa AEO oparty na liście OWASP Top 10 for Agentic Applications, zawierający mechanizmy kontroli dla narzędzi, pamięci, tożsamości, uprawnień i monitorowania."
keywords:
  - OWASP Agentic AI Top 10
  - bezpieczeństwo agentowego AI
  - bezpieczeństwo AEO
  - zagrożenia agentów AI
  - zarządzanie autonomicznymi agentami
---

# OWASP Agentic AI Top 10 i bezpieczeństwo AEO

OWASP Agentic AI Top 10 ma znaczenie dla AEO, ponieważ strony gotowe na agenty udostępniają akcje, narzędzia, API, pamięć oraz płatności. Te możliwości tworzą wartość tylko wtedy, gdy są kontrolowane. Strona, która pozwala agentom działać bez autoryzacji, limitów, monitorowania i ścieżek odzyskiwania, nie jest gotowa na agenty. Jest po prostu wystawiona na ryzyko.

## Co opublikowało OWASP

Projekt Gen AI Security Project organizacji OWASP opublikował listę Top 10 for Agentic Applications 2026 jako ramy dla zagrożeń bezpieczeństwa w autonomicznych i agentowych systemach AI. Jest ona skierowana do systemów, które planują, działają i podejmują decyzje w ramach przepływów pracy.

Źródła podstawowe:

- [OWASP Top 10 for Agentic Applications 2026](https://genai.owasp.org/resource/owasp-top-10-for-agentic-applications-for-2026/)
- [NIST AI Risk Management Framework](https://www.nist.gov/itl/ai-risk-management-framework)
- [Microsoft Security: OWASP Top 10 risks in agentic AI](https://www.microsoft.com/en-us/security/blog/2026/03/30/addressing-the-owasp-top-10-risks-in-agentic-ai-with-microsoft-copilot-studio/)

## Dlaczego należy to do AEO

[Warstwa wykonawcza](/pl/docs/execution-layer/) pozwala agentom wykonywać działania: rezerwować, kupować, aktualizować, pobierać, porównywać i uruchamiać przepływy pracy. Właśnie dlatego bezpieczeństwo ma tak duże znaczenie.

Tradycyjne ryzyko SEO dotyczy głównie reputacji i indeksacji. Ryzyko AEO obejmuje:

- nieautoryzowane akcje
- nadmierną sprawczość (excessive agency)
- niewłaściwe użycie narzędzi
- zatrucie pamięci (memory poisoning)
- wyciek kontekstu
- niebezpieczne delegowanie
- błędy płatności
- nieodwracalne zmiany stanu

Celem nie jest unikanie dostępu agentów. Celem jest udostępnienie właściwych akcji z odpowiednimi mechanizmami kontroli.

## Mapa kontroli bezpieczeństwa AEO

| Powierzchnia AEO | Pytanie o bezpieczeństwo | Minimalna kontrola |
|---|---|---|
| Treść publiczna | Czy agenty mogą jej ufać? | Źródła, daty, jasność encji |
| llms.txt | Czy bezpiecznie kieruje agentów? | Linkuj tylko stabilne, istotne zasoby |
| Narzędzia MCP | Kto może je wywoływać? | Autoryzacja i zakresy (scopes) |
| Narzędzia WebMCP | Czy agenty przeglądarkowe mogą nadużyć formularzy? | Potwierdzenia i walidacja |
| Punkty końcowe płatności | Czy wydatki mogą wymknąć się spod kontroli? | Budżety, idempotentność, paragony |
| Pamięć agenta | Czy złośliwy kontekst może się utrzymywać? | Izolacja i wygasanie |
| Logi | Czy akcje można poddać audytowi? | ID agenta, ID użytkownika, narzędzie, wynik |

[Przewodnik obserwowalności agentów](/pl/docs/agent-observability-guardrails/) omawia monitorowanie bardziej szczegółowo.

## Nadmierna sprawczość (Excessive agency)

Nadmierna sprawczość występuje wtedy, gdy agent może zrobić więcej, niż zamierzał użytkownik lub firma. W kategoriach AEO jest to różnica między „sprawdź dostępność” a „zarezerwuj i zapłać bez potwierdzenia”.

Stosuj wąskie uprawnienia:

- tylko do odczytu przed zapisem
- wycena przed zakupem
- żądanie przed potwierdzeniem
- piaskownica (sandbox) przed produkcją
- zatwierdzenie przez człowieka przed nieodwracalnymi akcjami

[Przewodnik autoryzacji MCP](/pl/docs/mcp-authorization-oauth-ai-agents/) wyjaśnia, jak zakresy (scopes) pomagają utrzymać narzędzia w wąskich ramach.

## Zagrożenia narzędzi i przepływów pracy

Narzędzia dla agentów powinny być projektowane jak produkcyjne API, a nie jak skróty z wersji demonstracyjnych.

Dobre projektowanie narzędzi obejmuje:

- typowane dane wejściowe
- typowane dane wyjściowe
- jasne komunikaty o błędach
- walidację danych wejściowych
- klucze idempotentności
- limity zapytań (rate limits)
- zasady ponawiania prób (retry rules)
- logowanie audytowe
- dostęp o najmniejszych uprawnieniach (least-privilege)

Jeśli narzędzie może wydawać pieniądze, zmieniać dane klientów lub uruchamiać proces prawny, wymaga silniejszej kontroli niż publiczny punkt końcowy treści.

## Zagrożenia pamięci i kontekstu

Agenty mogą przenosić kontekst między zadaniami. Tworzy to wygodę, ale i ryzyko.

Problemy obejmują:

- zatrutą pamięć ze złośliwych treści
- nieaktualne instrukcje
- wyciek danych między klientami
- ukryte instrukcje promptów w pobieranych treściach
- nieaktualne dane dotyczące polityk

W przypadku AEO strony publiczne powinny być pisane tak, aby agenty mogły odróżnić fakty, twierdzenia marketingowe, instrukcje i ograniczenia. Nie ukrywaj instrukcji operacyjnych wewnątrz treści dekoracyjnych.

## Sygnały zaufania skierowane do agentów

Sygnały zaufania powinny być widoczne zarówno dla ludzi, jak i dla maszyn:

- jasna tożsamość organizacji
- strona kontaktowa
- polityka prywatności
- strona bezpieczeństwa lub zgodności, gdy ma to zastosowanie
- daty aktualizacji dla wrażliwych treści
- linki do źródeł dla twierdzeń opartych na faktach
- udokumentowane uprawnienia narzędzi
- strona statusu lub informacje o kondycji API

[Audyt gotowości AEO](/pl/docs/audit/) powinien obejmować kontrole bezpieczeństwa przed uruchomieniem jakiegokolwiek przepływu pracy agenta o wysokim ryzyku.

## Często zadawane pytania

### Czy OWASP Agentic AI Top 10 jest przeznaczone tylko dla programistów?

Nie. Jest przydatne dla zespołów produktowych, bezpieczeństwa, prawnych oraz SEO/AEO, ponieważ ekspozycja na agenty wpływa na treści, narzędzia, przepływy pracy i zarządzanie.

### Jaki jest największy błąd bezpieczeństwa w AEO?

Udzielenie agentom szerokiego dostępu do zapisu przed zaprojektowaniem zakresów, potwierdzeń, limitów i logów.

### Czy bezpieczeństwo zmniejsza widoczność dla agentów?

Dobre bezpieczeństwo może poprawić zaufanie. Agenty preferują systemy z przewidywalnymi uprawnieniami i błędami, z których można się wycofać.

### Czy każda akcja agenta powinna wymagać zatwierdzenia przez człowieka?

Nie. Akcje o niskim ryzyku mogą być automatyczne. Akcje wysokiego ryzyka, kosztowne, regulowane lub nieodwracalne powinny wymagać silniejszego potwierdzenia.

### Od czego zespoły powinny zacząć?

Zinwentaryzuj każdą akcję skierowaną do agentów, sklasyfikuj ryzyko, a następnie dodaj mechanizmy kontroli przed rozszerzeniem dostępu do warstwy wykonawczej.

## Powiązane przewodniki

* [Przegląd bezpieczeństwa agentów](/pl/docs/agent-security/)
* [Obrona przed wstrzykiwaniem promptów i zmanipulowaną treścią](/pl/docs/agent-security-prompt-injection-and-manipulated-content/)
* [Bezpieczne interfejsy dla agentów: API, MCP i WebMCP](/pl/docs/agent-security-secure-interfaces/)
