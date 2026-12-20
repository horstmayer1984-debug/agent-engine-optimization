---
title: "Agent Fix Generator: создать llms.txt, robots.txt и JSON-LD"
metaTitle: "Agent Fix Generator: генератор llms.txt, robots.txt и JSON-LD"
description: "Как бесплатный Agent Fix Generator создаёт машиночитаемые файлы для ИИ-агентов: llms.txt, правила robots.txt, JSON-LD и манифест агента."
metaDescription: "Как бесплатный Agent Fix Generator создаёт машиночитаемые файлы для ИИ-агентов: llms.txt, правила robots.txt, JSON-LD и манифест агента."
summary: "Бесплатный браузерный инструмент для llms.txt, правил robots.txt для ИИ-агентов, JSON-LD и манифеста агента."
keywords:
  - "Agent Fix Generator"
  - "генератор llms.txt"
  - "robots.txt ИИ-агенты"
  - "генератор JSON-LD"
  - "манифест агента"
date: 2026-12-19
weight: 267
category: "Tool"
---

# Agent Fix Generator

[Agent Fix Generator](/ru/tools/agent-fix-generator.html) — бесплатный браузерный инструмент, который превращает данные сайта в машиночитаемые файлы, которые ищут ИИ-агенты. Всё работает в браузере: без аккаунта, загрузки и сервера.

## Что он создаёт

- **llms.txt**: краткое машиночитаемое описание сайта с контактами, товарами или услугами и записями FAQ.
- **Правила robots.txt**: явные разрешения или запреты для GPTBot, ClaudeBot, PerplexityBot, Google-Extended и CCBot.
- **JSON-LD**: Organization, WebSite, предложения Product и FAQPage в одном блоке.
- **Манифест агента**: шаблон `.well-known/agent-manifest.json` с возможностями и контактами.

## Как использовать

1. Откройте [генератор](/ru/tools/agent-fix-generator.html).
2. Укажите бренд, URL, контакты и краткое описание.
3. Решите, какие ИИ-агенты могут читать сайт.
4. Добавьте до трёх товаров или услуг и до трёх записей FAQ.
5. Скопируйте или скачайте каждый файл и опубликуйте по предложенному пути.

## Куда класть файлы

- `llms.txt` в корень сайта: `https://your-domain.example/llms.txt`
- `robots.txt` в корень, объединив с существующими правилами
- JSON-LD в `<head>` нужных страниц
- `agent-manifest.json` в `/.well-known/agent-manifest.json`

## Ограничения

Генератор не обходит сайт и не проверяет, что уже опубликовано. Это конструктор, а не аудит. Для оценки текущего состояния используйте [Чекер готовности AEO](/ru/tools/aeo-readiness-checker.html) или [Аудит готовности AEO](/ru/docs/audit/).

## Следующие шаги

- Проверьте, сможет ли агент выполнить задачу, в [Симуляторе задач агента](/ru/tools/agent-task-simulator.html).
- Изучите [Руководство по внедрению AEO](/ru/docs/implement-aeo/) для полного слоя выполнения.
