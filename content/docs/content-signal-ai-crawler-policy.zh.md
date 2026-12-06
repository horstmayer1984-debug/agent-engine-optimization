---
title: "用于 AI 爬虫策略的 Content-Signal：实用 AEO 指南"
metaTitle: "用于 AI 爬虫与 AEO 的 Content-Signal"
date: 2026-07-02
weight: 189
category: "Guide"
description: "Content-Signal 为网站提供了一种机器可读的方式来表达 AI 内容使用偏好。了解它如何与 robots.txt 和 AEO 配合。"
metaDescription: "Content-Signal 为网站提供了一种机器可读的方式来表达 AI 内容使用偏好。了解它如何与 robots.txt 和 AEO 配合。"
summary: "关于 Content-Signal、Cloudflare 2026 年 7 月 use 参数以及网站如何表达 AI 爬虫偏好的指南。"
keywords:
  - Content-Signal AI 爬虫
  - Content-Signal robots.txt
  - AI 内容使用策略
  - use reference AI 爬虫
  - AEO 爬虫信号
---

# 用于 AI 爬虫策略的 Content-Signal：实用 AEO 指南

Content-Signal 是一种机器可读的方式，让网站能够表达希望自动化系统如何使用其内容。2026 年 7 月，Cloudflare 开始在 robots.txt 中测试 Content Signals 的 `use` 扩展，使该信号与 AEO、AI 搜索和智能体访问策略更加紧密相关。

## Content-Signal 的作用

Robots.txt 告诉爬虫可以抓取什么。Content-Signal 则试图表达抓取后的内容可以如何使用。这一区别很重要，因为 AI 系统可以以不同方式读取、索引、总结、复制、训练或通过内容执行操作。

Cloudflare 2026 年 7 月 1 日的更新增加了一个包含三个级别的内容使用偏好提案：

| 信号值 | 通俗含义 | 实际用途 |
|---|---|---|
| `use=immediate` | 交互但不存储或复用 | 浏览器智能体与任务执行 |
| `use=reference` | 索引、摘录并回链 | AI 搜索与答案引用 |
| `use=full` | 更完整地总结或复制 | 更高的复用容忍度 |

Cloudflare 表示，托管的 robots.txt 现在可以包含如下行：

```text
Content-Signal: search=yes,ai-train=no,use=reference
```

## 为什么 AEO 团队应该关注

AEO 不仅关乎 AI 系统能否抓取页面，更关乎系统能否：

- 发现页面
- 理解实体或任务
- 准确引用或指向页面
- 在允许的边界内使用页面
- 在适当时候完成安全操作

Content-Signal 位于 [AI 爬虫与 robots.txt](/zh/docs/ai-crawlers-robots-txt/) 和[执行层](/zh/docs/execution-layer/)之间。它不能替代 API、身份验证、定价或用户同意，而是为机器提供更清晰的偏好层。

## Content-Signal vs robots.txt vs llms.txt

| 文件或信号 | 主要目的 | AEO 角色 |
|---|---|---|
| `robots.txt` | 抓取权限偏好 | 控制基础爬虫访问 |
| Content-Signal | 内容使用偏好 | 区分搜索、训练与复用意图 |
| `llms.txt` | 面向 AI 系统的人工策展导航 | 帮助智能体找到正确页面 |
| API 文档 | 操作契约 | 支持执行与验证 |
| MCP 服务器 | 工具接口 | 让智能体通过结构化工具行动 |

对于智能体就绪（agent-ready）的网站，这些层级应当保持一致。网站不应在一个文件中允许所有 AI 爬虫，在防火墙规则中屏蔽它们，又在另一处要求智能体使用 MCP 工具却没有任何说明。

## 示例策略模式

| 商业模式 | 可能的 Content-Signal 姿态 | 原因 |
|---|---|---|
| SaaS 文档 | `search=yes,ai-train=no,use=reference` | 发现和引用很重要；训练用途可能不需要 |
| 电商目录 | `search=yes,use=reference` | 产品可见性和引荐路径很重要 |
| 付费出版商 | 免费页面使用 `search=yes,ai-train=no,use=reference` | 允许摘要同时保护付费内容 |
| 数据 API | 公开文档开放，数据端点受控 | Content-Signal 不是付费强制手段 |
| 内部门户 | 禁止抓取 | 无公开 AI 发现价值 |

更改机器可读表面后，请使用 [AEO 就绪度检查器](/tools/aeo-readiness-checker.html)。

## 重要限制

Content-Signal 是一种偏好信号，而非通用强制机制。机器人可以忽略它。仍然可能需要 Cloudflare 规则、身份验证、签名请求、速率限制或支付协议等基础设施。

有关商业访问控制，请参阅[智能体支付协议对比](/zh/docs/agent-payment-protocols-compared/)和 [x402 智能体支付](/zh/docs/x402-agent-payments/)。

## 实施检查清单

1. 确定哪些内容可用于搜索和参考引用。
2. 确定训练用途是允许、限制、授权还是屏蔽。
3. 添加或验证 robots.txt 规则。
4. 仅在反映真实商业策略的地方添加 Content-Signal。
5. 保持 `llms.txt` 与希望智能体找到的页面一致。
6. 监控爬虫日志和 AI 引荐流量。
7. 在 Cloudflare、Google、Bing 或 OpenAI 重大爬虫更新后重新评估策略。

## 常见问题

### Content-Signal 是排名因素吗？

目前没有证据表明它是 Google 排名因素。请将其视为机器可读的内容使用偏好，而非 SEO 捷径。

### Content-Signal 会替代 llms.txt 吗？

不会。Content-Signal 表达使用偏好，而 `llms.txt` 帮助 AI 系统找到重要页面。

### 每个网站都应该使用 `use=reference` 吗？

不一定。对于希望获得引用和引荐的公开内容，这是一个合理的默认选项，但付费或私有内容需要更严格的策略。

### Content-Signal 能阻止 AI 训练吗？

它可以表达 `ai-train=no`，但实际执行取决于爬虫行为和基础设施控制。

## 参考来源

主要来源：[Cloudflare 2026 年 7 月 AI 流量更新](https://blog.cloudflare.com/content-independence-day-ai-options/)。补充背景：[Cloudflare AI Crawl Control 文档](https://developers.cloudflare.com/ai-crawl-control/)。
