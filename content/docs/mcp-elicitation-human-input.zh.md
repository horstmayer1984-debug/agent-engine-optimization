---
title: "MCP Elicitation：为更安全的智能体工作流引入人工输入"
metaTitle: "MCP Elicitation：为更安全的智能体工作流引入人工输入"
date: 2026-05-23
lastmod: 2026-11-28
weight: 134
category: "Architecture"
description: "MCP Elicitation 允许服务器通过客户端向用户请求结构化输入。了解何时适用、禁止询问什么，以及如何设计安全的智能体。"
metaDescription: "MCP Elicitation 现已在 Claude 与 Claude Code 中正式上线（2026 年 11 月）。了解 elicitation/create 的工作原理、如何与 Tasks 配合以及应避免的误区。"
summary: "MCP Elicitation 实用指南，涵盖结构化用户输入、接受/拒绝/取消流程、人机协同设计以及对 AEO 工作流的影响。"
keywords:
  - MCP Elicitation
  - elicitation/create
  - 人机协同智能体
  - MCP 用户输入
  - 智能体工作流安全
---

# MCP Elicitation：为更安全的智能体工作流引入人工输入

MCP Elicitation 允许 MCP 服务器在工作流运行期间，通过客户端向用户请求结构化信息。当智能体缺少关键细节时，它非常有用，但不应用于请求敏感信息。良好的 Elicitation 设计能让智能体工作流更安全，因为用户可以明确选择接受、拒绝或取消请求，而不是被迫经历黑盒自动化流程。

## 什么是 MCP Elicitation

