---
title: "面向智能体就绪型网站的 WebMCP"
metaTitle: "面向智能体就绪型网站的 WebMCP：实施指南"
date: 2026-05-17
lastmod: 2026-11-28
weight: 109
category: "Architecture"
description: "WebMCP 让网站能够为 AI 智能体暴露浏览器原生工具。了解何时使用 WebMCP、它与 MCP 的区别以及如何准备。"
metaDescription: "WebMCP 让网站暴露浏览器原生工具。涵盖 2026 年 11 月实验性工具（AI SDK、mcp-handler、agent-browser）及 Chrome 测试标志。"
summary: "面向智能体就绪型网站的实用 WebMCP 指南，涵盖浏览器原生工具、MCP 差异、表单、实施模式以及 AEO 启示。"
keywords:
  - WebMCP
  - WebMCP vs MCP
  - 智能体就绪网站
  - 浏览器智能体
  - AI 智能体 Web 工具
---

# 面向智能体就绪型网站的 WebMCP

WebMCP 之所以重要，是因为它为网站提供了一种直接向浏览器智能体暴露页面级工具的方式，而不是迫使智能体从截图、DOM 结构或脆弱的按钮标签中推断操作。对于 AEO 而言，WebMCP 是面向人类的网页与机器可执行操作之间的桥梁。

## 什么是 WebMCP

Chrome 的 WebMCP 资料将 WebMCP 描述为一种浏览器端方式，供网站阐明应用功能的用途并为浏览器智能体提供结构化能力。Chrome 的指南明确指出 WebMCP 不会取代 MCP，两者解决不同的问题。

主要参考来源：

