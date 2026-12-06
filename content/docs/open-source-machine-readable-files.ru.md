---
title: "Лучшие open-source инструменты для llms.txt: рейтинг и сравнение"
metaTitle: "Рейтинг лучших open-source инструментов для llms.txt (2026)"
description: "Курируемый рейтинг open-source инструментов для генерации, тестирования и индексации файлов llms.txt. Оценка по пользе для AEO, активности и звёздам GitHub."
metaDescription: "Курируемый рейтинг open-source инструментов для генерации, тестирования и индексации файлов llms.txt. Оценка по пользе для AEO, активности и звёздам GitHub."
summary: "Сравнительный бенчмарк ведущих open-source инструментов для llms.txt: claude-seo, OpenGSO, официальная спецификация, плагины VitePress/Starlight и llms-txt-hub."
keywords:
  - "llms.txt"
  - "claude-seo"
  - "OpenGSO"
  - "vitepress-plugin-llms"
  - "starlight-llms-txt"
  - "инструменты AEO"
date: 2026-11-22
weight: 209
category: "Open Source"
---

Предоставление машиночитаемых файлов, таких как `/llms.txt` и `/llms-full.txt`, позволяет AI-агентам и системам ответов усваивать ключевую документацию и границы сервиса без запуска тяжёлого клиентского JavaScript.

Этот бенчмарк ранжирует ведущие open-source инструменты, линтеры и плагины, созданные для разработки, валидации и поддержки реализаций `llms.txt`.

> **Статус исследования:** 22 ноября 2026 года. Звёзды и временные метки активности (`pushed_at` в Europe/Berlin) получены напрямую через GitHub API 22 ноября 2026 года.

---

## Сравнительный рейтинг: машиночитаемые файлы

| Место | Инструмент | Категория | Ключевая польза для AEO | Лицензия | Звёзды (22.11.2026) | Последняя активность (Europe/Berlin) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **1** | [claude-seo](https://github.com/AgriciDaniel/claude-seo) | Навык аудита для Claude Code | Проверяет страницы на GEO, AEO и готовность к агентам прямо в локальной среде разработки. | MIT | 31 471 | 16.11.2026, 07:16 |
| **2** | [OpenGSO](https://github.com/sherwinvishesh/OpenGSO) | Набор для аудита и генерации | Оценивает сайт (от 0 до 100) и автоматически генерирует `llms.txt`, `robots.txt` и XML-карты сайта. | Apache-2.0 | 398 | 09.11.2026, 16:17 |
| **3** | [llms.txt Specification](https://github.com/AnswerDotAI/llms-txt) | Спецификация / Эталон | Авторитетная эталонная спецификация, определяющая синтаксис и структуру. Сопутствующий хаб: [llmstxt.org](https://llmstxt.org/). | Apache-2.0 | 2 699 | 24.09.2026, 19:21 |
| **4** | [vitepress-plugin-llms](https://github.com/okineadev/vitepress-plugin-llms) | Плагин документации | Автоматически собирает `llms.txt` и агрегированные полнотекстовые markdown-файлы для сайтов документации на VitePress. | MIT | 418 | 10.11.2026, 15:20 |
| **5** | [starlight-llms-txt](https://github.com/delucis/starlight-llms-txt) | Плагин документации | Автоматически создаёт чистые файлы `llms.txt` для платформ документации на Astro Starlight. | MIT | 118 | 18.11.2026, 01:12 |
| **6** | [llms-txt-hub](https://github.com/thedaviddias/llms-txt-hub) | Публичный каталог | Агрегирует и индексирует работающие сайты, внедрившие `llms.txt`. Лицензия в API: NOASSERTION. | Неясна (NOASSERTION) | 930 | 22.11.2026, 06:05 |

---

## Подробные профили инструментов

### 1. claude-seo
- **Фокус:** Интеграция в рабочий процесс разработчика.
- **Почему это важно для AEO:** Встроенный как интерактивный навык аудита в Claude Code, `claude-seo` проверяет локальные изменения кода на соответствие Generative Engine Optimization (GEO) и Agent Engine Optimization (AEO) до отправки кода в продакшен.
- **Репозиторий:** [github.com/AgriciDaniel/claude-seo](https://github.com/AgriciDaniel/claude-seo)

### 2. OpenGSO
- **Фокус:** Комплексные автоматизированные аудиты готовности.
- **Почему это важно для AEO:** Формирует детерминированную оценку готовности (0–100) по веб-страницам и одновременно собирает валидные конфигурации `llms.txt`, `robots.txt` и XML-карт сайта.
- **Репозиторий:** [github.com/sherwinvishesh/OpenGSO](https://github.com/sherwinvishesh/OpenGSO)

### 3. Спецификация llms.txt (AnswerDotAI)
- **Фокус:** Базовый стандарт.
- **Почему это важно для AEO:** Определяет стандартные разделы markdown (`# Project Name`, `> Summary block`, Optional против Core docs). С ней необходимо сверяться перед созданием собственных генераторов.
- **Репозиторий:** [github.com/AnswerDotAI/llms-txt](https://github.com/AnswerDotAI/llms-txt)

### 4. vitepress-plugin-llms и starlight-llms-txt
- **Фокус:** Нативная интеграция в генераторы статических сайтов.
- **Почему это важно для AEO:** Плагины с нулевой конфигурацией для VitePress и Astro Starlight, которые упаковывают иерархии документации в канонические машиночитаемые эндпоинты прямо на этапе стандартной сборки.
- **Репозитории:** [github.com/okineadev/vitepress-plugin-llms](https://github.com/okineadev/vitepress-plugin-llms) и [github.com/delucis/starlight-llms-txt](https://github.com/delucis/starlight-llms-txt)

### 5. llms-txt-hub
- **Фокус:** Изучение экосистемы.
- **Почему это важно для AEO:** Служит справочным индексом, позволяющим увидеть, как крупные open-source проекты структурируют свои публичные файлы `llms.txt`. Обратите внимание, что поле лицензии на GitHub указано как `NOASSERTION`.
- **Репозиторий:** [github.com/thedaviddias/llms-txt-hub](https://github.com/thedaviddias/llms-txt-hub)

---

## Руководство по выбору: какой инструмент использовать?

- **Если вы строите реализацию с нуля:** всегда сначала прочитайте **[Спецификацию llms.txt](https://github.com/AnswerDotAI/llms-txt)**, чтобы понять обязательные поля метаданных и правила ссылок.
- **Если вы используете VitePress или Astro:** встраивайте **[vitepress-plugin-llms](https://github.com/okineadev/vitepress-plugin-llms)** или **[starlight-llms-txt](https://github.com/delucis/starlight-llms-txt)** напрямую в пайплайн генерации статического сайта.
- **Если вам нужна автоматическая оценка и генерация нескольких файлов:** выберите **[OpenGSO](https://github.com/sherwinvishesh/OpenGSO)** для одновременного создания `llms.txt`, `robots.txt` и карт сайта.
- **Если вы работаете внутри Claude Code:** используйте **[claude-seo](https://github.com/AgriciDaniel/claude-seo)** для интерактивного аудита готовности к агентам.
- **Для исследований и бенчмаркинга:** изучите **[llms-txt-hub](https://github.com/thedaviddias/llms-txt-hub)** ради архитектурных примеров с реальных продакшен-доменов.
