---
title: "Porównanie protokołów płatności agentów: x402, ACP, MPP, AP2, TAP, Agent Pay"
metaTitle: "Porównanie protokołów płatności agentów dla handlu AI"
date: 2026-05-08
weight: 118
category: "Architecture"
description: "Praktyczne porównanie x402, ACP, MPP, AP2, Visa TAP, Mastercard Agent Pay, UCP oraz Nevermined dla płatności agentów AI."
metaDescription: "Praktyczne porównanie x402, ACP, MPP, AP2, Visa TAP, Mastercard Agent Pay, UCP oraz Nevermined dla płatności agentów AI."
summary: "Przewodnik porównawczy po protokołach płatności agentów w 2026 roku, obejmujący rozliczenia, proces kasy, autoryzację, karty, sesje i infrastrukturę agentową."
keywords:
  - protokoły płatności agentów
  - x402 vs ACP vs MPP
  - płatności agentów AP2
  - płatności agentów AI
  - protokoły handlu agentowego
---

# Porównanie protokołów płatności agentów: x402, ACP, MPP, AP2, TAP, Agent Pay

Protokoły płatności agentów dzielą się w 2026 roku na trzy warstwy: rozliczenia, orkiestrację handlu oraz zaufanie. x402 jest najsilniejszy w lekkich płatnościach HTTP i rozliczeniach stablecoinami. ACP i UCP obejmują ścieżkę zakupową. MPP celuje w cykliczne płatności maszynowe. AP2, Visa TAP oraz Mastercard Agent Pay skupiają się na autoryzacji, tożsamości i zaufaniu sieci kartowych.

Ma to znaczenie dla Agent Engine Optimization, ponieważ płatności nie są już tylko szczegółem na etapie kasy. Jeśli agent AI potrafi odkryć Twoją ofertę, ale nie potrafi zapłacić, autoryzować ani zweryfikować transakcji, Twoja strona jest widoczna, lecz niewykonalna.

## Szybkie porównanie

| Protokół lub system | Główni partnerzy | Najlepsze dopasowanie | Fokus płatności | Typowa rola w stosie |
|---|---|---|---|---|
| x402 | Coinbase, Cloudflare, Stripe, ekosystem Linux Foundation | API pay-per-request i usługi agentowe | Rozliczenie HTTP 402, często stablecoiny | Warstwa rozliczeń |
| ACP | OpenAI i Stripe | Zakupy w kontekście rozmowy przez agenty AI | Kasa sprzedawcy i współdzielone tokeny płatnicze | Przepływ handlowy |
| MPP | Stripe i Tempo | Ciągłe płatności maszynowe i użycie API | Sesje, streaming, rozliczanie za użycie | Warstwa płatności maszynowych |
| AP2 | Google i partnerzy płatniczy | Dowodzenie intencji i autoryzacji użytkownika | Mandaty kryptograficzne i zaufanie | Warstwa autoryzacji |
| UCP | Google i partnerzy handlowi | Agentowe ścieżki zakupowe | Odkrywanie, katalog, kasa, obsługa posprzedażowa | Warstwa protokołu handlowego |
| Visa TAP | Ekosystem Visa | Zaufanie sprzedawcy do agentów AI | Tożsamość agenta i sygnały uwierzytelnienia | Most zaufania i sieci kartowych |
| Mastercard Agent Pay | Mastercard | Transakcje agentowe oparte na kartach | Tokenizowane płatności agentowe | Warstwa sieci kartowej |
| Nevermined | Nevermined | Monetyzacja API agentów, narzędzi MCP, chronionych zasobów | Plany, uprawnienia, x402, karty i stablecoiny | Platforma infrastrukturalna |

## Co zmieniło się do maja 2026 roku?

Rynek nie ma już jednego oczywistego standardu płatności. Ma cały stos.

x402 przeszedł z eksperymentu krypto-natywnego do szerszej infrastruktury po tym, jak Linux Foundation ogłosiła powstanie x402 Foundation z wkładem protokołu od Coinbase. Stripe opublikowało dokumentację Machine Payments i wprowadziło MPP wspólnie z Tempo. OpenAI i Stripe uczyniły ACP warstwą handlową stojącą za Instant Checkout. Google promowało AP2 jako protokół autoryzacji, a następnie skierowało AP2 w stronę standaryzacji poprzez FIDO Alliance. Visa i Mastercard wprowadziły modele zaufania sieci kartowych do dyskusji o płatnościach agentowych.

Praktyczny wniosek jest prosty: sprzedawcy nie powinni pytać „Który pojedynczy protokół wygra?”. Powinni pytać „Którą warstwę rozwiązuje ten protokół?”.

## Warstwa rozliczeń: x402

