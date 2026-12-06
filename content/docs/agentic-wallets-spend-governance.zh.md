---
title: "智能体钱包与支出治理：AI 智能体如何安全支付"
metaTitle: "智能体钱包与支出治理"
date: 2026-05-25
weight: 153
category: "Architecture"
description: "了解智能体钱包、支出限额、令牌化、审计追踪和策略控制如何使 AI 智能体支付对商户和用户更安全。"
metaDescription: "了解智能体钱包、支出限额、令牌化、审计追踪和策略控制如何使 AI 智能体支付对商户和用户更安全。"
summary: "智能体钱包与支出治理实用指南，涵盖 Fireblocks、AP2、Mastercard Agent Pay、委托权限、稳定币和审计控制。"
keywords:
  - 智能体钱包
  - 支出治理
  - AI 智能体支付
  - 委托钱包
  - 智能体支付控制
---

# 智能体钱包与支出治理：AI 智能体如何安全支付

智能体钱包让 AI 智能体能够在用户或组织设定的规则内进行支付。支出治理则是控制层：预算、商户限额、令牌作用域、审计日志、合规检查和撤销机制。没有这些控制，智能体支付对于日常商业而言风险过高。

## 为什么钱包正在发生变化

人类钱包假设由一个人批准每次购买；智能体钱包假设个人或企业将有限的权限委托给软件。

这产生了一个新的设计问题：

- 智能体需要足够的权限来完成任务。
- 用户需要确信智能体不会超支。
- 商户需要证明智能体被允许购买。
- 发卡行、PSP 或钱包提供商需要审计追踪。

Fireblocks 的 Agentic Payments Suite 和 Mastercard Agent Pay 都指向了这一转变。

## 支出治理控制

| 控制项 | 示例 |
|---|---|
| 金额限额 | 智能体每次购买最多可花费 50 美元 |
| 商户范围 | 智能体只能从经批准的供应商处购买 |
| 品类范围 | 智能体可以购买办公用品，不能购买电子产品 |
| 时间窗口 | 权限在七天后过期 |
| 用途范围 | 智能体可以为某一个 SKU 系列补货 |
| 审批阈值 | 超过限额需要人工审核 |
| 撤销 | 用户可以禁用智能体令牌或钱包授权 |
| 审计追踪 | 每项操作都记录意图、支付和结果 |

这些控制是 [执行层](/zh/docs/execution-layer/) 的核心。

## 银行卡令牌 vs 稳定币钱包

| 模式 | 优势 | 约束条件 |
|---|---|---|
| 银行卡网络令牌化 | 熟悉的商户受理、发卡行控制、争议规则 | 需要智能体身份和授权信号 |
| 稳定币钱包 | 可编程结算和机器原生流程 | 需要合规、托管和对账控制 |
| 账户信用 | 适用于 SaaS 和 API | 局限于单一平台 |
| 银行转账/实时轨道 | 适用于拥有快速账户支付的市场 | 可用性和退款逻辑各不相同 |

[智能体支付协议对比](/zh/docs/agent-payment-protocols-compared/) 绘制了协议层，而本页面专注于钱包控制层。

## 对商户的影响

商户应预期收到更多具有以下特征的交易：

- 智能体代表用户行事
- 支付工具具有作用域限制
- 请求包含意图证据
- 策略限额影响授权
- 争议依赖于智能体日志

这意味着结账系统应存储比普通银行卡授权更多的上下文。

## 现在需要准备什么

1. 为智能体身份和授权参考添加字段。
2. 将购物车、支付和履约事件一起记录。
3. 决定哪些产品可以由委托智能体购买。
4. 定义需要人类确认的高风险品类。
5. 审查针对智能体发起交易的欺诈规则。
6. 保持退款和取消状态的机器可读性。

[Fireblocks Agentic Payments Suite](/zh/docs/fireblocks-agentic-payments-suite/) 文章介绍了一个基础设施示例。

## 常见问题

### 智能体钱包是普通的数字钱包吗？

不是。它是一种委托钱包或支付设置，AI 智能体可以在明确的限额内行事。

### 智能体钱包可以使用银行卡吗？

可以。Mastercard 描述了用于限定范围的银行卡网络支付的智能体令牌和 Agent Pay。AP2 也包含银行卡和 x402 示例。

### 智能体钱包可以使用稳定币吗？

可以。Fireblocks 描述了用于在既定限额和审计追踪内进行稳定币支付的智能体钱包。

### 最大的风险是什么？

无边界的权限。智能体钱包需要严格的支出限额、用途范围、撤销机制和可靠的日志。

## 资料来源

主要来源：[Fireblocks Agentic Payments Suite announcement](https://www.prnewswire.com/news-releases/fireblocks-joins-x402-foundation-launches-agentic-payments-suite-302777251.html)、[AP2 documentation](https://ap2-protocol.org/)、[Mastercard Verifiable Intent](https://www.mastercard.com/europe/en/news-and-trends/stories/2026/verifiable-intent.html) 以及 [Mastercard AI-powered shopping white paper](https://www.mastercard.com/content/dam/mccom/eu/news-and-trends/business-thought-leadership/digital-payments/pdfs/Get_ready_for_AI-powered_shopping_experiences.pdf)。
