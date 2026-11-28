---
title: "Identificação e Verificação de Tráfego de Agentes: Ranking de ferramentas"
metaTitle: "Ferramentas de verificação de tráfego de agentes IA (2026)"
description: "Ferramentas open source para identificação e validação de tráfego de agentes: Web Bot Auth, AgentCake, mintlify/agent-traffic e Botscent."
metaDescription: "Ferramentas open source para identificar e verificar agentes de IA, além do modelo Accountable Agents Framework (AAF, nov. 2026) para IDs pseudônimos."
summary: "Guia prático para detecção de agentes: validação RFC 9421, análise de sessões e separação de tráfego humano e sintético."
keywords:
  - "Web Bot Auth"
  - "AgentCake"
  - "mintlify agent-traffic"
  - "verificação de agentes"
date: 2026-11-22
lastmod: 2026-11-28
weight: 213
category: "Código Aberto"
---

Plataformas de análise tradicionais precisam ser complementadas por ferramentas focadas em tráfego agêntico e assinaturas criptográficas.

> **Status da pesquisa:** 22 de novembro de 2026.

---

## Ranking Comparativo: Identificação de Agentes

| Posição | Ferramenta | Categoria | Utilidade para AEO | Licença | Estrelas (22.11.2026) | Última Atividade (Europe/Berlin) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **1** | [Web Bot Auth](https://github.com/cloudflare/web-bot-auth) | Assinatura (RFC 9421) | Autenticação criptográfica de requisições de agentes. | Apache-2.0 | 186 | 21.11.2026, 20:46 |
| **2** | [AgentCake](https://github.com/tartini-ai/agent-traffic-analytics) | Analytics e Replay | Distingue e reproduz sessões de agentes autônomos. | MIT | 91 | 21.11.2026, 15:03 |
| **3** | [mintlify/agent-traffic](https://github.com/mintlify/agent-traffic) | Classificador | Classifica tráfego entre agentes, crawlers e humanos. | MIT | 88 | 10.11.2026, 19:43 |
| **4** | [Botscent](https://github.com/nalinbhardwaj/botscent) | Biblioteca | Biblioteca leve de identificação comportamental. | MIT | 35 | 11.11.2026, 17:13 |
| **5** | [AgentReady](https://github.com/agentready-org/standard) | Verificador | Scanner via `npx is-agentic`. Sem licença na API. | Não informada | 65 | 11.11.2026, 23:50 |

---

## Modelos Emergentes de Identidade: Accountable Agents Framework (Nov. 2026)

Ao contrário das ferramentas em produção listadas acima, o [Accountable Agents Framework (AAF)](https://www.accountableagents.ai/) — publicado em 24 de novembro de 2026 pelo Center for AI Safety e coautores da academia, órgãos de padronização e indústria — é um projeto conceitual (blueprint), e não uma ferramenta open source pronta para implantação. O AAF propõe diretórios independentes que verificam um responsável legal e emitem IDs de agentes pseudônimos e verificáveis localmente (impedindo o rastreamento entre sites, mas permitindo a desanonimização caso um agente cause danos). Como ainda não há infraestrutura de diretórios amplamente em operação, os operadores de sites devem contar hoje com ferramentas ativas como o Web Bot Auth e acompanhar o AAF como um framework de governança de médio prazo.

Veja também: [Acesso e Identidade de Agentes](/pt/docs/agent-security-agent-access-and-identity/), [Autenticação Agêntica e Comércio](/pt/docs/agentic-authentication-commerce/) e [Interfaces Open-Source para Agentes](/pt/docs/open-source-agent-interfaces/).

---

## Orientações de Uso

- Para segurança e admissão de tráfego, adote **Web Bot Auth**.
- Para auditoria de navegação de agentes, utilize **AgentCake**.
