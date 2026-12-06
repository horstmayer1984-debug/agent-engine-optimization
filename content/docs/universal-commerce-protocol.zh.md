---
title: "Universal Commerce Protocol (UCP)：实用指南"
metaTitle: "Universal Commerce Protocol (UCP)：实用指南"
date: 2026-05-17
weight: 253
category: "Architecture"
description: "了解什么是 Universal Commerce Protocol，UCP 如何处理智能体商务工作流，以及商家在采用前应准备什么。"
metaDescription: "了解什么是 Universal Commerce Protocol，UCP 如何处理智能体商务工作流，以及商家在采用前应准备什么。"
summary: "面向商家和开发者的实用 UCP 指南，涵盖能力协商、结账、履约、传输灵活性以及 AEO 启示。"
keywords:
  - Universal Commerce Protocol
  - UCP 商务
  - UCP AI 智能体
  - 智能体商务协议
  - 面向智能体的商务
---

# Universal Commerce Protocol (UCP)：实用指南

Universal Commerce Protocol（UCP）是由 Shopify 和 Google 联合开发的开放商务标准，用于智能体驱动的购物。它旨在让商家和智能体能够协商能力、处理标准化的商务操作，并完成发现、结账、订单和售后等工作流，而无需为每一个新的 AI 表面重建定制集成。

## UCP 的作用

Shopify 将 UCP 描述为用于将商务与智能体集成的协议。其官方资料强调通用原语、标准化操作、自定义扩展、动态协商、开放支付和传输灵活性。

主要参考来源：

- [Shopify：Universal Commerce Protocol](https://www.shopify.com/ucp)
- [Shopify Engineering：构建 Universal Commerce Protocol](https://shopify.engineering/UCP)
- [UCP 规范](https://ucp.dev/)

## 一张表看懂 UCP

| UCP 能力 | 重要原因 |
|---|---|
| 动态协商 | 智能体和商家可以声明各自支持的内容 |
| 标准化操作 | 结账和订单等常见流程变得可复用 |
| 自定义扩展 | 商家可以表达折扣、履约或特殊规则 |
| 开放支付 | 支付处理方通过协商确定，而非硬编码 |
| 多传输支持 | 业务逻辑可跨 REST、GraphQL、JSON-RPC、A2A 或 MCP 运行 |

## 为什么商家应该关注

传统电商集成假设店面是主要接口。智能体商务改变了这一点。商家可能需要服务来自搜索、聊天、钱包或助手的购物智能体，同时保持相同的折扣、运费、支付和履约规则。

UCP 之所以重要，是因为它试图标准化商务层，而不是迫使每个商家为每个智能体平台构建一次性连接器。

[智能体商务指南](/zh/docs/agentic-commerce/)解释了这一战略转变。[智能体商务执行指南](/zh/docs/agentic-commerce-execution/)涵盖了发现之后所需的后端工作。

## UCP vs 普通 API

| 普通 API 集成 | UCP 方式 |
|---|---|
| 特定于商家的端点 | 共享的商务语义 |
| 定制化的发现机制 | 能力协商 |
| 支付假设通常被写死 | 开放的支付处理方 |
| 按合作伙伴重建 | 跨受支持的智能体复用 |
| 传输绑定于具体实现 | 传输灵活的模型 |

UCP 并不会消除对优质 API 的需求。它为商务操作提供了共享语言，使智能体能够推理商家支持什么。

## 商家应该准备什么

在推出任何协议之前，先打好基础：

1. 准确的产品目录
2. 当前的价格与库存状态
3. 确定性的购物车与结账逻辑
4. 运费与税费规则
5. 退货与取消政策
6. 订单状态可见性
7. 自动化操作的可审计性

这些准备工作与[电商 AEO 指南](/zh/docs/aeo-ecommerce/)高度重叠，因为如果底层数据含糊不清，智能体就无法安全地完成商务交易。

## UCP 在技术栈中的位置

| 层级 | 示例角色 |
|---|---|
| 读取层 | 产品页面、结构化数据、`llms.txt` |
| 能力层 | UCP 商家配置文件与支持的操作 |
| 执行层 | 结账、订单提交、履约更新 |
| 支付层 | 协商的支付处理方或伴随协议 |

UCP 并不是智能体商务中唯一的协议。[UCP vs ACP vs MCP 对比](/zh/docs/ucp-vs-acp-vs-mcp/)展示了它在 ChatGPT 原生结账和工具访问协议旁边的位置。

## 常见问题

### UCP 只适用于 Shopify 商家吗？

不是。Shopify 将其定位为与 Google 联合开发的开放协议，面向更广泛的商务生态系统开放。

### UCP 会取代支付处理商吗？

不会。Shopify 描述的是开放支付和协商的支付处理方，而不是单一的强制处理商。

### UCP 只涉及结账吗？

不是。官方资料包括发现、结账、订单和售后流程。

### 商家应该先做什么？

在追逐协议集成之前，先让产品、价格、库存和订单规则实现机器可读。

## 总结

UCP 之所以重要，是因为它将商务从一次性集成问题转化为可复用的协议问题。已经拥有干净产品数据和确定性运营的商家，在渠道需求真正到来时将处于更有利的位置。
