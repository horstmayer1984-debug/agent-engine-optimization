---
title: "x402 vs ACP vs MPP：支付层、结账层、机器支付层"
metaTitle: "x402 vs ACP vs MPP：协议对比"
date: 2026-05-08
weight: 259
category: "Architecture"
description: "对比 x402、ACP 和 MPP 在 AI 智能体支付方面的表现，包括 HTTP 微支付、智能体结账、会话、流式支付、法币与稳定币。"
metaDescription: "对比 x402、ACP 和 MPP 在 AI 智能体支付方面的表现，包括 HTTP 微支付、智能体结账、会话、流式支付、法币与稳定币。"
summary: "关于 x402、ACP 和 MPP 在智能体商务与机器支付中差异的实用指南。"
keywords:
  - x402 vs ACP vs MPP
  - Machine Payments Protocol
  - Agentic Commerce Protocol
  - AI 智能体微支付
---

# x402 vs ACP vs MPP：支付层、结账层、机器支付层

x402、ACP 和 MPP 常被当作竞争对手讨论，但它们解决的是不同的支付问题。x402 是面向 HTTP 资源的轻量级结算模式。ACP 是面向智能体发起购买的商务结账协议。MPP 是面向会话、计量使用和持续智能体活动的机器支付标准。

对比它们最简单的方式，是问智能体正在购买什么。

如果智能体购买一次 API 响应，x402 合适。如果智能体从商家购买商品，ACP 合适。如果智能体在持续任务中反复支付，MPP 则更有吸引力。

## 核心差异

| 问题 | x402 | ACP | MPP |
|---|---|---|---|
| 解决什么问题？ | 受保护 HTTP 资源的支付 | 智能体发起的结账 | 随时间推移的机器支付 |
| 主要买家模式 | API 客户端或智能体 | 代表用户行动的购物智能体 | 智能体、服务或机器工作流 |
| 最佳价值单位 | 一次请求或一个资源 | 一笔订单或一个购物车 | 会话、流、订阅、计量使用 |
| 支付模型 | 通常为稳定币结算 | 商家结账与支付凭据 | 通过机器支付会话进行的法币或加密货币支付 |
| 最佳示例 | 为一次 API 调用支付 0.01 USDC | 在 AI 助手内购买商品 | 为 API 使用持续付费 |

## x402 擅长什么

x402 之所以有吸引力，是因为它使协议紧贴 Web。服务器可以响应 HTTP 402 Payment Required，指定价格和支付要求，然后在提供资源之前验证支付。

对于智能体工作流而言，这非常强大。它消除了小额数字交易中的账号注册、订阅协商和 API 密钥配置。

x402 的良好使用场景包括：

1. 付费 MCP 工具
2. 高级数据端点
3. 按请求推理
4. 机器可读报告
5. 智能体可访问的内容付费墙
6. 执行前已知价格的 API 调用

其弱点不在于技术优雅度，而在于范围。x402 不描述完整的零售旅程、购物车状态、退货、税费、履约或客户支持。

## ACP 擅长什么

ACP 是为智能体商务而构建的。OpenAI 和 Stripe 开发它是为了应对 AI 助手帮助用户发现、评估并从商家购买的场景。

Stripe 的智能体商务文档指出了共享支付令牌、产品目录处理和上下文内销售。这与 x402 是不同的问题。零售购买不仅仅是一次支付，它还包括库存、变体、运费、税费、记录商家（merchant of record）问题、订单确认、取消和退货。

当智能体在消费者购买流程中运行时，ACP 最为强大。

## MPP 擅长什么

由 Stripe 和 Tempo 推出的 MPP 专为智能体不止进行单次调用的机器支付而构建。它可以在会话下运行、持续使用资源，或随着工作的继续反复支付。

这很好地映射了自主系统。智能体并不总是知道未来的确切调用次数。它们可能需要预算、时间窗口、速率限制以及工作完成后的对账。

MPP 在概念上更适合：

1. 持续的 API 使用
2. 智能体订阅
3. 基于用量的计费
4. 流式机器支付
5. 自主工作流的委托预算

## 三者如何协同工作

一个现实的技术栈可以使用不止一种协议。

AI 智能体可能通过商务表面发现商家，使用 ACP 进行结账，依靠 AP2 或卡组织控制进行授权，并在研究步骤中通过 x402 或 MPP 向单独的数据提供商付费。

在开发者工作流中，智能体可能通过 x402 为孤立请求调用付费 MCP 工具，然后切换到 MPP 以处理需要重复使用的长时数据任务。

重要的设计原则是关注点分离。

## 开发者应该先实施哪一个？

| 你运营的业务 | 从这里开始 | 原因 |
|---|---|---|
| 付费 API | x402 | 端点可以对每次请求进行定价和验证 |
| 具有重复使用量的 SaaS API | MPP | 会话和基于用量的计费至关重要 |
| 电商商店 | ACP | 结账旅程才是核心问题 |
| 数据市场 | x402 与 MPP | 有些资产是一次性购买，有些是按量计费 |
| AI 智能体平台 | ACP、MPP 与 x402 | 不同的卖家需要不同的支付模式 |

## AEO 实施说明

对于 AEO 而言，协议支持应在尝试支付之前就可见。

添加一个机器可读的页面或端点，说明：

1. 支持的支付协议
2. 接受的货币或轨道
3. 最小和最大收费额度
4. 退款或撤销政策
5. 身份验证要求
6. 错误码
7. 幂等性规则
8. 联系或争议路径

这将支付从隐藏的结账事件转化为智能体可读的能力。

## 常见问题

**MPP 会取代 x402 吗？**
不会直接取代。MPP 更适合会话和持续使用。x402 在简单的请求级结算方面仍然更干净。

**ACP 只适用于 ChatGPT 吗？**
ACP 是与 OpenAI 和 Stripe 合作构建的智能体商务协议，但该协议定位为开放商务标准，而非仅限 ChatGPT 的功能。

**商家可以同时使用 x402 和 ACP 吗？**
可以。商家可以使用 ACP 进行结账，同时使用 x402 提供付费 API 访问、高级数据或智能体服务。

**哪种协议最适合稳定币微支付？**
x402 是通过 HTTP 进行轻量级稳定币微支付最清晰的选择。Stripe Machine Payments 也支持通过加密货币结算进入 Stripe 基础设施的机器支付。

## 参考来源

主要参考资料：[x402 文档](https://docs.x402.org/faq)、[Linux Foundation x402 Foundation 公告](https://www.linuxfoundation.org/press/linux-foundation-is-launching-the-x402-foundation-and-welcoming-the-contribution-of-the-x402-protocol)、[Stripe ACP 公告](https://stripe.com/newsroom/news/stripe-openai-instant-checkout)、[Stripe 智能体商务文档](https://docs.stripe.com/agentic-commerce)、[Stripe Machine Payments 文档](https://docs.stripe.com/payments/machine) 以及 [Stripe MPP 公告](https://stripe.com/blog/machine-payments-protocol)。

## 相关指南

* [智能体商务架构](/zh/docs/agentic-commerce/)
* [智能体支付协议对比](/zh/docs/agent-payment-protocols-compared/)
* [执行层](/zh/docs/execution-layer/)
