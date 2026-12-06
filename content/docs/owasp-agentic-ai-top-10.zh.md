---
title: "OWASP Agentic AI Top 10 与 AEO 安全"
metaTitle: "OWASP Agentic AI Top 10 与 AEO 安全"
date: 2026-05-17
weight: 248
category: "Guide"
description: "OWASP Agentic AI Top 10 阐述了自主智能体的风险。了解 AEO 团队应如何管控智能体权限、工具、记忆与控制机制。"
metaDescription: "OWASP Agentic AI Top 10 阐述了自主智能体的风险。了解 AEO 团队应如何管控智能体权限、工具、记忆与控制机制。"
summary: "基于 OWASP Top 10 for Agentic Applications 的实用 AEO 安全指南，涵盖工具、记忆、身份、权限与监控控制。"
keywords:
  - OWASP Agentic AI Top 10
  - 智能体 AI 安全
  - AEO 安全
  - AI 智能体风险
  - 自主智能体治理
---

# OWASP Agentic AI Top 10 与 AEO 安全

OWASP Agentic AI Top 10 对 AEO 至关重要，因为智能体就绪型网站会暴露操作、工具、API、记忆和支付能力。这些能力只有在受控的前提下才能创造价值。如果一个网站允许智能体在没有授权、限制、监控和恢复路径的情况下执行操作，它并不是智能体就绪，而只是暴露在风险之中。

## OWASP 发布了什么

OWASP 的 Gen AI Security Project 发布了《Top 10 for Agentic Applications 2026》，作为自主和智能体 AI 系统安全风险的框架。它面向在工作流中规划、行动并做出决策的系统。

主要参考来源：

- [OWASP Top 10 for Agentic Applications 2026](https://genai.owasp.org/resource/owasp-top-10-for-agentic-applications-for-2026/)
- [NIST AI 风险管理框架](https://www.nist.gov/itl/ai-risk-management-framework)
- [Microsoft Security：智能体 AI 中的 OWASP Top 10 风险](https://www.microsoft.com/en-us/security/blog/2026/03/30/addressing-the-owasp-top-10-risks-in-agentic-ai-with-microsoft-copilot-studio/)

## 为什么这属于 AEO 范畴

[执行层](/zh/docs/execution-layer/)让智能体能够做事：预订、购买、更新、检索、比较和触发工作流。这正是安全至关重要的原因。

传统 SEO 风险主要是声誉和索引问题。AEO 风险则包括：

- 未经授权的操作
- 过度代理（excessive agency）
- 工具滥用
- 记忆投毒
- 上下文泄露
- 不安全的委派
- 支付错误
- 不可逆的状态变更

目标不是回避智能体访问，而是在正确的控制下暴露正确的操作。

## AEO 安全控制映射

| AEO 表面 | 安全问题 | 最低控制要求 |
|---|---|---|
| 公共内容 | 智能体能否信任它？ | 来源、日期、实体清晰度 |
| llms.txt | 它是否安全地引导智能体？ | 仅链接稳定、相关的资源 |
| MCP 工具 | 谁可以调用它们？ | 授权与作用域（scopes） |
| WebMCP 工具 | 浏览器智能体是否会滥用表单？ | 确认机制与输入校验 |
| 支付端点 | 消费是否会失控？ | 预算限制、幂等性、收据 |
| 智能体记忆 | 恶意上下文是否会持久化？ | 隔离与过期机制 |
| 日志 | 操作是否可审计？ | 智能体 ID、用户 ID、工具、结果 |

[智能体可观测性指南](/zh/docs/agent-observability-guardrails/)更深入地介绍了监控机制。

## 过度代理

当智能体能够做超出用户或企业意图的事情时，就会发生过度代理。在 AEO 语境下，这就是“查询可用性”与“未经确认直接预订并付款”之间的区别。

使用最小化权限：

- 先只读，后写入
- 先报价，后购买
- 先请求，后确认
- 先沙箱，后生产
- 不可逆操作前必须人工审批

[MCP 授权指南](/zh/docs/mcp-authorization-oauth-ai-agents/)解释了作用域如何帮助保持工具权限的收窄。

## 工具与工作流风险

智能体工具应像生产级 API 一样设计，而不是演示用的捷径。

良好的工具设计包括：

- 类型化输入
- 类型化输出
- 清晰的错误信息
- 输入校验
- 幂等键（idempotency keys）
- 速率限制
- 重试规则
- 审计日志
- 最小权限访问

如果一个工具可以花钱、修改客户数据或触发法律流程，它就需要比公共内容端点更强的控制措施。

## 记忆与上下文风险

智能体可能会跨任务携带上下文。这既带来了便利，也带来了风险。

常见问题包括：

- 来自恶意内容的记忆投毒
- 过时的指令
- 跨客户数据泄露
- 检索内容中隐藏的提示词指令
- 陈旧的政策数据

对于 AEO，公共页面的编写应使智能体能够区分事实、营销声明、指令和约束。不要将操作指令隐藏在装饰性内容中。

## 面向智能体的信任信号

信任信号应对人类和机器都可见：

- 清晰的组织身份
- 联系页面
- 隐私政策
- 相关时的安全或合规页面
- 敏感内容的更新日期
- 事实声明的来源链接
- 有文档记录的工具权限
- 状态页面或 API 健康信息

在任何高风险智能体工作流上线之前，[AEO 就绪度审计](/zh/docs/audit/)都应包含安全控制检查。

## 常见问题

### OWASP Agentic AI Top 10 只面向开发者吗？

不是。它对产品、安全、法务以及 SEO/AEO 团队都很有用，因为智能体暴露会影响内容、工具、工作流和治理。

### 最大的 AEO 安全错误是什么？

在设计作用域、确认机制、限制和日志之前，就给智能体授予宽泛的写入权限。

### 安全控制会降低智能体可见性吗？

良好的安全性能提升信任度。智能体更偏好权限可预测且错误可恢复的系统。

### 每个智能体操作都需要人工审批吗？

不需要。低风险操作可以自动执行。高风险、高成本、受监管或不可逆的操作则应要求更强的确认。

### 团队应该如何开始？

盘点每一个面向智能体的操作，进行风险分类，然后在扩大执行层访问权限之前添加控制措施。

## 相关指南

* [智能体安全概览](/zh/docs/agent-security/)
* [提示词注入与操纵内容防御](/zh/docs/agent-security-prompt-injection-and-manipulated-content/)
* [面向智能体的安全接口：API、MCP 与 WebMCP](/zh/docs/agent-security-secure-interfaces/)
