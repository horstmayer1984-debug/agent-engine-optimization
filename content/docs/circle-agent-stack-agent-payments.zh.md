---
title: "Circle Agent Stack：对 AEO 意味着什么"
metaTitle: "Circle Agent Stack：对 AEO 意味着什么"
date: 2026-05-17
weight: 108
category: "Analysis"
description: "Circle Agent Stack 为 AI 智能体提供了钱包、x402 支付、CLI 工具和交易市场。了解它对 AEO 和智能体商业的改变。"
metaDescription: "Circle Agent Stack 为 AI 智能体提供了钱包、x402 支付、CLI 工具和交易市场。了解它对 AEO 和智能体商业的改变。"
summary: "对 Circle Agent Stack、Agent Wallets、Circle CLI、Agent Marketplace、Nanopayments、x402 及其对智能体商业的 AEO 启示的实用分析。"
keywords:
  - Circle Agent Stack
  - Agent Wallets
  - Circle CLI
  - x402 微支付
  - 智能体支付 AEO
---

# Circle Agent Stack：对 AEO 意味着什么

Circle Agent Stack 对 AEO 至关重要，因为它将智能体支付从未来概念转化为具体的开发者技术栈：智能体钱包、命令行支付工具、兼容 x402 的服务以及亚美分级别的 USDC 微支付（Nanopayments）。对于网站所有者而言，实际问题不再仅仅是“智能体能否阅读此页面？”，而是“智能体能否安全地为这项服务付费？”

## Circle 发布了什么

Circle 于 2026 年 5 月 11 日宣布推出 Agent Stack，作为智能体经济的金融基础设施。初始技术栈包括 Agent Wallets、Agent Marketplace、Circle CLI、由 Circle Gateway 驱动的 Nanopayments 以及 Circle Skills。Circle 的开发者文档将该技术栈描述为一种让智能体持有并交易 USDC 及其他代币、发现并支付 x402 服务以及在合规护栏内运作的方式。

有用的主要来源：

- [Circle 公告](https://www.circle.com/blog/introducing-circle-agent-stack-financial-infrastructure-for-the-agentic-economy)
- [Circle Agent Stack 文档](https://developers.circle.com/agent-stack)
- [Circle Nanopayments 文档](https://developers.circle.com/gateway/nanopayments)
- [Circle CLI 文档](https://developers.circle.com/agent-stack/circle-cli)

## 为什么这是一个 AEO 话题

经典 SEO 问的是人类能否发现页面。GEO 问的是回答引擎能否引用它。Agent Engine Optimization 则增加了一个更难的层级：自主系统能否理解报价、检查约束条件、执行操作、完成支付并验证结果。

Circle Agent Stack 直接位于这一[执行层](/zh/docs/execution-layer/)。它不会取代内容优化、Schema 或 [llms.txt](/zh/docs/programming-llms-txt/)。它改变的是发现之后发生的事情：当商户、API 或服务支持正确的支付流程时，智能体可以从评估迈向支付。

## 核心组件与 AEO 启示

| 组件 | 作用 | AEO 启示 |
|---|---|---|
| Agent Wallets | 让智能体在定义的策略内持有和交易资金 | 智能体无需暴露原始私钥或依赖人类结账即可支付 |
| Circle CLI | 为智能体和开发者提供用于钱包、转账、兑换和兼容 x402 API 的命令界面 | 智能体工具变得可脚本化且更易于测试 |
| Agent Marketplace | 帮助智能体发现它们可以评估和付费的服务 | 交易市场可见性成为另一层发现渠道 |
| Nanopayments | 通过 Circle Gateway 实现低至极小金额的无 Gas 费 USDC 支付 | API 调用、数据访问和算力可以按次付费 |
| Circle Skills | 将 Circle 能力作为可调用技能暴露给智能体 | 金融操作成为智能体工具链的一部分 |

最重要的一点是：这不仅仅是一个支付故事，更是一个可发现性故事。如果一项服务能够被智能体找到、定价、支付和确认，它对智能体工作流就会更具吸引力。

## Circle Nanopayments 与 x402 的关系

Circle 表示，Nanopayments 通过使用 Circle Gateway 的批量结算基础设施来支持 x402 协议。在标准 x402 流程中，HTTP 资源可以通过 `402 Payment Required` 模式要求支付。Circle 的版本增加了无 Gas 费的链下授权和批量结算，使极小额支付在经济上变得可行。

对于 AEO 而言，这很重要，因为许多智能体任务是细粒度的：

- 为一次 API 调用付费
- 访问一行数据集
- 运行一次模型推理
- 检索一份文档
- 解锁一个验证结果

传统的结账方式对这些任务来说太重了。银行卡表单、发票或销售电话都不适合需要在几秒钟内完成任务的智能体。

## 网站所有者现在应该做什么

Circle Agent Stack 并不意味着每个网站明天都需要接受 USDC。它意味着团队应当在路线图中区分三个层级。

| 层级 | 需要准备的内容 | 示例 |
|---|---|---|
| 读取层 | 清晰的页面、结构化数据、产品/服务约束 | 带有确切用量单位的定价页面 |
| 能力层 | 机器可读的操作和 API | `get_price`、`create_order`、`verify_access` |
| 支付层 | 智能体可用的支付路径 | x402 或返回确定性确认的支付 API |

在添加支付逻辑之前，请先从 [AEO 实施指南](/zh/docs/implement-aeo/) 和[智能体支付协议对比](/zh/docs/agent-payment-protocols-compared/) 开始。

## 高度契合的使用场景

Circle Agent Stack 最适用于支付频率高且单价低的场景：

- API 货币化
- 高级数据访问
- 模型推理
- 智能体记忆与存储
- 研究工具
- 验证服务
- 计算任务
- 机器对机器交易市场

对于需要人工审核的高价购买、受监管的金融决策或定价前需要长期谈判的服务，则不那么紧迫。

## 风险与限制

切勿将智能体钱包视为允许智能体无限制支出的许可。策略、限额、审计日志和人工升级仍然非常重要。

良好的智能体支付设计应当包含：

- 每日和每次操作的支出限额
- 允许的商户或端点列表
- 幂等性密钥
- 尽可能清晰的退款或撤销策略
- 结构化收据
- 支付失败处理
- 与智能体身份绑定的审计日志

从原型迈向生产时，[x402 治理指南](/zh/docs/x402-governance-security/) 是合适的配套参考。

## 常见问题

### Circle Agent Stack 已经具备生产就绪度了吗？

Circle 已经发布了官方产品和开发者文档，但团队在生产使用前仍应核实当前的可用性、支持的地区以及产品限制。

### Circle Agent Stack 会取代 x402 吗？

不会。Circle 将 Nanopayments 描述为通过 Circle Gateway 赋能 x402。它是 x402 风格支付的一种实施路径，而非对该协议理念的替代。

### 电商商店应该使用 Circle Agent Stack 吗？

大多数商店应当首先修复产品数据、库存状态、定价和结账清晰度。当商店支持智能体结账或付费 API 访问时，智能体钱包才会变得相关。

### AEO 的机遇在哪里？

发布清晰能力并支持智能体可用支付流程的服务，可以被在工作流中需要付费资源的智能体选中。

### 应该在 llms.txt 中添加什么？

仅当支付能力页面真实存在时才添加。包含指向 API 文档、定价、条款、退款规则和支付能力声明的链接。
