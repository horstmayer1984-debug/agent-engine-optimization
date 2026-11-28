---
title: "WebMCP para sites prontos para agentes."
metaTitle: "WebMCP para sites prontos para agentes: guia."
date: 2026-05-17
lastmod: 2026-11-28
weight: 109
category: "Architecture"
description: "O WebMCP permite que sites exponham ferramentas nativas do navegador a agentes de IA. Aprenda quando usar o WebMCP e como ele difere do MCP."
metaDescription: "WebMCP permite expor ferramentas nativas do navegador. Cobre tooling experimental de nov 2026 (AI SDK, mcp-handler, agent-browser) e flags do Chrome."
summary: "Um guia prático para WebMCP para sites prontos para agentes, abrangendo ferramentas nativas de navegador, diferenças de MCP, formulários, padrões de implantação e implicações de AEO."
keywords:
  - "WebMCP"
  - "WebMCP x MCP"
  - "sites prontos para agentes"
  - "agentes de navegador"
  - "Ferramentas Web do Agente AI"
---
# WebMCP para sites prontos para agentes

O WebMCP é importante porque oferece aos sites uma maneira de expor ferramentas de nível de página diretamente aos agentes do navegador, em vez de forçar os agentes a inferir ações a partir de capturas de tela, estrutura DOM ou rótulos de botões frágeis. Para AEO, o WebMCP é uma ponte entre páginas da web orientadas para humanos e ações executáveis ​​por máquina.

## O que é WebMCP?

Os materiais WebMCP do Chrome descrevem o WebMCP como uma forma do lado do navegador para os sites esclarecerem a finalidade das funções do aplicativo e fornecerem recursos estruturados aos agentes do navegador. O guia do Chrome deixa explícito que o WebMCP não substitui o MCP. Ambos resolvem problemas diferentes.

Fontes primárias:

