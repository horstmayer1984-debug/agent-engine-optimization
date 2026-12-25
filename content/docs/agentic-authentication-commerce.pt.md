---
title: "Autenticação de agentes para comércio: FIDO, AP2 e intenção"
metaTitle: "Autenticação Agentic para Comércio"
date: 2026-05-25
lastmod: 2026-11-28
weight: 183
category: "Architecture"
description: "Entenda como FIDO, AP2 e Verifiable Intent estruturam a autenticação de agentes no comércio digital e protegem compras delegadas."
metaDescription: "Por que compartilhar senhas falha com agentes de IA e como FIDO, AP2 e Verifiable Intent viabilizam compras delegadas seguras no varejo digital."
summary: "Guia prático sobre autenticação de agentes no e-commerce: passkeys FIDO, mandatos AP2, Verifiable Intent da Mastercard, privacidade, LGPD e confiança do lojista."
keywords:
  - "autenticação de agentes no comércio"
  - "FIDO para agentes de IA"
  - "Verifiable Intent Mastercard"
  - "pagamentos com agentes AP2"
  - "identidade e delegação de compra"
---
# Autenticação de agentes para comércio: FIDO, AP2 e intenção

A autenticação de agentes é a camada de confiança que comprova que um usuário real autorizou um agente de IA a agir em seu nome. No comércio digital, isso é crítico porque envolve dinheiro, estoque, programas de fidelidade e responsabilidade jurídica — inclusive em mercados com alta adoção de pagamentos instantâneos como Pix no Brasil ou MB WAY em Portugal. As iniciativas AP2, Verifiable Intent e FIDO convergem para o mesmo objetivo: tornar a intenção delegada explícita, verificável, privada e auditável.

## Por que o login tradicional não basta

O checkout tradicional parte do princípio de que uma pessoa humana está diante da tela: ela faz login, clica em comprar, confirma o segundo fator e paga. O comércio agêntico quebra esse modelo, porque o agente pesquisa, monta o carrinho e executa o pedido dentro de limites definidos pelo usuário.

Isso levanta novas perguntas:

- Quem autorizou o agente?
- O que exatamente o agente recebeu permissão para fazer?
- O usuário estava presente no momento da confirmação?
- O comerciante recebeu a mesma intenção que o usuário deu?
- Que provas existem se a transação for contestada?

