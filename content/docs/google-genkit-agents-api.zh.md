---
title: "Google Genkit Agents API：智能体就绪网站团队应学到什么"
metaTitle: "Google Genkit Agents API 与 AEO"
date: 2026-07-02
weight: 193
category: "Architecture"
description: "Google 的 Genkit Agents API 展示了智能体应用如何管理工具、状态、流式传输和审批。了解其 AEO 影响。"
metaDescription: "Google 的 Genkit Agents API 展示了智能体应用如何管理工具、状态、流式传输和审批。了解其 AEO 影响。"
summary: "关于 Google Genkit Agents API、工具循环、人工审批、状态、流式传输以及智能体就绪网站的实用 AEO 指南。"
keywords:
  - Google Genkit Agents API
  - Genkit 智能体
  - 智能体全栈应用
  - 智能体就绪网站
  - AEO 开发者指南
---

# Google Genkit Agents API：智能体就绪网站团队应学到什么

Google 的 Genkit Agents API 对 AEO 很重要，因为它展示了生产级智能体应用是如何构建的：工具调用、状态、流式传输、持久化、前端协议和人工审批。网站团队应将其视为一个信号：智能体需要明确的任务表面，而不仅仅是可读页面。

## Google 宣布了什么

2026 年 7 月 1 日，Google 发布了 [Build agentic full-stack apps with Genkit](https://developers.googleblog.com/build-agentic-full-stack-apps-with-genkit/)。Google 将 Genkit 描述为一个开源框架，用于跨 TypeScript、Go、Dart 和 Python 等语言构建 AI 驱动的智能体应用。

新的 Agents API 在 TypeScript 和 Go 中标记为预览版（preview）。这一状态很重要：它适合用来学习架构模式，但生产团队应预期 API 可能会发生变化。

## AEO 启示

Genkit 将常见的智能体需求打包进了一个开发者框架：

| Genkit 模式 | 网站就绪度影响 |
|---|---|
| 工具循环（Tool loop） | 网站需要清晰的操作和稳定的输入 |
| 消息历史 | 智能体需要跨任务的状态，而非孤立的页面读取 |
| 流式传输 | 用户需要在长智能体任务期间看到进度 |
| 持久化 | 智能体工作流需要恢复和审计路径 |
| 人工审批 | 高风险操作需要确认关卡 |
| 子智能体 | 复杂任务可能涉及专门的智能体 |

这强化了[答案引擎优化](/zh/docs/answer-engine-optimization/)与[智能体引擎优化（AEO）](/zh/docs/what-is-aeo/)之间的区别。答案引擎引用内容，而智能体还需要完成工作。

## 在网站上暴露什么

智能体就绪的网站应将重要任务暴露为结构化工作流：

1. 找到正确的产品、服务、文章或文档。
2. 使用最新事实对比选项。
3. 检查资格、价格、库存或可用性。
4. 请求报价、预约或开始结账。
5. 在不可逆操作之前请求人工确认。
6. 返回清晰的成功、失败或下一步状态。

这就是实践中的[执行层](/zh/docs/execution-layer/)。

## Genkit vs 普通页面优化

| 要求 | SEO 页面 | 智能体就绪任务表面 |
|---|---|---|
| 主要目标 | 排名并吸引点击 | 完成用户任务 |
| 输入 | 查询与点击 | 用户意图加工具参数 |
| 输出 | 页面浏览 | 经过验证的结果或下一步 |
| 失败模式 | 排名低或跳出 | 错误操作、任务停滞、无审计追踪 |
| 衡量指标 | 展示、点击、互动 | 工具调用、审批、完成度、错误 |

两层都很重要。只优化页面的网站可能会被引用，但当智能体尝试行动时就会失败。

## 实施检查清单

1. 梳理排名前五的用户任务。
2. 将每个任务转化为有文档记录的工作流。
3. 定义必填输入、可选输入和错误。
4. 在高风险操作前添加人工审批。
5. 将智能体操作与人类点击分开记录。
6. 使状态和确认页面机器可读。
7. 使用浏览器自动化和 MCP 风格的工具测试任务。

如需更广泛的检查清单，请使用[如何使 Web 应用智能体就绪](/zh/docs/agent-ready-web-apps/)和[面向智能体的 MCP vs API](/zh/docs/mcp-vs-api-for-agents/)。

## 常见问题

### AEO 必须使用 Genkit 吗？

不需要。AEO 与框架无关。Genkit 之所以有用，是因为它反映了主流开发者平台预期智能体如何构建。

### Agents API 已经生产稳定了吗？

Google 在 2026 年 7 月的公告中将 TypeScript 和 Go 的 Agents API 描述为预览版，因此团队应将接口视为可能发生变化。

### 营销人员应从 Genkit 中吸取什么？

智能体应用需要清晰的任务，而不仅仅是内容。营销页面应连接到智能体可以安全使用的表单、目录、API 或工作流。

### 这会取代 MCP 吗？

不会。Genkit 是应用框架，MCP 是将模型连接到工具和上下文的协议。它们可以互补。

## 参考来源

主要来源：[Google Developers Blog: Build agentic full-stack apps with Genkit](https://developers.googleblog.com/build-agentic-full-stack-apps-with-genkit/)。相关背景：[Model Context Protocol 文档](https://modelcontextprotocol.io/docs/getting-started/intro)。
