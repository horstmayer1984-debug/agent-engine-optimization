---
title: "OpenAEO e a onda de skills de agentes AEO de dezembro de 2026"
metaTitle: "OpenAEO e a onda de skills AEO de dezembro de 2026"
date: 2026-12-02
lastmod: 2026-12-02
weight: 216
category: "Analysis"
description: "Análise equilibrada do OpenAEO da Jam, do teste independente Sulat no Resend, Marmalade, OpenSEO, Graphed, Suede Open GEO e do alerta de pontuação do eGEOagents."
metaDescription: "OpenAEO da Jam, teste Sulat no Resend, Marmalade, OpenSEO, Graphed e Suede Open GEO: o que a onda de skills AEO de dezembro de 2026 realmente entrega."
summary: "Uma análise baseada em evidências do OpenAEO (wespreadjam/openaeo) e da onda de skills open-source de AEO e visibilidade em IA do fim de novembro ao início de dezembro de 2026, incluindo testes independentes, comparativos de custo e armadilhas de pontuação."
keywords:
  - OpenAEO
  - AEO agent skills
  - wespreadjam openaeo
  - AI visibility skills
  - Marmalade AEO
  - OpenSEO MCP
  - eGEOagents GEO score
  - ferramentas Agent Engine Optimization
---

# OpenAEO e a onda de skills de agentes AEO de dezembro de 2026

Entre 25 de novembro e 2 de dezembro de 2026, uma onda de skills open-source para Agent Engine Optimization (AEO) e visibilidade em IA chegou ao GitHub, liderada pelo **OpenAEO** da Jam (`wespreadjam/openaeo`), sob licença MIT. Em vez de restringir testes de prompts a painéis SaaS acima de US$ 100/mês, essas skills rodam dentro de agentes de código como Claude Code e OpenAI Codex — embora testes independentes e relatos iniciais de bugs mostrem limites claros em configuração de busca web, rastreamento recorrente e pontuações compostas.

## OpenAEO da Jam: capacidades e limites declarados

