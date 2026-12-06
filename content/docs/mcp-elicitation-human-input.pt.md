---
title: "Obtenção de MCP: contribuição humana para fluxos de trabalho"
metaTitle: "Obtenção de MCP: contribuição humana para fluxos de trabalho"
date: 2026-05-23
lastmod: 2026-11-28
weight: 134
category: "Architecture"
description: "A Elicitação MCP permite que os servidores solicitem entradas estruturadas do usuário por meio do cliente. Saiba quando ajuda, o que não pedir e como."
metaDescription: "MCP Elicitation agora é GA no Claude e Claude Code (nov 2026). Saiba como funciona elicitation/create, como combina com Tasks e o que evitar."
summary: "Um guia prático para obter MCP, entrada estruturada do usuário, fluxos de aceitação/rejeição/cancelamento, design humano no circuito e implicações do fluxo de trabalho AEO."
keywords:
  - "Elicitação MCP"
  - "provocar/criar"
  - "agentes humanos no circuito"
  - "Entrada do usuário MCP"
  - "segurança do fluxo de trabalho do agente"
---
# Obtenção de MCP: contribuição humana para fluxos de trabalho

A Elicitação MCP permite que um servidor MCP solicite informações estruturadas do usuário por meio do cliente enquanto um fluxo de trabalho está em execução. É útil quando um agente precisa de detalhes faltantes, mas não deve ser usado para informações confidenciais. Um bom design de obtenção torna os fluxos de trabalho dos agentes mais seguros porque os usuários podem aceitar, rejeitar ou cancelar solicitações em vez de passar pela automação oculta.

## O que o MCP está ganhando?

