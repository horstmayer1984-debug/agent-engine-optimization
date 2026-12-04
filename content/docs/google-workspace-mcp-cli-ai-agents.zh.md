---
title: "面向 AI 智能体的 Google Workspace MCP 服务器与 CLI：关键日期、OAuth 与治理"
metaTitle: "Google Workspace MCP 与 CLI 指南（2027 年关键期限）"
date: 2026-12-03
weight: 264
category: "Guide"
description: "开发者和管理员需要了解的 Google 2026 年 11 月 24 日 Workspace MCP 服务器与 CLI 发布内容：2027 年 2 月 1 日强制执行、4 月 1 日 Scaled 计费、is_agentic OAuth 与人工确认。"
metaDescription: "Google Workspace 要求 AI 智能体自 2027 年 2 月 1 日起改用 MCP 服务器或 CLI 而非直接调用 REST；2027 年 4 月 1 日开启 Scaled 计费并引入 is_agentic OAuth 标记。"
summary: "Google Workspace 2026 年 11 月 24 日更新解析：以托管 MCP 服务器和官方 CLI 取代智能体直接调用 REST、2027 年执行与计费时间表、is_agentic OAuth 标记、人工确认和审计日志。"
keywords:
  - Google Workspace MCP 服务器
  - Google Workspace CLI
  - is_agentic OAuth
  - Workspace AI 智能体 2027
  - 人工确认 HITL Workspace
  - MCP 治理
---

# 面向 AI 智能体的 Google Workspace MCP 服务器与 CLI：关键日期、OAuth 与治理

2026 年 11 月 24 日，Google 宣布正式全面开放（GA）由 Google 托管的 **Workspace Model Context Protocol（MCP）服务器**以及官方 **Google Workspace CLI**，并同步推出标准化使用层级与面向管理员的新治理控制项（[Google Workspace Updates Blog，2026 年 11 月 24 日](https://workspaceupdates.googleblog.com/2026/11/mcp-servers-cli-standardized-usage-tiers-now-available.html)）。对 AEO 与工程团队而言，这一公告明确了将智能体从直接 REST 调用迁移出去的接口规范与时间底线。

## MCP 服务器与 Workspace CLI 取代智能体的直接 REST 访问

Google 明确规定，**AI 智能体或类似访问工具必须使用 Workspace MCP 服务器或 Workspace CLI** 访问 Workspace 数据，而不能再直接调用 Workspace REST API（[Google Workspace Updates，2026 年 11 月 24 日](https://workspaceupdates.googleblog.com/2026/11/mcp-servers-cli-standardized-usage-tiers-now-available.html)）：

- **Workspace MCP 服务器：** 基于开放 MCP 标准构建的 Google 托管服务器，支持云端和网页 AI 智能体开箱即用地调用 Gmail、Google Drive、Docs、Sheets、Slides、Calendar、Chat 和 Tasks 工具（Google Keep 即将支持）。
- **Workspace CLI：** 面向本地开发终端、虚拟机和容器沙箱的命令行工具，内置打包的智能体技能、动态命令发现以及受限作用域登录能力，供终端智能体调用。

Google 表示，相比通过 REST 按行拉取原始数据，MCP 与 CLI 能够降低 token 消耗与延迟，并集中落实安全与合规控制。

## 关键日期与使用层级

| 里程碑 | 日期 | 变化内容 |
|---|---|---|
| 发布并开始 GA 推送 | **2026 年 11 月 24 日** | Workspace MCP 服务器、Workspace CLI、管理员 HITL/审计控制及 Standard/Scaled 层级在 2 周内逐步推出 |
| 面向 AI 智能体的技术强制执行 | **2027 年 2 月 1 日** | 技术层面强制要求 AI 智能体使用 Workspace MCP 服务器或 Workspace CLI，而非直接调用 Workspace REST API |
| Scaled 层级开始计费 | **2027 年 4 月 1 日** | 针对超出每日免费额度的用量启动 **Scaled 层级** 计费（涵盖 Gmail、Calendar 和 Drive API 以及 Workspace CLI 与 MCP 服务器）；未操作项目将转回 Standard 层级限额 |

Google 同时指出，目前超过 **99% 的活跃开发者** 均运行在免费的 **Standard 层级** 限额内；仅在组织内部使用的项目可由 Workspace 管理员标记为内部项目以保留更高额度。

## 新增身份标识、人工确认与审计控制

为帮助企业掌握 AI 智能体对组织与用户数据的访问情况，Google 引入了三项核心治理机制：

1. **`is_agentic` OAuth 客户端标记：** 在 Google Cloud 控制台中为 AI 智能体配置 OAuth 2.0 客户端时，开发者必须勾选 **“Use this client for an AI-powered agent（`is_agentic`）”**，并将传统非智能体功能放在单独的 OAuth 客户端中。外部 AI 智能体在 OAuth 流程中明确声明身份后，管理员即可在管理控制台统一管理其权限。
2. **人工确认（Human-in-the-loop，HITL）：** 管理员可在 *安全性 > API 控制* 中制定策略，要求用户在第三方 AI 工具执行读取外部文件、共享数据等敏感操作前进行确认，同时保持创建草稿等常规操作顺畅无阻。
3. **管理员审计日志与自动 DLP：** 当用户通过 AI 智能体操作时，既有用户级数据防泄漏（DLP）规则会自动生效；**管理员审计日志** 会记录智能体操作及用户确认记录，并与新版《Workspace AI Tools Addendum》中限制长期留存数据与 API 抓取的条款配合实施。

更多认证与接口防护细节，请参阅 [面向 AI 智能体的 MCP OAuth 授权](/zh/docs/mcp-authorization-oauth-ai-agents/)、[安全接口：API、MCP 与 WebMCP](/zh/docs/agent-security-secure-interfaces/) 以及 [智能体访问与身份认证](/zh/docs/agent-security-agent-access-and-identity/)。

## 常见问题

### 2027 年 AI 智能体还能继续直接调用 Google Workspace REST API 吗？

不能。根据 Google [2026 年 11 月 24 日的公告](https://workspaceupdates.googleblog.com/2026/11/mcp-servers-cli-standardized-usage-tiers-now-available.html)，AI 智能体必须改用 Workspace MCP 服务器或 Workspace CLI，而不能直接调用 Workspace REST API，**技术强制执行将自 2027 年 2 月 1 日起生效**。

### Google Workspace OAuth 设置中的 `is_agentic` 是什么？

`is_agentic` 是 Google Cloud 控制台中面向 OAuth 2.0 客户端的新增选项（*“Use this client for an AI-powered agent（`is_agentic`）”*），用于显式标识由 AI 智能体使用的客户端，使 Workspace 管理员能够集中管控权限、配置人工确认并查阅智能体审计日志。
