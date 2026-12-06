---
title: "Search Console 中的 Google AI Mode：SEO 团队可以衡量什么"
metaTitle: "Search Console 中的 Google AI Mode：SEO 团队可以衡量什么"
date: 2026-12-03
weight: 233
category: "Guide"
description: "了解 2026 年 12 月更新后 Google AI Mode 和 AI Overviews 在 Search Console 中的呈现方式：点击次数、CTR、查询组、展示份额及平台媒体资源。"
metaDescription: "了解 2026 年 12 月更新后 Google AI Mode 和 AI Overviews 在 Search Console 中的呈现方式：点击次数、CTR、查询组、展示份额及平台媒体资源。"
summary: "关于 Google AI Mode 与 AI Overviews 在 Search Console 中报告功能的更新指南：涵盖点击次数、CTR、5 档展示份额查询组、平台媒体资源与媒体资源组。"
keywords:
  - Google AI Mode Search Console
  - AI Mode 报告
  - AI Overviews Search Console
  - AI 搜索衡量
  - AEO 指标
---

# Search Console 中的 Google AI Mode：SEO 团队可以衡量什么

Search Console 不再将生成式 AI 搜索可见性局限于未拆分的网页整体平均值。2026 年早些时候（即本指南于 2026 年 5 月首次发布时），来自 AI Overviews 和 AI Mode 等 AI 功能的链接仅体现在“效果（Performance）”报告的“网页（Web）”搜索类型下，既没有独立的生成式 AI 点击指标，也没有查询主题洞察。随着 Google 在 2026 年推进 Search Console 升级——尤其是 [2026 年 12 月 1 日发布的搜索生成式 AI 与媒体资源组洞察更新](https://developers.google.com/search/blog/2026/12/search-generative-ai-insights)——网站所有者现可在专用搜索生成式 AI 效果报告中同时查看展示次数、点击次数和平均 CTR，并随着功能逐步发布，在 Search Console Insights 中查看 AI 查询组与展示份额。

## Google 官方报告了什么

2026 年 5 月，Google 的 [AI 功能与您的网站](https://developers.google.com/search/docs/appearance/ai-features)文档指出 AI Overviews 和 AI Mode 流量归入 Search Console 的网页搜索类型，尚未设立单独的公开 AI Mode 标签页。此后 Google 先行推出侧重展示次数的专用**搜索生成式 AI 效果报告**，并于 2026 年 12 月 1 日从四个方面扩展了这些能力（[Google Search Central Blog，2026 年 12 月 1 日](https://developers.google.com/search/blog/2026/12/search-generative-ai-insights)）：

- **生成式 AI 效果报告新增点击次数与平均 CTR：** 自 2026 年 12 月 1 日起，面向 **Google 搜索**（合并涵盖 AI Overviews 与 AI Mode）和 **Discover** 的生成式 AI 效果报告在展示次数之外新增**点击次数**与**平均 CTR**，面向全球推出（[Google Search Blog，2026 年 12 月 1 日](https://blog.google/products-and-platforms/products/search/discovery-updates-insights/)）。
- **搜索生成式 AI 查询组与展示份额：** 在 *Search Console Insights* 报告的“将用户引导至您网站的查询”板块下，全新的*生成式 AI 功能*卡片会将语义相似的 AI 查询聚合成热门、上升和下降查询组。对于**展示次数超过 100 次**的查询组，Search Console 会以五个区间显示**展示份额（Impression Share）**：**0–20%**、**20–40%**、**40–60%**、**60–80%** 和 **80–100%**。
- **Insights 查询组与媒体资源组逐步发布：** Google 说明，Insights 中的*生成式 AI 功能*查询组卡片以及跨媒体资源的*媒体资源组*目前先面向全球部分媒体资源与用户逐步推出；而生成式 AI 效果报告中的点击次数与 CTR 自 2026 年 12 月 1 日起面向全球开放。
- **平台媒体资源与媒体资源组：** 已验证的 **YouTube、Instagram、TikTok 和 X 平台媒体资源**现已获得生成式 AI 功能效果报告（涵盖搜索与 Discover 中的点击、展示和 CTR，并随 Insights 推出提供查询组与展示份额）。当同一账号下包含至少两个相关联的已验证媒体资源（且至少包含一个平台媒体资源）时，Search Console 可自动将其整理为**媒体资源组**，统一呈现搜索、Discover 和 Google 新闻总表现及搜索生成式 AI 细分数据。

Google 同时表示，在搜索 AI 功能中每日获得展示的网站里，**50% 在这些 AI 功能中的 CTR 高于整体搜索**（Google 官方表述，见 [New Google Search updates for audience and AI insights，2026 年 12 月 1 日](https://blog.google/products-and-platforms/products/search/discovery-updates-insights/)）。需要注意，Search Console 仍将 AI Overviews 与 AI Mode 合并呈现在同一搜索生成式 AI 报告中，并未将 AI Mode 单独拆分为独立子标签。

有关更广泛的优化指南，请阅读现有的 [Google AI Mode SEO](/zh/docs/google-ai-mode-seo/)、[如何在 AI 搜索对话中被听见](/zh/docs/ai-search-conversation/)、[AEO KPI 框架](/zh/docs/aeo-kpis-measurement/)和 [AI 搜索优化框架](/zh/docs/ai-search-optimization/)指南。

## 你可以衡量什么，不能衡量什么

| 衡量问题 | Search Console 答案（2026 年 12 月） | 实用工作流 |
|---|---|---|
| Google 搜索流量是否发生变化？ | 是，通过网页效果数据与媒体资源组 | 随时间对比查询组和着陆页 |
| 来自搜索 AI 功能的点击与 CTR 有多少？ | 已在生成式 AI 效果报告（AI Overviews 与 AI Mode 合并）和 Discover 中全球提供 | 按页面过滤并与分析转化关联；AI Mode 暂不与 AI Overviews 单独拆分 |
| 哪些 AI 查询主题带来了曝光？ | 通过逐步推出的 Insights 生成式 AI 查询组与 5 档展示份额（>100 次展示）查看 | 待所在媒体资源开通后追踪查询组趋势，并结合长尾页面追踪 |
| 社交与视频渠道在 AI 功能中表现如何？ | 通过已验证的 YouTube、Instagram、TikTok 和 X 平台媒体资源支持 | 绑定平台媒体资源以跟踪跨渠道 AI 可见性与媒体资源组 |
| AI 功能是否引用了我的页面？ | 部分反映在生成式 AI 展示次数、点击次数和 CTR 中 | 将 Search Console 与手动 SERP 检查及引荐分析结合 |
| AI 搜索访客是否转化了？ | 在 Search Console 中不直接可见 | 使用网站分析工具和 CRM 归因 |
| 页面是否对查询扇出更有用？ | 间接通过长尾着陆页与查询组体现 | 追踪长尾展示次数和支撑页面的增长 |

请将新的生成式 AI 报告与着陆页及转化分析结合使用，而不是继续将传统排名视为唯一信号。

## 构建 AI 搜索报告视图

从可能出现在 AI 风格旅程中的页面开始：

- 对比页面
- 定义与解释页面
- 实施检查清单
- 协议指南
- 产品数据与结构化数据页面
- 包含真实答案的 FAQ 密集型页面

然后按意图而不是仅按关键词对 Search Console 查询进行分组。例如，一个智能体商业集群可能包括“什么是 x402”、“智能体支付协议”、“AI 结账”和“智能体商业支付”。如果整个组的展示次数上升，而点击量在页面之间转移，即使某一个核心词没有提升，该集群也可能正在获得更广泛的曝光。

## 对 AEO 重要的指标

对于智能体引擎优化而言，重要的问题不仅是页面是否排名，而是页面能否被搜索系统和智能体找到、引用、解析并采取行动。

追踪以下指标：

- 按集群划分的展示次数
- 按查询类型划分的点击率
- 获得长尾可见性的着陆页
- 从支撑页面到转化页面的内部链接路径
- 来自信息型页面的转化
- 来自 robots.txt、CDN 规则或机器人设置的爬虫访问问题
- 协议页面的更新新鲜度

只有在发现层正常工作之后，[执行层](/zh/docs/execution-layer/)才会变得可衡量。

## 如何解读点击率（CTR）下降

AI 功能可以在两个方向上改变 CTR。一个页面可能因为答案在结果页上得到部分满足而获得更多展示次数但失去点击；另一个页面可能获得更少但质量更高的访问，因为点击进入的用户具有更明确的需求。

不要仅凭单一指标诊断 AI Mode 的影响。请使用一个小型仪表盘：

| 信号 | 可能的解释 | 下一步检查什么 |
|---|---|---|
| 展示次数上升，点击持平 | 曝光增加但点击需求降低 | 改进标题、元描述和答案深度 |
| 点击下降，转化稳定 | 随意的访问减少，高质量访问增强 | 衡量互动会话和潜在客户数 |
| 长尾查询上升 | 查询扇出可能正在浮现子主题 | 添加支撑页面和内部链接 |
| 许多页面的 CTR 下降 | SERP 布局或 AI 答案挤压 | 重写摘要并测试页面标题 |
| 单个页面下降，集群增长 | 意图转移到了更细分的页面 | 加强枢纽页面导航 |

## 实施检查清单

1. 如果可用，导出过去 16 个月的 Search Console 数据。
2. 按集群为页面打标签，例如“AI 搜索”、“智能体支付”或“MCP”。
3. 将查询分组为信息型、对比型、实施型和商业调研型。
4. 关注长尾展示次数，而不仅仅是前十名关键词。
5. 将 Search Console 着陆页与分析工具中的转化关联起来。
6. 检查展示次数高但 CTR 弱的页面的标题和元描述。
7. 更新来源集发生变化的页面。

这也是 [AI 引用策略](/zh/docs/ai-citation-strategy/)发挥作用的地方。易于引用的页面往往拥有更清晰的定义、更明了的表格和更好的来源轨迹。

## 常见报告错误

第一个错误是把每一次流量下降都归咎于 AI Mode 问题。季节性、排名变化、索引问题、摘要重写和内容衰减依然存在。

第二个错误是仅仅为了追逐新词而发布浅薄的 AI 搜索页面。Google 的文档指出，同样的 SEO 基本原则仍然适用于 AI 功能：页面必须有用、可抓取、可索引，并有资格以摘要形式出现。

第三个错误是忘记营收。AEO 报告应当展示面向 AI 的内容是否创造了合格需求，而不仅仅是它是否获得了展示次数。

## 常见问题

### Search Console 有专门的生成式 AI 报告吗？

自 2026 年 12 月 1 日起，Search Console 为搜索 AI 功能（合并涵盖 AI Overviews 和 AI Mode）与 Discover 提供包含展示次数、点击次数和平均 CTR 的生成式 AI 效果报告，并在 Search Console Insights 中逐步推出查询组和 5 档展示份额。不过 AI Mode 仍与 AI Overviews 合并展示，并未提供完全独立的单项过滤器。

### 我能将 AI 功能流量与传统搜索流量分开吗？

可以在搜索生成式 AI 功能整体（AI Overviews 与 AI Mode 合计）及 Discover 的报告层级区分，但单个独特查询因隐私标准仍被过滤并在 Insights 中逐步聚合为语义查询组；若要进一步区隔 AI Mode 与 AI Overviews，仍需借助着陆页与用户行为推断。

### 我应该为 AI Mode 创建特殊标记吗？

Google 表示出现在 AI 功能中不需要特殊的 AI 专用文件或 Schema 要求。请专注于可抓取性、有用内容、内部链接、文本内容以及在适用处使用准确的结构化数据。

### Search Console 中最好的 AEO 指标是什么？

集群级别的长尾展示次数增长通常比单个关键词排名更有用。它表明 Google 是否正在为复杂查询找到更多你的支撑内容。

## 核心结论

将 Search Console 视为基准，而非全部真相。AI Mode 的影响是通过模式来衡量的：哪些查询组在增长、哪些页面获得了展示次数、CTR 在哪里发生变化，以及这些访问是否带来了有用的结果。
