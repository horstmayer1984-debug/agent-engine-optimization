---
title: "BrowserGym 与 AutomationBench：面向 AEO 的 Web 智能体基准测试"
metaTitle: "面向 AEO 的 BrowserGym 与 AutomationBench"
date: 2026-06-28
weight: 185
category: "Analysis"
description: "BrowserGym 和 AutomationBench 展示了如何评估 Web 与 API 智能体。了解如何将这些经验转化为实用的 AEO 测试。"
metaDescription: "BrowserGym 和 AutomationBench 展示了如何评估 Web 与 API 智能体。了解如何将这些经验转化为实用的 AEO 测试。"
summary: "从 AEO 视角出发的 BrowserGym 与 AutomationBench 实用指南，涵盖 Web 智能体任务、API 工作流、政策检查与任务成功。"
keywords:
  - BrowserGym AutomationBench
  - Web 智能体基准测试
  - AEO 基准测试
  - API 智能体基准测试
  - 浏览器智能体评估
---

# BrowserGym 与 AutomationBench：面向 AEO 的 Web 智能体基准测试

BrowserGym 和 AutomationBench 对 AEO 至关重要，因为它们展示了智能体是如何被评估的：不是通过页面浏览量，而是通过它们是否完成了任务。希望与智能体协同工作的网站应该测试真实的工作流，包括浏览、API 发现、政策合规以及最终状态验证。

## Hugging Face 呈现了什么

Hugging Face 论文搜索展示了 [The BrowserGym Ecosystem for Web Agent Research](https://hf.co/papers/2412.05467) 和 [AutomationBench](https://hf.co/papers/2604.18934) 作为 Web 智能体和工具使用智能体的相关论文。

BrowserGym 专注于用于评估 Web 智能体的标准化环境。AutomationBench 专注于通过 REST API 进行跨应用工作流编排，包括发现、政策遵守和数据准确性。

这种划分很好地映射到了 AEO：

| 基准测试 | AEO 启示 |
|---|---|
| BrowserGym | 测试智能体是否能使用你的可见 Web 流程。 |
| AutomationBench | 测试智能体是否能发现并执行 API 工作流。 |

## 为什么基准测试比单纯的流量更有价值

AI 引荐和智能体抓取很有用，但它们并不能证明任务成功。

| 弱指标 | 更强的 AEO 指标 |
|---|---|
| 页面浏览量 | 任务已完成 |
| 滚动深度 | 正确的状态转换 |
| AI 引荐来源 | 转化或已验证的结果 |
| 机器人 User-Agent | 成功的工具调用 |
| 页面停留时间 | 符合政策的完成 |

如需更广泛的追踪，请参阅 [AEO KPI](/zh/docs/aeo-kpis-measurement/) 和 [2026 年 AI 智能体 Web 流量](/zh/docs/ai-agent-web-traffic-2026/)。

## 为你的网站构建小型基准测试

你不需要研究实验室就能开始。

1. 挑选五个高价值任务。
2. 为每个任务定义正确的最终状态。
3. 在可能的情况下，使用浏览器智能体和工具使用智能体运行这些任务。
4. 记录失败情况。
5. 修复标签、文档、schema、API、政策或确认信息。
6. 每月重复一次。

示例任务：

| 网站类型 | 基准测试任务 |
|---|---|
| 电商 | 查找产品、检查退货政策、准备购物车。 |
| SaaS | 对比套餐并申请演示。 |
| 开发者门户 | 查找端点文档并进行一次测试 API 调用。 |
| 支持网站 | 将账单问题路由到正确的支持渠道。 |
| 旅游网站 | 在政策约束下查找可退款的可用房源/航班。 |

## 需要衡量什么

1. 完成率。
2. 错误操作率。
3. 政策违规率。
4. 恢复尝试次数。
5. 缺失上下文错误。
6. 人工审批交接。
7. 最终状态验证。

这直接关联到[智能体评估基准](/zh/docs/agent-evaluation-benchmarks/)和[智能体可观测性与护栏](/zh/docs/agent-observability-guardrails/)。

## 常见问题

### BrowserGym 和 AutomationBench 是 SEO 工具吗？

不是。它们是智能体评估基准测试。它们对 AEO 很重要，因为 AEO 关乎智能体任务成功，而不仅仅是搜索可见性。

### 网站应该先效仿哪种基准测试风格？

带有表单和 UI 流程的网站应从浏览器智能体测试开始。重度依赖 API 的企业也应测试工具和 API 工作流。

### 什么是通过或失败状态？

通过状态是一个可验证的结果，例如已创建的工单、正确的报价、有效的 API 响应、已准备好的购物车或已确认的预订草稿。

### 智能体基准测试应该多久运行一次？

对于大多数网站，每月一次就足够了。当结账、定价、支持或 API 文档频繁变更时，应更频繁地运行。

## 参考来源

主要来源：[BrowserGym 论文](https://hf.co/papers/2412.05467)、[AutomationBench 论文](https://hf.co/papers/2604.18934)、[AgentRewardBench 论文](https://hf.co/papers/2504.08942) 以及 [ST-WebAgentBench 论文](https://hf.co/papers/2410.06703)。
