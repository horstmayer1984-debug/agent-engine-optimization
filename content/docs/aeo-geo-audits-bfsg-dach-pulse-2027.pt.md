---
title: "Auditorias GEO, diretórios B2B locais e notificações BFSG: pulso semanal (26 dez 2026 – 2 jan 2027)"
metaTitle: "Auditorias GEO, diretórios B2B e BFSG (janeiro 2027)"
date: 2027-01-02
weight: 270
category: "Research"
description: "Cinco discussões relevantes no X e na web no fim de dezembro de 2026 sobre auditorias GEO, ceticismo com llms.txt, diretórios B2B locais, notificações BFSG no DACH e a divisão do termo AEO."
metaDescription: "Resumo semanal AEO/GEO (26 dez 2026 – 2 jan 2027): fadiga de llms.txt, quedas de citações no ChatGPT, dados BFSG, diretórios locais e Read Layer vs Execution Layer."
summary: "Briefing objetivo da última semana de 2026 no X e na web: por que auditorias de 5.000 dólares sofrem críticas, por que a medição repetível importa, o que os dados BFSG mostram e como separar Read Layer de Execution Layer."
keywords:
  - auditoria GEO 2027
  - Agent Engine Optimization
  - llms.txt
  - notificações BFSG DACH
  - diretórios B2B locais IA
  - citações ChatGPT Shopping
  - Read Layer vs Execution Layer
---

# Auditorias GEO, diretórios B2B locais e notificações BFSG: pulso semanal (26 dez 2026 – 2 jan 2027)

*Avaliação técnica de fontes públicas de 26 de dezembro de 2026 a 2 de janeiro de 2027. Não constitui aconselhamento jurídico.*

Entre o fim de dezembro de 2026 e os primeiros dias de 2027, o debate público no X e em publicações técnicas apontou para uma direção clara: **checklists genéricos perdem credibilidade e evidências verificáveis ganham valor**. Em auditorias GEO, portais B2B locais ou acessibilidade no DACH, o mercado prefere achados reproduzíveis a semáforos vagos.

| Data | Tema | Sinal principal | Risco ou oportunidade |
| --- | --- | --- | --- |
| 28–29 dez | Auditorias GEO e `llms.txt` | Crítica a auditorias de US$ 5.000; Google Search/AIO ignoram `llms.txt` | **Risco:** Status verde preso a `/llms.txt` parece teatro de checklist |
| 27–28 dez | Repetibilidade e grounding | Prompts sem marca, Presence/Accuracy/Citability, quedas após bloqueios | **Oportunidade:** Share of Voice, checagem de fontes e domínios citados |
| 16–31 dez | Notificações BFSG (DACH) | Ainda sem decisão judicial alemã; foco em falhas concretas | **Risco:** Chamar um percentual de «compatível com BFSG» é frágil |
| 28 dez | Citações de terceiros | LinkedIn `/company/` cai nos AI Overviews; diretórios de nicho dominam | **Oportunidade:** Classificar domínios citados e revisar `sameAs`/NAP |
| 30 dez | Comércio agêntico e AEO | Pedido por auditoria com 5 prompts de compra; divisão no termo AEO | **Risco:** Misturar Read Layer e Execution Layer reduz confiança |

## 1. Fadiga de checklists com `llms.txt` e auditorias de US$ 5.000

