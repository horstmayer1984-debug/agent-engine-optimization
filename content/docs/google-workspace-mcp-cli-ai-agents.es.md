---
title: "Servidores MCP y CLI de Google Workspace para agentes de IA: fechas, OAuth y gobierno"
metaTitle: "Google Workspace MCP y CLI para agentes de IA (plazos 2027)"
date: 2026-12-03
weight: 264
category: "Guide"
description: "Qué deben saber desarrolladores y administradores sobre los servidores MCP y la CLI de Google Workspace (24 nov 2026): aplicación el 1 feb 2027, cobro Scaled el 1 abr 2027, is_agentic OAuth y HITL."
metaDescription: "Google Workspace exige a los agentes de IA usar servidores MCP o Workspace CLI en lugar de REST desde el 1 feb 2027; facturación Scaled el 1 abr 2027 e is_agentic OAuth."
summary: "Resumen del anuncio de Google Workspace del 24 de noviembre de 2026: servidores MCP y CLI sustituyendo llamadas REST directas para agentes, fechas de 2027, indicador OAuth is_agentic, confirmaciones humanas y registros de auditoría."
keywords:
  - Google Workspace MCP server
  - Google Workspace CLI
  - is_agentic OAuth
  - agentes IA Workspace 2027
  - human-in-the-loop Workspace
  - gobierno MCP
---

# Servidores MCP y CLI de Google Workspace para agentes de IA: fechas, OAuth y gobierno

El 24 de noviembre de 2026, Google anunció la disponibilidad general (GA) de los **servidores MCP (Model Context Protocol) de Google Workspace** alojados por Google y de la **CLI oficial de Google Workspace**, junto con niveles de uso estandarizados y nuevos controles de gobierno para administradores ([Google Workspace Updates Blog, 24 de noviembre de 2026](https://workspaceupdates.googleblog.com/2026/11/mcp-servers-cli-standardized-usage-tiers-now-available.html)). Para equipos de AEO e ingeniería, este anuncio fija requisitos concretos de interfaz y plazos para abandonar las llamadas REST directas desde agentes.

## Los servidores MCP y la Workspace CLI sustituyen al acceso REST directo para agentes

Google establece explícitamente que **los agentes de IA o herramientas similares deben usar los servidores MCP de Workspace o la Workspace CLI** para acceder a los datos de Workspace en lugar de invocar directamente las APIs REST ([Google Workspace Updates, 24 de noviembre de 2026](https://workspaceupdates.googleblog.com/2026/11/mcp-servers-cli-standardized-usage-tiers-now-available.html)):

- **Servidores MCP de Workspace:** Basados en el estándar abierto MCP, estos servidores gestionados por Google permiten a agentes en la nube y web ejecutar herramientas preconstruidas en Gmail, Google Drive, Docs, Sheets, Slides, Calendar, Chat y Tasks (con Google Keep anunciado próximamente).
- **Workspace CLI:** Interfaz de línea de comandos para terminales locales, máquinas virtuales y sandboxes en contenedores, con agent-skills empaquetadas, descubrimiento dinámico de comandos e inicio de sesión con alcance limitado para agentes de terminal.

Según Google, ambas vías reducen el consumo de tokens y la latencia frente a descargar datos brutos línea a línea por REST y centralizan la seguridad y el cumplimiento.

## Fechas clave y niveles de uso

| Hito | Fecha | Qué cambia |
|---|---|---|
| Anuncio y despliegue GA | **24 de noviembre de 2026** | Servidores MCP de Workspace, Workspace CLI, controles HITL/auditoría y niveles Standard y Scaled inician despliegue en 2 semanas |
| Aplicación técnica para agentes de IA | **1 de febrero de 2027** | Los agentes de IA quedan obligados a usar servidores MCP de Workspace o la Workspace CLI en lugar de llamadas REST directas |
| Inicio de facturación del nivel Scaled | **1 de abril de 2027** | Comienza la facturación en el nivel **Scaled** por encima de las cuotas gratuitas diarias (APIs de Gmail, Calendar y Drive, más CLI y MCP); los proyectos sin acción pasan a límites del nivel Standard |

Google indica además que más del **99 % de los desarrolladores activos** operan dentro de los límites gratuitos del nivel **Standard**, y que los administradores pueden marcar como internos los proyectos de uso exclusivamente interno.

## Nuevos controles: indicador OAuth `is_agentic`, confirmaciones humanas y registros de auditoría

Para dar supervisión real sobre los datos corporativos y de usuario, Google incorpora tres mecanismos principales:

1. **Indicador OAuth `is_agentic`:** En Google Cloud console, los desarrolladores de clientes OAuth 2.0 usados por agentes de IA deben marcar **«Use this client for an AI-powered agent (`is_agentic`)»**, separando las funciones tradicionales no agénticas en otro cliente OAuth para que los administradores controlen el acceso desde la consola de administración.
2. **Confirmaciones humanas (*Human-in-the-loop*, HITL):** Los administradores pueden configurar reglas en *Security > API Controls* para exigir confirmación del usuario ante acciones sensibles en herramientas de IA de terceros —como leer archivos externos o compartir datos—, manteniendo ágiles acciones rutinarias como crear un borrador.
3. **Registros de auditoría y DLP automático:** Las políticas DLP de usuario existentes se aplican automáticamente cuando actúa un agente de IA, y los **registros de auditoría de administración** recogen acciones de agentes y confirmaciones humanas junto a las restricciones del nuevo Workspace AI Tools Addendum frente a retención prolongada o raspado de APIs.

Para más detalles de arquitectura, consulta [Autorización MCP con OAuth para agentes de IA](/es/docs/mcp-authorization-oauth-ai-agents/), [Interfaces seguras: APIs, MCP y WebMCP](/es/docs/agent-security-secure-interfaces/) y [Acceso e identidad de agentes](/es/docs/agent-security-agent-access-and-identity/).

## Preguntas frecuentes

### ¿Podrán los agentes de IA seguir llamando directamente a las APIs REST de Google Workspace en 2027?

No. Según el [anuncio de Google del 24 de noviembre de 2026](https://workspaceupdates.googleblog.com/2026/11/mcp-servers-cli-standardized-usage-tiers-now-available.html), los agentes deben usar servidores MCP de Workspace o la Workspace CLI en lugar de las APIs REST directas, con **aplicación técnica a partir del 1 de febrero de 2027**.

### ¿Qué es `is_agentic` en la configuración OAuth de Google Workspace?

`is_agentic` es la opción del cliente OAuth 2.0 (*«Use this client for an AI-powered agent (`is_agentic`)»*) en Google Cloud console que identifica explícitamente a clientes de agentes de IA para que los administradores gestionen permisos, confirmaciones humanas y registros de auditoría.
