---
title: "AP2 vs x402: Warstwa autoryzacji vs warstwa rozliczania płatności"
metaTitle: "AP2 vs x402: Warstwa autoryzacji vs warstwa rozliczania płatności"
date: 2026-05-08
lastmod: 2026-11-28
weight: 222
category: "Architecture"
description: "Porównanie AP2 i x402 dla płatności agentów AI: mandaty, zaufanie, autoryzacja, rozliczanie HTTP 402, stablecoiny i stosy hybrydowe."
metaDescription: "Porównaj autoryzację AP2 i rozliczanie płatności x402. Zaktualizowano w listopadzie 2026 o rozliczenia AWS Marketplace x402 w USD przez AgentCore bez portfeli krypto."
summary: "Porównanie protokołów Google AP2 i x402, wyjaśniające, dlaczego AP2 jest warstwą zaufania, podczas gdy x402 jest warstwą rozliczania płatności."
keywords:
  - AP2 vs x402
  - Agent Payments Protocol
  - protokół płatności x402
  - autoryzacja agentów AI
---

# AP2 vs x402: Warstwa autoryzacji vs warstwa rozliczania płatności

AP2 i x402 są bardziej komplementarne niż konkurencyjne. AP2 odpowiada na pytanie, czy agent był upoważniony do dokonania płatności. x402 odpowiada na pytanie, jak chroniony zasób HTTP może zażądać płatności i ją zweryfikować. Poważny stos handlu agentowego może potrzebować obu.

Zamieszanie wynika ze słowa „płatność”. AP2 dotyczy uprawnień, dowodu i rozliczalności. x402 dotyczy rozliczenia i dostępu.

## Krótka wersja

| Kryterium | AP2 | x402 |
|---|---|---|
| Główna funkcja | Dowodzi autoryzacji i intencji użytkownika | Żąda płatności i weryfikuje ją przez HTTP |
| Główny artefakt | Mandaty i dowód kryptograficzny | Żądanie płatności HTTP 402 i dowód płatności |
| Najlepsze dopasowanie | Kasa agentowa, handel delegowany, audytowalność | Płatne API, narzędzia MCP, dostęp do danych, mikrotransakcje |
| Szyna płatnicza | Niezależna od metody płatności | Często oparta na stablecoinach, rozszerzana przez wsparcie ekosystemu |
| Główne adresowane ryzyko | Czy ten agent miał prawo to kupić? | Czy ten zasób został opłacony? |

## Co ma rozwiązywać AP2

Google wprowadził AP2, aby płatności prowadzone przez agentów były bezpieczniejsze między platformami. Głównym problemem nie jest samo wykonanie płatności. Jest nim autoryzacja.

Sprzedawca, wydawca lub procesor płatności potrzebuje dowodu, że człowiek udzielił agentowi uprawnień do działania. Dowód musi również zgadzać się z końcowym koszykiem. Jeśli użytkownik poprosił o buty do biegania poniżej 120 USD, agent nie powinien po cichu kupić kurtki za 230 USD.

AP2 rozwiązuje ten problem poprzez koncepcję mandatów. Protokół zapisuje intencję użytkownika i kontekst płatności w sposób umożliwiający późniejszą weryfikację. Późniejsza aktualizacja AP2 od Google wprowadziła również rozwiązania dla transakcji autonomicznych, w których człowiek nie musi być obecny w dokładnym momencie płatności, na podstawie wcześniejszej autoryzacji.

To jest warstwa zaufania.

## Co ma rozwiązywać x402

x402 rozwiązuje węższy i bardzo praktyczny problem: jak serwer może zażądać płatności przed udzieleniem dostępu do zasobu?

Klient prosi o zasób. Serwer odpowiada kodem HTTP 402 Payment Required wraz ze szczegółami płatności. Klient płaci lub dołącza dowód płatności. Serwer weryfikuje i zwraca zasób.

Ten wzorzec jest szczególnie przydatny dla agentów, ponieważ małe, zautomatyzowane transakcje są niewygodne w tradycyjnych systemach kasowych. Agent nie powinien zakładać konta i negocjować subskrypcji tylko po to, by kupić jedną odpowiedź API.

## Dlaczego AP2 i x402 można łączyć

W stosie hybrydowym AP2 może dowodzić autoryzacji, podczas gdy x402 obsługuje rozliczenie.

Przykładowy przepływ:

1. Użytkownik upoważnia agenta do zakupu danych rynkowych premium do określonego budżetu.
2. AP2 przechwytuje intencję użytkownika i granice autoryzacji.
3. Agent wywołuje chroniony punkt końcowy danych.
4. Punkt końcowy zwraca wymóg płatności x402.
5. Agent rozlicza się przez x402 w ramach autoryzowanych limitów.
6. Sprzedawca lub usługa przechowuje dowód zarówno autoryzacji, jak i płatności.

Taki stos jest silniejszy niż każda z tych warstw z osobna.

## Gdzie AP2 jest silniejszy

AP2 jest silniejszy tam, gdzie transakcja niesie ryzyko prawne, zgodności, oszustwa lub odpowiedzialności.

Dobre przypadki użycia AP2 obejmują:

1. Zakupy detaliczne dokonywane przez asystenta
2. Zakupy B2B oparte na agentach
3. Rezerwacje podróży
4. Obsługę polis ubezpieczeniowych
5. Zakupy o wysokiej wartości z wstępnie autoryzowanymi ograniczeniami
6. Płatności między agentami, gdzie liczy się odpowiedzialność

