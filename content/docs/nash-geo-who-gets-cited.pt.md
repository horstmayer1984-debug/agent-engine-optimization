---
title: "Nash-GEO: achados da teoria dos jogos sobre quem é citado na busca generativa"
metaTitle: "Nash-GEO (arXiv:2612.00972): quem é citado na busca com IA"
date: 2026-12-03
weight: 262
category: "Research"
description: "Resumo de Nash-GEO (arXiv:2612.00972), de Zhang, Wang e Li: por que material comprobatório supera a edição de apresentação nas citações de busca generativa."
metaDescription: "Nash-GEO (arXiv:2612.00972): material de apoio supera edição de apresentação em 7,0% e reduz vantagem de manipulação de 4,99% para 0,51%."
summary: "Resultados de teoria dos jogos de Nash-GEO (arXiv:2612.00972, 1º dez 2026): redistribuição de exposição sob vagas fixas e diferença quantitativa entre evidências e manipulação."
keywords:
  - Nash-GEO
  - arXiv 2612.00972
  - pesquisa Generative Engine Optimization
  - teoria dos jogos citações IA
  - quem é citado GEO
---

# Nash-GEO: achados da teoria dos jogos sobre quem é citado na busca generativa

No artigo [Who Gets Cited? A Game-Theoretic Approach to Generative Engine Optimization (arXiv:2612.00972)](https://arxiv.org/abs/2612.00972), submetido em 1º de dezembro de 2026, Luyang Zhang, Jialu Wang e Beibei Li modelam a otimização para motores generativos (GEO) como um jogo estratégico entre publicadores e plataformas de busca generativa.

## Por que defesas estáticas contra GEO falham

A busca generativa incentiva publicadores a otimizar fontes para ganhar visibilidade em citações. Contudo, uma página pode ganhar visibilidade tanto melhorando o conteúdo com material de apoio quanto alterando apenas sua apresentação superficial. Como observam Zhang, Wang e Li no resumo, **defesas estáticas contra GEO podem ser exploradas (arbitragem)** assim que a política fixa se torna conhecida.

## Como funciona o Nash-GEO

Os autores apresentam o **Nash-GEO**, uma abordagem baseada em teoria dos jogos na qual a plataforma busca edições que ganham exposição de citação sob sua política atual e usa essas respostas para refinar continuamente a própria política.

Dois resultados teóricos do resumo trazem lições diretas para [Generative Engine Optimization](/pt/docs/generative-engine-optimization/) e a [estratégia de citação em IA](/pt/docs/ai-citation-strategy/):

1. **Normalização de apresentação anula ganhos cosméticos:** Se a plataforma remove edições puramente de apresentação antes de gerar a resposta, editar apenas a forma não traz **nenhuma vantagem de citação** em nenhum motor; se a edição tiver qualquer custo, nenhum publicador lucra manipulando apenas a apresentação, independentemente das ações dos demais.
2. **Soma zero quando as posições estão cheias:** Uma vez preenchidas as vagas de citação, a GEO apenas **redistribui exposição em vez de criá-la** — mesmo que todos os publicadores otimizem.

## Resultados do estudo: material comprobatório vs. manipulação

Entre os motores generativos avaliados em [arXiv:2612.00972](https://arxiv.org/abs/2612.00972), o resumo reporta os seguintes valores (*resultados do paper*):

| Comparação em arXiv:2612.00972 (resultados do paper) | Resultado medido | Significado para AEO e GEO |
|---|---|---|
| Material comprobatório vs. apenas edição de apresentação | Material de apoio supera a edição de apresentação isolada em **7,0%**, com vantagem em todos os motores testados | Investir em dados primários, testes e fontes verificáveis supera truques visuais |
| Vantagem da manipulação sobre material de apoio (2 estratégias geradas por busca) | Cai de **4,99% para 0,51%** sob a política Nash-GEO | Políticas adaptativas neutralizam em grande parte táticas pontuais de manipulação |
| Vantagem da manipulação ao testar estratégias adicionais | Cai de **4,99% para 2,32%** sob a política Nash-GEO | Testes mais amplos confirmam redução expressiva da vantagem manipulativa |

## O que isso significa para a estratégia de AEO e GEO

Para equipes editoriais e de documentação técnica, os achados reforçam a camada de leitura da [Agent Engine Optimization](/pt/docs/what-is-aeo/):

- Priorize **material comprobatório verificável** — medições próprias, metodologias claras, tabelas datadas e links diretos para fontes primárias — em vez de truques de formatação.
- Espere que os motores generativos fiquem cada vez menos sensíveis a mudanças cosméticas na disputa por vagas limitadas de citação.
- Combine qualidade de citação com o acompanhamento em [Como ser ouvido na conversa da busca com IA](/pt/docs/ai-search-conversation/) e [Modo Google AI no Search Console](/pt/docs/google-ai-mode-search-console-reporting/).

## Perguntas frequentes

### O que é Nash-GEO?

Nash-GEO é um método baseado em teoria dos jogos apresentado em [arXiv:2612.00972](https://arxiv.org/abs/2612.00972) (1º de dezembro de 2026) por Luyang Zhang, Jialu Wang e Beibei Li para formular políticas de plataforma que recompensam material comprobatório útil em vez de manipulação de apresentação.

### Quanto o material comprobatório supera a edição de apresentação no artigo?

Segundo os resultados relatados no resumo do artigo, adicionar material comprobatório supera a edição de apresentação isolada em **7,0%**, enquanto a política proposta reduz a vantagem da manipulação de **4,99% para 0,51%** para duas estratégias geradas por busca e para **2,32%** quando outras estratégias são testadas.
