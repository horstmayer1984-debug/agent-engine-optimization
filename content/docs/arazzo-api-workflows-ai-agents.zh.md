---
title: "面向 AI 智能体的 Arazzo API 工作流"
metaTitle: "面向 AI 智能体的 Arazzo API 工作流：AEO 指南"
date: 2026-05-17
weight: 222
category: "Architecture"
description: "Arazzo 在 OpenAPI 之上定义了机器可读的 API 工作流。了解它为何对 AI 智能体、MCP 和执行层 SEO 至关重要。"
metaDescription: "Arazzo 在 OpenAPI 之上定义了机器可读的 API 工作流。了解它为何对 AI 智能体、MCP 和执行层 SEO 至关重要。"
summary: "面向 AI 智能体的 Arazzo 实用指南，解释工作流描述、OpenAPI 编排、成功标准以及 AEO 实施模式。"
keywords:
  - Arazzo 规范
  - 面向 AI 智能体的 API 工作流
  - OpenAPI Arazzo
  - 智能体就绪 API
  - 执行层 SEO
---

# 面向 AI 智能体的 Arazzo API 工作流

Arazzo 对 AEO 至关重要，因为 OpenAPI 描述的是单个 API 操作，而智能体往往需要工作流。预订、报价、结账或入职任务可能需要按正确顺序进行多次 API 调用。Arazzo 为团队提供了一种机器可读的方式来描述这些序列。

## 什么是 Arazzo

OpenAPI 倡议（OpenAPI Initiative）将 Arazzo 描述为一种用于表达 API 调用序列及其依赖关系以达成特定结果的规范。它补充了 OpenAPI，而非取代它。

主要来源：

- [OpenAPI 倡议：Arazzo 规范](https://www.openapis.org/arazzo-specification)
- [Arazzo 规范](https://spec.openapis.org/arazzo/latest.html)
- [OpenAPI 规范](https://spec.openapis.org/oas/v3.1.0.html)

## 为什么仅靠 OpenAPI 是不够的

OpenAPI 非常擅长描述端点。它告诉开发人员或机器存在哪些操作、它们接受什么参数以及返回什么响应。

但许多实际任务需要顺序：

1. 搜索可用服务。
2. 选择一项服务。
3. 检查可用时段。
4. 创建预订。
5. 确认预订。

如果智能体只看到单个端点，它就必须自行推断顺序。对于简单的 API 这或许可行，但当涉及依赖关系、令牌、状态或验证规则时，这种方式就会变得非常脆弱。

## OpenAPI vs Arazzo vs MCP

| 层级 | 主要职责 | 智能体收益 |
|---|---|---|
| OpenAPI | 描述 API 操作 | 理解可用端点 |
| Arazzo | 描述跨操作的工作流 | 理解如何完成任务 |
| MCP | 暴露可调用的工具和资源 | 通过智能体界面调用操作 |

[MCP vs API 指南](/zh/docs/mcp-vs-api-for-agents/) 解释了工具层。Arazzo 则有助于记录这些工具背后的工作流逻辑。

## Arazzo 在 AEO 中的位置

当智能体能够按以下顺序推进时，AEO 效果最强：

1. 发现服务。
2. 理解能力。
3. 读取约束条件。
4. 执行工作流。
5. 验证结果。

Arazzo 通过使多步骤工作流变得显式，支持了第 2 步到第 5 步。它对于[执行层](/zh/docs/execution-layer/)尤为有用，因为智能体需要做的不仅仅是获取内容。

## 强有力的使用场景

| 使用场景 | Arazzo 的帮助之处 |
|---|---|
| 电商结账 | 购物车、配送、税费、支付和确认按顺序发生 |
| B2B 报价请求 | 资格审查、配置、定价和提交相互依赖 |
| 差旅预订 | 可用性、票价规则、乘客数据和确认均有顺序要求 |
| SaaS 入职配置 | 工作区、用户、计费和权限设置存在依赖关系 |
| 支持升级 | 工单创建、分类、附件和路由需要状态管理 |
| 金融工作流 | 披露声明、资格审查和同意必须在操作前完成 |

[智能体就绪 Web 应用检查清单](/zh/docs/agent-ready-web-apps/) 涵盖了如何设计底层的产品界面。

## Arazzo 工作流应包含什么

至少应记录：

- 工作流目标
- 所需输入
- 有序步骤
- 源 OpenAPI 操作
- 步骤之间的依赖关系
- 成功标准
- 输出结果
- 错误状态
- 重试与幂等性预期

成功标准尤为重要。智能体需要知道“完成”意味着什么。

## 工作流形态示例

以预约预订 API 为例：

| 步骤 | 操作 | 后续使用的输出 |
|---|---|---|
| 1 | `list_services` | `service_id` |
| 2 | `list_available_slots` | `slot_id` |
| 3 | `create_booking` | `booking_id` |
| 4 | `get_booking` | confirmed status |

如果没有工作流文档，智能体可能会先调用错误的端点，或漏掉确认步骤。

## 实施路径

1. 整理您的 OpenAPI 文档。
2. 挑选三个高价值工作流。
3. 为这些工作流编写 Arazzo 描述。
4. 使用智能体或工作流运行器对其进行测试。
5. 从 API 文档和 `llms.txt` 链接到工作流文档。
6. 在有用时将相同的工作流包装为 MCP 工具。

这使系统保持扎实：OpenAPI 描述操作，Arazzo 描述编排顺序，MCP 暴露可调用工具。

## 常见问题

### Arazzo 会取代 OpenAPI 吗？

不会。它通过使用 OpenAPI 操作描述工作流来补充 OpenAPI。

### Arazzo 仅适用于 AI 智能体吗？

不是。它对文档、SDK 生成、测试和合规性都很有用。AI 智能体只是其中一个强有力的使用场景。

### 在使用 MCP 之前必须先有 Arazzo 吗？

不一定。对于简单工具，MCP 可能就足够了。对于多步骤工作流，Arazzo 有助于使流程显式化。

### 这从 SEO 角度来看有什么意义？

Arazzo 不是排名因素。它通过使工作流机器可读来提升执行层就绪度。

### 应该优先记录哪些工作流？

从与收入、支持解决、预订、入职或合规敏感操作相关的工作流开始。
