---
title: "Auditorías GEO, directorios B2B locales y avisos BFSG: pulso semanal (26 dic 2026 – 2 ene 2027)"
metaTitle: "Auditorías GEO, directorios B2B y BFSG (enero 2027)"
date: 2027-01-02
weight: 270
category: "Research"
description: "Cinco debates clave en X y la web de finales de diciembre de 2026 sobre auditorías GEO, escepticismo ante llms.txt, directorios B2B locales, avisos BFSG en DACH y la división del término AEO."
metaDescription: "Resumen semanal AEO/GEO (26 dic 2026 – 2 ene 2027): fatiga de llms.txt, caídas de citas en ChatGPT, datos BFSG, directorios locales y Read Layer vs Execution Layer."
summary: "Informe compacto sobre la última semana de 2026 en X y la web: por qué se critican las auditorías de 5.000 dólares, por qué importa la medición repetible, qué muestran los datos BFSG en DACH y cómo separar Read Layer y Execution Layer."
keywords:
  - auditoría GEO 2027
  - Agent Engine Optimization
  - llms.txt
  - avisos BFSG DACH
  - directorios B2B locales IA
  - citas ChatGPT Shopping
  - Read Layer vs Execution Layer
---

# Auditorías GEO, directorios B2B locales y avisos BFSG: pulso semanal (26 dic 2026 – 2 ene 2027)

*Evaluación técnica de fuentes públicas del 26 de diciembre de 2026 al 2 de enero de 2027. No constituye asesoramiento legal.*

Entre finales de diciembre de 2026 y los primeros días de 2027, el debate público en X y en medios especializados se concentró en una idea clara: **las listas de verificación genéricas pierden credibilidad y la evidencia verificable gana valor**. Tanto en auditorías GEO como en portales B2B locales o accesibilidad en DACH, los compradores rechazan semáforos vagos y exigen hallazgos reproducibles.

| Fecha | Tema | Señal clave | Riesgo u oportunidad |
| --- | --- | --- | --- |
| 28–29 dic | Auditorías GEO y `llms.txt` | Crítica a auditorías de 5.000 USD; Google Search/AIO ignoran `llms.txt` | **Riesgo:** Un estado verde ligado a `/llms.txt` parece teatro de checklist |
| 27–28 dic | Repetibilidad y grounding | Prompts sin marca, Presence/Accuracy/Citability, caídas tras bloqueos | **Oportunidad:** Share of Voice, verificación de fuentes y dominios citados |
| 16–31 dic | Avisos BFSG (DACH) | Sigue sin haber sentencia alemana; foco en defectos concretos | **Riesgo:** Presentar un porcentaje como «cumple BFSG» es vulnerable |
| 28 dic | Citas de terceros | LinkedIn `/company/` cae en AI Overviews; dominan directorios de nicho | **Oportunidad:** Clasificar dominios citados y auditar `sameAs`/NAP |
| 30 dic | Comercio agéntico y AEO | Demanda de auditoría con 5 prompts de compra; división en AEO | **Riesgo:** Mezclar Read Layer y Execution Layer resta confianza |

## 1. Fatiga de listas de control con `llms.txt` y auditorías de 5.000 USD

