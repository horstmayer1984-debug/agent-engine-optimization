---
title: "2026 年 AI 智能体网络流量：网站所有者应追踪哪些指标"
metaTitle: "2026 年 AI 智能体网络流量：指标与机器人分析"
date: 2026-06-28
weight: 172
category: "Analysis"
description: "2026 年 AI 智能体网络流量正在快速增长。了解这些数据的真实含义、哪些说法需要谨慎看待，以及如何追踪智能体访问。"
metaDescription: "2026 年 AI 智能体网络流量正在快速增长。了解这些数据的真实含义、哪些说法需要谨慎看待，以及如何追踪智能体访问。"
summary: "2026 年 AI 智能体网络流量实用指南，涵盖 BrightEdge 报告、机器人报告、分析盲区、服务器日志及访问控制决策。"
keywords:
  - 2026 年 AI 智能体网络流量
  - AI 智能体流量
  - 智能体网络流量分析
  - 2026 年 AI 机器人流量
  - 智能体流量追踪
---

# 2026 年 AI 智能体网络流量：网站所有者应追踪哪些指标

AI 智能体网络流量正在快速增长，但最具权威性的报告衡量的指标各不相同。BrightEdge 表示，AI 智能体请求量已达到人类自然搜索活动的 88%。机器人安全报告则显示，自动化流量如今已成为重大的网络运维议题。网站所有者应当追踪智能体抓取（fetches），而不仅仅是页面浏览量（pageviews）。

## 为什么这些数字听起来令人困惑

市场上的头条数字并非都在衡量同一个分母。

BrightEdge 在 2026 年 4 月报告称，[AI 智能体请求量已达到人类自然搜索活动的 88%](https://www.brightedge.com/news/press-releases/brightedge-data-ai-search-reaching-tipping-point-ai-agents-2026)。这是一个与搜索相邻的基准指标，并不代表 AI 智能体占所有互联网流量的 88%。

Thales 和 Imperva 的[《2026 年恶意机器人报告》](https://www.imperva.com/resources/resource-library/reports/2026-bad-bot-report/)则从不同角度阐述了这一问题：机器人目前已占全球网络流量的多数，而智能体 AI（agentic AI）正使自动化意图更难被检测。

HUMAN 的[《2026 年 AI 流量与网络威胁基准现状报告》](https://www.humansecurity.com/learn/resources/2026-state-of-ai-traffic-cyberthreat-benchmarks/)同样将 AI 流量视为安全和信任管理问题，而不仅仅是营销问题。

核心结论很简单：智能体和 AI 系统正在成为一种真实的访问模式。您现有的分析技术栈很可能低估了它们。

## AI 智能体流量与普通机器人流量对比

| 流量类型 | 典型意图 | 网站应对策略 |
|---|---|---|
| 搜索爬虫 | 为搜索结果索引页面 | 允许访问重要页面，管理抓取预算 |
| AI 爬虫 | 为 AI 系统收集或检索内容 | 决定允许哪些内容，监控流量，保留有用内容的访问权限 |
| 浏览器智能体 | 代表用户执行操作 | 确保表单、操作和确认状态清晰明了 |
| 抓取机器人 | 在无用户关系的情况下提取数据 | 根据策略进行速率限制或拦截 |
| 欺诈机器人 | 攻击账户、结账流程、广告或 API | 拦截、发起质询或要求更严格的验证 |

难点在于，在 HTTP 层面上，用户收益与滥用行为可能看起来非常相似。一个合法的购物智能体和一个恶意抓取工具都可能以机器速度请求产品页面。

## 网站所有者应该追踪什么

从一套精简的测量方案开始：

1. 对 `/llms.txt`、Markdown 页面、API 规范、产品 Feed 和文档的请求。
2. 来自 ChatGPT、Perplexity、Claude、Gemini、Copilot 及其他 AI 界面的引荐流量。
3. 已知的 AI 爬虫和机器人 User-Agent，同时默认该列表并不完整。
4. 服务器日志中单次请求替代正常多页面会话的模式。
5. AI 辅助会话后的转化路径。
6. 自动化客户端在使用表单和结账步骤时的错误率。
7. 来自 AI 爬虫和浏览器智能体的被拦截请求。

关于 SEO 侧的测量，请参阅 [AEO SEO 的 AI 引荐归因](/zh/docs/ai-referral-attribution-seo/)。关于访问控制策略，请阅读 [AI 爬虫与 robots.txt](/zh/docs/ai-crawlers-robots-txt/) 和 [面向 AI 爬虫的 Web Bot Auth](/zh/docs/web-bot-auth-ai-crawlers/)。

## 访问控制决策

| 决策 | 适用场景 | 风险 |
|---|---|---|
| 允许（Allow） | 智能体有助于用户发现或使用您的网站 | 更高的基础设施负载 |
| 速率限制（Rate limit） | 流量有用但频率过高 | 部分智能体可能任务失败 |
| 要求身份验证（Require authentication） | 任务涉及账户、价格、私有数据或操作 | 更多的集成工作量 |
| 拦截（Block） | 流量违反策略、造成损害或绕过业务规则 | 在 AI 工作流中失去可见性 |

拦截所有自动化流量不再是一个中立的默认选项。它虽然能保护资源，但也可能将您的网站排除在智能体辅助的旅程之外。

## 实用智能体流量检查清单

1. 记录允许访问的 AI 爬虫和智能体。
2. 为爬虫保持 `robots.txt` 的明确配置。
3. 为操作（而不仅仅是页面浏览）添加安全控制。
4. 每周监控服务器日志中与 AI 相关的路径。
5. 为 AI 引荐流量和面向智能体的文件请求创建仪表盘。
6. 测试浏览器智能体是否无需猜测即可完成安全任务。
7. 在策略语言上区分良性自动化与滥用行为。

这与[智能体 UX 与 AEO SEO](/zh/docs/agent-ux-aeo-seo/) 以及 [Lighthouse 智能体浏览审计](/zh/docs/lighthouse-agentic-browsing-audit/)紧密相连。

## 常见问题

### AI 智能体真的已经占据了大部分网络流量吗？

部分报告显示自动化流量目前已占全球网络流量的多数，而 BrightEdge 表示 AI 智能体请求量达到了人类自然搜索活动的 88%。请勿将这些数字混为一谈，它们衡量的是不同的维度。

### 为什么分析工具会漏掉 AI 智能体访问？

许多智能体抓取不会运行 JavaScript 分析代码、保留引荐来源（referrer）、滚动、点击或遵循正常的页面路径。因此需要借助服务器日志。

### 网站应该拦截 AI 智能体吗？

不应默认拦截。应根据任务、价值、风险和资源成本来决定。爬虫访问、浏览器智能体操作和经身份验证的工作流需要不同的规则。

### 首先应该添加哪项指标？

追踪对 `/llms.txt`、API 规范、Markdown 内容、已知 AI 引荐来源的请求，以及表明智能体消费的服务器日志模式。

## 参考来源

主要及参考来源：[BrightEdge AI 智能体请求报告](https://www.brightedge.com/news/press-releases/brightedge-data-ai-search-reaching-tipping-point-ai-agents-2026)、[Thales Imperva 2026 年恶意机器人报告](https://www.imperva.com/resources/resource-library/reports/2026-bad-bot-report/)、[HUMAN 2026 年 AI 流量现状报告](https://www.humansecurity.com/learn/resources/2026-state-of-ai-traffic-cyberthreat-benchmarks/)、[Google 搜索中心 AI 指南](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) 以及 [web.dev 智能体友好型网站](https://web.dev/articles/ai-agent-site-ux)。
