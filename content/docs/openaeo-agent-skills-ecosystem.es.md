---
title: "OpenAEO y la ola de skills de agentes AEO de diciembre de 2026"
metaTitle: "OpenAEO y la ola de skills AEO de diciembre de 2026"
date: 2026-12-02
lastmod: 2026-12-02
weight: 216
category: "Analysis"
description: "Análisis equilibrado de OpenAEO de Jam, la prueba independiente Sulat en Resend, Marmalade, OpenSEO, Graphed, Suede Open GEO y la advertencia de puntuación de eGEOagents."
metaDescription: "OpenAEO de Jam, la prueba de Sulat en Resend, Marmalade, OpenSEO, Graphed y Suede Open GEO: qué aporta realmente la ola de skills AEO de diciembre de 2026."
summary: "Una revisión basada en evidencia de OpenAEO (wespreadjam/openaeo) y la ola de skills de código abierto de AEO y visibilidad en IA de finales de noviembre a principios de diciembre de 2026, con pruebas independientes, comparativas de costos y riesgos de puntuación."
keywords:
  - OpenAEO
  - AEO agent skills
  - wespreadjam openaeo
  - AI visibility skills
  - Marmalade AEO
  - OpenSEO MCP
  - eGEOagents GEO score
  - herramientas Agent Engine Optimization
---

# OpenAEO y la ola de skills de agentes AEO de diciembre de 2026

Entre el 25 de noviembre y el 2 de diciembre de 2026, una ola de skills de código abierto para Agent Engine Optimization (AEO) y visibilidad en IA llegó a GitHub, encabezada por **OpenAEO** de Jam (`wespreadjam/openaeo`) bajo licencia MIT. En lugar de encerrar las pruebas de prompts detrás de paneles SaaS de más de 100 USD al mes, estas skills se ejecutan dentro de agentes de programación como Claude Code y OpenAI Codex, aunque las pruebas independientes y los primeros reportes de errores muestran límites claros en configuración de búsqueda web, seguimiento continuo y puntuaciones compuestas.

## OpenAEO de Jam: capacidades y límites declarados

