---
title: "面向商业的智能体认证：FIDO、AP2 与 Verifiable Intent"
metaTitle: "面向商业的智能体认证"
date: 2026-05-25
lastmod: 2026-11-28
weight: 152
category: "Architecture"
description: "了解面向商业的智能体认证如何兴起，FIDO、AP2 和 Verifiable Intent 如何支持委托购买，以及商户应做哪些准备。"
metaDescription: "为什么凭证共享对 AI 智能体行不通，以及 FIDO、AP2 和 Verifiable Intent 如何实现委托购买——附 2026 年 11 月美国银行责任规则。"
summary: "商业智能体认证指南，涵盖 FIDO 工作组、AP2 委托书、Mastercard Verifiable Intent、身份、隐私和商户信任。"
keywords:
  - 商业智能体认证
  - FIDO 智能体认证
  - Verifiable Intent
  - AP2 智能体支付
  - 商业智能体身份
---

# 面向商业的智能体认证：FIDO、AP2 与 Verifiable Intent

智能体认证是证明用户授权 AI 智能体采取行动的信任层。它之所以重要，是因为商业涉及真实资金、库存、忠诚度和责任。AP2、Verifiable Intent 和 FIDO 的智能体认证工作正在围绕一个核心需求趋同：使委托意图明确、可验证、私密且可审计。

## 为什么常规登录不够用

传统结账假设人类在场。他们登录、点击购买、进行身份验证并付款。智能体商业改变了这一点。智能体可能在用户的规则范围内搜索、构建购物车并执行购买。

这引发了新的问题：

- 是谁授权了智能体？
- 智能体被允许做什么？
- 用户当时是在场还是不在场？
- 商户收到的意图是否与用户发出的一致？
- 如果交易发生争议，存在什么证据？

[AP2 文档](https://ap2-protocol.org/) 将此表述为对可验证意图和审计追踪的需求。

### 为什么凭证委托现在已成为法律责任（2026 年 11 月）

2026 年底，美国主要金融机构从不鼓励密码共享转变为将其设为明确的合同和责任边界。JPMorgan Chase 的数字服务协议（2026 年 10 月 27 日生效）禁止外部 AI 使用客户登录凭证，并将访问限制在经批准的 API；而 Wells Fargo 的在线访问协议（2026 年 11 月 24 日生效）警告称，使用第三方 AI 智能体“风险自负（AT YOUR OWN RISK）”，客户需对未经授权、非预期或错误的操作承担责任。

这使得基于标准的委托变得至关重要。FIDO 的智能体认证工作、Google 的 AP2 委托书和 Mastercard 的 Verifiable Intent 为商户和银行提供了范围、身份和用户同意的加密证明，而不是将人类密码交给智能体——这与 [金融服务 AEO](/zh/docs/aeo-for-financial-services/)、[智能体安全与身份](/zh/docs/agent-security-agent-access-and-identity/) 以及 [AP2 vs x402](/zh/docs/ap2-vs-x402/) 架构保持一致。

## FIDO 正在做什么

FIDO Alliance 宣布开展可信 AI 智能体交互与商业的相关工作。其中包括一个智能体认证技术工作组（Agentic Authentication Technical Working Group），专注于用户如何在强认证、隐私和安全的前提下将操作委托给 AI 智能体。

Google 还宣布将 AP2 捐赠给 FIDO，Mastercard 的 Verifiable Intent 框架也正在被贡献到同一标准路径中。

对于商户而言，信号十分明确：智能体身份和委托认证正在成为商业基础设施。

## AP2 vs Verifiable Intent vs FIDO

| 层级 | 作用 |
|---|---|
| AP2 | 带有结账和支付委托书的支付授权协议 |
| Verifiable Intent | 在保护隐私的记录中将身份、意图和操作关联起来的信任层 |
| FIDO | 认证及相关智能体交互工作的标准机构 |
| 商户系统 | 执行政策、结账、履约和支持决策 |

这与 [AP2 vs x402](/zh/docs/ap2-vs-x402/) 以及 [Visa TAP vs Mastercard Agent Pay](/zh/docs/visa-tap-mastercard-agent-pay/) 相衔接。

## 商户实施影响

商户应准备存储和验证：

- 智能体身份或已验证智能体状态
- 用户授权状态
- 意图范围
- 购物车参考
- 支付委托书参考
- 策略决策
- 带时间戳的审计事件
- 撤销和取消状态

这不仅仅是一项支付功能。它影响客服、欺诈预防、退款、忠诚度和合规性。

## 认证就绪检查表

| 商户问题 | 为什么重要 |
|---|---|
| 我们能区分人类会话和智能体会话吗？ | 策略和风险不同 |
| 我们能验证是谁授权了智能体吗？ | 委托购买需要证明 |
| 我们能看到意图范围吗？ | 智能体必须保持在约束范围内 |
| 我们能存储审计证据吗？ | 争议需要事实 |
| 用户能撤销智能体权限吗？ | 控制权必须保留在用户手中 |

[智能体商业争议证据](/zh/docs/agentic-commerce-dispute-evidence/) 页面深入探讨了审计层。

## 常见问题

### 智能体认证与支付认证相同吗？

不同。支付认证验证支付操作；智能体认证还需要验证委托关系、范围、智能体身份和用户意图。

### 为什么 FIDO 很重要？**

FIDO 在构建开放认证标准方面拥有丰富经验。其新工作组可以帮助智能体商业避免碎片化的专有信任系统。

### 这对每个商户都准备好了吗？

还没有。大多数商户应首先准备好产品数据、政策和结账可观测性，同时关注 AP2、Verifiable Intent 和 FIDO 的采用情况。

### 这如何影响 AEO？

智能体需要可信的执行路径。认证是可读内容与安全操作之间的关键关卡之一。

### 为什么用户不能直接把登录凭证交给 AI 购物或银行智能体？

共享凭证违反了主要服务条款，并将全部责任转移给用户。2026 年底，JPMorgan Chase（2026 年 10 月 27 日生效）和 Wells Fargo（2026 年 11 月 24 日生效）均更新了协议，规定客户需对第三方 AI 智能体使用其登录凭证采取的未经授权、非预期或错误操作承担全部风险。

## 资料来源

主要来源：[FIDO on trusted AI agent interactions](https://fidoalliance.org/fido-alliance-to-develop-standards-for-trusted-ai-agent-interactions/)、[Google AP2 donation to FIDO](https://blog.google/products-and-platforms/platforms/google-pay/agent-payments-protocol-fido-alliance/)、[AP2 documentation](https://ap2-protocol.org/) 以及 [Mastercard Verifiable Intent](https://www.mastercard.com/europe/en/news-and-trends/stories/2026/verifiable-intent.html)。