x402 przywraca wzorzec HTTP 402 Payment Required dla płatności agentów i API. Klient żąda chronionego zasobu, serwer zwraca wymagania płatnicze, klient dołącza dowód płatności, a serwer przyznaje dostęp po weryfikacji.

x402 sprawdza się świetnie, gdy produkt jest mały, cyfrowy, oparty na API lub wyceniany za żądanie. Punkt końcowy pogody, płatny strumień danych, narzędzie MCP, wywołanie inferencji czy raport czytelny maszynowo mogą pobierać opłatę za wywołanie bez zakładania konta.

Jego ograniczenie jest również jasne. x402 rozlicza wartość. Sam w sobie nie rozwiązuje całej ścieżki zakupowej. Sprzedawca nadal potrzebuje odkrywania produktów, ujawniania polityk, kontroli nadużyć, zwrotów, tożsamości, podatków, wsparcia i obsługi sporów.

Przeczytaj przewodnik na stronie: [Płatności agentów x402](/pl/docs/x402-agent-payments/).

## Warstwa handlu: ACP i UCP

ACP i UCP znajdują się bliżej ścieżki zakupowej niż x402.

ACP, rozwijany przez OpenAI i Stripe, jest projektowany wokół kasy inicjowanej przez agenta. Stripe opisuje handel agentowy jako sposób na bezpieczne transakcje między kupującymi, agentami i firmami, ze współdzielonymi tokenami płatniczymi i obsługą katalogu w jednym przepływie.

UCP jest szerszy. Pozycjonuje się go jako wspólny język handlu dla zakupów agentowych w zakresie odkrywania, interakcji z katalogiem, kasy i wsparcia posprzedażowego. Czyni go to mniej szyną płatniczą, a bardziej powierzchnią protokołu handlowego.

Dla zespołów e-commerce ACP i UCP są bardziej odpowiednie niż x402, gdy problemem jest zwykły zakup detaliczny, a nie płatne żądanie API.

## Warstwa płatności maszynowych: MPP

MPP, współtworzony przez Stripe i Tempo, jest skierowany do agentów płacących firmom i innym agentom bez udziału człowieka w pętli. Jego najsilniejszym przypadkiem użycia nie jest pojedyncza, odizolowana płatność. Jest nim aktywność cykliczna, ciągła lub rozliczana według zużycia.

Dobrze odpowiada to systemom autonomicznym. Agenty nie zawsze znają dokładną liczbę przyszłych wywołań. Mogą potrzebować budżetu, okna czasowego, limitu przepustowości oraz uzgodnienia po zakończeniu pracy.

Jeśli x402 jest czysty dla jednego żądania, MPP jest interesujący dla serii żądań.

## Warstwa autoryzacji: AP2

AP2 to odpowiedź Google na problem zaufania: skąd sprzedawca ma wiedzieć, że użytkownik upoważnił agenta do zakupu tego przedmiotu na tych warunkach?

Google opisuje AP2 jako otwarty protokół do bezpiecznego inicjowania i realizacji płatności prowadzonych przez agenty między platformami. Jego główną koncepcją jest mandat: kryptograficznie weryfikowalny dowód rejestrujący intencję użytkownika, szczegóły koszyka oraz autoryzację płatności.

AP2 dotyczy mniej samej szyny płatniczej, a bardziej rozliczalności. Może współpracować z kartami, portfelami i kryptowalutowymi szynami rozliczeniowymi. Czyni go to uzupełnieniem x402, a nie jego czystym zamiennikiem.

## Warstwa sieci kartowych: Visa TAP i Mastercard Agent Pay

Visa TAP i Mastercard Agent Pay rozwiązują inny problem: jak istniejące sieci kartowe adaptują się do handlu inicjowanego przez agenty.

Visa TAP daje sprzedawcom sposób na odróżnienie legalnych agentów AI od podejrzanego ruchu automatycznego oraz przekazywanie poświadczeń i kontekstu agenta w przepływie handlowym. Mastercard Agent Pay wykorzystuje koncepcje tokenizacji znane już z handlu kartowego i stosuje je do płatności agentowych.

Te systemy mają znaczenie, ponieważ wielu sprzedawców nie zacznie od stablecoinów. Zaczną od kart, obecnych operatorów, stokenizowanych poświadczeń i systemów antyfraudowych, którym już ufają.

## Warstwa platformowa: Nevermined

Nevermined to nie tylko protokół. To infrastruktura płatnego dostępu do API agentów, narzędzi MCP i chronionych zasobów. Jego dokumentacja opisuje wsparcie dla przepływów x402, kasy Stripe, stablecoinów, planów oraz sprawdzania uprawnień.