El 30 de noviembre de 2026, Jam (`@spreadjam`) lanzó [OpenAEO en GitHub](https://github.com/wespreadjam/openaeo) bajo licencia MIT. Para el 2 de diciembre de 2026, el repositorio había alcanzado **754 estrellas** y **79 forks**. Empaqueta un flujo de auditoría AEO como plugin para Claude Code y como archivo `SKILL.md` portátil para otros agentes de programación.

En la práctica, OpenAEO ejecuta una verificación estructurada en cuatro partes:

* **Prompts con intención de compra:** Genera y evalúa entre 20 y 30 preguntas realistas de compradores en lugar de consultas genéricas de marca.
* **Desglose en tres niveles de visibilidad:** Separa **menciones**, **citas** (fuentes enlazadas) y **recomendaciones** explícitas.
* **Verificación de hechos contra el sitio en vivo:** Contrasta las afirmaciones de los modelos de IA con el sitio web activo de la marca para detectar precios desactualizados, límites de planes o etiquetas canonical rotas.
* **Comprobación de acceso de crawlers:** Verifica si los bots de IA pueden recuperar las páginas clave.

Al mismo tiempo, los equipos que evalúan OpenAEO deben distinguir el comportamiento verificable del repositorio del posicionamiento comercial:

* **Escala declarada por el proveedor:** Jam cita **29,025 respuestas de IA en 40 auditorías** como datos de referencia declarados por el proveedor; esas cifras agregadas no han sido auditadas de forma independiente.
* **Distribución tras follow-wall:** La página complementaria `openaeo.spreadjam.com` restringe el acceso tras un muro de seguimiento social, aunque el repositorio MIT subyacente es público en GitHub.
* **Auditoría puntual frente a monitoreo continuo:** OpenAEO es una skill manual para evaluaciones puntuales. El seguimiento continuo, la programación periódica y las tendencias históricas forman parte de la plataforma de pago de Jam (lanzada el 25 de noviembre de 2026 por `@jia_seed` desde **144 USD/mes**).

## Prueba independiente Sulat en Resend (1 de diciembre de 2026)

El 1 de diciembre de 2026, JP Caparas publicó una prueba independiente (Sulat) ejecutando OpenAEO dentro de **Codex 0.172.0** (impulsado por GPT-6.2 Sol) sobre **Resend**. La prueba muestra tanto dónde destacan las auditorías con skills de agentes como dónde los errores de configuración distorsionan los resultados.

La primera ejecución en Claude corrió sin el flag de búsqueda web activado, lo que limitó su capacidad para verificar respuestas en vivo. Una vez configurado correctamente con la skill, el análisis en Codex se completó en **7 minutos y 47 segundos**, evaluó **49 respuestas de Claude** y detectó **tres hallazgos verificados** en la presencia pública de Resend:

1. **Límite de dominios en el plan gratuito:** Las respuestas de IA afirmaban 1 dominio en el plan Free de Resend, mientras que el sitio en vivo documentaba **3 dominios**.
2. **Límite de tasa de la API:** Las respuestas de IA indicaban 5 solicitudes por segundo, mientras que la documentación en vivo especificaba **10 req/s**.
3. **Canonical roto en una historia de cliente:** Una página de caso de cliente incluía una etiqueta canonical que apuntaba a una URL **404**.

La prueba en Resend confirma que una skill de código abierto puede descubrir discrepancias concretas y corregibles en menos de ocho minutos, siempre que el agente subyacente tenga habilitada la búsqueda web en vivo.

## La ola de skills AEO del 25 de noviembre al 2 de diciembre de 2026

OpenAEO llegó junto con varias skills y herramientas CLI de código abierto orientadas a la visibilidad en IA y AEO:

* **Marmalade (`AlexjComeau/marmalade`, 29 de nov. de 2026 — 78 estrellas):** Se centra en el seguimiento local y recurrente en **6 motores de IA**. Su comando `marmalade audit` funciona sin clave API; para seguimiento continuo con una clave API de Treg, 50 prompts semanales cuestan unos **4.80 USD/mes**, frente a los **144 USD/mes** del plan inicial de Jam.
* **OpenSEO (`every-app/open-seo`, MIT — 29,488 estrellas):** Suite SEO de código abierto más amplia con servidor MCP y skills de visibilidad en IA. Rediseñada con enfoque explícito en AEO el 2 de diciembre de 2026, ejecuta comprobaciones mediante DataForSEO y OpenRouter por **menos de 1 centavo por verificación**.
* **Graphed Marketing Skills (`graphed-inc/marketing-skills`, Cody Schneider, 30 de nov.–1 de dic. de 2026 — 308 estrellas):** Incluye las skills `ai-seo-tool` y `ai-search` conectadas a DataForSEO, Google Search Console (GSC), GA4 y Cloro para equipos que combinan telemetría de búsqueda clásica con respuestas de IA.
* **Suede Open GEO 0.1.1 (`JasonColapietro/open-geo`, 27–29 de nov. de 2026 — 0 estrellas al 2 de dic.):** Ofrece **23 skills bajo licencia MIT** para flujos de optimización en motores generativos, aunque su adopción era incipiente en su primera semana.
* **Experimentos locales más pequeños:** También se compartieron prototipos ligeros como la **demo `/ai-visibility` de Glasser** (40 respuestas en menos de 2 minutos por **0.195 USD**) y el repositorio local **`ai-visibility-skills`** (1 estrella al 2 de dic.).

### Comparativa de skills AEO y de visibilidad en IA (diciembre de 2026)

| Herramienta / Repositorio | Estrellas (2 dic 2026) | Licencia / Modelo | Enfoque principal | Costo y requisito de clave | Limitación destacada |
|---|---|---|---|---|---|
| **OpenAEO** (`wespreadjam/openaeo`) | 754 (79 forks) | MIT (`SKILL.md` + plugin Claude Code) | 20–30 preguntas de compra, mención/cita/rec, verificación en vivo, crawlers | Skill gratuita; plataforma Jam desde 144 USD/mes | Ejecuciones manuales puntuales; follow-wall en `openaeo.spreadjam.com`; exige flag de búsqueda web |
| **Marmalade** (`AlexjComeau/marmalade`) | 78 | CLI/skill de código abierto | Seguimiento local en 6 motores de IA + `marmalade audit` sin clave | ~4.80 USD/mes para 50 prompts semanales (clave API Treg) | Comunidad menor que OpenAEO; el seguimiento requiere clave Treg |
| **OpenSEO** (`every-app/open-seo`) | 29,488 | MIT (suite SEO + MCP + skills) | SEO técnico completo + checks AEO rediseñados el 2 de dic. | <0.01 USD/check vía DataForSEO / OpenRouter | Superficie SEO amplia; requiere claves DataForSEO/OpenRouter |
| **Graphed Marketing Skills** (`graphed-inc/marketing-skills`) | 308 | Skills de agente de código abierto | `ai-seo-tool` y `ai-search` integradas con GSC y GA4 | Costos API de DataForSEO / Cloro + propiedades Google | Dependiente de APIs externas de SEO y analítica |
| **Suede Open GEO 0.1.1** (`JasonColapietro/open-geo`) | 0 | MIT (23 skills) | Skills modulares de prompts GEO y preparación de contenido | Paquete local gratuito | Versión inicial 0.1.1 con validación comunitaria mínima |

## Advertencia metodológica: eGEOagents PR #100 y las puntuaciones compuestas

Mientras nuevas skills buscan cuantificar rápidamente la visibilidad en IA, **eGEOagents PR #100** (fusionado el 27 de noviembre de 2026) dejó una advertencia oportuna contra las métricas compuestas únicas. Los mantenedores **eliminaron la salida única `GEO score: N/100`** tras descubrir que las puntuaciones *subían* artificialmente incluso cuando un error del parser descartaba definiciones clave y enlaces de fuentes en las páginas evaluadas.

Para los equipos de AEO, la lección es directa: una puntuación sintética de 0 a 100 puede ocultar citas rotas, datos estructurados ausentes o definiciones recortadas. Las auditorías útiles deben reportar comprobaciones desagregadas y verificables —como estado HTTP para crawlers, integridad de canonicals, exactitud factual frente a documentación en vivo y conteos separados de menciones frente a citas—, tal como demostró la prueba en Resend.

## Cómo usar la nueva ola de skills con criterio

* [ ] **Verifica primero los flags de búsqueda web y crawler:** Antes de confiar en una auditoría con skill de agente, confirma que tu agente tiene activada la búsqueda web en vivo para no depender solo de pesos de entrenamiento obsoletos.
* [ ] **Separa el diagnóstico puntual del seguimiento continuo:** Usa skills MIT como OpenAEO, `marmalade audit` u OpenSEO para revisiones rápidas previas al lanzamiento; combínalas con ejecuciones programadas de bajo costo o atribución analítica para series semanales.
* [ ] **Audita hechos, no solo menciones de marca:** Contrasta lo que los modelos dicen sobre precios, límites de tasa y planes frente a tu documentación en vivo y corrige bloqueos técnicos como canonicals 404.
* [ ] **Desconfía de puntuaciones GEO 0–100 opacas:** Exige evidencia en bruto (prompts exactos, URLs citadas y hechos extraídos) para que un fallo del parser no infle un puntaje resumen.

## Guías relacionadas

* [Auditoría de Preparación para AEO](/es/docs/audit/)
* [Pagado vs. citado en ChatGPT: anuncios, orgánico y atribución](/es/docs/paid-vs-cited-in-chatgpt/)
* [KPIs de AEO: cómo medir la optimización para motores de agentes](/es/docs/aeo-kpis-measurement/)
* [Código abierto para Agent Engine Optimization (AEO)](/es/docs/open-source/)

---

## FAQ

### ¿Qué es OpenAEO y quién lo creó?

OpenAEO es una skill de auditoría AEO bajo licencia MIT (`wespreadjam/openaeo`) lanzada el 30 de noviembre de 2026 por Jam (`@spreadjam`). Ejecuta 20–30 preguntas de compradores, separa menciones, citas y recomendaciones, contrasta afirmaciones de IA con el sitio en vivo y verifica el acceso de crawlers.

### ¿Cómo rindió OpenAEO en la prueba independiente Sulat?

En la prueba Sulat de JP Caparas del 1 de diciembre de 2026 usando Codex 0.172.0 (GPT-6.2 Sol) sobre Resend, la ejecución asistida por la skill tardó 7 minutos y 47 segundos en 49 respuestas de Claude y detectó tres problemas verificados: límites de dominios del plan Free (3 frente a 1 afirmado), límites de tasa de la API (10 req/s frente a 5 afirmados) y un canonical de historia de cliente apuntando a un 404.

### ¿Cómo se comparan Marmalade, OpenSEO y Graphed con la plataforma de pago de Jam?

La plataforma de pago de Jam parte de 144 USD/mes para seguimiento continuo, mientras que Marmalade (`AlexjComeau/marmalade`) estima ~4.80 USD/mes para 50 prompts semanales en 6 motores mediante clave API de Treg (además de `marmalade audit` sin clave). OpenSEO (`every-app/open-seo`) cuesta menos de 1 centavo por verificación vía DataForSEO/OpenRouter, y Graphed (`graphed-inc/marketing-skills`) conecta comprobaciones de búsqueda en IA con GSC y GA4.

### ¿Por qué eGEOagents PR #100 eliminó su puntuación GEO de 0 a 100?

En el PR #100 del 27 de noviembre de 2026, eGEOagents eliminó su `GEO score: N/100` único porque un error del parser hacía que las puntuaciones subieran mientras se descartaban definiciones clave y enlaces a fuentes, demostrando por qué las comprobaciones desagregadas y verificables son más seguras que las puntuaciones compuestas.

## Referencias principales

* Jam en GitHub: [wespreadjam/openaeo](https://github.com/wespreadjam/openaeo) (30 de noviembre de 2026)
* Alex Comeau en GitHub: [AlexjComeau/marmalade](https://github.com/AlexjComeau/marmalade) (29 de noviembre de 2026)
* Every en GitHub: [every-app/open-seo](https://github.com/every-app/open-seo) (rediseño AEO del 2 de diciembre de 2026)
* Graphed en GitHub: [graphed-inc/marketing-skills](https://github.com/graphed-inc/marketing-skills) (30 de noviembre–1 de diciembre de 2026)
* Jason Colapietro en GitHub: [JasonColapietro/open-geo](https://github.com/JasonColapietro/open-geo) (27–29 de noviembre de 2026)
