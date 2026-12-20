---
title: "Agent Fix Generator: criar llms.txt, robots.txt e JSON-LD"
metaTitle: "Agent Fix Generator: gerador de llms.txt, robots.txt e JSON-LD"
description: "Como o Agent Fix Generator gratuito cria os arquivos legíveis por máquina que os agentes de IA precisam: llms.txt, regras de robots.txt, JSON-LD e um manifesto de agente."
metaDescription: "Como o Agent Fix Generator gratuito cria os arquivos legíveis por máquina que os agentes de IA precisam: llms.txt, regras de robots.txt, JSON-LD e um manifesto de agente."
summary: "Ferramenta gratuita de navegador que gera llms.txt, regras de robots.txt para agentes de IA, JSON-LD e um manifesto de agente."
keywords:
  - "Agent Fix Generator"
  - "gerador llms.txt"
  - "robots.txt agentes de IA"
  - "gerador JSON-LD"
  - "manifesto de agente"
date: 2026-12-19
weight: 267
category: "Tool"
---

# Agent Fix Generator

O [Agent Fix Generator](/pt/tools/agent-fix-generator.html) é uma ferramenta gratuita de navegador que transforma os dados do seu site nos arquivos legíveis por máquina que os agentes de IA procuram. Tudo roda no seu navegador: sem conta, sem upload e sem servidor.

## O que ele gera

- **llms.txt**: um resumo curto e legível por máquinas do seu site com dados de contato, produtos ou serviços e entradas de FAQ.
- **Regras de robots.txt**: entradas explícitas de permissão ou bloqueio para GPTBot, ClaudeBot, PerplexityBot, Google-Extended e CCBot.
- **JSON-LD**: Organization, WebSite, ofertas de Product e FAQPage em um bloco copiável.
- **Manifesto de agente**: um modelo para `.well-known/agent-manifest.json` com capacidades e dados de contato.

## Como usar

1. Abra o [gerador](/pt/tools/agent-fix-generator.html).
2. Informe marca, URL, dados de contato e uma descrição curta.
3. Decida quais agentes de IA podem ler o seu site.
4. Adicione até três produtos ou serviços e até três entradas de FAQ.
5. Copie ou baixe cada arquivo e publique no caminho sugerido.

## Onde os arquivos ficam

- `llms.txt` na raiz do site: `https://seu-dominio.example/llms.txt`
- `robots.txt` na raiz, combinado com as regras existentes
- JSON-LD dentro do `<head>` das páginas relevantes
- `agent-manifest.json` em `/.well-known/agent-manifest.json`

## Limites

O gerador não rastreia o seu site nem verifica o que já está publicado. Ele é um construtor, não uma auditoria. Para avaliar o estado atual, use o [Verificador de prontidão AEO](/pt/tools/aeo-readiness-checker.html) ou a [auditoria de prontidão AEO](/pt/docs/audit/).

## Próximos passos

- Verifique se um agente consegue concluir uma tarefa com o [Simulador de tarefas de agentes](/pt/tools/agent-task-simulator.html).
- Leia o [guia de implementação AEO](/pt/docs/implement-aeo/) para a camada de execução completa.