Em 28 de dezembro, [@ChadSE0](https://teapaw.org/ChadSE0) classificou auditorias de «visibilidade em IA» de US$ 5.000 como teatro de checklist e sugeriu deixar de lado `llms.txt` e PageSpeed 100. Em vez disso, recomendou observar dados generativos no GSC, grounding do Bing Copilot e **quais diretórios de nicho os modelos realmente citam**. Em 29 de dezembro, Seg/Resoneo reforçou o argumento: foram identificados 957 arquivos `llms.txt` apenas em sites do Google, mas Google Search e AI Overviews os ignoram.

- **Risco para verificadores automáticos:** Checks de descoberta (como `geo_discovery_files`) parecem checklist superficial sempre que o sinal verde depende de [`/llms.txt`](/pt/docs/llms-txt-vs-robots-txt/).
- **Ajuste prático:** Reportar `llms.txt` como higiene opcional para agentes específicos, nunca como critério principal de visibilidade.

## 2. Medição GEO repetível supera PDFs estáticos

Em 27 de dezembro, [Flinty](https://www.flinty.ai/resources/geo-audit) atualizou sua metodologia GEO em três pilares: perguntas sem marca, medições repetidas e separação clara entre **Presence, Accuracy e Citability**.

No X, [@spreadjam](https://xitter.gq/spreadjam) (28 de dezembro) destacou a queda de citações da Amazon no ChatGPT Shopping de **61,7% para 2,6%** após bloqueios de rastreadores, deixando **menções sem URL de produto**. No mesmo dia, [Chris Tweten](https://www.dailyseobrief.com/social) recomendou validar preços e limites exibidos pelo ChatGPT contra as fontes oficiais.

- **Oportunidade para verificadores automáticos:** O monitoramento por prompts (Share of Voice, alucinações com confiança >= 85 e principais domínios citados) diferencia monitoramento contínuo de PDFs pontuais.

## 3. Notificações BFSG no DACH: defeitos datados em vez de semáforos

Em 31 de dezembro, [BFSG-Radar](https://bfsgradar.de/ratgeber/bfsg-abmahnung-was-tun) registrou que ainda **não há decisão judicial alemã** sobre notificações BFSG. Permanecem duas ondas conhecidas (~€600 e €2.706,18 com laudo K3). Na amostra de 60 lojas, os problemas técnicos mais comuns foram:

- **Falhas de contraste:** 52%
- **Links vazios ou sem nome:** 40%
- **Texto alternativo ausente:** 28%
- **Declaração de acessibilidade ausente:** 21–25%

O resumo anual de [Casoon](https://insights.casoon.de/artikel/bfsg-abmahnungen-marktueberwachung-stand-2026/) (16 de dezembro) aponta cerca de 500 solicitações da autoridade de fiscalização (MLBF), **sem onda em massa comprovada**.

- **Risco para verificadores automáticos:** Apresentar um score percentual como «seguro perante o BFSG» gera exposição. O mercado compra **falhas datadas e reproduzíveis**, não notas abstratas.

## 4. Portais de terceiros e diretórios locais dominam citações de IA

Em 28 de dezembro, [Glenn Gabe](https://www.dailyseobrief.com/social) relatou que páginas `/company/` do LinkedIn saíram dos AI Overviews do Google após core updates. Somado à observação de @ChadSE0, fica claro que sistemas de IA costumam citar **portais externos e diretórios B2B locais** em vez do site da própria empresa.

- **Oportunidade para verificadores automáticos:** Separar os domínios citados por tipo (**domínio próprio / Google / LinkedIn / diretório local**) e cruzar `sameAs` e consistência NAP com essas fontes.

## 5. Comércio agêntico e a divisão de nomes no AEO

Em 30 de dezembro, [Seijin Jung](https://www.dailyseobrief.com/social) propôs para 2027 uma auditoria de **comércio agêntico** com cinco prompts de compra sem marca. Isso evidencia a divisão conceitual: a HubSpot (17 de dezembro) usa «AEO» para visibilidade em motores de resposta, enquanto [Agent Engine Optimization](/pt/docs/what-is-aeo/) foca na [camada de execução](/pt/docs/execution-layer/) (APIs, MCP, checkout).

- **Risco para verificadores automáticos:** Vender uma «auditoria AEO» sem separar **Read Layer** (rastreadores, SSR, schema) de **Execution Layer** (APIs, MCP, checkout) atrai a mesma crítica das checklists de US$ 5.000. Checks determinísticos de rastreadores (`geo_crawler_access`) sustentam uma Read Layer sólida; não afirme MCP ou checkout sem teste real.

## Prioridades práticas para equipes técnicas de auditoria

1. **Desvincular `llms.txt` da nota geral:** Registrar como metadado informativo, não como fator de ranking.
2. **Acompanhar séries de prompts sem marca:** Separar Presence, Accuracy e Citability clicável.
3. **Entregar evidências datadas de acessibilidade:** Exportar seletores DOM, valores de contraste, alts ausentes e status da declaração com aviso legal claro.
4. **Segmentar domínios citados por tipo:** Comparar domínio próprio com Google, LinkedIn e diretórios locais, sinalizando quebras de `sameAs`/NAP.
5. **Rotular as camadas com honestidade:** Separar explicitamente auditorias de Read Layer ([Auditoria de prontidão AEO](/pt/docs/audit/)) de integrações de Execution Layer.

## Perguntas frequentes

### `llms.txt` melhora a visibilidade nos Google AI Overviews?

As observações atuais não mostram evidência de que Google Search ou AI Overviews usem `llms.txt` como fator de ranking ou citação. Use-o como índice auxiliar para agentes específicos.

### Existe uma onda em massa de notificações BFSG na Alemanha?

Até 31 de dezembro de 2026 não há decisão judicial alemã nem onda em massa documentada. A fiscalização (~500 pedidos da MLBF) e os scanners destacam defeitos concretos como contraste, links vazios, falta de alt text e declaração ausente.

### Como definir uma auditoria AEO em 2027?

Separe claramente a **Read Layer** (permissões de rastreadores, HTML SSR, schema e monitoramento de citações) da **Execution Layer** (APIs tipadas, ferramentas WebMCP/MCP e checkout agêntico).

## Conclusão

A última semana de 2026 deixou um recado claro: auditorias automatizadas conquistam confiança quando medem o que modelos e órgãos fiscalizadores realmente analisam: **acesso verificado de rastreadores, repetibilidade de citações sem marca, alinhamento com diretórios externos e evidências datadas de falhas**.
