---
title: "Chrome WebMCP 源试用：网站就绪度检查清单"
metaTitle: "Chrome WebMCP 源试用检查清单"
date: 2026-06-28
weight: 174
category: "Guide"
description: "Chrome WebMCP 正在进入源试用（origin-trial）阶段。使用此就绪度检查清单检查表单、工具、权限、分析和智能体安全 UX。"
metaDescription: "Chrome WebMCP 正在进入源试用（origin-trial）阶段。使用此就绪度检查清单检查表单、工具、权限、分析和智能体安全 UX。"
summary: "面向团队的实用 Chrome WebMCP 源试用检查清单，帮助为基于浏览器的智能体和结构化工具暴露做好网站准备。"
keywords:
  - Chrome WebMCP 源试用
  - WebMCP 检查清单
  - 浏览器智能体网站就绪度
  - 智能体浏览就绪度
  - WebMCP 工具
---

# Chrome WebMCP 源试用：网站就绪度检查清单

Chrome 的 WebMCP 工作为网站提供了一种向基于浏览器的智能体暴露结构化工具的方式。实际的机遇并不在于作为流行词的“AI 浏览”，而在于让表单、设置、诊断、购物车和工作流足够易于理解，使智能体能够以更少脆弱的点击来执行操作。

## Chrome 对 WebMCP 的说明

Chrome 的 [WebMCP 文档](https://developer.chrome.com/docs/ai/webmcp) 将 WebMCP 描述为一种用于向 AI 智能体暴露结构化工具的拟议 Web 标准。它可以使用 JavaScript API 和 HTML 表单注解，让智能体知道如何与页面功能交互。

Chrome 的 [I/O 2026 开发者更新](https://developer.chrome.com/blog/chrome-at-io26) 将 WebMCP 描述为一种将网站转化为智能体工具包的方式。WebMCP 页面还提到了本地开发标志和源试用（origin trial）路径。

如需更广泛的概述，请参阅现有的 [面向智能体就绪网站的 WebMCP](/zh/docs/webmcp-agent-ready-websites/) 指南。本页面专注于团队加入源试用或制作工具原型之前的准备工作。

## 就绪度检查清单

| 领域 | 检查内容 | 重要性 |
|---|---|---|
| 表单 | 字段名称、标签、验证、错误状态 | 智能体需要稳定的语义，而非视觉猜测。 |
| 操作 | 工具名称、输入、输出、确认状态 | 智能体需要知道每个操作的功能。 |
| 权限 | 对高风险操作的用户批准 | 防止静默的账户、支付或数据变更。 |
| 可观测性 | 工具调用和失败尝试的日志 | 团队需要调试智能体行为。 |
| 后备 UX | 正常人类流程依然有效 | WebMCP 应当是渐进增强。 |
| 滥用控制 | 速率限制、身份验证检查和策略门控 | 结构化工具可能会暴露敏感操作。 |

## 适合作为首批 WebMCP 候选的功能

从安全、有边界的工作流开始：

1. 在产品目录内搜索。
2. 在设置页面运行诊断。
3. 保存草稿请求。
4. 检查订单状态。
5. 查找支持路径。
6. 对比方案功能。
7. 填充表单但不提交。

起初应避免高风险操作，例如购买、删除账户、合同变更、医疗建议或金融转账。如果以后暴露这些操作，请要求显式确认和审计日志记录。

## 在添加 WebMCP 工具之前应修复的问题

1. 将“继续”等模糊按钮替换为具体标签。
2. 将验证消息放在相关字段旁边。
3. 在 HTML 中保留重要内容。
4. 为表单控件添加稳定的 ID 或名称。
5. 记录成功操作返回的内容。
6. 记录错误的含义以及如何恢复。
7. 将只读工具与写入操作分开。

这些相同的修复也能改善 [智能体 UX 与 AEO SEO](/zh/docs/agent-ux-aeo-seo/) 和 [Lighthouse 智能体浏览审计](/zh/docs/lighthouse-agentic-browsing-audit/)。

## WebMCP vs 普通浏览器自动化

| 维度 | 普通驱动 | WebMCP 风格工具 |
|---|---|---|
| 智能体如何行动 | 基于 UI 进行点击、输入和猜测 | 使用结构化工具定义 |
| 可靠性 | 布局变化时容易脆弱 | 如果工具 Schema 保持一致则更稳定 |
| 可观测性 | 较难追踪意图 | 更容易记录工具调用 |
| 安全性 | 通常附加在普通 UI 之上 | 可以围绕权限和批准进行设计 |
| 最佳用途 | 任何现有网站 | 准备好暴露显式操作的网站 |

这就是 WebMCP 对智能体浏览至关重要的实际原因：它消除了歧义。

## 常见问题

### WebMCP 已经具备生产就绪度了吗？

请将其视为新兴技术。Chrome 将其描述为具有本地开发支持和源试用路径的拟议标准，而非通用的生产要求。

### WebMCP 会取代 MCP 服务器吗？

不会。MCP 服务器在浏览器之外暴露工具和上下文。WebMCP 则是关于基于浏览器的网站向智能体暴露结构化工具。

### 电商网站应该通过 WebMCP 暴露结账功能吗？

不应首先暴露。请从只读的产品搜索、库存查询、策略检索和购物车准备开始。支付和下单需要更强的批准和审计控制。

### WebMCP 对 SEO 有帮助吗？

有间接帮助。它不能替代可抓取的内容、标题、描述或结构化数据。当智能体需要在网站上执行操作时，它有助于提升执行层能力。

## 参考来源

主要及参考来源：[Chrome WebMCP 文档](https://developer.chrome.com/docs/ai/webmcp)、[Chrome at I/O 2026](https://developer.chrome.com/blog/chrome-at-io26)、[web.dev 构建智能体友好型网站](https://web.dev/articles/ai-agent-site-ux)、[Model Context Protocol 文档](https://modelcontextprotocol.io/docs/getting-started/intro) 以及 [Google 搜索中心 AI 指南](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)。
