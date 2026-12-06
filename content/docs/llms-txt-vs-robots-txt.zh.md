---
title: "llms.txt 与 robots.txt：AEO 中的实际差异"
metaTitle: "llms.txt 与 robots.txt：AEO 中的实际差异"
date: 2026-05-17
weight: 242
category: "Guide"
description: "对比 llms.txt 与 robots.txt 的作用、差异，以及网站所有者如何在不混淆两者角色的前提下同时使用它们。"
metaDescription: "对比 llms.txt 与 robots.txt 的作用、差异，以及网站所有者如何在不混淆两者角色的前提下同时使用它们。"
summary: "面向 AEO 的 llms.txt 与 robots.txt 实用对比，涵盖抓取控制、内容引导、标准状态以及实施方法。"
keywords:
  - llms.txt vs robots.txt
  - llms txt
  - robots txt AI
  - AI 可读网站
  - AEO 文件
---

# llms.txt 与 robots.txt：AEO 中的实际差异

`robots.txt` 控制抓取访问权限，而 `llms.txt` 提供一份经过筛选的、机器可读的重要内容地图。两者互不替代：一个告诉爬虫可以抓取什么，另一个帮助智能体或面向 LLM 的工具理解网站认为哪些内容最具权威性、最值得优先阅读。

## 简明对比

| 文件 | 核心职责 | 典型读取方 | 标准状态 |
|---|---|---|---|
| `robots.txt` | 抓取权限规则 | 搜索引擎及其他爬虫 | 成熟协议，主流爬虫均会解析 |
| `llms.txt` | 精选站点摘要与关键链接 | 面向 LLM 的工具与智能体 | 新兴约定 |

Google 的 robots 文档说明了 `robots.txt` 的抓取控制作用；Chrome 的 Lighthouse 智能体浏览文档则将 `llms.txt` 描述为一种新兴约定，并已开始审计网站是否能无错提供该文件。

主要参考来源：

- [Google robots.txt 文档](https://developers.google.com/crawling/docs/robots-txt/robots-txt-spec)
- [Chrome Lighthouse：llms.txt 审计](https://developer.chrome.com/docs/lighthouse/agentic-browsing/llms-txt)
- [llms.txt 项目官网](https://llmstxt.org/)

## robots.txt 的用途

当你需要告诉爬虫哪些 URL 路径可以访问时，使用 `robots.txt`。典型示例包括：

- 屏蔽测试/预发布目录
- 将站内搜索结果页排除在抓取路径之外
- 允许或禁止特定的 User-Agent
- 指引爬虫找到站点地图（sitemap）

它属于基础设施层面的引导，并不会解释哪个页面是你最好的产品概览、哪个定价页是规范版本，或应当优先信任哪份协议指南。

## llms.txt 的用途

当你希望为网站最重要的资源提供一份简明、精选的概览时，使用 `llms.txt`。一份实用的文件通常包括：

- 网站定位与简介
- 核心概念
- 最佳起始页面
- 关键文档或协议参考
- 机器可读资源，例如站点地图

[llms.txt 指南](/zh/docs/programming-llms-txt/)涵盖了具体实施细节，而 [Lighthouse 智能体浏览指南](/zh/docs/lighthouse-agentic-browsing-audit/)解释了为什么浏览器工具已开始检查该文件。

## 为什么人们容易混淆它们

两个文件名看起来很像，而且都位于域名根目录下，但它们回答的是完全不同的问题：

| 问题 | 对应的正确文件 |
|---|---|
| 这个机器人可以抓取 `/private/` 吗？ | `robots.txt` |
| 智能体应该先读哪些文档？ | `llms.txt` |
| 站点地图在哪里？ | 通常在 `robots.txt`，有时也会在 `llms.txt` 中链接 |
| 网站的规范定义是什么？ | `llms.txt` 或核心页面 |
| 这些文件能替代身份认证吗？ | 都不能 |

## AEO 实施模式

对于智能体就绪网站，请同时使用两者：

1. 保持 `robots.txt` 合法有效，并与业务策略保持一致。
2. 发布一份简明的 `llms.txt`，仅包含关键页面。
3. 在站点架构和 `llms.txt` 中同时链接产品、协议与定价等关键页面。
4. 在重大模板或 CDN 变更后重新测试。
5. 通过 API、MCP、UCP 或类似协议单独暴露操作界面。

最后一点尤为重要：即使网站拥有完美的文本文件，如果没有[执行层](/zh/docs/execution-layer/)，智能体依然无法完成实际操作。

## 常见错误

- 把 `llms.txt` 当成爬虫权限控制文件
- 把全站每一个 URL 都塞进 `llms.txt`
- 以为 `robots.txt` 能解决内容治理问题
- 支柱页面变更后忘记更新 `llms.txt`
- 用这两个文件替代清晰有用的 HTML 页面

## 常见问题

### llms.txt 是新的 robots.txt 吗？

不是。更准确地说，它是一种精选发现辅助文件，而 `robots.txt` 负责抓取权限控制。

### 我需要同时保留这两个文件吗？

如果你的网站希望同时获得常规搜索可见性与智能体可读的发现能力，答案是肯定的，它们各自承担不同职责。

### llms.txt 能控制 AI 系统是否可以使用我的内容吗？

单靠它本身不能。访问与使用控制需要结合抓取策略、法律条款和技术手段。

### 应该把每个页面都列进 llms.txt 吗？

不需要。只有当它聚焦于最能解释网站核心价值的少数页面时，才最有价值。

## 总结

用 `robots.txt` 控制抓取，用 `llms.txt` 消除歧义。AEO 两者都需要，但它们都不能替代清晰的页面、稳固的内部链接或真正的智能体操作能力。
