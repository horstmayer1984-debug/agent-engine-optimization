---
title: "Open Source для Agent Engine Optimization (AEO)"
metaTitle: "Open-source инструменты AEO: репозитории, спецификации и модели"
description: "Курируемый рейтинг и каталог open-source инструментов, спецификаций, моделей и датасетов для Agent Engine Optimization (AEO). Проверенные данные на 22 ноября 2026 года."
metaDescription: "Курируемый рейтинг и каталог open-source инструментов, спецификаций, моделей и датасетов для Agent Engine Optimization (AEO). Проверенные данные на 22 ноября"
summary: "Каталог open-source инструментов AEO в шести категориях: llms.txt, краулеры, структурированные данные, интерфейсы MCP, верификация ботов и локальные тестовые модели."
keywords:
  - "Open Source AEO"
  - "инструменты llms.txt"
  - "Firecrawl"
  - "Model Context Protocol"
  - "Web Bot Auth"
  - "бенчмарки AEO"
date: 2026-11-22
weight: 208
category: "Open Source"
---

Экосистема Agent Engine Optimization в значительной степени опирается на прозрачное open-source программное обеспечение: спецификации, библиотеки парсеров, эмуляторы краулеров, протоколы выполнения и модели для локального тестирования.

Этот каталог собирает, оценивает и ранжирует open-source репозитории с GitHub, модели с Hugging Face и стандартные спецификации, которые помогают веб-архитектурам стать готовыми к работе с агентами.

> **Статус исследования:** 22 ноября 2026 года. Все звёзды GitHub, лицензии (SPDX) и временные метки пушей (Europe/Berlin) отражают официальные API-запросы от 22 ноября 2026 года.
> 
> *Примечание о методологии:* рейтинги представляют собой редакционные оценки, отдающие приоритет практической пользе для AEO, активности сопровождения и распространению. Они не являются формальными наградами бенчмарков или спонсируемыми позициями.

---

## Шесть категорий Open-Source для AEO

Изучите наши подробные сравнительные рейтинги по шести базовым направлениям инструментов AEO:

1. **[Машиночитаемые файлы (llms.txt и родственные форматы)](/ru/docs/open-source-machine-readable-files/)**  
   Генераторы, линтеры и спецификации для `llms.txt` и хабов документации разработчиков (включая claude-seo, OpenGSO и официальные эталонные спецификации).

2. **[Краулеры и экстракторы: видеть то, что видят агенты](/ru/docs/open-source-crawlers-and-extractors/)**  
   Инструменты, моделирующие то, как LLM парсят и очищают веб-контент в структурированный Markdown (включая Firecrawl, Crawl4AI и Jina Reader).

3. **[Структурированные данные со Schema.org и JSON-LD](/ru/docs/open-source-structured-data/)**  
   Определения TypeScript, официальные словари и аудиторы извлечения для машиночитаемых сущностей (schemaorg, schema-dts, extruct).

4. **[Интерфейсы агентов: MCP, WebMCP и браузеры для агентов](/ru/docs/open-source-agent-interfaces/)**  
   Слой выполнения: движки автоматизации браузеров, официальные SDK Model Context Protocol и испытания браузерных интеграций (browser-use, Playwright MCP, WebMCP).

5. **[Обнаружение и верификация визитов AI-агентов](/ru/docs/open-source-identity-and-agent-traffic/)**  
   Криптографическая проверка подписей (Web Bot Auth / RFC 9421) и специализированная аналитика трафика агентов (AgentCake, mintlify/agent-traffic).

6. **[Модели, датасеты и локальные тестовые среды](/ru/docs/open-source-models-datasets-and-local-tests/)**  
   Эмбеддинги, реранкеры, локальные среды инференса (llama.cpp, MLX) и академические бенчмарки оценки (GEO-bench, Mind2Web).

---

## Ключевые научные работы и стандарты

Фундаментальные стандарты и академические исследования, определяющие архитектуры AEO:

