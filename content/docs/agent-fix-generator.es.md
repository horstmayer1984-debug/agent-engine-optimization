---
title: "Agent Fix Generator: crear llms.txt, robots.txt y JSON-LD"
metaTitle: "Agent Fix Generator: generador de llms.txt, robots.txt y JSON-LD"
description: "Cómo el Agent Fix Generator gratuito crea los archivos legibles por máquinas que necesitan los agentes de IA: llms.txt, reglas de robots.txt, JSON-LD y un manifiesto de agente."
metaDescription: "Cómo el Agent Fix Generator gratuito crea los archivos legibles por máquinas que necesitan los agentes de IA: llms.txt, reglas de robots.txt, JSON-LD y un manifiesto de agente."
summary: "Herramienta gratuita de navegador que genera llms.txt, reglas de robots.txt para agentes de IA, JSON-LD y un manifiesto de agente."
keywords:
  - "Agent Fix Generator"
  - "generador llms.txt"
  - "robots.txt agentes de IA"
  - "generador JSON-LD"
  - "manifiesto de agente"
date: 2026-12-19
weight: 267
category: "Tool"
---

# Agent Fix Generator

El [Agent Fix Generator](/es/tools/agent-fix-generator.html) es una herramienta gratuita de navegador que convierte los datos de tu sitio en los archivos legibles por máquinas que buscan los agentes de IA. Todo se ejecuta en tu navegador: sin cuenta, sin subida y sin servidor.

## Qué genera

- **llms.txt**: un resumen breve y legible por máquinas de tu sitio con datos de contacto, productos o servicios y entradas de FAQ.
- **Reglas de robots.txt**: entradas explícitas de permiso o bloqueo para GPTBot, ClaudeBot, PerplexityBot, Google-Extended y CCBot.
- **JSON-LD**: Organization, WebSite, ofertas de Product y FAQPage en un bloque copiable.
- **Manifiesto de agente**: una plantilla para `.well-known/agent-manifest.json` con capacidades y datos de contacto.

## Cómo usarlo

1. Abre el [generador](/es/tools/agent-fix-generator.html).
2. Introduce marca, URL, datos de contacto y una descripción breve.
3. Decide qué agentes de IA pueden leer tu sitio.
4. Añade hasta tres productos o servicios y hasta tres entradas de FAQ.
5. Copia o descarga cada archivo y publícalo en la ruta sugerida.

## Dónde van los archivos

- `llms.txt` en la raíz del sitio: `https://tu-dominio.example/llms.txt`
- `robots.txt` en la raíz, combinado con tus reglas existentes
- JSON-LD dentro del `<head>` de las páginas relevantes
- `agent-manifest.json` en `/.well-known/agent-manifest.json`

## Límites

El generador no rastrea tu sitio ni comprueba lo que ya está publicado. Es un constructor, no una auditoría. Para evaluar tu estado actual usa el [Comprobador de preparación AEO](/es/tools/aeo-readiness-checker.html) o la [auditoría de preparación AEO](/es/docs/audit/).

## Siguientes pasos

- Comprueba si un agente puede completar una tarea con el [Simulador de tareas de agentes](/es/tools/agent-task-simulator.html).
- Lee la [guía de implementación AEO](/es/docs/implement-aeo/) para la capa de ejecución completa.
