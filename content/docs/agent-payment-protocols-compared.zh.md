---
title: "智能体支付协议对比：x402、ACP、MPP、AP2、TAP、Agent Pay"
metaTitle: "面向 AI 商业的智能体支付协议对比"
date: 2026-05-08
weight: 118
category: "Architecture"
description: "实用对比 x402、ACP、MPP、AP2、Visa TAP、Mastercard Agent Pay、UCP 和 Nevermined 等 AI 智能体支付协议。"
metaDescription: "实用对比 x402、ACP、MPP、AP2、Visa TAP、Mastercard Agent Pay、UCP 和 Nevermined 等 AI 智能体支付协议。"
summary: "2026 年智能体支付协议对比指南，涵盖结算、结账、授权、银行卡、会话和智能体基础设施。"
keywords:
  - 智能体支付协议
  - x402 vs ACP vs MPP
  - AP2 智能体支付
  - AI 智能体支付
  - 智能体商业协议
---

# 智能体支付协议对比：x402、ACP、MPP、AP2、TAP、Agent Pay

2026 年，智能体支付协议正在分化为三个层级：结算、商业编排和信任。x402 在轻量级 HTTP 支付和稳定币结算方面表现最强；ACP 和 UCP 覆盖购物旅程；MPP 针对持续性机器支付；AP2、Visa TAP 和 Mastercard Agent Pay 则专注于授权、身份和银行卡网络信任。

这对 Agent Engine Optimization 至关重要，因为支付不再仅仅是结账环节的细节。如果 AI 智能体能够发现您的报价，却无法支付、授权或验证交易，您的网站就只是“可见但不可执行”。

## 快速对比

| 协议或系统 | 主要支持方 | 最适用场景 | 支付重点 | 在技术栈中的典型角色 |
|---|---|---|---|---|
| x402 | Coinbase、Cloudflare、Stripe、Linux Foundation 生态 | 按请求付费的 API 和智能体服务 | HTTP 402 结算，通常为稳定币 | 结算层 |
| ACP | OpenAI 和 Stripe | 通过 AI 智能体进行的上下文内结账 | 商户结账和共享支付令牌 | 商业流程 |
| MPP | Stripe 和 Tempo | 持续性机器支付和 API 用量 | 会话、流式计费、按用量计费 | 机器支付层 |
| AP2 | Google 和支付合作伙伴 | 证明用户意图与授权 | 加密委托书与信任 | 授权层 |
| UCP | Google 和商业合作伙伴 | 智能体购物旅程 | 发现、目录、结账、售后 | 商业协议层 |
| Visa TAP | Visa 生态 | 商户对 AI 智能体的信任 | 智能体身份与凭证信号 | 信任与银行卡轨道桥梁 |
| Mastercard Agent Pay | Mastercard | 基于银行卡的智能体交易 | 令牌化智能体支付 | 银行卡网络层 |
| Nevermined | Nevermined | 为智能体 API、MCP 工具和受保护资产变现 | 计划、权益、x402、银行卡和稳定币流程 | 基础设施平台 |

## 截至 2026 年 5 月发生了什么变化？

市场不再只有一个显而易见的支付标准，而是形成了一个技术栈。

在 Linux Foundation 宣布成立 x402 Foundation 且 Coinbase 贡献该协议后，x402 从加密原生实验走向了更广泛的基础设施。Stripe 发布了 Machine Payments 文档并与 Tempo 共同推出了 MPP。OpenAI 和 Stripe 使 ACP 成为 Instant Checkout 背后的商业层。Google 推动 AP2 作为授权协议，随后将 AP2 移交至 FIDO Alliance 进行标准治理。Visa 和 Mastercard 则将银行卡网络信任模型引入了智能体支付的讨论中。

务实的结论很简单：商户不应问“哪一个协议会赢？”，而应问“这个协议解决哪一层的问题？”。

## 结算层：x402

x402 为智能体和 API 支付复兴了 HTTP 402 Payment Required 模式。客户端请求受保护资源，服务器返回支付要求，客户端附上支付凭证，服务器在验证后授予访问权限。

当产品较小、数字化、基于 API 或按请求定价时，x402 表现出色。天气端点、高级数据 Feed、MCP 工具、推理调用或机器可读报告无需创建账户即可按次调用收费。

其局限性也很明显：x402 仅完成价值结算，它本身并不解决整个购物旅程。商户仍然需要产品发现、政策披露、欺诈控制、退款、身份、税务、客服和争议处理。

阅读本站指南：[x402 智能体支付](/zh/docs/x402-agent-payments/)。

## 商业层：ACP 与 UCP

ACP 和 UCP 比 x402 更贴近购物旅程。

由 OpenAI 和 Stripe 开发的 ACP 围绕智能体发起的结账而设计。Stripe 将智能体商业描述为买家、智能体和企业通过共享支付令牌和目录处理在流程中安全交易的方式。

UCP 则更广泛。它被定位为跨发现、目录交互、结账和售后支持的智能体购物通用商业语言。这使得它更像是一个商业协议表面，而非单纯的支付轨道。

对于电商团队而言，当问题是常规零售购买而非付费 API 请求时，ACP 和 UCP 比 x402 更具相关性。

## 机器支付层：MPP

由 Stripe 和 Tempo 共同编写的 MPP 旨在让智能体在没有人类介入的情况下向企业和其他智能体付款。其最强用例不是单次孤立支付，而是定期、持续或计量的活动。