- **Generative Engine Optimization (GEO):** Aggarwal et al., [arXiv:2311.09735](https://arxiv.org/abs/2311.09735). Сопутствующий код: [GEO-optim/GEO](https://github.com/GEO-optim/GEO) (Apache-2.0, 352 звезды, последняя активность 30 октября 2025 года, 03:55 Europe/Berlin).
- **Критическая оценка 2026:** [arXiv:2607.14035](https://arxiv.org/abs/2607.14035) — показывает, что широко цитируемые заявления о «+40% видимости» применимы только в ограниченных лабораторных условиях.
- **Понимание цитирований ChatGPT:** [arXiv:2610.15382](https://arxiv.org/abs/2610.15382).
- **GEOHunter (синдицированные манипуляции):** [arXiv:2611.26564](https://arxiv.org/abs/2611.26564) (19 ноября 2026 года).
- **Спецификация llms.txt:** [AnswerDotAI/llms-txt](https://github.com/AnswerDotAI/llms-txt) и [llmstxt.org](https://llmstxt.org/).
- **Подписи HTTP-сообщений:** [RFC 9421](https://www.rfc-editor.org/rfc/rfc9421) и черновик IETF [draft-ietf-webbotauth-httpsig-protocol](https://datatracker.ietf.org/doc/draft-ietf-webbotauth-httpsig-protocol/).
- **Model Context Protocol:** [Спецификация MCP](https://modelcontextprotocol.io/specification/2026-07-28/server/tools) и [Лучшие практики безопасности MCP](https://modelcontextprotocol.io/docs/2026-07-28/tutorials/security/security_best_practices).
- **WebMCP (черновик W3C):** [webmachinelearning/webmcp](https://github.com/webmachinelearning/webmcp).

---

## Дополнительные отслеживаемые репозитории

Следующие репозитории отслеживались в рамках нашего исследовательского аудита от 22 ноября 2026 года:

| Репозиторий | URL | Звёзды (22.11.2026) | Лицензия | Последняя активность (Europe/Berlin) | Фокус |
| :--- | :--- | :--- | :--- | :--- | :--- |
| modelcontextprotocol/servers | https://github.com/modelcontextprotocol/servers | 92 155 | NOASSERTION | 19.11.2026, 17:41 | Эталонный реестр MCP-серверов |
| modelcontextprotocol/modelcontextprotocol | https://github.com/modelcontextprotocol/modelcontextprotocol | 9 744 | NOASSERTION | 22.11.2026, 01:31 | Базовые спецификации протокола |
| firecrawl/llmstxt-generator | https://github.com/firecrawl/llmstxt-generator | 540 | Нет в API | 17.06.2025, 14:37 | Утилита-генератор |
| firecrawl/create-llmstxt-py | https://github.com/firecrawl/create-llmstxt-py | 327 | Нет в API | 02.06.2025, 16:25 | Python CLI-инструмент |
| SecretiveShell/Awesome-llms-txt | https://github.com/SecretiveShell/Awesome-llms-txt | 112 | MIT | 18.10.2026, 10:46 | Курируемый каталог |
| langchain-ai/mcpdoc | https://github.com/langchain-ai/mcpdoc | 1 029 | MIT | 20.08.2026, 07:34 | Инструменты документации MCP |
| coleam00/mcp-crawl4ai-rag | https://github.com/coleam00/mcp-crawl4ai-rag | 2 267 | MIT | 25.07.2025, 16:17 | Интеграция Crawl4AI с MCP |
| executeautomation/mcp-playwright | https://github.com/executeautomation/mcp-playwright | 5 682 | MIT | 13.12.2025, 05:28 | Сервер Playwright |
| ServiceNow/WorkArena | https://github.com/ServiceNow/WorkArena | 281 | NOASSERTION | 28.09.2026, 20:31 | Корпоративный бенчмарк агентов |
| invertase/docs.page | https://github.com/invertase/docs.page | 684 | Apache-2.0 | 19.11.2026, 11:04 | Платформа публикации документации |
