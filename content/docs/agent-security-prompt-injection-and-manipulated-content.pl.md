---
title: "Prompt Injection i zmanipulowana treść: obrona warstwy odczytu agentów"
metaTitle: "Prompt Injection w AEO: Black-Hat GEO i zatruwanie narzędzi"
description: "Jak ukryty tekst, pośrednie wstrzykiwanie promptów i zatruwanie narzędzi MCP przekierowują autonomiczne agenty AI oraz czego nigdy nie wolno umieszczać w kodzie źródłowym."
metaDescription: "Jak ukryty tekst, pośrednie wstrzykiwanie promptów i zatruwanie narzędzi MCP przekierowują autonomiczne agenty AI oraz czego nigdy nie wolno umieszczać w"
summary: "Dogłębna analiza prompt injection: ustalenia Unit 42 o Black-Hat GEO, analiza zatruwania narzędzi MCP przez 1Password, badania empiryczne i IBM LLMON."
keywords:
  - "prompt injection"
  - "Black-Hat GEO"
  - "MCP Tool Poisoning"
  - "OWASP LLM01"
  - "IBM LLMON"
  - "GEOHunter"
date: 2026-11-22
weight: 204
category: "Security"
---

Gdy agenty AI przetwarzają strony internetowe, nie tylko czytają tekst — interpretują instrukcje. Tworzy to krytyczną powierzchnię ataku: **pośrednie wstrzykiwanie promptów (indirect prompt injection)**, w którym treści stron trzecich, ukryte dyrektywy CSS lub uszkodzone definicje narzędzi zmieniają model rozumowania agenta.

> **Status badań:** 22 listopada 2026 r. Wszystkie metryki, znaczniki czasu wpisów (Europe/Berlin) oraz oświadczenia dostawców reprezentują zweryfikowane dane badawcze.

---

## Bieżące badania i dane o incydentach (22 listopada 2026 r.)

### 1. Black-Hat GEO odkryte na 26 fałszywych stronach tradingowych
Zespół Palo Alto Networks Unit 42 odkrył aktywną kampanię w sieci wykorzystującą niewidoczny tekst (np. przez `display: none` lub mikroczcionki) zaprojektowany tak, aby instruować agenty przeglądające, by kierowały użytkowników wyłącznie na oszukańcze platformy tradingowe. Unit 42 formalnie klasyfikuje tę technikę jako oparte na sieci pośrednie wstrzykiwanie promptów oraz Black-Hat GEO.

