---
title: "Servidores MCP e CLI do Google Workspace para agentes de IA: prazos, OAuth e governança"
metaTitle: "Google Workspace MCP e CLI para agentes de IA (prazos 2027)"
date: 2026-12-03
weight: 264
category: "Guide"
description: "O que desenvolvedores e administradores precisam saber sobre o anúncio de 24 de novembro de 2026 dos servidores MCP e CLI do Google Workspace: exigência em 1º fev 2027, cobrança Scaled em 1º abr 2027, is_agentic OAuth e HITL."
metaDescription: "Google Workspace exige que agentes de IA usem servidores MCP ou Workspace CLI em vez de REST a partir de 1º fev 2027; cobrança Scaled em 1º abr 2027 e is_agentic OAuth."
summary: "Resumo da atualização do Google Workspace de 24 de novembro de 2026: servidores MCP e CLI substituindo chamadas REST diretas para agentes, prazos de 2027, flag OAuth is_agentic, confirmações humanas e logs de auditoria."
keywords:
  - Google Workspace MCP server
  - Google Workspace CLI
  - is_agentic OAuth
  - agentes IA Workspace 2027
  - human-in-the-loop Workspace
  - governança MCP
---

# Servidores MCP e CLI do Google Workspace para agentes de IA: prazos, OAuth e governança

Em 24 de novembro de 2026, o Google anunciou a disponibilidade geral (GA) dos **servidores MCP (Model Context Protocol) do Google Workspace** hospedados pelo Google e da **CLI oficial do Google Workspace**, acompanhados de níveis padronizados de uso e novos controles de governança para administradores ([Google Workspace Updates Blog, 24 de novembro de 2026](https://workspaceupdates.googleblog.com/2026/11/mcp-servers-cli-standardized-usage-tiers-now-available.html)). Para equipes de AEO e engenharia, o comunicado define requisitos técnicos objetivos e prazos para migrar agentes de chamadas REST diretas.

## Servidores MCP e Workspace CLI substituem chamadas REST diretas para agentes

O Google determina explicitamente que **agentes de IA ou ferramentas semelhantes devem usar os servidores MCP do Workspace ou a Workspace CLI** para acessar dados do Workspace em vez de chamar diretamente as APIs REST ([Google Workspace Updates, 24 de novembro de 2026](https://workspaceupdates.googleblog.com/2026/11/mcp-servers-cli-standardized-usage-tiers-now-available.html)):

- **Servidores MCP do Workspace:** Baseados no padrão aberto MCP, esses servidores gerenciados pelo Google permitem que agentes web e em nuvem acionem ferramentas prontas para Gmail, Google Drive, Docs, Sheets, Slides, Calendar, Chat e Tasks (com o Google Keep previsto em breve).
- **Workspace CLI:** Interface de linha de comando para terminais locais, VMs e sandboxes em contêineres, com skills empacotadas para agentes, descoberta dinâmica de comandos e autenticação com escopo delimitado para agentes de terminal.

Segundo o Google, ambas as interfaces reduzem o custo de tokens e a latência em comparação com a extração linha a linha via REST e centralizam segurança e conformidade.

## Datas principais e níveis de uso

| Marco | Data | O que muda |
|---|---|---|
| Anúncio e lançamento GA | **24 de novembro de 2026** | Servidores MCP do Workspace, Workspace CLI, controles HITL/auditoria e níveis Standard e Scaled iniciam liberação em 2 semanas |
| Aplicação técnica para agentes de IA | **1º de fevereiro de 2027** | Agentes de IA passam a ser obrigados a usar servidores MCP do Workspace ou a Workspace CLI em vez de chamadas REST diretas |
| Início da cobrança do nível Scaled | **1º de abril de 2027** | Começa a cobrança do nível **Scaled** acima das franquias diárias gratuitas (APIs de Gmail, Calendar e Drive, além de CLI e MCP); projetos sem ação passam aos limites do nível Standard |

O Google informa ainda que mais de **99% dos desenvolvedores ativos** operam dentro dos limites gratuitos do nível **Standard**, e que projetos de uso exclusivamente interno podem ser marcados como internos por administradores do Workspace.

## Novos controles: flag OAuth `is_agentic`, confirmações humanas e logs de auditoria

Para dar visibilidade e controle às organizações sobre seus dados, o Google adicionou três mecanismos centrais:

1. **Flag OAuth `is_agentic`:** No console do Google Cloud, desenvolvedores de clientes OAuth 2.0 usados por agentes de IA devem ativar **“Use this client for an AI-powered agent (`is_agentic`)”**, mantendo recursos tradicionais não agênticos em outro cliente OAuth para que administradores gerenciem agentes no Admin console.
2. **Confirmações humanas (*Human-in-the-loop*, HITL):** Administradores podem definir regras em *Security > API Controls* exigindo confirmação do usuário antes de ações sensíveis em ferramentas de IA de terceiros, como leitura de arquivos externos ou compartilhamento de dados, mantendo tarefas rotineiras como criar rascunhos sem atrito.
3. **Logs de auditoria e DLP automático:** Regras de Data Loss Prevention (DLP) do usuário aplicam-se automaticamente quando um agente atua, e os **logs de auditoria administrativa** registram ações dos agentes e confirmações dos usuários, junto às regras do novo Workspace AI Tools Addendum contra retenção estendida ou coleta abusiva via API.

Para aprofundar a arquitetura, consulte [Autorização MCP com OAuth para agentes de IA](/pt/docs/mcp-authorization-oauth-ai-agents/), [Interfaces seguras: APIs, MCP e WebMCP](/pt/docs/agent-security-secure-interfaces/) e [Acesso e identidade de agentes](/pt/docs/agent-security-agent-access-and-identity/).

## Perguntas frequentes

### Agentes de IA poderão continuar chamando diretamente as APIs REST do Google Workspace em 2027?

Não. De acordo com o [anúncio do Google de 24 de novembro de 2026](https://workspaceupdates.googleblog.com/2026/11/mcp-servers-cli-standardized-usage-tiers-now-available.html), agentes de IA devem usar os servidores MCP do Workspace ou a Workspace CLI no lugar de chamadas REST diretas, com **aplicação técnica a partir de 1º de fevereiro de 2027**.

### O que é `is_agentic` na configuração OAuth do Google Workspace?

`is_agentic` é a opção de cliente OAuth 2.0 (*“Use this client for an AI-powered agent (`is_agentic`)”*) no Google Cloud console que identifica explicitamente clientes de agentes de IA para que administradores controlem acessos, exijam confirmações humanas e consultem logs de auditoria.
