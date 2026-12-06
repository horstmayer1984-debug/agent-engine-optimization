---
title: "Open Source dla Agent Engine Optimization (AEO)"
metaTitle: "Narzędzia Open Source AEO: repozytoria, specyfikacje i modele"
description: "Wyselekcjonowane rankingi i katalog narzędzi open-source, specyfikacji, modeli i zbiorów danych dla Agent Engine Optimization (AEO). Dane zweryfikowane na 22.11.2026."
metaDescription: "Wyselekcjonowane rankingi i katalog narzędzi open-source, specyfikacji, modeli i zbiorów danych dla Agent Engine Optimization (AEO). Dane zweryfikowane na"
summary: "Katalog narzędzi open-source AEO w sześciu kategoriach: llms.txt, crawlery, dane strukturalne, interfejsy MCP, weryfikacja botów oraz lokalne modele testowe."
keywords:
  - "Open Source AEO"
  - "narzędzia llms.txt"
  - "Firecrawl"
  - "Model Context Protocol"
  - "Web Bot Auth"
  - "benchmarki AEO"
date: 2026-11-22
weight: 208
category: "Open Source"
---

Ekosystem Agent Engine Optimization w dużym stopniu opiera się na przejrzystym oprogramowaniu open-source: specyfikacjach, bibliotekach parserów, emulatorach crawlerów, protokołach wykonawczych oraz lokalnych modelach testowych.

Ten katalog gromadzi, ocenia i klasyfikuje repozytoria open-source z GitHub, modele z Hugging Face oraz standardowe specyfikacje, które umożliwiają architekturom sieciowym osiągnięcie gotowości na agenty.

> **Status badania:** 22 listopada 2026 r. Wszystkie gwiazdki GitHub, licencje (SPDX) oraz znaczniki czasu wypchnięcia (Europe/Berlin) odzwierciedlają oficjalne zapytania API z dnia 22 listopada 2026 r.
> 
> *Uwaga o metodologii:* Rankingi stanowią oceny redakcyjne priorytetyzujące praktyczną użyteczność dla AEO, aktywność utrzymaniową oraz adopcję. Nie stanowią formalnych nagród benchmarkowych ani płatnych wpisów.

---

## Sześć kategorii Open-Source AEO

Poznaj nasze szczegółowe rankingi porównawcze w sześciu fundamentalnych filarach narzędzi AEO:

1. **[Pliki czytelne dla maszyn (llms.txt i pokrewne)](/pl/docs/open-source-machine-readable-files/)**  
   Generatory, lintery i specyfikacje dla `llms.txt` oraz centrów dokumentacji deweloperskiej (w tym claude-seo, OpenGSO oraz oficjalne specyfikacje referencyjne).

2. **[Crawlery i ekstraktory: widzieć to, co widzą agenty](/pl/docs/open-source-crawlers-and-extractors/)**  
   Narzędzia symulujące, jak modele LLM parsują i czyszczą treści sieciowe do ustrukturyzowanego Markdownu (w tym Firecrawl, Crawl4AI oraz Jina Reader).

3. **[Dane strukturalne z Schema.org i JSON-LD](/pl/docs/open-source-structured-data/)**  
   Definicje TypeScript, oficjalne słownictwa oraz audytory ekstrakcji dla encji czytelnych dla maszyn (schemaorg, schema-dts, extruct).

4. **[Interfejsy agentów: MCP, WebMCP i przeglądarki agentowe](/pl/docs/open-source-agent-interfaces/)**  
   Warstwa wykonawcza: silniki automatyzacji przeglądarek, oficjalne SDK Model Context Protocol oraz próby integracji przeglądarkowych (browser-use, Playwright MCP, WebMCP).

5. **[Wykrywanie i weryfikacja wizyt agentów AI](/pl/docs/open-source-identity-and-agent-traffic/)**  
   Kryptograficzna weryfikacja podpisów (Web Bot Auth / RFC 9421) oraz wyspecjalizowana analityka ruchu agentów (AgentCake, mintlify/agent-traffic).

6. **[Modele, zbiory danych i lokalne środowiska testowe](/pl/docs/open-source-models-datasets-and-local-tests/)**  
   Osadzenia (embeddings), rerankery, lokalne środowiska wnioskowania (llama.cpp, MLX) oraz akademickie benchmarki ewaluacyjne (GEO-bench, Mind2Web).