这非常契合自主系统。智能体并不总是知道自己未来调用的确切次数，它们可能需要预算、时间窗口、速率限制以及工作完成后的对账。

如果说 x402 对单次请求非常简洁，那么 MPP 对一系列连续请求则极具吸引力。

## 授权层：AP2

AP2 是 Google 对信任问题的回答：商户如何知道用户授权了智能体在这些条件下购买该商品？

Google 将 AP2 描述为一种跨平台安全发起和执行智能体主导支付的开放协议。其核心概念是“委托书”（mandate）：以加密方式可验证的证据，记录用户意图、购物车详情和支付授权。

AP2 的重点不在于支付轨道，而在于问责制。它可以与银行卡、钱包和加密结算轨道配合使用，使其成为 x402 的互补方案而非纯粹的替代品。

## 银行卡网络层：Visa TAP 与 Mastercard Agent Pay

Visa TAP 和 Mastercard Agent Pay 解决了一个不同的问题：现有银行卡网络如何适应智能体发起的商业。

Visa TAP 为商户提供了一种区分合法 AI 智能体与可疑自动化流量的方法，并在商业流程中传递凭证和智能体上下文。Mastercard Agent Pay 则将银行卡商业中已有的令牌化概念应用于智能体支付。

这些系统之所以重要，是因为许多商户不会从稳定币起步，他们会从银行卡、现有处理器、令牌化凭证以及他们已经信任的欺诈系统开始。

## 平台层：Nevermined

Nevermined 不仅是一个协议，它是用于智能体 API、MCP 工具和受保护资产付费访问的基础设施。其文档描述了对 x402 流程、Stripe 结账、稳定币、计划和权益检查的支持。

这使得 Nevermined 适合那些希望拥有实用智能体支付层而无需自己构建每个组件的团队。

## 企业应该选择哪种协议？

| 企业类型 | 首选评估协议 | 原因 |
|---|---|---|
| 付费 API 或数据提供商 | x402 或 MPP | 按请求和计量使用是天然契合点 |
| 电商商户 | ACP 或 UCP | 产品发现和结账比原始结算更重要 |
| 企业采购工作流 | AP2 加现有支付轨道 | 授权和可审计性是核心 |
| 依赖银行卡的零售商 | Visa TAP 或 Mastercard Agent Pay | 现有银行卡网络仍是运营基础 |
| MCP 工具提供商 | x402、MPP 或 Nevermined | 工具需要付费访问、权益和安全重试流程 |

## AEO 启示

对于 AEO 而言，获胜的模式是混合技术栈。

网站应发布机器可读的产品或服务数据，公开确定性的操作路径，记录支付和授权要求，并使结果可验证。只有在智能体能够理解网站提供什么以及采取何种操作是安全的之后，支付协议才能发挥作用。

内部延伸阅读：[AI 智能体协议](/zh/docs/protocols/)、[执行层](/zh/docs/execution-layer/) 以及 [x402 MCP A2A 全栈](/zh/docs/x402-mcp-a2a-full-stack/)。

## 常见问题

**2026 年最好的智能体支付协议是什么？**
没有单一的最佳协议。x402 在轻量级 HTTP 结算方面最强，ACP 和 UCP 在商业流程方面更强，MPP 适合持续性机器支付，而 AP2 专注于授权和信任。

**x402 比 ACP 更好吗？**
x402 和 ACP 解决不同的层级。x402 处理通过 HTTP 的支付结算；ACP 处理智能体发起的结账和商户集成。

**AP2 是一种支付轨道吗？**
AP2 更适合被理解为一种授权和信任协议。它可以支持不同的支付方式和结算轨道。

**Visa 和 Mastercard 会与 x402 竞争吗？**
它们在某些用例中存在竞争，但也解决不同的采用问题。银行卡网络帮助现有商户在不先迁移到加密原生轨道的情况下支持智能体支付。

**商户应该首先实施什么？**
大多数商户应从结构化产品数据、清晰的政策和智能体可读的结账要求开始。协议选择应遵循商业模式。

## 资料来源

本文使用的主要资料来源包括 [Linux Foundation 关于 x402 Foundation 的新闻稿](https://www.linuxfoundation.org/press/linux-foundation-is-launching-the-x402-foundation-and-welcoming-the-contribution-of-the-x402-protocol)、[x402 文档](https://docs.x402.org/faq)、[Stripe 关于 ACP 的介绍](https://stripe.com/newsroom/news/stripe-openai-instant-checkout)、[Stripe Machine Payments](https://docs.stripe.com/payments/machine)、[Stripe MPP 公告](https://stripe.com/blog/machine-payments-protocol)、[Google Cloud AP2 公告](https://cloud.google.com/blog/products/ai-machine-learning/announcing-agents-to-payments-ap2-protocol/)、[Google AP2 FIDO 更新](https://blog.google/products-and-platforms/platforms/google-pay/agent-payments-protocol-fido-alliance/)、[UCP 文档](https://ucp.dev/)、[Visa TAP 开发者页面](https://developer.visa.com/capabilities/trusted-agent-protocol/overview)、[Mastercard Agent Pay 公告](https://www.mastercard.com/news/press/2025/april/mastercard-unveils-agent-pay-pioneering-agentic-payments-technology-to-power-commerce-in-the-age-of-ai/) 以及 [Nevermined 文档](https://nevermined.ai/docs/getting-started/how-it-works)。