A [documentação AP2](https://ap2-protocol.org/) enquadra isso como uma necessidade de intenção verificável e trilhas de auditoria.

### Por que a delegação de credenciais agora é uma responsabilidade legal (nov. 2026)

No final de 2026, grandes instituições financeiras dos EUA passaram de desencorajar o compartilhamento de senhas a torná-lo um limite contratual e de responsabilidade explícito. O Digital Services Agreement do JPMorgan Chase (em vigor desde 27 de outubro de 2026) proíbe que IA externa use credenciais de login de clientes e restringe o acesso a APIs aprovadas, enquanto o Online Access Agreement do Wells Fargo (em vigor desde 24 de novembro de 2026) alerta que o uso de agentes de IA de terceiros é "AT YOUR OWN RISK" ("por sua conta e risco") e responsabiliza o cliente por ações não autorizadas, não intencionais ou errôneas.

Isso torna essencial a delegação baseada em padrões. Em vez de entregar a um agente uma senha humana, o trabalho de autenticação agêntica da FIDO, os mandatos AP2 do Google e o Verifiable Intent da Mastercard fornecem a comerciantes e bancos provas criptográficas de escopo, identidade e consentimento do usuário — alinhando arquiteturas de [AEO para serviços financeiros](/pt/docs/aeo-for-financial-services/), [segurança e identidade de agentes](/pt/docs/agent-security-agent-access-and-identity/) e [AP2 vs x402](/pt/docs/ap2-vs-x402/).

## O que a FIDO está fazendo

A FIDO Alliance anunciou trabalho em interações e comércio confiáveis de agentes de IA. Inclui um grupo de trabalho técnico de autenticação de agente focado em como os usuários podem delegar ações a agentes de IA com autenticação forte, privacidade e segurança.

O Google também anunciou que doará o AP2 para a FIDO e que a estrutura de intenção verificável da Mastercard contribuirá para o mesmo caminho de padrões.

Para os comerciantes, o sinal é claro: a identidade do agente e a autenticação delegada estão se tornando uma infraestrutura comercial.

## AP2 vs Intenção Verificável vs FIDO

| Camada | Função |
|---|---|
| AP2 | Protocolo de autorização de pagamento com pagamento e mandatos de pagamento |
| Intenção verificável | Camada de confiança que vincula identidade, intenção e ação em um registro que preserva a privacidade |
| FIDO | Organismo de padronização para trabalho de autenticação e interação com agentes |
| Sistemas de negociação | Aplicar políticas, pagamentos, conformidade e decisões de suporte |

Isso se conecta a [AP2 vs x402](/pt/docs/ap2-vs-x402/) e [Visa TAP vs Mastercard Agent Pay](/pt/docs/visa-tap-mastercard-agent-pay/).

## Implicações da implementação do comerciante

Os comerciantes devem se preparar para armazenar e validar:

- identidade do agente ou status do agente verificado
- status de autorização do usuário
- escopo da intenção
- referência do carrinho
- referência do mandato de pagamento
- decisão política
- eventos de auditoria com carimbo de data/hora
- status de revogação e cancelamento

Este não é apenas um recurso pago. Afeta suporte, fraude, reembolsos, fidelidade e conformidade.

## Tabela de preparação de autenticação

| Pergunta do comerciante | Por que é importante |
|---|---|
| Podemos distinguir uma sessão humana de uma sessão de agente? | A política e o risco diferem || Podemos verificar quem autorizou o agente? | A compra delegada necessita de prova |
| Podemos ver o alcance da intenção? | Os agentes devem permanecer dentro das limitações |
| Podemos armazenar evidências de auditoria? | As disputas precisam de fatos |
| Os usuários podem revogar a autoridade do agente? | O controle deve permanecer com o usuário |

A página [evidência de disputas comerciais entre agentes](/pt/docs/agentic-commerce-dispute-evidence/) se aprofunda na camada de auditoria.

## Perguntas frequentes

### A autenticação do agente é igual à autenticação de pagamento?Não. A autenticação de pagamento verifica uma ação de pagamento. A autenticação do agente também precisa verificar a delegação, o escopo, a identidade do agente e a intenção do usuário.

### Por que o FIDO é importante?

A FIDO tem experiência na criação de padrões de autenticação abertos. Seus novos grupos de trabalho podem ajudar o comércio de agentes a evitar sistemas de confiança proprietários fragmentados.

### Isso está pronto para todos os traders?

Ainda não. A maioria dos comerciantes deve primeiro preparar os dados do produto, as políticas e a observabilidade do checkout enquanto monitoram o AP2, a intenção verificável e a adoção do FIDO.

### Como isso afeta o AEO?

Os agentes precisam de caminhos de execução confiáveis. A autenticação é uma das portas entre o conteúdo legível e a ação segura.

### Por que os usuários não podem simplesmente fornecer suas credenciais de login a um agente de compras ou bancário de IA?

Compartilhar credenciais viola os principais termos de serviço e transfere toda a responsabilidade para o usuário. No final de 2026, tanto o JPMorgan Chase (em vigor desde 27 de outubro de 2026) quanto o Wells Fargo (em vigor desde 24 de novembro de 2026) atualizaram seus contratos para que os clientes assumam todo o risco por ações não autorizadas, não intencionais ou errôneas realizadas por agentes de IA de terceiros usando seus logins.

## Fontes

Principais fontes: [FIDO em interações confiáveis com agentes de IA](https://fidoalliance.org/fido-alliance-to-develop-standards-for-trusted-ai-agent-interactions/), [Doação do Google AP2 para FIDO](https://blog.google/products-and-platforms/platforms/google-pay/agent-payments-protocol-fido-alliance/), [Documentação AP2](https://ap2-protocol.org/) e [Intenção verificável da Mastercard](https://www.mastercard.com/europe/en/news-and-trends/stories/2026/verifiable-intent.html).