---

## Kluczowe prace badawcze i standardy

Fundamentalne standardy i oceny akademickie regulujące architektury AEO:

- **Generative Engine Optimization (GEO):** Aggarwal i in., [arXiv:2311.09735](https://arxiv.org/abs/2311.09735). Towarzyszący kod: [GEO-optim/GEO](https://github.com/GEO-optim/GEO) (Apache-2.0, 352 gwiazdki, ostatnia aktywność 30 października 2025 r., 03:55 Europe/Berlin).
- **Krytyczna ocena 2026:** [arXiv:2607.14035](https://arxiv.org/abs/2607.14035) — wykazująca, że szeroko cytowane twierdzenia o „+40% widoczności” mają zastosowanie wyłącznie w ograniczonych warunkach laboratoryjnych.
- **Zrozumienie cytowań ChatGPT:** [arXiv:2610.15382](https://arxiv.org/abs/2610.15382).
- **GEOHunter (Manipulacja syndykowana):** [arXiv:2611.26564](https://arxiv.org/abs/2611.26564) (19 listopada 2026 r.).
- **Specyfikacja llms.txt:** [AnswerDotAI/llms-txt](https://github.com/AnswerDotAI/llms-txt) oraz [llmstxt.org](https://llmstxt.org/).
- **Podpisy komunikatów HTTP:** [RFC 9421](https://www.rfc-editor.org/rfc/rfc9421) oraz szkic IETF [draft-ietf-webbotauth-httpsig-protocol](https://datatracker.ietf.org/doc/draft-ietf-webbotauth-httpsig-protocol/).
- **Model Context Protocol:** [Specyfikacja MCP](https://modelcontextprotocol.io/specification/2026-07-28/server/tools) oraz [Dobre praktyki bezpieczeństwa MCP](https://modelcontextprotocol.io/docs/2026-07-28/tutorials/security/security_best_practices).
- **WebMCP (Szkic W3C):** [webmachinelearning/webmcp](https://github.com/webmachinelearning/webmcp).

---

## Dodatkowe monitorowane repozytoria

Następujące repozytoria były śledzone podczas naszego audytu badawczego z 22 listopada 2026 r.:

| Repozytorium | URL | Gwiazdki (22.11.2026) | Licencja | Ostatnia aktywność (Europe/Berlin) | Skupienie |
| :--- | :--- | :--- | :--- | :--- | :--- |
| modelcontextprotocol/servers | https://github.com/modelcontextprotocol/servers | 92 155 | NOASSERTION | 19.11.2026, 17:41 | Referencyjny rejestr serwerów MCP |
| modelcontextprotocol/modelcontextprotocol | https://github.com/modelcontextprotocol/modelcontextprotocol | 9 744 | NOASSERTION | 22.11.2026, 01:31 | Główne specyfikacje protokołu |
| firecrawl/llmstxt-generator | https://github.com/firecrawl/llmstxt-generator | 540 | Brak w API | 17.06.2025, 14:37 | Narzędzie generatora |
| firecrawl/create-llmstxt-py | https://github.com/firecrawl/create-llmstxt-py | 327 | Brak w API | 02.06.2025, 16:25 | Narzędzie CLI w Pythonie |
| SecretiveShell/Awesome-llms-txt | https://github.com/SecretiveShell/Awesome-llms-txt | 112 | MIT | 18.10.2026, 10:46 | Wyselekcjonowany katalog |
| langchain-ai/mcpdoc | https://github.com/langchain-ai/mcpdoc | 1 029 | MIT | 20.08.2026, 07:34 | Narzędzia dokumentacji MCP |
| coleam00/mcp-crawl4ai-rag | https://github.com/coleam00/mcp-crawl4ai-rag | 2 267 | MIT | 25.07.2025, 16:17 | Integracja Crawl4AI MCP |
| executeautomation/mcp-playwright | https://github.com/executeautomation/mcp-playwright | 5 682 | MIT | 13.12.2025, 05:28 | Serwer Playwright |
| ServiceNow/WorkArena | https://github.com/ServiceNow/WorkArena | 281 | NOASSERTION | 28.09.2026, 20:31 | Korporacyjny benchmark agentów |
| invertase/docs.page | https://github.com/invertase/docs.page | 684 | Apache-2.0 | 19.11.2026, 11:04 | Platforma publikacji dokumentacji |