Em 30 de novembro de 2026, a Jam (`@spreadjam`) lançou o [OpenAEO no GitHub](https://github.com/wespreadjam/openaeo) sob a licença MIT. Até 2 de dezembro de 2026, o repositório havia alcançado **754 estrelas** e **79 forks**. Ele empacota um fluxo de auditoria AEO tanto como plugin do Claude Code quanto como arquivo `SKILL.md` portátil para outros agentes de código.

Na prática, o OpenAEO executa uma verificação estruturada em quatro partes:

* **Prompts de intenção de compra:** Gera e avalia de 20 a 30 perguntas realistas de compradores em vez de consultas genéricas de marca.
* **Divisão em três níveis de visibilidade:** Separa **menções**, **citações** (fontes com link) e **recomendações** explícitas.
* **Verificação de fatos contra o site ao vivo:** Confronta alegações dos modelos de IA com o site ativo da marca para identificar preços desatualizados, limites de planos ou canonicals quebrados.
* **Verificação de acesso de crawlers:** Checa se bots de IA conseguem buscar páginas essenciais.

Ao mesmo tempo, equipes que avaliam o OpenAEO devem separar o comportamento verificável do repositório do posicionamento comercial:

* **Escala declarada pelo fornecedor:** A Jam cita **29.025 respostas de IA em 40 auditorias** como dados de benchmark informados pelo fornecedor; esses números agregados não foram auditados de forma independente.
* **Distribuição com follow-wall:** A página complementar `openaeo.spreadjam.com` exige seguir uma conta social para liberar o acesso, embora o repositório MIT subjacente seja público no GitHub.
* **Auditoria pontual vs. monitoramento contínuo:** O OpenAEO é uma skill manual para análises pontuais. Rastreamento contínuo, agendamento e séries históricas permanecem na plataforma paga da Jam (lançada em 25 de novembro de 2026 por `@jia_seed` com plano inicial de **US$ 144/mês**).

## Teste independente Sulat no Resend (1º de dezembro de 2026)

Em 1º de dezembro de 2026, JP Caparas publicou um teste independente (Sulat) executando o OpenAEO no **Codex 0.172.0** (com GPT-6.2 Sol) contra o **Resend**. O teste evidencia tanto onde auditorias via skill de agente se destacam quanto como erros de configuração distorcem resultados.

A primeira execução no Claude rodou sem a flag de busca web ativada, limitando sua capacidade de verificar respostas ao vivo. Após a configuração correta com a skill, a execução no Codex levou **7 minutos e 47 segundos**, avaliou **49 respostas do Claude** e revelou **três achados verificados** na presença pública do Resend:

1. **Limite de domínios no plano gratuito:** As respostas de IA afirmavam 1 domínio no plano Free do Resend, enquanto o site ao vivo documentava **3 domínios**.
2. **Limite de taxa da API:** As respostas de IA citavam 5 requisições por segundo, enquanto a documentação ao vivo especificava **10 req/s**.
3. **Canonical quebrado em história de cliente:** Uma página de caso de cliente trazia uma tag canonical apontando para uma URL **404**.

O teste no Resend confirma que uma skill open-source pode revelar discrepâncias concretas e corrigíveis em menos de oito minutos — desde que o agente subjacente tenha busca web ao vivo habilitada.

## A onda de skills AEO de 25 de novembro a 2 de dezembro de 2026

O OpenAEO chegou junto com várias skills e ferramentas CLI open-source voltadas para visibilidade em IA e AEO:

* **Marmalade (`AlexjComeau/marmalade`, 29 de nov. de 2026 — 78 estrelas):** Foca em rastreamento local e recorrente em **6 motores de IA**. Seu comando `marmalade audit` funciona sem chave de API; para rastreamento contínuo via chave de API Treg, 50 prompts semanais custam cerca de **US$ 4,80/mês**, contra **US$ 144/mês** do plano inicial da Jam.
* **OpenSEO (`every-app/open-seo`, MIT — 29.488 estrelas):** Suíte SEO open-source mais ampla com servidor MCP e skills de visibilidade em IA. Redesenhada com foco explícito em AEO em 2 de dezembro de 2026, executa checagens via DataForSEO e OpenRouter por **menos de 1 centavo por verificação**.
* **Graphed Marketing Skills (`graphed-inc/marketing-skills`, Cody Schneider, 30 de nov.–1º de dez. de 2026 — 308 estrelas):** Reúne as skills `ai-seo-tool` e `ai-search` conectadas a DataForSEO, Google Search Console (GSC), GA4 e Cloro para equipes que combinam telemetria clássica de busca com checagens em respostas de IA.
* **Suede Open GEO 0.1.1 (`JasonColapietro/open-geo`, 27–29 de nov. de 2026 — 0 estrelas em 2 de dez.):** Entrega **23 skills licenciadas sob MIT** para fluxos de otimização em motores generativos, embora a adoção ainda fosse inicial na primeira semana.
* **Experimentos locais menores:** Desenvolvedores também compartilharam protótipos leves como a **demo `/ai-visibility` da Glasser** (40 respostas em menos de 2 minutos por **US$ 0,195**) e o repositório local **`ai-visibility-skills`** (1 estrela em 2 de dez.).

### Comparativo das skills AEO e de visibilidade em IA (dezembro de 2026)

| Ferramenta / Repositório | Estrelas (2 dez 2026) | Licença / Modelo | Foco principal | Custo e requisito de chave | Limitação relevante |
|---|---|---|---|---|---|
| **OpenAEO** (`wespreadjam/openaeo`) | 754 (79 forks) | MIT (`SKILL.md` + plugin Claude Code) | 20–30 perguntas de compra, menção/citação/rec, checagem ao vivo, crawlers | Skill gratuita; plataforma Jam a partir de US$ 144/mês | Execuções manuais pontuais; follow-wall em `openaeo.spreadjam.com`; exige flag de busca web |
| **Marmalade** (`AlexjComeau/marmalade`) | 78 | CLI/skill open-source | Rastreamento local em 6 motores de IA + `marmalade audit` sem chave | ~US$ 4,80/mês para 50 prompts semanais (chave API Treg) | Comunidade menor que OpenAEO; rastreamento exige chave Treg |
| **OpenSEO** (`every-app/open-seo`) | 29.488 | MIT (suíte SEO + MCP + skills) | SEO técnico completo + checagens AEO redesenhadas em 2 de dez. | <US$ 0,01/checagem via DataForSEO / OpenRouter | Superfície SEO ampla; exige chaves DataForSEO/OpenRouter |
| **Graphed Marketing Skills** (`graphed-inc/marketing-skills`) | 308 | Skills de agente open-source | `ai-seo-tool` e `ai-search` integradas com GSC e GA4 | Custos de API DataForSEO / Cloro + propriedades Google | Atrelado a APIs externas de SEO e analytics |
| **Suede Open GEO 0.1.1** (`JasonColapietro/open-geo`) | 0 | MIT (23 skills) | Skills modulares de prompts GEO e prontidão de conteúdo | Pacote local gratuito | Lançamento inicial 0.1.1 com validação comunitária mínima |

## Alerta metodológico: eGEOagents PR #100 e pontuações compostas

Enquanto novas skills tentam quantificar rapidamente a visibilidade em IA, o **eGEOagents PR #100** (incorporado em 27 de novembro de 2026) trouxe um alerta oportuno contra métricas compostas únicas. Os mantenedores **removeram a saída única `GEO score: N/100`** após descobrirem que as pontuações *subiam* artificialmente mesmo quando um bug no parser descartava definições-chave e links de fontes das páginas avaliadas.

Para equipes de AEO, a lição é direta: uma nota sintética de 0 a 100 pode mascarar citações quebradas, dados estruturados ausentes ou definições cortadas. Auditorias úteis devem reportar verificações desagregadas e auditáveis — como status HTTP para crawlers, integridade de canonicals, precisão factual frente à documentação ao vivo e contagens separadas de menções vs. citações — exatamente como demonstrou o teste no Resend.

## Como usar a nova onda de skills com responsabilidade

* [ ] **Verifique primeiro as flags de busca web e crawler:** Antes de confiar em uma auditoria com skill de agente, confirme que seu agente de código tem busca web ao vivo ativada, evitando depender de pesos de treinamento antigos.
* [ ] **Separe diagnósticos pontuais do rastreamento contínuo:** Use skills MIT como OpenAEO, `marmalade audit` ou OpenSEO para checagens rápidas pré-lançamento; combine-as com execuções agendadas de baixo custo ou atribuição analítica para tendências semanais.
* [ ] **Audite fatos, não apenas menções à marca:** Compare o que os modelos dizem sobre preços, limites de taxa e planos com sua documentação ao vivo e corrija bloqueios técnicos como canonicals 404.
* [ ] **Rejeite notas GEO 0–100 opacas:** Exija evidências brutas (prompts exatos, URLs citadas e fatos extraídos) para que falhas de parser não inflam uma pontuação resumida.

## Guias relacionados

* [Auditoria de Prontidão para AEO](/pt/docs/audit/)
* [Pago vs. citado no ChatGPT: anúncios, orgânico e atribuição](/pt/docs/paid-vs-cited-in-chatgpt/)
* [KPIs de AEO: como medir a Agent Engine Optimization](/pt/docs/aeo-kpis-measurement/)
* [Código aberto para Agent Engine Optimization (AEO)](/pt/docs/open-source/)

---

## FAQ

### O que é o OpenAEO e quem o criou?

O OpenAEO é uma skill de auditoria AEO sob licença MIT (`wespreadjam/openaeo`) lançada em 30 de novembro de 2026 pela Jam (`@spreadjam`). Ela executa de 20 a 30 perguntas de compradores, separa menções, citações e recomendações, confronta alegações de IA com o site ao vivo da marca e verifica o acesso de crawlers.

### Como o OpenAEO se saiu no teste independente Sulat?

No teste Sulat de JP Caparas em 1º de dezembro de 2026 usando o Codex 0.172.0 (GPT-6.2 Sol) no Resend, a execução assistida pela skill levou 7 minutos e 47 segundos em 49 respostas do Claude e identificou três problemas verificados: limites de domínios do plano Free (3 vs. 1 afirmado), limites de taxa da API (10 req/s vs. 5 afirmados) e um canonical de história de cliente apontando para um 404.

### Como Marmalade, OpenSEO e Graphed se comparam à plataforma paga da Jam?

A plataforma paga da Jam começa em US$ 144/mês para rastreamento contínuo, enquanto o Marmalade (`AlexjComeau/marmalade`) estima ~US$ 4,80/mês para 50 prompts semanais em 6 motores via chave de API Treg (além do `marmalade audit` sem chave). O OpenSEO (`every-app/open-seo`) custa menos de 1 centavo por verificação via DataForSEO/OpenRouter, e o Graphed (`graphed-inc/marketing-skills`) conecta checagens de busca em IA ao GSC e GA4.

### Por que o eGEOagents PR #100 removeu sua pontuação GEO de 0 a 100?

No PR #100 em 27 de novembro de 2026, o eGEOagents removeu seu `GEO score: N/100` único porque um bug no parser fazia as pontuações subirem enquanto definições-chave e links de fontes eram descartados — mostrando por que verificações desagregadas e verificáveis são mais seguras do que pontuações compostas.

## Referências principais

* Jam no GitHub: [wespreadjam/openaeo](https://github.com/wespreadjam/openaeo) (30 de novembro de 2026)
* Alex Comeau no GitHub: [AlexjComeau/marmalade](https://github.com/AlexjComeau/marmalade) (29 de novembro de 2026)
* Every no GitHub: [every-app/open-seo](https://github.com/every-app/open-seo) (redesign AEO em 2 de dezembro de 2026)
* Graphed no GitHub: [graphed-inc/marketing-skills](https://github.com/graphed-inc/marketing-skills) (30 de novembro–1º de dezembro de 2026)
* Jason Colapietro no GitHub: [JasonColapietro/open-geo](https://github.com/JasonColapietro/open-geo) (27–29 de novembro de 2026)
