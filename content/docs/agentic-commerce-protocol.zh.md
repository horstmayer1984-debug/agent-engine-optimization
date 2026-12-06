---
title: "Agentic Commerce Protocol (ACP)：商户需要了解什么"
metaTitle: "Agentic Commerce Protocol (ACP)：商户需要了解什么"
date: 2026-05-17
weight: 133
category: "Architecture"
description: "了解什么是 Agentic Commerce Protocol、ACP 在 AI 结账中的位置，以及商户应如何将其与更广泛的商业协议进行对比。"
metaDescription: "了解什么是 Agentic Commerce Protocol、ACP 在 AI 结账中的位置，以及商户应如何将其与更广泛的商业协议进行对比。"
summary: "面向商户的实用 ACP 指南，涵盖上下文内销售、AI 结账、支付范围以及 ACP 与 UCP 和 MCP 的区别。"
keywords:
  - Agentic Commerce Protocol
  - ACP 协议
  - AI 结账
  - 智能体商业
  - ChatGPT 结账
---

# Agentic Commerce Protocol (ACP)：商户需要了解什么

Agentic Commerce Protocol 是 Stripe 记录的用于在 AI 智能体上实现上下文内销售（in-context selling）的协议层。在实际应用中，ACP 关乎智能体体验内的结账：用户在 AI 界面中发现产品，将购买流程保持在上下文中，而商户无需围绕人类浏览器会话重建整个店面即可连接到该流程。

## 官方文档怎么说

Stripe 的智能体商业文档指导企业使用 Agentic Commerce Protocol 在 AI 智能体上启用上下文内销售。Stripe 的发布公告还将 ACP 描述为与 OpenAI 共同开发的开放标准。这使得 ACP 明确处于交易体验层，而非完整的搜索、产品数据或多智能体编排技术栈。

主要来源：

- [Stripe docs: Agentic commerce](https://docs.stripe.com/agentic-commerce)
- [Stripe newsroom: Instant Checkout and ACP](https://stripe.com/newsroom/news/stripe-openai-instant-checkout)

## ACP 与邻近协议对比

| 协议 | 主要职责 |
|---|---|
| ACP | 面向 AI 智能体体验的上下文内结账 |
| UCP | 更广泛的商业生命周期与能力协商 |
| MCP | 智能体的工具与数据访问 |
| x402 | HTTP 资源的机器支付流程 |

[UCP vs ACP vs MCP 指南](/zh/docs/ucp-vs-acp-vs-mcp/) 涵盖了更广泛的对比。ACP 最好被理解为一种专注的商业体验协议，而不是智能体就绪技术栈中所有其他部分的替代品。

## 何时 ACP 很重要

在以下情况下，ACP 变得具有相关性：

- 买家在 AI 对话中发现产品
- 商户希望结账在没有笨拙重定向路径的情况下完成
- AI 界面正在成为真正的销售渠道
- 商户已经拥有足够干净、可供自动化购买的产品数据、定价和政策信息

最后一点很容易被低估。结账无法挽救糟糕的产品数据。[ChatGPT 产品推荐 SEO 清单](/zh/docs/chatgpt-product-recommendations-seo/) 解释了在选择之前需要发生什么。

## 商户应该首先准备什么

| 就绪领域 | 为什么重要 |
|---|---|
| 产品数据 | 智能体在推荐或购买前需要事实 |
| 价格与可用性 | 过时的数据会立即破坏信任 |
| 退货与配送 | 买家约束条件通常包括这两者 |
| 欺诈控制 | 智能体驱动的订单仍需要风险处理 |
| 订单确认 | 结果必须是确定性且可审计的 |

ACP 可能会减少结账时的摩擦，但 [执行层](/zh/docs/execution-layer/) 仍然需要可靠的后端状态转换。

## ACP vs 传统电商结账

| 传统结账 | ACP 风格流程 |
|---|---|
| 买家浏览店面 | 买家可能留在 AI 界面中 |
| 会话和 UI 占主导 | 协议和结构化状态占主导 |
| 转化取决于页面流程 | 转化取决于上下文加上数据质量 |
| 人类阅读所有详情 | 智能体可能预先过滤选项 |

这就是为什么仅靠旧的结账分析是不够的。商户需要将发现、推荐、交接、结账完成和售后正确性作为一条链条来追踪。

## 风险与局限

不要将任何协议视为自动收入。ACP 取决于：

- 平台采用率
- 商户集成质量
- 用户信任
- 正确的产品信息
- 当智能体代表买家行事时仍然合理的结账政策

对于受监管产品或高客单价审慎购买，即使结账界面变得智能体原生，人类确认可能仍然是必要的。

## 常见问题

### ACP 与智能体商业是一回事吗？

不是。智能体商业是更广泛的市场转变；ACP 是在 AI 智能体上进行上下文内销售的一种协议方法。

### ACP 会取代 UCP 吗？

不会。ACP 专注于结账体验，而 UCP 涵盖更广泛的商业生命周期。

### 每个商户现在都应该实施 ACP 吗？

不一定。首先确认 AI 辅助购物对您的品类而言是一个有意义的渠道，并且您的数据基础已经准备就绪。

### 最好的第一步是什么？

在添加新的协议界面之前，先修复产品数据、产品架构、政策清晰度和结账确定性。

## 总结

ACP 之所以重要，是因为结账正在向对话靠拢。希望通过 AI 界面销售的商户需要的不仅仅是好文案：他们需要干净的产品事实、可靠的运营以及专为机器中介构建的结账流程。