- [Chrome：何时使用 WebMCP 和 MCP](https://developer.chrome.com/blog/webmcp-mcp-usage)
- [Chrome Lighthouse：已注册的 WebMCP 工具](https://developer.chrome.com/docs/lighthouse/agentic-browsing/registered-webmcp-tools)
- [Puppeteer WebMCP 指南](https://pptr.dev/guides/webmcp)

## WebMCP vs MCP

| 问题 | MCP | WebMCP |
|---|---|---|
| 在何处运行？ | 服务器或工具环境 | 浏览器页面上下文 |
| 主要职责 | 将智能体连接到工具、API、数据和工作流 | 告诉浏览器智能体页面支持哪些操作 |
| 适用于 | 后端操作、数据访问、企业工具 | 表单、页面操作、结账步骤、预订 |
| 发现方法 | MCP 服务器通告工具 | 页面以声明式或 JavaScript 注册工具 |
| AEO 角色 | 面向 API 与服务的执行层 | 面向 Web 界面的执行层 |

[MCP vs API 指南](/zh/docs/mcp-vs-api-for-agents/)解释了服务端 MCP。WebMCP 为浏览器仍是用户旅程一部分的网站增加了页面级层级。

## 为什么 WebMCP 会改变 AEO

许多网站已经拥有操作：预约、将商品加入购物车、请求报价、筛选库存、提交支持工单。问题在于这些操作通常仅作为 UI 元素可见。

浏览器智能体可以尝试像人一样操作页面，但这种方式非常脆弱。标签会变化，弹窗会出现，字段会隐藏，A/B 测试会改变 DOM。WebMCP 为网站提供了一种直接声明操作的方式：这个表单用于预约，这些字段是必填的，当用户想要预订时应使用此操作。

这是比单独的按钮标签更强的[执行层](/zh/docs/execution-layer/)信号。

## 实施模式

工具可以通过 HTML 表单上的声明式属性注册，也可以通过命令式 JavaScript API 注册——在当前的 W3C WebMCP 草案和 Chrome 实验性实现中具体为 `document.modelContext.registerTool()`（取代了早期的 `navigator.modelContext.registerTool` 引用）。

| 模式 | 最适用于 | 示例 |
|---|---|---|
| 声明式表单工具 | 具有清晰操作的现有表单 | `book_appointment`、`request_quote` |
| 命令式注册 | 动态应用与复杂操作 | 库存查询、购物车变更 |
| MCP 服务器 | 独立于浏览器的后端工作流 | 客户查询、发票创建 |
| 混合模式 | 同时拥有 Web UI 和 API 操作的网站 | 电商、预订、SaaS 仪表板 |

对于大多数网站，第一个有用的 WebMCP 操作应该是一个低风险表单：线索请求、预约咨询、支持路由或产品筛选。

## 工具支持（2026 年 11 月）

截至 2026 年 11 月，WebMCP 已从纯规范草案进入早期实验性开发者工具阶段，但尚未成为正式发布的跨浏览器标准。

### 实验性工具年表

- **AI SDK WebMCP 传输：** 实验性适配器允许 Vercel AI SDK 客户端将浏览器注册的页面工具桥接到标准的模型工具调用循环中。
- **`mcp-handler`：** 服务端和边缘框架可以将后端 MCP 处理程序与客户端 WebMCP 声明配对，用于混合工作流。
- **`agent-browser`：** 无头和本地浏览器运行器（连同 `browser-use` 和 `webmcp-tools` 等[开源智能体接口](/zh/docs/open-source-agent-interfaces/)）可以在自动化测试期间检查并调用 `document.modelContext.registerTool()` 操作。

### 浏览器支持与安全注意事项

截至 2026 年 11 月，原生浏览器支持仍仅限于 Chrome 实验性通道中的 `chrome://flags/#enable-webmcp-testing` 以及 Lighthouse 智能体浏览审计。生产网站仍必须强制执行服务端校验、来源检查和显式用户确认——切勿仅信任客户端工具注册（请参阅[智能体安全：访问与身份](/zh/docs/agent-security-agent-access-and-identity/)）。

### 网站所有者现在应该做什么

- [ ] **从声明式表单属性开始：** 在编写自定义命令式 JavaScript 处理程序之前，先为低风险的线索、报价或搜索表单添加注解。
- [ ] **使用 `chrome://flags/#enable-webmcp-testing` 进行本地测试：** 使用 Chrome Lighthouse 智能体浏览审计和 `webmcp-tools` 验证工具发现。
- [ ] **保持服务端护栏为强制要求：** 将 WebMCP 视为位于经过身份验证、速率限制的后端端点之上的浏览器 UX 层。

## 什么造就了一个好的 WebMCP 工具

工具名称应面向操作且保持稳定。描述应告诉智能体何时使用它以及预期结果是什么。

较弱的写法：

```text
toolname="submit"
tooldescription="Submits the form"
```

更好的写法：

```text
toolname="request_audit"
tooldescription="Request an AEO readiness audit for a website. Use when the user wants a human review of AI search, crawler, and execution-layer readiness."
```

智能体需要意图、必填输入和预期输出。[智能体按钮与操作 schema 指南](/zh/docs/agent-buttons-action-schema/)涵盖了 WebMCP 之外的操作声明的相同原则。

## SEO 与 AEO 启示

WebMCP 不是传统的排名因素。请将其视为可操作性信号，而不是提升排名的捷径。

有用的 SEO/AEO 顺序是：

1. 使页面可抓取且可索引。
2. 添加清晰的内容、标题、schema 和内部链接。
3. 发布发现文件，例如 [llms.txt](/zh/docs/programming-llms-txt/)。
4. 为高价值操作添加 WebMCP 工具。
5. 使用 Lighthouse 智能体浏览审计进行测试。
6. 监控表单完成情况和智能体触发的事件。

如果页面内容薄弱，WebMCP 无法修复它。它是在智能体已经理解页面之后帮助它们采取行动。

## 风险

不要在没有确认和授权的情况下暴露敏感操作。浏览器原生操作不应允许智能体在未经适当同意的情况下更改账单、删除数据或完成购买。

良好的护栏包括：

- 清晰的工具描述
- 对高风险操作的显式确认
- 服务端校验
- 审计日志
- 速率限制
- 对受监管任务的人工审查

## 常见问题

### WebMCP 和 MCP 是一样的吗？

不一样。MCP 将智能体连接到工具和系统。WebMCP 帮助网站向浏览器智能体暴露页面级操作。

### 每个网站都应该实施 WebMCP 吗？

目前还不需要。从智能体需要完成表单、预订、筛选或其他浏览器操作的网站开始。

### WebMCP 会提高排名吗？

目前没有官方声称 WebMCP 是排名因素。它的价值在于智能体可操作性，而非传统的 SEO 排名。

### 我应该先实施什么？

从一个低风险操作开始，例如请求报价、预约或打开支持路由。

### 我该如何测试 WebMCP？

在 Chrome 中启用 `chrome://flags/#enable-webmcp-testing`，并运行 Chrome 的智能体浏览 Lighthouse 审计或能够列出已注册 WebMCP 工具的浏览器工具（例如 `webmcp-tools` 或 `agent-browser`）。

### AI SDK WebMCP 传输是如何工作的？

实验性的 AI SDK WebMCP 传输将浏览器页面上下文中注册的工具（`document.modelContext.registerTool()`）桥接到模型的工具调用循环中，使智能体无需抓取 DOM 即可发现并调用页面级操作。

### 2026 年 11 月哪些浏览器支持 WebMCP？

截至 2026 年 11 月，WebMCP 仍处于实验阶段，主要可在 Chrome 中通过 `chrome://flags/#enable-webmcp-testing` 以及 Chrome Labs 工具进行测试。它尚未在所有主流浏览器中默认启用。
