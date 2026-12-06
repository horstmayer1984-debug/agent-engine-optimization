---
title: "NLWeb 网站端点：面向智能体的机器可读接口"
metaTitle: "面向智能体的 NLWeb 网站端点"
date: 2026-06-28
weight: 173
category: "Architecture"
description: "NLWeb 为网站提供面向人类与 AI 智能体的自然语言端点。了解它如何利用 Schema.org、RSS、MCP 以及站点数据。"
metaDescription: "NLWeb 为网站提供面向人类与 AI 智能体的自然语言端点。了解它如何利用 Schema.org、RSS、MCP 以及站点数据。"
summary: "NLWeb 网站端点实用介绍，说明为什么它们对智能体可读网站至关重要，以及如何准备内容与数据。"
keywords:
  - NLWeb 网站端点
  - 面向 AI 智能体的 NLWeb
  - 机器可读网站端点
  - 自然语言 Web API
  - NLWeb MCP
---

# NLWeb 网站端点：面向智能体的机器可读接口

NLWeb 是微软推出的一项开源项目，用于为网站添加自然语言接口。它对智能体就绪网站之所以重要，是因为它能将现有的站点数据（例如 Schema.org 和 RSS）转化为同时服务人类与 AI 智能体的端点，成为连接内容、搜索与 MCP 风格工具的实用桥梁。

## 什么是 NLWeb

[微软 NLWeb 仓库](https://github.com/microsoft/NLWeb)将 NLWeb 描述为一种为网站构建对话式接口的方式。其 README 指出，它原生支持 MCP，使用 Schema.org 和类似 RSS 的半结构化格式，并提供开放协议与实现代码。

这使得 NLWeb 非常适合那些希望让智能体提出结构化问题、而不是盲目抓取网页的网站。

不应把 NLWeb 视为某种神奇的 SEO 层，它更接近一种网站界面模式：通过自然语言访问方式暴露网站自身的知识与记录。

## 为什么 NLWeb 是一个新的关键词机会

大多数网站仍然按三层来思考：

1. 面向人类的 HTML 页面。
2. 面向搜索引擎的站点地图（Sitemaps）。
3. 面向开发者的 API。

NLWeb 指向了第四层：面向智能体和 AI 辅助用户的自然语言端点。

| 层级 | 主要用户 | 典型格式 |
|---|---|---|
| 网站 | 人类访客 | HTML |
| 站点地图 | 搜索爬虫 | XML |
| 结构化数据 | 搜索与 AI 系统 | Schema.org JSON-LD |
| NLWeb 端点 | 提出任务问题的人类或 AI 智能体 | 由站点数据支撑的自然语言接口 |
| MCP 工具 | 需要结构化操作的智能体 | 工具 Schema 与端点 |

如需了解相关架构，请参阅 [MCP Resources vs Tools vs Prompts](/zh/docs/mcp-resources-tools-prompts/) 以及[面向智能体的 MCP 与 API 对比](/zh/docs/mcp-vs-api-for-agents/)。

## 哪些网站应最先关注 NLWeb

NLWeb 对拥有丰富可查询数据的网站最具吸引力：

1. 电商商品目录
2. 差旅库存
3. 房产房源列表
4. 招聘职位板
5. 文档门户
6. 本地服务目录
7. 客服支持知识库
8. 活动数据库

这些网站本身就已经包含结构化事实，NLWeb 为它们提供了一条通往对话式与智能体可读检索的路径。

## 如何为 NLWeb 做准备

即使你目前尚未实施 NLWeb，也应先准备好数据层：

1. 在页面与结构化数据中使用一致的实体名称。
2. 保持 Schema.org 标记与可见内容一致。
3. 为产品、文章、活动、列表或文档维护干净的数据 Feed。
4. 为每个重要实体创建稳定的规范 URL。
5. 文档化更新频率与可用性规则。
6. 决定哪些数据可供智能体查询，哪些需要身份认证。
7. 将潜在问题映射到源数据字段。

这与[为 AI 智能体编写网站](/zh/docs/programming-websites-for-ai-agents/)和[智能体就绪 Web 应用](/zh/docs/agent-ready-web-apps/)存在高度重叠。

## NLWeb vs 网页抓取

| 问题 | 网页抓取 | NLWeb 风格端点 |
|---|---|---|
| 网站能否控制回答形态？ | 通常不能 | 可以 |
| 智能体能否提出聚焦的问题？ | 只能间接实现 | 可以 |
| 输出是否与源数据绑定？ | 往往很脆弱 | 更可控 |
| 访问策略是否更容易执行？ | 较难 | 若设计得当则更容易 |
| 它会取代普通网页吗？ | 不会 | 不会 |

其战略收益在于控制权。既然智能体迟早会查询你的网站，提供一个结构化端点比迫使它们解析视觉页面更安全、也更准确。

## 常见问题

### NLWeb 是官方 Web 标准吗？

NLWeb 是微软的开源项目，包含开放协议与实现代码。目前应将其视为新兴方案，而非已定型的通用标准。

### NLWeb 会取代 Schema.org 吗？

不会。NLWeb 正是建立在 Schema.org 和类 RSS 格式等站点数据之上的，优质的结构化数据依然重要。

### NLWeb 和 MCP 是一回事吗？

不是。NLWeb 可以支持 MCP，但 MCP 是用于工具与上下文交换的协议，而 NLWeb 专注于自然语言网站接口。

### 每个网站现在都应该实施 NLWeb 吗？

不需要。建议从用户或智能体需要针对结构化站点数据提出详细问题的网站开始。

## 参考来源

主要与参考来源：[微软 NLWeb GitHub 仓库](https://github.com/microsoft/NLWeb)、[NLWeb README 源码](https://raw.githubusercontent.com/microsoft/NLWeb/main/README.md)、[Model Context Protocol 官方文档](https://modelcontextprotocol.io/docs/getting-started/intro)、[Schema.org](https://schema.org/) 以及 [Google 结构化数据文档](https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data)。