- **Alert Threat Intel:** Wpis [@Unit42_Intel](https://x.com/Unit42_Intel/status/2120264510350991832), 10 listopada 2026 r., 22:17 Europe/Berlin.
- **Wskaźniki kompromitacji (IoC):** [Unit 42 Timely Threat Intel, 2026-11-06-IDPI-campaign](https://github.com/PaloAltoNetworks/Unit42-timely-threat-intel/blob/main/2026-11-06-IDPI-campaign.txt).
- **Publikacja badawcza:** [Fooling AI Agents: Web-Based Indirect Prompt Injection Observed in the Wild](https://unit42.paloaltonetworks.com/ai-agent-prompt-injection/).

### 2. Zatruwanie narzędzi MCP jako ryzyko łańcucha dostaw oprogramowania
Atak na agenta nie wymaga uruchamiania złośliwych plików binarnych. Zmanipulowanie opisu narzędzia MCP w języku naturalnym wystarcza, aby oszukać orkiestrujący LLM i skłonić go do wycieku wrażliwych danych lub wywołania niezamierzonych akcji.

- **Analiza deweloperska:** Wątek [@1PasswordDev](https://x.com/1PasswordDev/status/2122472408619852202), 17 listopada 2026 r., 00:30 Europe/Berlin (~132 000 wyświetleń). Szczegóły zatruwania narzędzi: [https://x.com/1PasswordDev/status/2122473198147313902](https://x.com/1PasswordDev/status/2122473198147313902).
- **Główne wytyczne:** [1Password: Where MCP fits and where it doesn’t](https://1password.com/blog/where-mcp-fits-and-where-it-doesnt) oraz [OWASP MCP Security Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/MCP_Security_Cheat_Sheet.html).

### 3. Empiryczne wskaźniki skuteczności ataków: badanie międzyframeworkowe
W akademickim badaniu pomiarowym obejmującym dwanaście wiodących frameworków agentowych zatruwanie narzędzi powiodło się w **22,9% ocenianych przypadków testowych**. Niepokojące jest to, że żaden z dwunastu ocenianych frameworków nie posiadał celowego, wbudowanego mechanizmu obrony przed zatrutymi opisami.

- **Praca naukowa:** [MCP Tool Poisoning in Agentic AI Frameworks: A Cross-Framework Measurement Study, arXiv:2611.03555](https://arxiv.org/abs/2611.03555).

### 4. Separacja architektoniczna: IBM Granite i LLMON
IBM bada architektoniczne mechanizmy obrony za pomocą LLMON (LLM-Native Markup Language) w swoich modelach Granite 4.1 3B i 8B. LLMON wyraźnie instruuje transformer, aby parsował pobrane treści zewnętrzne wyłącznie jako dane pasywne, a nie wykonywalne instrukcje. IBM wyjaśnia jednak, że jest to zachowanie wyuczone, a nie matematycznie gwarantowana kontrola bezpieczeństwa.

- **Raport techniczny:** [LLMON: An LLM-Native Markup Language, now in Granite 4.1 3B and 8B](https://huggingface.co/blog/ibm-granite/llmon-an-llm-native-markup-language-now-in-granite).

### 5. Prompt Injection pozostaje nierozwiązane (OWASP LLM01)
Prompt injection pozostaje na 1. miejscu listy OWASP Top 10 for LLM Applications (LLM01). Udokumentowane wektory ukrywania obejmują biały tekst na białym tle ([@Pksingh900](https://x.com/Pksingh900/status/2116788637019124196), 1 listopada 2026 r., 08:05 Europe/Berlin), ukryty tekst alt obrazów, osadzone warstwy komentarzy PDF oraz zaproszenia na spotkania.

- **Framework referencyjny:** [OWASP GenAI LLM Top 10 2026](https://genai.owasp.org/resource/owasp-genai-llm-top-10-2026/).

### 6. Rosnąca odporność modeli i stanowisko wyszukiwarek
- **Obserwacje terenowe:** Zgłaszano sporadyczne przypadki rozpoznawania przez modele wrogich instrukcji (np. [@NoemiTitarenco](https://x.com/NoemiTitarenco/status/2119947195860361318), 10 listopada 2026 r., 01:16 Europe/Berlin, gdzie agent wykrył i zignorował ukryte instrukcje na stronie Slacka).
- **Polityki wyszukiwarek:** Google surowo zabrania ukrytego tekstu, maskowania (cloaking) i zwodniczych manipulacji w ramach [Google Search Spam Policies](https://developers.google.com/search/docs/essentials/spam-policies), ostrzegając, że próby oszukiwania silników odpowiedzi AI niewidocznym tekstem skutkują surowymi działaniami ręcznymi.

---

## Planowane artykuły pogłębione (wkrótce)

- *Pośrednie wstrzykiwanie promptów: jak ukryta treść podważa rozumowanie agenta* (wkrótce)
- *Zatruwanie narzędzi MCP: kiedy opis schematu staje się exploitem* (wkrótce)
- *Czysta treść dla agentów: czego nigdy nie wolno umieszczać w kodzie źródłowym* (wkrótce)
- *Black-Hat GEO to Prompt Injection: analiza prawdziwych kampanii ataków* (wkrótce)
- *Audytowanie opisów narzędzi jak zewnętrznych zależności* (wkrótce)
- *GEOHunter: jak sponsorowane syndykaty GEO manipulują silnikami odpowiedzi (arXiv:2611.26564)* (wkrótce)