- [Chrome: quando usar WebMCP e MCP](https://developer.chrome.com/blog/webmcp-mcp-usage)
- [Chrome Lighthouse: ferramentas WebMCP registradas] (https://developer.chrome.com/docs/lighthouse/agentic-browsing/registered-webmcp-tools)
- [Guia do Titereiro WebMCP] (https://pptr.dev/guides/webmcp)

## WebMCP versus MCP

| Pergunta | PCM | WebMCP |
|
---|
---|
---|
| Onde funciona? | Ambiente ou ferramenta de servidor | Contexto da página do navegador |
| Trabalho principal | Conecte agentes a ferramentas, APIs, dados e fluxos de trabalho | Informar aos agentes do navegador quais ações uma página suporta |
| Bom para | Ações de back-end, acesso a dados, ferramentas de negócios | Formulários, ações de página, etapas de pagamento, reservas |
| Método de descoberta | Servidor MCP Anuncia Ferramentas | Página registra ferramentas de forma declarativa ou com JavaScript |
| Função AEO | Camada de execução para APIs e serviços | Camada de execução para interfaces web |

O [guia MCP vs API] (/docs/mcp-vs-api-for-agents/) explica o MCP no lado do servidor. WebMCP adiciona uma camada de nível de página para sites onde o navegador ainda faz parte da jornada do usuário.

## Por que o WebMCP muda o AEO

Muitos sites já possuem ações: marcar consulta, adicionar produto ao carrinho, solicitar orçamento, filtrar estoque, enviar ticket de suporte. O problema é que essas ações geralmente são visíveis apenas como elementos da UI.

Um agente navegador pode tentar operar a página como uma pessoa, mas isso é frágil. Os rótulos mudam. Aparecem boas maneiras. Os campos estão ocultos. O teste A/B altera o DOM. O WebMCP dá ao site uma forma de indicar a ação diretamente: este formulário marca um agendamento, esses campos são obrigatórios, esta ação deve ser utilizada quando o usuário desejar uma reserva.

Esse é um sinal de [camada de execução](/pt/docs/execution-layer/) mais forte do que apenas um rótulo de botão.

## Padrões de implementação

As ferramentas podem ser registradas com atributos declarativos em formulários HTML ou por meio de uma API JavaScript imperativa — especificamente `document.modelContext.registerTool()` no rascunho atual do WebMCP do W3C e nas implementações experimentais do Chrome (substituindo referências anteriores a `navigator.modelContext.registerTool`).

| Padrão | O melhor para | Exemplo |
|
---|
---|
---|
| Ferramentas de formulário declarativo | Formulários existentes com ações claras | `reserva_compromisso`, `request_quote` || Registo imperativo | Aplicações dinâmicas e ações complexas | pesquisa de inventário, mutação de carrinho |
| Servidor MCP | Fluxos de trabalho de back-end independentes de navegador | pesquisa de clientes, criação de faturas |
| Híbrido | Sites com ações de API e UI da Web | e-commerce, reservas, painéis SaaS |

Para a maioria dos sites, a primeira ação útil do WebMCP deve ser um formulário de baixo risco: solicitação de lead, consulta de agendamento, caminho de suporte ou filtro de produto.

## Suporte de ferramentas (nov 2026)

Em novembro de 2026, o WebMCP avançou além dos rascunhos de especificação para ferramentas experimentais iniciais para desenvolvedores, embora ainda não seja um padrão habilitado entre todos os navegadores.

### Cronologia de ferramentas experimentais

- **Transporte WebMCP do AI SDK:** Adaptadores experimentais permitem que clientes do Vercel AI SDK integrem ferramentas de página registradas no navegador aos loops padrão de chamada de ferramentas do modelo.
- **`mcp-handler`:** Frameworks de servidor e edge podem combinar handlers MCP de backend com declarações WebMCP no cliente para fluxos híbridos.
- **`agent-browser`:** Executores headless e locais de navegador (ao lado de [interfaces de agentes open source](/pt/docs/open-source-agent-interfaces/) como `browser-use` e `webmcp-tools`) podem inspecionar e invocar ações de `document.modelContext.registerTool()` em testes automatizados.

### Suporte em navegadores e ressalvas de segurança

Em novembro de 2026, o suporte nativo em navegadores permanece limitado ao canal experimental do Chrome atrás de `chrome://flags/#enable-webmcp-testing` e às auditorias de navegação agêntica do Lighthouse. Sites em produção devem continuar aplicando validação no servidor, verificação de origem e confirmação explícita do usuário — nunca confiando apenas em registros de ferramentas no cliente (veja [Agent Security: Acesso e identidade](/pt/docs/agent-security-agent-access-and-identity/)).

### O que proprietários de sites devem fazer agora

- [ ] **Começar com atributos declarativos em formulários:** Anote formulários de baixo risco (lead, orçamento ou busca) antes de escrever handlers imperativos em JavaScript.
- [ ] **Testar localmente com `chrome://flags/#enable-webmcp-testing`:** Verifique a descoberta de ferramentas com auditorias de navegação agêntica do Chrome Lighthouse e `webmcp-tools`.
- [ ] **Manter barreiras no servidor obrigatórias:** Trate o WebMCP como uma camada de UX no navegador sobre endpoints autenticados e com limite de taxa.

## O que torna uma boa ferramenta WebMCP?

O nome da ferramenta deve ser orientado para a ação e estável. A descrição deve informar ao agente quando usá-lo e qual resultado esperar.

Fraco:

```text
toolname="submit"
tooldescription="Submits the form"
```

Melhor:

```text
toolname="request_audit"
tooldescription="Request an AEO readiness audit for a website. Use when the user wants a human review of AI search, crawler, and execution-layer readiness."
```

Os agentes precisam de intenção, informações necessárias e resultados esperados. O [Guia de resumo de ações e botões do agente] (/docs/agent-buttons-action-schema/) cobre o mesmo princípio para instruções de ação além do WebMCP.

## Implicações de SEO e AEO

WebMCP não é um fator de classificação tradicional. Trate isso como um sinal de ação, não como um atalho para classificações.

A sequência útil de SEO/AEO é:

1. Torne a página rastreável e indexável.
2. Adicione conteúdo, títulos, contornos e links internos claros.
3. Publique arquivos de descoberta como [llms.txt](/pt/docs/programming-llms-txt/).
4. Adicione ferramentas WebMCP para ações de alto valor.
5. Experimente auditorias de navegação do agente Lighthouse.
6. Monitore preenchimentos de formulários e eventos acionados por agentes.

Se o conteúdo da página for fraco, o WebMCP não resolverá o problema. Ajuda os agentes a agir assim que entendem a página.

## Riscos

Não exponha ações confidenciais sem confirmação e autorização. Uma ação nativa do navegador não deve permitir que um agente altere o faturamento, exclua dados ou conclua compras sem o devido consentimento.

Boas grades incluem:

- descrições claras das ferramentas
- confirmação explícita para ações de alto risco
- validação do lado do servidor
- registro de auditoria
- limites de taxa
- revisão humana para tarefas regulamentadas

## Perguntas frequentes

### WebMCP é o mesmo que MCP?

Não. O MCP conecta agentes a ferramentas e sistemas. O WebMCP ajuda os sites a expor ações no nível da página aos agentes do navegador.

### Todos os sites deveriam implementar WebMCP?

Ainda não. Comece com sites onde os agentes precisam preencher formulários, reservas, filtros ou outras ações do navegador.

### O WebMCP melhora as classificações?

Não há nenhuma afirmação oficial de que o WebMCP seja um fator de classificação. Seu valor está na capacidade de ação do agente, não na classificação convencional de SEO.

### O que devo implementar primeiro?

Comece com uma ação de baixo risco, como solicitar um orçamento, agendar uma consulta ou abrir um caminho de suporte.

### Como faço para testar o WebMCP?

Habilite `chrome://flags/#enable-webmcp-testing` no Chrome e use as auditorias de navegação agêntica do Chrome Lighthouse junto com ferramentas de navegador (como `webmcp-tools` ou `agent-browser`) que listam ferramentas WebMCP registradas.

### Como funciona o transporte WebMCP do AI SDK?

O transporte experimental WebMCP do AI SDK conecta ferramentas registradas no contexto da página do navegador (`document.modelContext.registerTool()`) ao loop de chamada de ferramentas do modelo, permitindo que um agente descubra e invoque ações da página sem fazer scraping do DOM.

### Quais navegadores oferecem suporte ao WebMCP em novembro de 2026?

Em novembro de 2026, o WebMCP é experimental e testável principalmente no Chrome atrás de `chrome://flags/#enable-webmcp-testing` junto com utilitários do Chrome Labs. Ele ainda não vem habilitado por padrão em todos os principais navegadores.