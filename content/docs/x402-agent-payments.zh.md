---
title: "x402 如何在 2026 年改变 Agent Engine Optimization"
metaTitle: "x402 如何在 2026 年改变 Agent Engine Optimization"
date: 2026-04-12
lastmod: 2026-11-28
weight: 70
category: "Analysis"
description: "x402 为 AEO 补齐了缺失的经济层。AI 智能体现在可以在单一 HTTP 流程中使用稳定币完成发现、行动与支付。这如何变革智能体就绪度。"
metaDescription: "了解 x402 如何让 AI 智能体在单一 HTTP 流程中按请求付费——使用稳定币或通过 AgentCore 在 AWS Marketplace 进行美元计费（2026 年 11 月）。"
summary: "x402 将 AEO 从可发现性与行动转变为可变现的自主经济。智能体通过 HTTP 402 使用 USDC 按请求付费，无需账号、会话或人工审批。"
keywords:
  - x402 智能体支付
  - x402 AEO
  - HTTP 402 AI 智能体
  - 智能体微支付
  - 自主智能体经济
  - USDC 智能体支付
---

x402 将 Agent Engine Optimization 从可发现性与行动转变为一个完全可变现的自主经济体。它使 HTTP 402（Payment Required）成为原生支付层，AI 智能体可以通过稳定币即时使用。无需账号，无需会话，无需人工审批。

直到 2026 年 4 月，AEO 都专注于三个层级：发现（llms.txt、Agent Cards）、理解（结构化数据、schema 标记）和行动（MCP 端点、API）。x402 补齐了第四层：支付。智能体现在可以在一个流畅的 HTTP 流程中发现你的服务、理解它、对其采取行动并为其付费。

## x402 支付流程如何运作

该流程包含三个步骤。

第一步：智能体向你的端点发送正常的 HTTP 请求。第二步：你的服务器返回 402 响应，附带一个结构化 JSON 正文，其中包含价格、接受的代币（Base 或 Solana 上的 USDC）、收款钱包地址和支付条款。第三步：智能体构建一个带有支付证明的 X-PAYMENT 标头，重试请求并获得访问权限。

整个往返耗时不到两秒。交易手续费低于 0.001 美元。无需创建账号，无需会话管理，无需支付表单。

对于智能体而言，这就像身份验证一样毫无摩擦。对于网站运营者而言，每一次 API 调用或内容请求都变成了自动收入。

## 为什么这对 AEO 架构很重要

在 x402 出现之前，将智能体流量变现需要传统的订阅模式或 API 密钥管理。两者都假设流程中的某个环节有一个人类去注册、输入支付详情并管理账号。

智能体流量并不是这样运作的。一个通过 MCP 发现你的高级数据流、提取了工具 schema 并希望立即调用它的自主智能体，不应该为了注册账号而暂停。x402 消除了这种暂停。

这改变了智能体就绪型网站的商业模式。你不再是向可能使用智能体的人类出售订阅，而是直接按请求向智能体出售访问权限。定价可以非常精细：一次数据查询 0.001 美元，一次计算操作 0.01 美元，一份高级分析 0.10 美元。

## x402 Foundation 与生态系统

Coinbase 于 2026 年 4 月 2 日将 x402 移交给了 Linux Foundation。创始成员包括 Google、Stripe、AWS、Visa、Mastercard、Shopify 和 Microsoft。开放规范确保没有任何一家公司能够控制支付层。

Base（Coinbase 的 Layer 2 网络）凭借亚秒级最终确认和近乎为零的手续费，处理了约 75% 的 x402 交易量。Solana 是第二活跃的链。

Nevermined 于 2026 年 4 月 9 日推出了智能体银行卡支付，将 x402 与 Visa 轨道结合，供需要使用传统支付基础设施的智能体使用。

### 无需加密钱包的美元计费：AWS Marketplace（2026 年 11 月）

2026 年 11 月 19 日，AWS 推出了对支持 x402 的 AWS Marketplace 产品的支持，通过 Amazon Bedrock AgentCore 支付实现美元计费。企业买家无需让 AI 智能体持有加密货币钱包或管理链上代币，即可通过 HTTP 402 按请求付费，并将费用直接结算在常规 AWS 账单上，而卖家则照常接收标准的 AWS Marketplace 付款。

