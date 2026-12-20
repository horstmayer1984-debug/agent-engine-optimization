---
title: "MCP Resources vs Tools vs Prompts：实际差异解析"
metaTitle: "MCP Resources vs Tools vs Prompts：实际差异解析"
date: 2026-05-23
weight: 244
category: "Guide"
description: "对比 MCP 的 resources、tools 与 prompts。了解每项功能的作用、适用时机，以及如何设计更清晰的智能体集成。"
metaDescription: "对比 MCP 的 resources、tools 与 prompts。了解每项功能的作用、适用时机，以及如何设计更清晰的智能体集成。"
summary: "面向构建智能体可读系统与 Model Context Protocol 集成的开发者，提供 MCP resources、tools 与 prompts 的实用对比。"
keywords:
  - MCP resources
  - MCP tools
  - MCP prompts
  - Model Context Protocol 特性
  - 智能体集成
aliases:
  - /zh/docs/mcp-guide/
---

# MCP Resources vs Tools vs Prompts：实际差异解析

MCP resources 提供上下文，tools 执行操作，而 prompts 提供可复用的指令模板。理解三者差异至关重要，因为糟糕的 MCP 设计会让智能体变得不可靠：数据不应被暴露为操作，操作不应隐藏在提示词中，而提示词也不应取代结构化的能力定义。

## 简明版本

Model Context Protocol 提供了多项服务器特性，其中最重要的三项在文档中被定义为 [resources](https://modelcontextprotocol.io/docs/concepts/resources)、[tools](https://modelcontextprotocol.io/docs/concepts/tools) 和 [prompts](https://modelcontextprotocol.io/docs/concepts/prompts)。

可以这样理解它们的分工：

- resources：“这是你可以读取的上下文。”
- tools：“这是你可以执行的操作。”
- prompts：“这是用户可以选择的工作流模板。”

如需更广泛的背景，请参阅[面向智能体的 MCP 与 API 对比](/zh/docs/mcp-vs-api-for-agents/)、[MCP Registry](/zh/docs/mcp-registry-guide/)以及[面向开发者的 AEO 指南](/zh/docs/developers-guide-aeo/)。

## 对比表

| 特性 | 最佳用途 | 通常由谁触发 | 示例 |
|---|---|---|---|
| Resources | 暴露数据与上下文 | 客户端或宿主应用 | 文件、Schema、产品目录、README |
| Tools | 执行操作或计算 | 模型（受用户/客户端控制） | 创建工单、查询数据库、计算报价 |
| Prompts | 提供可复用工作流 | 用户控制的命令或选择 | “审查这段代码”或“起草发布说明” |

这种拆分让集成保持清晰可理解。当能力边界明确时，智能体的推理也会更可靠。

## MCP resources 的用途

Resources 用于提供上下文。MCP 规范指出，resources 允许服务器共享文件、数据库 Schema 或应用特定信息等数据。每个 resource 都有一个 URI，并可包含 MIME 类型、大小、标题和注解等元数据。

良好的 resource 示例：

- `file:///project/README.md`
- 数据库 Schema
- 产品目录快照
- API 端点文档
- 当前项目配置
- 政策文档

Resources 应当足够稳定，便于模型检查或引用，且在被读取时不应改变业务状态。

## MCP tools 的用途

Tools 用于执行操作。官方 tools 规范指出，MCP 服务器可以暴露供语言模型调用的工具，以与外部系统（如 API、数据库或计算服务）交互。

良好的 tool 示例：

- `create_issue`
- `get_order_status`
- `calculate_shipping_quote`
- `search_inventory`
- `submit_refund_request`
- `run_lighthouse_audit`

Tools 需要 Schema、参数校验、速率限制、访问控制与审计日志。[智能体可观测性与护栏](/zh/docs/agent-observability-guardrails/)一文对此有详细说明。

## MCP prompts 的用途

Prompts 是可复用的模板，帮助用户或客户端通过传入参数触发已知工作流。一个 prompt 可以汇集代码审查、内容起草、新员工引导或支持工单分流所需的指令。

Prompts 适用于以下情况：

- 工作流可重复
- 应由用户主动选择触发
- 指令模式受益于一致性
- 输出偏重语言生成而非状态变更

不要把执行逻辑藏在 prompts 里。如果某个操作会改变状态，它就应该放进带有确认与日志机制的 tool 中。

## 应避免的设计错误

| 错误做法 | 为什么会出问题 | 更优设计 |
|---|---|---|
| 把操作暴露为 resources | 读取数据可能触发副作用 | 用 tools 处理操作 |
| 把 prompts 当作 API 包装器 | 模型可能松散地推断参数 | 使用带 Schema 的 tool |
| 把所有上下文塞进 tool 描述 | 描述会变得臃肿 | 改用 resources 暴露 |
| 把每个文件都做成 resource | 制造过多上下文噪音 | 优先暴露相关 resources |
| Tools 没有输出 Schema | 客户端难以校验结果 | 尽可能使用结构化输出 |

## 对 AEO 的意义

智能体可读网站面临着与 MCP 服务器相同的设计问题：将内容、指令与操作分离开。

例如：

- 定价页类似于公开上下文（resource）
- 结账 API 类似于可执行操作（tool）
- 买家指南类似于工作流辅助模板（prompt）

清晰的分离能帮助 AI 智能体理解它们能读什么、能推荐什么以及能执行什么。这正是[智能体引擎优化（AEO）](/zh/docs/what-is-aeo/)的实践基础。

## 实施检查清单

1. 列出智能体可以读取的所有内容。
2. 列出智能体可以执行的所有操作。
3. 列出用户可能调用的重复工作流。
4. 将每一项分配给 resource、tool 或 prompt。
5. 为 tools 添加 Schema。
6. 为 resources 添加有用的元数据。
7. 保持 prompts 由用户控制。
8. 文档化权限与风险。

## 常见问题

### 一个 MCP 服务器可以同时暴露 resources、tools 和 prompts 吗？

可以。许多实用的服务器都会同时暴露这三者，但每项特性都应有清晰的角色分工。

### Resources 比 tools 更安全吗？

通常是的，因为 resources 的设计初衷是读取上下文。但如果访问控制薄弱，它们依然可能泄露敏感数据。

### Prompts 应该由模型自动调用吗？

Prompts 通常设计为由用户控制或显式选择。自动执行的操作应当通过 tools 和权限机制来谨慎处理。

### 最重要的 MCP 设计原则是什么？

将副作用留在 tools 中，将上下文放在 resources 中，将可复用指令放在 prompts 中。

## 总结

优秀的 MCP 设计本质上是清晰的边界划分。当 resources、tools 和 prompts 各司其职时，智能体就会变得更容易信任、调试与持续改进。
