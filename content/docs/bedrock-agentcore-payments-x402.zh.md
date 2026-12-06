---
title: "Amazon Bedrock AgentCore Payments：为何托管式 x402 正在改变智能体商业"
metaTitle: "Bedrock AgentCore Payments 与 x402"
date: 2026-05-12
weight: 225
category: "Architecture"
description: "Amazon Bedrock AgentCore Payments 预览版为自主智能体交易增加了托管式 x402 处理、钱包连接、支出限额和可观测性。"
metaDescription: "Amazon Bedrock AgentCore Payments 预览版为自主智能体交易增加了托管式 x402 处理、钱包连接、支出限额和可观测性。"
summary: "关于 AgentCore Payments、其 x402 角色以及对机器可付费服务的 AEO 启示的实用指南。"
keywords:
  - Amazon Bedrock AgentCore Payments
  - AgentCore payments x402
  - AWS 托管 x402
  - 自主智能体支付
  - AI 智能体商业基础设施
---

# Amazon Bedrock AgentCore Payments：为何托管式 x402 正在改变智能体商业

Amazon 于 2026 年 5 月 7 日宣布推出 Bedrock AgentCore Payments 预览版。该服务之所以重要，是因为它在智能体运行时内部处理 x402 支付协商、钱包身份验证、支付执行、支出限额和可观测性。对于 AEO 而言，这将机器支付从协议概念推向了托管式执行层原语。

## AgentCore Payments 的功能

AWS 将 AgentCore Payments 描述为一种让智能体自主为 API、MCP 服务器、网页内容和其他智能体付费的基础设施。开发者连接 Coinbase CDP 钱包或 Stripe Privy 钱包，定义会话级支出限额，然后由 AgentCore 管理其余的支付闭环。

| 步骤 | 发生的事情 |
|---|---|
| 1. 请求付费资源 | 智能体到达需要支付的端点 |
| 2. 返回 HTTP 402 | 端点发出 x402 支付要求信号 |
| 3. AgentCore 进行协商 | AWS 处理 x402 协议流程和钱包身份验证 |
| 4. 执行支付 | 在不中断推理闭环的情况下完成稳定币支付和凭证交付 |
| 5. 应用限额与遥测 | 支出规则、日志、指标和追踪保持可见 |

AWS 还表示，AgentCore Gateway 暴露了 Coinbase x402 Bazaar MCP 服务器，使智能体能够访问一个庞大的可搜索 x402 端点清单。

## 为什么这对 AEO 很重要

如果智能体没有一种干净的方式进行支付，一个对智能体可读的网站在最后一步仍然会失败。这正是托管式支付基础设施试图填补的空白。

AgentCore Payments 与 AEO 技术栈的三个部分相关：

1. **可发现性（Discoverability）：** 报价仍必须有文档记录且机器可读。
2. **可执行性（Executability）：** 智能体必须能够访问资源并完成支付，而无需手动结账步骤。
3. **可验证性（Verifiability）：** 运营者在交易后需要支出控制和执行日志。

如需更广泛的背景，请参阅 [Agent Engine Optimization](/zh/docs/what-is-aeo/)、[执行层](/zh/docs/execution-layer/) 以及 [智能体支付协议对比](/zh/docs/agent-payment-protocols-compared/)。

## AgentCore Payments vs 原生 x402 集成

| 问题 | 原生 x402 集成 | AgentCore Payments 预览版 |
|---|---|---|
| 谁处理支付协商？ | 您的应用程序代码 | AWS AgentCore |
| 钱包处理 | 自定义 | Coinbase CDP 或 Stripe Privy 连接 |
| 支出治理 | 自定义预算与规则 | 会话级支出限额 |
| 运行时可观测性 | 您自行构建 | AgentCore 环境中的日志、指标与追踪 |
| 最佳适用场景 | 协议原生构建者 | 希望获得托管式智能体支付运维的团队 |

这并不会使原生 x402 失去意义。它为希望获得兼容 x402 的行为、但又不想自己维护完整编排界面的团队创造了一条托管路径。

## 对智能体可读服务的实际启示

如果您销售专为自主客户端设计的 API、高级数据、付费 MCP 工具或内容，AgentCore Payments 会改变您同时看待产品页面和端点的方式。

端点需要具备：

| 要求 | 重要性 |
|---|---|
| 清晰的支付语义 | 智能体需要确定性的成本预期 |
| 稳定的响应 Schema | 支付和重试逻辑变得更加安全 |
| 机器可读的文档 | 智能体必须在调用前理解资源 |
| 明确的速率与支出指导 | 买家需要预算控制 |
| 可验证的收据或日志 | 运营者需要问责制 |

这正是 AEO 超越文案撰写的地方。机器可付费服务应当将有用的内容与确定性的执行指令配对。

相关站内阅读：[x402 智能体支付](/zh/docs/x402-agent-payments/)、[x402 vs ACP vs MPP](/zh/docs/x402-vs-acp-vs-mpp/) 以及 [AP2 vs x402](/zh/docs/ap2-vs-x402/)。

## 状态与限制

**协议状态：** x402 仍然是 AWS 为这些流程重点强调的支付交互模式。  
**产品状态：** AgentCore Payments 处于预览版阶段，尚未正式发布（GA）。  
**区域状态：** AWS 列出的预览版可用区域包括美国东部（弗吉尼亚北部）、美国西部（俄勒冈）、欧洲（法兰克福）和亚太地区（悉尼）。  
**限制：** AgentCore Payments 解决了托管交易基础设施问题，但不能替代商户策略设计、定价清晰度或智能体可读的服务文档。

## 常见问题

**什么是 Amazon Bedrock AgentCore Payments？**  
它是 AgentCore 中的一项预览功能，允许智能体通过托管支付编排为机器可消费的资源付费。

**AgentCore Payments 使用 x402 吗？**  
是的。AWS 表示它在支付流程中处理 HTTP 402 和 x402 协议协商。

**支持哪些钱包？**  
AWS 在其公告材料中提到了 Coinbase CDP 和 Stripe Privy 钱包连接。

**AgentCore Payments 已经具备生产就绪度了吗？**  
AWS 将其标记为预览版。任何实施计划都应明确说明这一点。

**为什么这对 AEO 很重要？**  
因为当发现、执行、支付和验证协同设计时，付费服务对智能体而言会变得更加可用。

## 参考来源

主要参考资料：[AWS 最新动态：AgentCore Payments 预览版](https://aws.amazon.com/about-aws/whats-new/2026/04/amazon-bedrock-agentcore-payments-preview/)、[AWS 机器学习博客：推出 Amazon Bedrock AgentCore Payments](https://aws.amazon.com/blogs/machine-learning/agents-that-transact-introducing-amazon-bedrock-agentcore-payments-built-with-coinbase-and-stripe/)、[Amazon Bedrock AgentCore 常见问题](https://aws.amazon.com/bedrock/agentcore/faqs/) 以及 [Amazon Bedrock AgentCore 定价](https://aws.amazon.com/bedrock/agentcore/pricing/)。