## Gdzie x402 jest silniejszy

x402 jest silniejszy tam, gdzie transakcja jest mała, cyfrowa i bezpośrednio powiązana z dostępem do zasobu.

Dobre przypadki użycia x402 obejmują:

1. Płatne wywołania API
2. Wywołania narzędzi MCP
3. Treści premium w sieci dla agentów
4. Pakiety danych
5. Inferencję rozliczaną za żądanie
6. Pliki badawcze czytelne dla maszyn

### Rozliczanie fiat przez x402: AWS Marketplace i AgentCore (listopad 2026)

Przez większą część 2026 roku porównywanie AP2 i x402 oznaczało zestawianie warstwy zaufania niezależnej od metody płatności (AP2) z szyną rozliczeniową HTTP zorientowaną na krypto (x402). 19 listopada 2026 roku AWS zmniejszył tę lukę, uruchamiając rozliczenia w USD dla produktów AWS Marketplace obsługujących x402 poprzez płatności Amazon Bedrock AgentCore — pozwalając agentom AI płacić przez HTTP 402 bez portfela kryptowalutowego i rozliczać opłaty na zwykłym rachunku AWS klienta.

To sprawia, że hybrydowy wzorzec AP2 + x402 jest praktyczny dla zespołów zakupowych enterprise, które chcą rozliczanych za żądanie [płatności agentów x402](/pl/docs/x402-agent-payments/) w walucie fiat obok [uwierzytelniania agentowego](/pl/docs/agentic-authentication-commerce/) i weryfikowalnych granic autoryzacji na swojej [warstwie wykonania](/pl/docs/execution-layer/).

**Co operatorzy stron i API powinni zrobić teraz:**
- Zdecyduj, czy Twoje API lub narzędzie MCP potrzebuje tylko rozliczenia x402 (płatność za żądanie HTTP 402), czy także autoryzacji AP2/mandatów dla akcji o wyższej wartości lub delegowanych.
- Jeśli sprzedajesz przez AWS Marketplace, oceń rozliczenia w USD przez AgentCore obok szyn stablecoinowych, aby klienci korporacyjni bez portfeli krypto mogli płacić za żądanie.
- Jasno udokumentuj obsługiwane szyny rozliczeniowe (USDC, USD przez AWS Marketplace lub przepływy oparte na kartach) w metadanych punktów końcowych czytelnych dla maszyn.

## Konsekwencje dla AEO

Zespoły AEO powinny udostępniać zarówno wymagania dotyczące płatności, jak i autoryzacji w formie czytelnej dla maszyn.

Dla każdej płatnej akcji udokumentuj:

1. Czy akcja wymaga autoryzacji użytkownika
2. Czy dozwolone jest wykonanie autonomiczne
3. Które protokoły płatności są obsługiwane
4. Czy akceptowana jest płatność x402
5. Jaki mandat lub dowód poświadczeń jest wymagany
6. Jak obsługiwane są błędy i zwroty
7. Jak agent weryfikuje ukończenie

Dokumentacja ta powinna być podlinkowana z [llms.txt](/llms.txt), [centrum protokołów](/pl/docs/protocols/) oraz odpowiednich stron akcji.

## Często zadawane pytania

**Czy AP2 jest lepszy niż x402?**
AP2 jest lepszy do autoryzacji i rozliczalności. x402 jest lepszy do bezpośredniego rozliczania płatności HTTP. Rozwiązują różne warstwy.

**Czy AP2 używa x402?**
AP2 jest niezależny od metody płatności i może współpracować z różnymi szynami. x402 może być używany jako mechanizm rozliczeniowy w przepływach kompatybilnych z AP2.

**Czy dostawcy API powinni wdrożyć AP2?**
Większość dostawców API powinna najpierw przyjrzeć się x402 lub MPP. AP2 staje się ważniejszy, gdy akcja API wiąże się z delegowanymi uprawnieniami, wysokim ryzykiem lub mandatem zakupu.

**Czy sklepy e-commerce powinny wdrażać x402?**
W większości przypadków nie jako pierwszy protokół. Sklepy e-commerce zazwyczaj potrzebują warstw handlowych i autoryzacyjnych przed surowym rozliczaniem za żądanie.

**Czy x402 nadal wymaga stablecoinów lub portfela krypto?**
Niekoniecznie. Od 19 listopada 2026 roku AWS Marketplace obsługuje płatności x402 w dolarach amerykańskich przez płatności Amazon Bedrock AgentCore, rozliczając je bezpośrednio na rachunku AWS klienta bez portfela kryptowalutowego.

## Źródła

Główne źródła: [Ogłoszenie Google Cloud AP2](https://cloud.google.com/blog/products/ai-machine-learning/announcing-agents-to-payments-ap2-protocol/), [Aktualizacja Google AP2 FIDO Alliance](https://blog.google/products-and-platforms/platforms/google-pay/agent-payments-protocol-fido-alliance/), [Dokumentacja x402](https://docs.x402.org/faq) oraz [Ogłoszenie Linux Foundation x402 Foundation](https://www.linuxfoundation.org/press/linux-foundation-is-launching-the-x402-foundation-and-welcoming-the-contribution-of-the-x402-protocol).

## Powiązane przewodniki

* [architektura agentic commerce](/pl/docs/agentic-commerce/)
* [porównanie protokołów płatności agentów](/pl/docs/agent-payment-protocols-compared/)
