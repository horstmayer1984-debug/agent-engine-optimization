---
title: "smolagents 工具调用：来自 Hugging Face 智能体的 AEO 启示"
metaTitle: "smolagents 工具调用与 AEO"
date: 2026-06-28
weight: 179
category: "Guide"
description: "Hugging Face smolagents 展示了代码智能体与工具调用智能体的工作原理。了解这对智能体可读网站意味着什么。"
metaDescription: "Hugging Face smolagents 展示了代码智能体与工具调用智能体的工作原理。了解这对智能体可读网站意味着什么。"
summary: "从 AEO 视角出发的 smolagents 实用指南，涵盖 CodeAgent、ToolCallingAgent、schema、沙箱隔离与网站工具。"
keywords:
  - smolagents 工具调用
  - Hugging Face smolagents
  - CodeAgent vs ToolCallingAgent
  - 智能体工具 AEO
  - AI 智能体工具 schema
---

# smolagents 工具调用：来自 Hugging Face 智能体的 AEO 启示

smolagents 对 AEO 至关重要，因为它清晰地展示了基于代码的智能体与结构化工具调用智能体之间的区别。暴露清晰工具、schema 和安全执行路径的网站，对于这两种风格的智能体来说都会比依赖视觉猜测的网站更容易使用。

## 什么是 smolagents

Hugging Face 文档将 [smolagents](https://huggingface.co/docs/smolagents/index) 描述为一个用于以最少抽象构建智能体的开源 Python 库。其文档重点介绍了两种主要的智能体类型：`CodeAgent`（将操作编写为代码）和 `ToolCallingAgent`（使用类似 JSON 的结构化工具调用）。

GitHub 插件也展示了 Hugging Face 智能体生态系统，包括 [huggingface/agents-course](https://github.com/huggingface/agents-course)。Hugging Face 插件还展示了围绕 smolagents 和工具标记的 [First Agent Template Space](https://hf.co/spaces/agents-course/First_agent_template)。

## 面向 AEO 的 CodeAgent vs ToolCallingAgent

| 智能体类型 | 行动方式 | 网站要求 |
|---|---|---|
| CodeAgent | 生成代码以调用工具或进行计算 | 清晰的示例、安全的沙箱、确定性输出 |
| ToolCallingAgent | 发出结构化工具调用 | 工具名称、JSON schema、校验、错误信息 |
| 浏览器智能体 | 操作可视化页面 | 语义化 UI、标签、稳定的表单、清晰的状态 |

AEO 策略应在相关场景下同时支持这三者：为代码智能体提供文档，为工具调用方提供 schema，为浏览器智能体提供无障碍 UI。

## 为工具调用智能体发布什么

1. 描述操作的工具名称。
2. 包含必填字段的输入 schema。
3. 包含成功与错误状态的输出 schema。
4. 速率限制与身份验证规则。
5. 人工审批规则。
6. 与生产行为相匹配的示例。
7. 工具变更时的版本说明。

有关协议级指导，请参阅 [MCP 资源 vs 工具 vs 提示词](/zh/docs/mcp-resources-tools-prompts/) 和 [面向智能体的 MCP vs API](/zh/docs/mcp-vs-api-for-agents/)。

## 对网站的启示

smolagents 并不是网站优化工具，而是反映智能体构建者思维方式的信号。他们不想要模糊的页面，他们需要具体的操作。

| 页面类型 | 智能体就绪改进 |
|---|---|
| API 文档 | 添加操作示例、错误和鉴权状态。 |
| 定价页面 | 在对比表格中发布套餐限制。 |
| 电商页面 | 暴露变体、库存、价格、运费和退货信息。 |
| 支持页面 | 按问题类型和所需数据路由问题。 |

实际目标是[执行层](/zh/docs/execution-layer/)：智能体应从阅读页面转向通过校验和恢复机制完成有界任务。

## 常见问题

### smolagents 只面向开发者吗？

该库面向开发者，但其影响波及营销人员、产品团队和文档所有者，因为智能体需要更好的网站接口。

### 网站应该为智能体暴露 Python 代码吗？

通常不需要。公共网站应该暴露稳定的数据、API、文档和工具。代码执行属于受控环境。

### 哪种更安全：代码智能体还是 JSON 工具调用？

结构化工具调用通常更容易校验。代码智能体可能更灵活，但需要强大的沙箱隔离。

### 这与 AEO 有什么关系？

AEO 让内容和操作更容易被智能体发现、理解、执行和验证。

## 参考来源

主要来源：[smolagents 文档](https://huggingface.co/docs/smolagents/index)、[smolagents 智能体参考](https://huggingface.co/docs/smolagents/reference/agents)、[Hugging Face 智能体课程仓库](https://github.com/huggingface/agents-course) 以及 [First Agent Template Space](https://hf.co/spaces/agents-course/First_agent_template)。
