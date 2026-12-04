---
title: "Nash-GEO: hallazgos de teoría de juegos sobre quién recibe citas en la búsqueda generativa"
metaTitle: "Nash-GEO (arXiv:2612.00972): quién es citado en IA"
date: 2026-12-03
weight: 262
category: "Research"
description: "Resumen de Nash-GEO (arXiv:2612.00972) de Zhang, Wang y Li: por qué el material de respaldo supera a la edición estética en las citas de búsqueda generativa."
metaDescription: "Resultados de Nash-GEO (arXiv:2612.00972): el material de respaldo supera la edición de presentación en un 7,0 % y reduce la ventaja de manipulación del 4,99 % al 0,51 %."
summary: "Resultados de teoría de juegos de Nash-GEO (arXiv:2612.00972, 1 dic 2026): redistribución de exposición bajo cupos fijos y brecha cuantitativa entre evidencia y manipulación."
keywords:
  - Nash-GEO
  - arXiv 2612.00972
  - investigación Generative Engine Optimization
  - teoría de juegos citas IA
  - quién es citado GEO
---

# Nash-GEO: hallazgos de teoría de juegos sobre quién recibe citas en la búsqueda generativa

En el artículo [Who Gets Cited? A Game-Theoretic Approach to Generative Engine Optimization (arXiv:2612.00972)](https://arxiv.org/abs/2612.00972), presentado el 1 de diciembre de 2026, los autores Luyang Zhang, Jialu Wang y Beibei Li modelan la optimización para motores generativos (GEO) como un juego estratégico entre editores y plataformas de búsqueda generativa.

## Por qué fallan las defensas estáticas contra GEO

La búsqueda generativa incentiva a los editores a optimizar sus páginas para ganar visibilidad en citas. Sin embargo, una fuente puede ganar visibilidad añadiendo material de respaldo verificable o simplemente modificando su presentación superficial. Como señalan Zhang, Wang y Li en su resumen, **las defensas estáticas frente a GEO pueden ser explotadas** por los editores en cuanto se conoce la política fija.

## Cómo funciona Nash-GEO

Los autores proponen **Nash-GEO**, un enfoque de teoría de juegos en el que la plataforma busca iterativamente qué ediciones otorgan mayor exposición de citas bajo su política actual y usa esas respuestas para refinar la política.

Dos conclusiones teóricas del resumen tienen implicaciones directas para [Generative Engine Optimization](/es/docs/generative-engine-optimization/) y la [estrategia de citación en IA](/es/docs/ai-citation-strategy/):

1. **Neutralización de cambios puramente formales:** Si la plataforma elimina las ediciones de presentación antes de generar la respuesta, editar solo la forma no ofrece **ninguna ventaja de citación** en ningún motor; si editar conlleva algún coste, ningún editor se beneficia de manipular solo la presentación con independencia de lo que hagan los demás.
2. **Exposición de suma cero al llenarse los huecos:** Una vez ocupadas las posiciones de cita, GEO **redistribuye la exposición existente en lugar de crear nueva exposición**, incluso aunque todos los editores optimicen.

## Resultados reportados en el paper: evidencia frente a manipulación

Entre los motores generativos evaluados en [arXiv:2612.00972](https://arxiv.org/abs/2612.00972), el resumen recoge los siguientes valores (*resultados del paper*):

| Comparación en arXiv:2612.00972 (resultados del paper) | Resultado medido | Lectura para AEO y GEO |
|---|---|---|
| Material de respaldo frente a solo edición de presentación | El material de respaldo supera a la edición de presentación por sí sola en un **7,0 %**, con ventaja en todos los motores probados | Invertir en datos primarios, pruebas y referencias verificables supera a los trucos visuales |
| Ventaja de la manipulación frente al material de respaldo (2 estrategias generadas por búsqueda) | Cae del **4,99 % al 0,51 %** bajo la política Nash-GEO | Las políticas adaptativas reducen drásticamente las tácticas estrechas de manipulación |
| Ventaja de la manipulación al probar estrategias adicionales | Cae del **4,99 % al 2,32 %** bajo la política Nash-GEO | Pruebas más amplias confirman una reducción clara, aunque sigue requiriendo vigilancia |

## Qué implica para la estrategia AEO y GEO

Para equipos editoriales y de documentación técnica, estos resultados coinciden con la capa de lectura de [Agent Engine Optimization](/es/docs/what-is-aeo/):

- Prioriza **material de respaldo verificable** —mediciones propias, metodologías transparentes, tablas fechadas y enlaces directos a fuentes primarias— frente a trucos de formato.
- Asume que las plataformas serán cada vez menos sensibles a cambios cosméticos al repartir cupos limitados de citación.
- Complementa esta base con [Cómo hacerse oír en la conversación de búsqueda con IA](/es/docs/ai-search-conversation/) y [Modo IA de Google en Search Console](/es/docs/google-ai-mode-search-console-reporting/).

## Preguntas frecuentes

### ¿Qué es Nash-GEO?

Nash-GEO es un método de diseño de políticas basado en teoría de juegos presentado en [arXiv:2612.00972](https://arxiv.org/abs/2612.00972) (1 de diciembre de 2026) por Luyang Zhang, Jialu Wang y Beibei Li para premiar el material de respaldo útil frente a la manipulación de presentación en citas de búsqueda generativa.

### ¿Cuánto supera el material de respaldo a la edición de presentación en el estudio?

Según los resultados del estudio recogidos en su resumen, añadir material de respaldo supera a la edición de presentación por sí sola en un **7,0 %**, y la política propuesta reduce la ventaja de la manipulación del **4,99 % al 0,51 %** con dos estrategias generadas por búsqueda y al **2,32 %** al probar estrategias adicionales.
