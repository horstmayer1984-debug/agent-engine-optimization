---
title: "智能体商业争议证据：AI 购买的审计追踪"
metaTitle: "智能体商业争议证据"
date: 2026-05-25
weight: 157
category: "Analysis"
description: "了解为什么智能体商业需要更好的争议证据、AP2 和 Verifiable Intent 如何创建审计追踪，以及商户应该记录什么。"
metaDescription: "了解为什么智能体商业需要更好的争议证据、AP2 和 Verifiable Intent 如何创建审计追踪，以及商户应该记录什么。"
summary: "智能体商业争议证据指南，涵盖审计追踪、可验证意图、委托书、拒付、商户日志和用户控制。"
keywords:
  - 智能体商业争议证据
  - AI 购买拒付
  - AP2 审计追踪
  - Verifiable Intent 争议
  - 智能体支付证据
---

# 智能体商业争议证据：AI 购买的审计追踪

智能体商业争议证据是证明用户授权了什么、智能体请求了什么、商户返回了什么、批准了什么支付以及履约了什么的记录。随着智能体获得购买权限，商户和支付提供商需要能够解释交易的审计追踪，而无需依赖猜测。

## 为什么争议随着 AI 智能体而改变

传统电商有可见的人类点击，而智能体商业可能没有。用户可能只给出一个高层次的指令，智能体进行解释，随后购买在策略范围内发生。

这产生了新的争议问题：

- 用户是否授权了这个类别？
- 智能体是否保持在预算之内？
- 商户是否更改了购物车？
- 支付是否与最终购物车绑定？
- 用户当时是在场还是不在场？
- 交付是否已完成？

AP2 和 Verifiable Intent 都专注于使意图和授权可证明。

## 证据层级

| 层级 | 所需证据 |
|---|---|
| 用户指令 | 用户允许了什么 |
| 智能体操作 | 智能体请求了什么 |
| 商户响应 | 购物车、价格、费用、条款和可用性 |
| 支付授权 | 支付委托书或凭证证据 |
| 履约 | 发货、交付、退款、退货状态 |
| 策略决策 | 商户接受、拒绝或升级的原因 |

这与 [智能体认证](/zh/docs/agentic-authentication-commerce/) 和 [智能体钱包](/zh/docs/agentic-wallets-spend-governance/) 相衔接。

## AP2 与委托书

AP2 文档将结账委托书（checkout mandates）和支付委托书（payment mandates）描述为可验证的数字凭证。核心思想是系统可以保留意图、购物车和支付授权的加密记录。

这并不能消除所有争议，但它改变了证据标准。生态系统不再询问是谁点击了按钮，而是可以询问什么是被授权的，以及交易是否与之匹配。

## Mastercard Verifiable Intent

Mastercard 将 Verifiable Intent 描述为一个在保护隐私的记录中将身份、意图和操作关联起来的信任层。它旨在提供用户、商户和发卡行在出现问题时可以依赖的证明。

对于商户而言，这意味着争议准备早在支付捕获之前就开始了——它始于意图和购物车条款形成之时。

## 商户日志记录清单

1. 智能体身份或来源。
2. 用户授权参考。
3. 意图范围和约束条件。
4. 购物车明细、税费、运费和其他费用。
5. 价格有效期时间戳。
6. 支付授权参考。
7. 策略决策和原因代码。
8. 履约状态。
9. 退货和退款事件。
10. 客服联系和升级记录。

[商户智能体策略引擎](/zh/docs/merchant-agent-policy-engine/) 指南解释了策略日志记录。

## 常见问题

### 智能体商业争议仅仅是支付争议吗？

不是。它们可能涉及错误的产品、被误解的意图、交付失败、退款分歧、忠诚度不匹配或未经授权的委托。

### AP2 能防止拒付吗？

没有任何协议能防止所有争议。AP2 可以改进授权和问责制的证据链。

### 为什么 Verifiable Intent 很重要？

它提供了用户授权内容以及智能体如何行动的防篡改记录，能够支持信任和争议解决。

### 商户应该首先记录什么？

从意图参考、购物车内容、价格有效期、支付授权、策略决策和履约状态开始。

## 资料来源

主要来源：[AP2 documentation](https://ap2-protocol.org/)、[Google AP2 donation to FIDO](https://blog.google/products-and-platforms/platforms/google-pay/agent-payments-protocol-fido-alliance/)、[Mastercard Verifiable Intent](https://www.mastercard.com/europe/en/news-and-trends/stories/2026/verifiable-intent.html) 以及 [FIDO trusted AI agent standards](https://fidoalliance.org/fido-alliance-to-develop-standards-for-trusted-ai-agent-interactions/)。
