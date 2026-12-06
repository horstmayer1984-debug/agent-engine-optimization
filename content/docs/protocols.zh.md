---
title: "面向 Agent Engine Optimization 的 AI 智能体协议"
metaTitle: "面向 AEO 的 AI 智能体协议：MCP、A2A、x402、UCP"
date: 2026-05-08
weight: 251
category: "Architecture"
description: "对比 MCP、A2A、x402、UCP、OpenAPI 和智能体就绪型 API，了解哪些协议支撑着 Agent Engine Optimization 基础设施。"
metaDescription: "对比 MCP、A2A、x402、UCP、OpenAPI 和智能体就绪型 API，了解哪些协议支撑着 Agent Engine Optimization 基础设施。"
summary: "Agent Engine Optimization 的协议枢纽，涵盖 MCP、A2A、x402、UCP、OpenAPI 以及机器可读发现机制。"
keywords:
  - AI 智能体协议
  - MCP vs A2A
  - x402 支付
  - 智能体就绪 API
---

# 面向 Agent Engine Optimization 的 AI 智能体协议

AI 智能体协议定义了自主系统如何发现能力、交换上下文、调用操作、处理支付以及验证结果。对于 Agent Engine Optimization 而言，协议将可读内容与可执行基础设施连接在一起。

## 核心协议

| 协议 | 在 AEO 中的角色 |
|---|---|
| MCP | 工具与上下文连接层 |
| A2A / Agent Cards | 智能体发现与协作 |
| x402 | 机器原生支付与付费 API 访问 |
| UCP | 治理、权限与控制平面逻辑 |
| OpenAPI | 面向 API 的文档化操作契约 |

## 从哪里开始

从可读的发现文件（例如 [llms.txt](/llms.txt)）开始，然后使用 OpenAPI 记录 API，接着通过稳定的端点暴露高价值操作。

延伸阅读：[面向智能体的 MCP vs API](/zh/docs/mcp-vs-api-for-agents/)、[Agent Cards 与 A2A 协议](/zh/docs/agent-cards-a2a-protocol/)、[x402 智能体支付](/zh/docs/x402-agent-payments/) 以及 [执行层](/zh/docs/execution-layer/)。

## 按职责选择协议

不要为整个智能体旅程只选择单一协议。应为每项职责选择承担该职责的最小接口。

| 职责 | 合适的起点 |
|---|---|
| 描述现有的 HTTP API | OpenAPI |
| 暴露工具或上下文资源 | MCP |
| 发现并协调独立智能体 | A2A 与 Agent Cards |
| 发布商务能力并协商流程 | UCP |
| 接收机器发起的 HTTP 支付 | x402 |

边界至关重要。OpenAPI 可以描述一个端点，但无法定义智能体之间的协作。MCP 可以暴露一个工具，但不能充当支付轨道。因此，协议决策应从所需的状态变更、信任边界和验证方法入手，随后审查当前的官方规范。

## 在实施前验证协议适配度

写下现有接口以及缺失的能力。如果稳定的 REST API 已经支持该操作，更好的 OpenAPI 文档和错误设计可能就能解决眼下的问题。引入另一个协议可能会增加运维工作量，却未必能改善用户任务。

对于任何正在考虑的协议，请明确其版本、治理方、身份验证模型、传输方式、发现机制和兼容性策略。然后在一个非生产环境中测试一个有界工作流。该测试应包含无效请求、过期或缺失的授权、重试以及可验证的最终状态。

协议支持是一个需要持续维护的产品表面。在公开发布之前，请为规范变更、安全更新、客户端兼容性和弃用通知指派负责人。

将协议版本与每份测试结果和集成文档绑定记录。当字段、传输或授权要求发生变化时，曾针对旧修订版正常工作的客户端可能会失败。版本化的证据使此类故障可诊断，并防止团队将所有同名的协议实现视为可互换。

每当声明的协议修订版或身份验证策略发生变化时，请重新测试兼容性。

## 常见问题

**大多数网站应该首先实施哪种协议？**  
大多数网站应该从结构化数据、llms.txt 和 OpenAPI 文档开始，然后再添加更重的智能体协议。

**AEO 必须使用 MCP 吗？**  
不需要。MCP 对工具访问很有用，但 AEO 还包括内容、schema、API、信任信号和交易流程。

**为什么 x402 很重要？**  
x402 为智能体提供了一种无需传统人类结账流程即可为 API 调用、数据访问或交易付费的方式。

## 相关安全与开源指南

* [面向智能体的安全接口：加固 API、MCP 与 WebMCP](/zh/docs/agent-security-secure-interfaces/)
* [智能体安全概览](/zh/docs/agent-security/)
* [开源智能体接口：MCP、WebMCP 与智能体浏览器](/zh/docs/open-source-agent-interfaces/)

## 主要参考资料

* [Model Context Protocol 规范](https://modelcontextprotocol.io/specification/2025-06-18/basic/index)
* [A2A 协议规范](https://github.com/a2aproject/A2A/blob/main/docs/specification.md)