A [especificação de busca MCP] oficial (https://modelcontextprotocol.io/docs/concepts/elicitation) descreve uma maneira padrão para os servidores solicitarem informações adicionais do usuário por meio do cliente. Os servidores enviam uma solicitação de `elicitação/criação` com uma mensagem e um esquema JSON restrito para a resposta esperada.

O usuário pode responder de três maneiras:

- aceitar com dados
- declínio
- cancelar

Esse modelo de resposta simples é importante. Oferece ao cliente uma maneira clara de manter o controle do usuário.

Para arquitetura relacionada, leia [MCP vs Agent API](/pt/docs/mcp-vs-api-for-agents/), [Agent UX e Human-in-the-Loop Design](/pt/docs/agent-ux-human-in-the-loop/) e [MCP Authorization with OAuth](/pt/docs/mcp-authorization-oauth-ai-agents/).

## Por que existe a elicitação

Os agentes geralmente começam com instruções incompletas. Um servidor pode estar faltando um campo antes de poder concluir uma tarefa.

Exemplos:

- "A qual projeto esse número deve ser atribuído?"
- "Que data o relatório deve cobrir?"
- "Qual endereço de entrega deve ser usado?"
- "Qual ambiente a implantação deve ter como alvo?"
- "Qual fornecedor aprovado deve ser utilizado o pedido?"

Sem um fluxo de entrada padrão, os servidores podem inventar padrões de prompt inconsistentes ou pedir ao modelo para adivinhar. A elicitação dá a essa interação um caminho estruturado.

## Elicitação vs. perguntas normais de bate-papo

| Recurso | Pergunta normal do bate-papo | Obtenção de MCP |
|
---|
---|
---|
| Origem do pedido | Assistente ou usuário | Servidor MCP via cliente |
| Formato de resposta | Texto livre | Esquema estruturado |
| Opções do usuário | Normalmente responde ou ignora | Aceitar, rejeitar, cancelar |
| Validação | Dependente do modelo | O cliente pode validar campos |
| Postura de segurança | Varia | Spec alerta contra solicitações de dados confidenciais |

Elicitação não é simplesmente “fazer uma pergunta ao usuário”. É uma solicitação de entrada padronizada estruturada no fluxo de trabalho de um agente.

## Quais servidores não devem solicitar

A especificação MCP diz que os servidores não devem usar get para solicitar informações confidenciais. Na prática, evite solicitar:

- senhas
- chaves privadas
- números de cartão de pagamento
- códigos de acesso de uso único
- tokens de acesso brutos
- dados pessoais confidenciais
- segredos que pertencem a um cofre seguro. Se um fluxo de trabalho exigir autorização confidencial, use um fluxo de autenticação apropriado, não um get. A [camada de execução](/pt/docs/execution-layer/) depende de limites confiáveis.

## Bons casos de uso

| Caso de uso | Bom campo de obtenção | Campo de obtenção ruim |
|
---|
---|
---|
| Triagem de apoio | Nível de prioridade | Senha do cliente |
| Implementação | Ambiente alvo | Chave raiz da nuvem |
| Aquisições | Fornecedor aprovado | Número completo do cartão |
| Publicação de conteúdo | Categoria do artigo | Senha do administrador do CMS |
| Planejamento de viagem | Aeroporto preferido | Digitalização de passaporte |

O padrão é simples: provocar preferências e escolhas não sensíveis e não secretas.

## Disponibilidade em clientes (nov 2026)

Desde novembro de 2026, o MCP Elicitation está disponível de forma geral (GA) no Claude e no Claude Code, permitindo que os servidores disparem solicitações `elicitation/create` diretamente em sessões ativas de usuários.

### Especificação central vs. extensões

O Elicitation faz parte da especificação central do MCP em vez de ser um experimento opcional, enquanto recursos como Tasks e Skills ficam na camada de extensões do MCP. Para contexto mais amplo de protocolo, consulte [interfaces de agentes open source](/pt/docs/open-source-agent-interfaces/), [UCP vs ACP vs MCP](/pt/docs/ucp-vs-acp-vs-mcp/) e [WebMCP para sites prontos para agentes](/pt/docs/webmcp-agent-ready-websites/).

### Como o Elicitation combina com Tasks

Quando uma Task de MCP de longa duração pausa no estado `input_required`, o servidor pode emitir uma solicitação `elicitation/create` para coletar do usuário o parâmetro faltante antes de retomar a execução. Isso mantém fluxos assíncronos auditáveis sem forçar o modelo a adivinhar.

### O que proprietários de sites devem fazer agora

- [ ] **Definir esquemas de elicitação não sensíveis:** Exponha campos planos e primitivos (datas, SKUs, preferências de entrega) para que clientes como o Claude possam validá-los com clareza.
- [ ] **Manter segredos em OAuth, não em elicitação:** Direcione credenciais, cartões de pagamento e tokens por fluxos de autorização dedicados em vez de `elicitation/create`.
- [ ] **Acompanhar estados `input_required` com rótulos claros:** Quando uma tarefa assíncrona pausar aguardando entrada humana, retorne mensagens concisas e tratamento explícito de aceitar/rejeitar/cancelar.

## Implicações do AEO

A obtenção é importante para empresas legíveis pelos agentes porque nem todas as ações podem ser completamente autônomas. Às vezes, a melhor experiência do usuário é uma pausa clara:

“Posso continuar, mas preciso de uma opção aprovada.”

Sites e APIs que se preparam para isso podem publicar:

- requisitos de ação claros
- valores de parâmetros permitidos
- regras de confirmação
- trilhas de escalada
- exemplos de entradas válidas
- mensagens de erro que os agentes podem entender

Isso transforma formas humanas vagas em fluxos de trabalho amigáveis aos agentes. O guia [Sites de programação de agentes de IA](/pt/docs/programming-websites-for-ai-agents/) cobre mais desse trabalho de preparação.

## Lista de verificação de design

1. Peça apenas as informações mínimas que faltam.
2. Mostra qual servidor está solicitando as informações.
3. Use rótulos que os usuários possam entender.
4. Valide as entradas antes de enviá-las.
5. Ofereça opções de recusa e cancelamento.
6. Nunca peça segredos obtendo segredos.
7. Registre o tipo de solicitação, servidor e resultado.
8. Mantenha as ações de alto risco atrás da confirmação.

## Perguntas frequentes

### Obter o MCP é um formulário?

Você pode gerar uma interface de usuário semelhante a um formulário, mas o próprio protocolo define a solicitação estruturada e o padrão de resposta, não uma interface específica.

### O Elicitation pode solicitar objetos aninhados?

A especificação limita os esquemas a estruturas planas mais simples com valores primitivos. Isso torna a implantação do cliente mais fácil e segura.

### A Elicitación deve coletar detalhes de pagamento?

Não. As credenciais de pagamento e outros segredos devem usar autorização ou fluxos de pagamento seguros, e não aquisição.

### Por que isso é importante para proprietários de sites?

Os fluxos de trabalho prontos para os agentes precisam de momentos claros em que os agentes possam solicitar aos humanos as opções que faltam, em vez de adivinhar. A elicitação dá a esse padrão uma forma padrão.

### O MCP Elicitation está disponível de forma geral no Claude?

Sim. Desde novembro de 2026, o MCP Elicitation está disponível de forma geral (GA) tanto no Claude quanto no Claude Code, permitindo que servidores solicitem entradas estruturadas do usuário via `elicitation/create`.

### Como o MCP Elicitation se relaciona com MCP Tasks e input_required?

O Elicitation faz parte da especificação central do MCP, enquanto Tasks é uma extensão do MCP para operações de longa duração. Quando uma Task entra no estado `input_required`, o servidor pode usar `elicitation/create` para pedir ao usuário a entrada faltante e depois retomar.

## Conclusão

A elicitação de MCP é um pequeno recurso com uma grande lição de design: os agentes seguros devem perguntar claramente quando precisam de intervenção humana, e os usuários devem ter uma opção real de dizer não.