Czyni to Nevermined istotnym dla zespołów chcących mieć praktyczną warstwę płatności agentowych bez samodzielnego budowania każdego komponentu.

## Który protokół powinna wybrać firma?

| Typ firmy | Pierwszy protokół do oceny | Dlaczego |
|---|---|---|
| Dostawca płatnego API lub danych | x402 lub MPP | Rozliczanie za żądanie i według zużycia pasują naturalnie |
| Sprzedawca e-commerce | ACP lub UCP | Odkrywanie produktów i kasa mają większe znaczenie niż samo rozliczenie |
| Procesy zakupowe przedsiębiorstw | AP2 plus istniejące szyny płatnicze | Autoryzacja i audytowalność są kluczowe |
| Detalista oparty na kartach | Visa TAP lub Mastercard Agent Pay | Istniejące sieci kartowe pozostają bazą operacyjną |
| Dostawca narzędzi MCP | x402, MPP lub Nevermined | Narzędzia potrzebują płatnego dostępu, uprawnień i przepływów odpornych na ponowne próby |

## Konsekwencje dla AEO

Dla AEO zwycięskim wzorcem jest stos hybrydowy.

Witryna powinna publikować czytelne maszynowo dane produktów lub usług, udostępniać deterministyczne ścieżki akcji, dokumentować wymagania płatnicze i autoryzacyjne oraz czynić wynik weryfikowalnym. Protokoły płatności pomagają dopiero wtedy, gdy agent potrafi zrozumieć, co oferuje strona i jaką akcję bezpiecznie podjąć.

Kolejne kroki wewnętrzne: przeczytaj [Protokoły agentów AI](/pl/docs/protocols/), [Warstwa wykonawcza](/pl/docs/execution-layer/) oraz [Pełny stos x402 MCP A2A](/pl/docs/x402-mcp-a2a-full-stack/).

---

## Często zadawane pytania

**Jaki jest najlepszy protokół płatności agentów w 2026 roku?**
Nie ma jednego najlepszego protokołu. x402 jest najsilniejszy w lekkich rozliczeniach HTTP, ACP i UCP lepiej sprawdzają się w przepływach handlowych, MPP pasuje do ciągłych płatności maszynowych, a AP2 skupia się na autoryzacji i zaufaniu.

**Czy x402 jest lepszy niż ACP?**
x402 i ACP rozwiązują różne warstwy. x402 obsługuje rozliczanie płatności po HTTP. ACP obsługuje kasę inicjowaną przez agenta i integrację ze sprzedawcą.

**Czy AP2 jest szyną płatniczą?**
AP2 lepiej rozumieć jako protokół autoryzacji i zaufania. Może wspierać różne metody płatności i szyny rozliczeniowe.

**Czy Visa i Mastercard będą konkurować z x402?**
Konkurują w niektórych zastosowaniach, ale rozwiązują też inne problemy adopcyjne. Sieci kartowe pomagają obecnym sprzedawcom wspierać płatności agentowe bez konieczności przechodzenia w pierwszej kolejności na szyny krypto-natywne.

**Co sprzedawcy powinni wdrożyć jako pierwsze?**
Większość sprzedawców powinna zacząć od ustrukturyzowanych danych produktowych, jasnych polityk i wymagań kasy czytelnych dla agentów. Wybór protokołu powinien wynikać z modelu biznesowego.

## Źródła

Główne źródła wykorzystane w tym artykule obejmują [komunikat Linux Foundation o x402 Foundation](https://www.linuxfoundation.org/press/linux-foundation-is-launching-the-x402-foundation-and-welcoming-the-contribution-of-the-x402-protocol), [dokumentację x402](https://docs.x402.org/faq), [Stripe o ACP](https://stripe.com/newsroom/news/stripe-openai-instant-checkout), [Stripe Machine Payments](https://docs.stripe.com/payments/machine), [ogłoszenie Stripe MPP](https://stripe.com/blog/machine-payments-protocol), [ogłoszenie Google Cloud AP2](https://cloud.google.com/blog/products/ai-machine-learning/announcing-agents-to-payments-ap2-protocol/), [aktualizację Google AP2 FIDO](https://blog.google/products-and-platforms/platforms/google-pay/agent-payments-protocol-fido-alliance/), [dokumentację UCP](https://ucp.dev/), [stronę deweloperską Visa TAP](https://developer.visa.com/capabilities/trusted-agent-protocol/overview), [ogłoszenie Mastercard Agent Pay](https://www.mastercard.com/news/press/2025/april/mastercard-unveils-agent-pay-pioneering-agentic-payments-technology-to-power-commerce-in-the-age-of-ai/) oraz [dokumentację Nevermined](https://nevermined.ai/docs/getting-started/how-it-works).