**AWS Marketplace x402 流程如何运作（据 AWS）：**
1. **签名报价：** 智能体请求受保护的 API 或 MCP 端点，并收到包含以美元计价的加密签名报价的 HTTP `402` 响应。
2. **验证与令牌：** Amazon Bedrock AgentCore 验证报价和买家权限（通过 `AWSServiceRoleForMarketplaceAgenticCommerce` IAM 角色）并签发支付令牌。
3. **执行与计费：** 卖家使用 `AWS Marketplace x402 SDK` 验证令牌，在同一 HTTP 流程中提供资源，并将美元费用计入买家的 AWS 账单。

这为那些合规政策禁止在[执行层](/zh/docs/execution-layer/)持有加密资产的企业团队扩展了 [AP2 vs x402](/zh/docs/ap2-vs-x402/) 和[智能体商务](/zh/docs/agentic-commerce/)技术栈。

**网站运营者现在应该做什么：**
- 如果你在 AWS Marketplace 上架了 API、数据流或 MCP 服务器，请评估 `AWS Marketplace x402 SDK`，以便在 USDC 之外提供美元按请求计费。
- 保持你的 HTTP 402 响应 schema 机器可读，以便智能体知道是附加链上 `X-PAYMENT` 证明还是 AgentCore 支付令牌。
- 在端点元数据和 `llms.txt` 中同时记录法币（AWS Marketplace 美元）和稳定币结算选项。

## 对比：x402 之前与之后的 AEO

| 维度 | x402 之前的 AEO | 启用 x402 的 AEO |
|---|---|---|
| 智能体交互 | 发现与行动 | 自主发现、行动与支付 |
| 变现方式 | 订阅或广告 | 按请求的原生微支付 |
| 成功指标 | API 调用与引用 | 智能体驱动的收入与留存 |
| 支付摩擦 | 需要创建账号 | 零摩擦，单个 HTTP 标头 |
| 收入颗粒度 | 按月或按年 | 按请求或按操作 |

## 这对网站运营者意味着什么

如果你已经拥有带有 MCP 端点和操作 schema 的[执行层](/zh/docs/execution-layer/)，添加 x402 就是将智能体流量转化为收入的最后一步。其中间件非常轻量（详情见 [x402 实施指南](/zh/docs/implementing-x402/)）。

如果你仍在构建读取层，请先专注于读取层。x402 变现的是执行层。没有可发现、可操作的内容，就没有可变现的基础。

[智能体原生商业模式文章](/zh/docs/agent-native-business-models/)解释了 x402 如何融入从注意力经济向按任务付费经济的更广泛转变。

---

## 常见问题

**什么是 x402？**
一个使用 HTTP 状态码 402（Payment Required）在 AI 智能体与 Web 服务之间实现即时微支付的开放协议。智能体直接通过 HTTP 使用稳定币（主要是 USDC）支付。

**实施 x402 需要加密货币基础设施吗？**
不再在所有情况下都需要。虽然 x402 起源于稳定币结算，但 AWS 于 2026 年 11 月 19 日通过 Amazon Bedrock AgentCore 支付为支持 x402 的 AWS Marketplace 产品推出了美元计费——允许买家在 AWS 账单上结算，卖家无需加密钱包即可接收标准的 AWS Marketplace 付款。

**每次请求可以收取多少费用？**
任意金额。典型范围从简单数据查询的 0.001 美元到复杂计算或高级数据的数美元不等。根据每个端点交付的价值进行定价。

**x402 只适用于 AI 智能体吗？**
该协议适用于任何 HTTP 客户端，但它是专为传统支付流程会造成摩擦的自主机器对机器支付而设计的。人类用户通常更倾向于传统支付方式。

**如果智能体支付失败会怎样？**
服务器会再次返回 402 响应。智能体可以使用修正后的支付重试，或者转向替代服务。支付失败不会授予访问权限。

---

*本文仅出于教育和信息目的探讨支付协议与加密货币基础设施，不构成财务建议。完整条款请参阅我们的[法律免责声明](/zh/docs/disclaimer/)。*

## 主要参考资料

* [Coinbase x402 文档](https://docs.cdp.coinbase.com/x402/welcome)
* [x402 规范仓库](https://github.com/x402-foundation/x402)