官方 [MCP Elicitation 规范](https://modelcontextprotocol.io/docs/concepts/elicitation)定义了一种标准方式，使服务器能够通过客户端向用户请求补充信息。服务器发送包含提示消息及受限 JSON Schema（用于约束预期响应）的 `elicitation/create` 请求。

用户可以通过三种方式响应：

- 接受并提交数据（accept with data）
- 拒绝（decline）
- 取消（cancel）

这种简洁的响应模型非常重要，它为客户端提供了让用户始终掌握控制权的清晰方式。

如需了解相关架构，请阅读[面向智能体的 MCP 与 API 对比](/zh/docs/mcp-vs-api-for-agents/)、[智能体 UX 与人机协同设计](/zh/docs/agent-ux-human-in-the-loop/)以及[基于 OAuth 的 MCP 授权](/zh/docs/mcp-authorization-oauth-ai-agents/)。

## 为什么需要 Elicitation

智能体启动时往往只拿到不完整的指令。服务器在完成任务前，可能缺少某一个关键字段。

示例：

- “这个问题应该分配给哪个项目？”
- “报告应覆盖哪一天？”
- “应该使用哪个收货地址？”
- “部署目标应该是哪个环境？”
- “订单应使用哪家已批准的供应商？”

如果没有标准化的输入流程，服务器可能会各自发明不一致的提示方式，或者让模型去猜测。Elicitation 为这种交互提供了结构化路径。

## Elicitation 与普通对话提问的对比

| 特性 | 普通对话提问 | MCP Elicitation |
|---|---|---|
| 请求发起方 | 助手或用户 | MCP 服务器通过客户端发起 |
| 响应格式 | 自由文本 | 结构化 Schema |
| 用户选项 | 通常是回复或忽略 | 接受、拒绝、取消 |
| 字段校验 | 依赖模型本身 | 客户端可直接校验字段 |
| 安全要求 | 视实现而定 | 规范明确警告禁止请求敏感数据 |

Elicitation 不仅仅是“向用户提个问题”，而是在智能体工作流内部发起结构化输入的标准化请求。

## 服务器不应请求的内容

MCP 规范明确指出，服务器不得使用 Elicitation 请求敏感信息。在实践中应避免请求：

- 密码
- 私钥
- 银行卡号
- 一次性验证码
- 原始访问令牌
- 机密个人数据
- 应存放在安全保险库中的密钥

如果工作流需要敏感授权，请使用正规的认证流程，而不是 Elicitation。[执行层](/zh/docs/execution-layer/)依赖于可信的边界。

## 适用场景示例

| 使用场景 | 适合 Elicitation 的字段 | 不适合 Elicitation 的字段 |
|---|---|---|
| 支持工单分流 | 优先级 | 客户密码 |
| 应用部署 | 目标环境 | 云平台根密钥 |
| 采购流程 | 已批准供应商 | 完整银行卡号 |
| 内容发布 | 文章分类 | CMS 管理员密码 |
| 差旅规划 | 偏好机场 | 护照扫描件 |

原则很简单：收集偏好和非敏感选择，绝不收集密钥。

## 客户端可用性（2026 年 11 月）

截至 2026 年 11 月，MCP Elicitation 已在 Claude 和 Claude Code 中正式可用（GA），允许服务器在实时用户会话中直接触发 `elicitation/create` 提示。

### 核心规范 vs 扩展层

Elicitation 属于核心 MCP 规范的一部分，而非可选实验特性；而 Tasks 和 Skills 等能力则位于 MCP 扩展层。如需了解更广泛的协议背景，请参阅[开源智能体接口](/zh/docs/open-source-agent-interfaces/)、[UCP vs ACP vs MCP](/zh/docs/ucp-vs-acp-vs-mcp/)以及[面向智能体就绪网站的 WebMCP](/zh/docs/webmcp-agent-ready-websites/)。

### Elicitation 如何与 Tasks 配合

当一个长耗时 MCP Task 暂停在 `input_required` 状态时，服务器可以发起 `elicitation/create` 请求，向用户收集缺失参数后再恢复执行。这使得异步工作流保持可审计性，而无需迫使模型去猜测。

### 网站所有者现在应该做什么

- [ ] **定义非敏感 Elicitation Schema：** 暴露扁平、基础类型的字段（日期、SKU、配送偏好），以便 Claude 等客户端能够干净地进行校验。
- [ ] **将密钥留在 OAuth 中，而非 Elicitation：** 将凭据、支付卡和令牌路由到专用授权流程，而不是 `elicitation/create`。
- [ ] **为 `input_required` 状态配对清晰标签：** 当异步任务暂停等待人工输入时，返回简明提示以及明确的接受/拒绝/取消处理逻辑。

## 对 AEO 的意义

Elicitation 对智能体可读业务非常重要，因为并非所有操作都能完全自主完成。有时最好的用户体验恰恰是一个清晰的暂停提示：

“我可以继续，但我需要一个经您批准的选择。”

为此做好准备的网站和 API 可以发布：

- 清晰的操作要求
- 允许的参数值
- 确认规则
- 升级处理路径
- 有效输入示例
- 智能体可理解的错误消息

这能把模糊的人类表单转化为兼容智能体的工作流。[为 AI 智能体编写网站](/zh/docs/programming-websites-for-ai-agents/)指南涵盖了更多此类准备工作。

## 设计检查清单

1. 仅询问最少量的缺失信息。
2. 明确展示是哪个服务器在请求该信息。
3. 使用用户能看懂的标签。
4. 在发送前校验输入。
5. 提供拒绝和取消选项。
6. 绝不通过 Elicitation 请求密钥。
7. 记录请求类型、服务器和结果。
8. 将高风险操作置于确认环节之后。

## 常见问题

### MCP Elicitation 是表单吗？

它可以生成类似表单的 UI，但协议本身定义的是结构化的请求与响应模式，而不是某一种特定界面。

### Elicitation 可以请求嵌套对象吗？

规范将 Schema 限制为带有基础类型值的简单扁平结构，这让客户端实现更简单也更安全。

### Elicitation 应该用于收集支付信息吗？

不应该。支付凭据和其他密钥应当使用安全的授权或支付流程，而不是 Elicitation。

### 为什么这对网站所有者很重要？

智能体就绪工作流需要清晰的节点，让智能体在缺少信息时向人类询问选择，而不是盲目猜测。Elicitation 为这种模式提供了标准形态。

### MCP Elicitation 在 Claude 中已正式可用吗？

是的。截至 2026 年 11 月，MCP Elicitation 已在 Claude 和 Claude Code 中正式可用（GA），使服务器能够通过 `elicitation/create` 请求结构化用户输入。

### MCP Elicitation 与 MCP Tasks 及 input_required 有什么关系？

Elicitation 是核心 MCP 规范的一部分，而 Tasks 是用于长耗时操作的 MCP 扩展。当 Task 进入 `input_required` 状态时，服务器可以使用 `elicitation/create` 向用户请求缺失输入，然后再恢复执行。

## 总结

MCP Elicitation 是一个小巧却蕴含深刻设计原则的特性：安全的智能体在需要人工输入时应当清晰提问，而用户应当拥有真正说“不”的权利。