El 28 de diciembre, [@ChadSE0](https://teapaw.org/ChadSE0) calificó las auditorías de «visibilidad en IA» de 5.000 dólares como teatro de checklist y recomendó dejar de priorizar `llms.txt` y el 100 en PageSpeed. En su lugar, pidió revisar la visibilidad generativa en GSC, el grounding de Bing Copilot y **qué directorios de nicho citan realmente los modelos**. El 29 de diciembre, Seg/Resoneo reforzó el punto: detectaron 957 archivos `llms.txt` solo en sitios de Google, mientras Google Search y AI Overviews los ignoran.

- **Riesgo para verificadores automáticos:** Un check de archivos de descubrimiento (como `geo_discovery_files`) parece esa misma checklist si el estado verde depende de [`/llms.txt`](/es/docs/llms-txt-vs-robots-txt/).
- **Ajuste práctico:** Mostrar `llms.txt` como higiene opcional para ciertos agentes, nunca como puerta principal de visibilidad.

## 2. La medición GEO repetible supera a los PDF estáticos

El 27 de diciembre, [Flinty](https://www.flinty.ai/resources/geo-audit) actualizó su metodología GEO en torno a tres principios: preguntas de clientes sin marca, mediciones repetidas y separación estricta entre **Presence, Accuracy y Citability**.

En X, [@spreadjam](https://xitter.gq/spreadjam) (28 de diciembre) señaló una caída drástica en ChatGPT Shopping: las citas de Amazon bajaron del **61,7 % al 2,6 %** tras bloqueos de rastreadores, dejando **menciones sin URL de producto**. El mismo día, [Chris Tweten](https://www.dailyseobrief.com/social) instó a verificar precios y límites reportados por ChatGPT frente a las fuentes reales.

- **Oportunidad para verificadores automáticos:** El monitoreo por prompts (Share of Voice, alucinaciones con confianza >= 85 y dominios más citados) diferencia una monitorización real de un PDF puntual de agencia.

## 3. Avisos BFSG en DACH: defectos fechados frente a semáforos

El 31 de diciembre, [BFSG-Radar](https://bfsgradar.de/ratgeber/bfsg-abmahnung-was-tun) confirmó que sigue sin existir **ninguna sentencia alemana** sobre avisos BFSG. Se conocen dos oleadas (~600 € y 2.706,18 € con informe K3). En su muestra de 60 tiendas, los fallos técnicos más frecuentes fueron:

- **Problemas de contraste:** 52 %
- **Enlaces vacíos o sin nombre:** 40 %
- **Falta de texto alternativo:** 28 %
- **Falta de declaración de accesibilidad:** 21–25 %

El balance anual de [Casoon](https://insights.casoon.de/artikel/bfsg-abmahnungen-marktueberwachung-stand-2026/) (16 de diciembre) recoge unas 500 solicitudes de la autoridad de vigilancia (MLBF), **sin una oleada masiva documentada**.

- **Riesgo para verificadores automáticos:** Etiquetar un porcentaje como «seguro ante BFSG» expone al proveedor. El mercado compra **ubicaciones de defectos fechadas y reproducibles**, no puntuaciones abstractas.

## 4. Portales de terceros y directorios locales dominan las citas de IA

El 28 de diciembre, [Glenn Gabe](https://www.dailyseobrief.com/social) informó que las páginas `/company/` de LinkedIn salieron de Google AI Overviews tras las recientes actualizaciones principales. Junto con la observación de @ChadSE0, el patrón es claro: la IA cita a menudo **portales externos y directorios B2B locales** en lugar de la web propia.

- **Oportunidad para verificadores automáticos:** Separar los dominios citados por tipo (**dominio propio / Google / LinkedIn / directorio local**) y contrastar `sameAs` y la coherencia NAP frente a esas fuentes.

## 5. Comercio agéntico y la división de nombres en AEO

El 30 de diciembre, [Seijin Jung](https://www.dailyseobrief.com/social) pidió para 2027 una auditoría de **comercio agéntico** con cinco prompts de compra sin marca. Esto choca con la ambigüedad actual: HubSpot (17 de diciembre) usa «AEO» para visibilidad en motores de respuesta, mientras que [Agent Engine Optimization](/es/docs/what-is-aeo/) se centra en la [capa de ejecución](/es/docs/execution-layer/) (API, MCP, checkout).

- **Riesgo para verificadores automáticos:** Vender una «auditoría AEO» sin separar la **Read Layer** (rastreadores, SSR, schema) de la **Execution Layer** (API, MCP, checkout) atrae la misma crítica que las checklists de 5.000 USD. Los checks deterministas de rastreadores (`geo_crawler_access`) sostienen una Read Layer sólida; no conviene prometer MCP ni checkout sin probarlos.

## Prioridades prácticas para equipos técnicos de auditoría

1. **Desacoplar `llms.txt` de la nota global:** Tratarlo como metadato informativo, no como factor de ranking.
2. **Medir series de prompts sin marca:** Separar Presence, Accuracy y Citability con enlace.
3. **Entregar evidencias fechadas de accesibilidad:** Exportar selectores DOM, contraste, textos alternativos faltantes y estado de la declaración con aviso claro de que no es asesoramiento legal.
4. **Segmentar dominios citados por tipo:** Comparar dominio propio frente a Google, LinkedIn y directorios locales, marcando discrepancias `sameAs`/NAP.
5. **Nombrar con precisión las capas:** Mantener separadas las auditorías de Read Layer ([Auditoría de preparación AEO](/es/docs/audit/)) de las integraciones de Execution Layer.

## Preguntas frecuentes

### ¿Mejora `llms.txt` la visibilidad en Google AI Overviews?

Las observaciones actuales no muestran evidencia de que Google Search o AI Overviews utilicen `llms.txt` como señal de ranking o citación. Trátalo como un índice auxiliar para agentes concretos.

### ¿Existe una oleada masiva de avisos BFSG en Alemania?

Al 31 de diciembre de 2026 no hay sentencia alemana ni oleada masiva documentada. La actividad de vigilancia (~500 requerimientos de la MLBF) y los escaneos destacan defectos concretos como contraste, enlaces vacíos, textos alternativos y declaraciones ausentes.

### ¿Cómo definir una auditoría AEO en 2027?

Diferencia claramente la **Read Layer** (permisos de rastreadores, HTML SSR, schema y monitoreo de citas) de la **Execution Layer** (API tipadas, herramientas WebMCP/MCP y checkout agéntico).

## Conclusión

La última semana de 2026 deja una señal clara: las auditorías automatizadas ganan confianza cuando miden lo que modelos y supervisores realmente inspeccionan: **acceso verificado de rastreadores, repetibilidad de citas sin marca, coherencia con directorios de terceros y evidencia fechada de defectos**.
