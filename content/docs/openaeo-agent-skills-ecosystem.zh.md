---
title: "OpenAEO 与 2026 年 12 月 AEO 智能体技能浪潮"
metaTitle: "OpenAEO 与 2026 年 12 月 AEO 智能体技能浪潮"
date: 2026-12-02
lastmod: 2026-12-02
weight: 216
category: "Analysis"
description: "客观分析 Jam 推出的 OpenAEO、Sulat 对 Resend 的独立测试、Marmalade、OpenSEO、Graphed、Suede Open GEO，以及 eGEOagents 的评分警示。"
metaDescription: "OpenAEO、Sulat 的 Resend 测试、Marmalade、OpenSEO、Graphed 与 Suede Open GEO：2026 年 12 月 AEO 智能体技能浪潮究竟带来了什么。"
summary: "基于实证评测 OpenAEO（wespreadjam/openaeo）及 2026 年 11 月底至 12 月初涌现的开源 AEO 与 AI 可见性智能体技能，涵盖独立测试结果、成本对比与评分陷阱。"
keywords:
  - OpenAEO
  - AEO 智能体技能
  - wespreadjam openaeo
  - AI 可见性技能
  - Marmalade AEO
  - OpenSEO MCP
  - eGEOagents GEO 评分
  - 智能体引擎优化工具
---

# OpenAEO 与 2026 年 12 月 AEO 智能体技能浪潮

2026 年 11 月 25 日至 12 月 2 日期间，GitHub 上涌现出一批开源智能体引擎优化（AEO）与 AI 可见性技能，其中以 Jam 采用 MIT 协议开源的 **OpenAEO**（`wespreadjam/openaeo`）最为引人注目。这些技能不再将提示词测试锁在月费 100 美元以上的 SaaS 仪表盘中，而是直接在 Claude Code 和 OpenAI Codex 等编程智能体内部运行——不过，独立测试与早期 Bug 报告也暴露出它们在联网搜索配置、持续追踪与综合评分方面的明显局限。

## Jam 推出的 OpenAEO：能力与既定边界

2026 年 11 月 30 日，Jam（`@spreadjam`）在 GitHub 上以 MIT 协议发布了 [OpenAEO](https://github.com/wespreadjam/openaeo)。截至 2026 年 12 月 2 日，该仓库已获得 **754 颗星**和 **79 次 Fork**。它将一套 AEO 审计工作流同时打包为 Claude Code 插件以及适用于其他编程智能体的便携式 `SKILL.md` 文件。

在实际运行中，OpenAEO 会执行结构化的四部分检查：

* **买家意图提示词生成：** 生成并评估 20–30 个真实买家问题，而非泛泛的品牌名称查询。
* **三分法可见性拆解：** 将结果拆分为原始**提及（mentions）**、**引用（citations，带来源链接）**以及**推荐（recommendations，明确背书的选择）**。
* **线上站点事实核验：** 将 AI 模型给出的陈述与目标品牌的线上官网进行交叉比对，找出过时的定价、套餐限制或损坏的规范标签（canonical）。
* **爬虫访问检查：** 检查 AI 机器人是否能够抓取关键页面。

与此同时，评估 OpenAEO 的团队应当将可验证的仓库行为与商业宣传区分开：

* **厂商自述规模：** Jam 引用了“跨 40 次审计的 29,025 条 AI 回答”作为基准数据，但这些汇总数字尚未经过独立审计。
* **关注墙分发：** 尽管底层 MIT 仓库已在 GitHub 公开，但其配套网页 `openaeo.spreadjam.com` 仍将访问权限锁在社交关注墙之后。
* **单次审计 vs 持续监控：** OpenAEO 是一个手动的、单时间点技能。持续追踪、定时调度与历史趋势线仍然属于 Jam 付费平台的功能（由 `@jia_seed` 于 2026 年 11 月 25 日发布，入门档位为 **144 美元/月**）。

## 针对 Resend 的独立 Sulat 测试（2026 年 12 月 1 日）

2026 年 12 月 1 日，JP Caparas 发布了一项独立测试（Sulat），在 **Codex 0.172.0**（由 GPT-6.2 Sol 驱动）中针对 **Resend** 运行了 OpenAEO。该测试既展示了智能体技能审计的亮点，也揭示了配置失误如何扭曲结果。

最初的 Claude 运行未启用联网搜索标志，限制了其核验实时回答的能力。正确配置技能后，Codex 运行耗时 **7 分 47 秒**，评估了 **49 条 Claude 回答**，并在 Resend 的公开信息中发现了**三处经过核实的事实与技术问题**：

1. **免费版域名上限：** AI 回答声称 Resend 免费版仅支持 1 个域名，而其线上文档明确写着 **3 个域名**。
2. **API 速率限制：** AI 回答称限制为每秒 5 次请求，而线上文档规定为 **10 req/s**。
3. **损坏的客户案例规范标签：** 某个客户案例页面的 canonical 标签指向了一个 **404** URL。

Resend 测试证明，只要底层智能体真正启用了实时联网搜索，开源技能完全可以在不到八分钟内发现具体且可修复的事实偏差。

## 2026 年 11 月 25 日 – 12 月 2 日的 AEO 技能浪潮

OpenAEO 发布的同时，还有多款聚焦 AI 可见性与 AEO 的开源技能及 CLI 工具相继出现：

* **Marmalade（`AlexjComeau/marmalade`，2026 年 11 月 29 日 — 78 stars）：** 专注于在 **6 大 AI 引擎**上进行本地化、周期性追踪。其 `marmalade audit` 命令无需 API 密钥即可运行；若通过 Treg API 密钥进行持续提示词追踪，每周 50 条提示词的成本约为 **4.80 美元/月**，远低于 Jam 的 **144 美元/月**入门档位。
* **OpenSEO（`every-app/open-seo`，MIT — 29,488 stars）：** 一款功能更全面的开源 SEO 套件，内置 MCP 服务器与 AI 可见性技能。该工具于 2026 年 12 月 2 日围绕 AEO 进行了重构，通过 DataForSEO 与 OpenRouter 路由检查请求，每次检查成本**低于 1 美分**。
* **Graphed Marketing Skills（`graphed-inc/marketing-skills`，Cody Schneider，2026 年 11 月 30 日–12 月 1 日 — 308 stars）：** 打包了 `ai-seo-tool` 与 `ai-search` 技能，接入 DataForSEO、Google Search Console（GSC）、GA4 与 Cloro，适合希望将传统搜索遥测数据与 AI 回答检查结合起来的团队。
* **Suede Open GEO 0.1.1（`JasonColapietro/open-geo`，2026 年 11 月 27–29 日 — 截至 12 月 2 日 0 stars）：** 提供了 **23 个 MIT 许可的技能**，覆盖生成式引擎优化工作流，但首周采用度仍处于萌芽阶段。
* **小型本地实验：** 开发者还分享了轻量级原型，例如 **Glasser `/ai-visibility` 演示**（2 分钟内完成 40 条回答，成本 **0.195 美元**）以及本地仓库 **`ai-visibility-skills`**（截至 12 月 2 日 1 star）。

### 2026 年 12 月 AEO 与 AI 可见性技能对比

| 工具 / 仓库 | Stars (2026年12月2日) | 协议 / 模式 | 核心定位 | 成本与关键依赖 | 主要局限 |
|---|---|---|---|---|---|
| **OpenAEO** (`wespreadjam/openaeo`) | 754 (79 forks) | MIT (`SKILL.md` + Claude Code 插件) | 20–30 个买家问题、提及/引用/推荐拆解、实时事实核验、爬虫检查 | 技能免费；Jam 付费平台 144 美元/月起 | 手动单次运行；`openaeo.spreadjam.com` 存在关注墙；需开启联网搜索标志 |
| **Marmalade** (`AlexjComeau/marmalade`) | 78 | 开源 CLI/技能 | 跨 6 大 AI 引擎本地追踪 + 无密钥 `marmalade audit` | 每周 50 条提示词约 4.80 美元/月（需 Treg API 密钥） | 社区规模小于 OpenAEO；持续追踪需 Treg 密钥 |
| **OpenSEO** (`every-app/open-seo`) | 29,488 | MIT（SEO 套件 + MCP + 技能） | 完整技术 SEO + 12 月 2 日重构的 AEO 可见性检查 | 通过 DataForSEO / OpenRouter 每次低于 0.01 美元 | 功能面较广；需配置 DataForSEO/OpenRouter 密钥 |
| **Graphed Marketing Skills** (`graphed-inc/marketing-skills`) | 308 | 开源智能体技能 | 集成 GSC 与 GA4 的 `ai-seo-tool` 和 `ai-search` | DataForSEO / Cloro API 费用 + Google 资产权限 | 强依赖外部 SEO/分析 API |
| **Suede Open GEO 0.1.1** (`JasonColapietro/open-geo`) | 0 | MIT（23 个技能） | 模块化 GEO 提示词与内容就绪度技能 | 免费本地技能包 | 早期 0.1.1 版本，社区验证极少 |

## 方法论警示：eGEOagents PR #100 与综合评分

正当各类新技能竞相量化 AI 可见性时，**eGEOagents PR #100**（2026 年 11 月 27 日合并）针对单一综合指标发出了及时的警示。维护者**移除了单一的 `GEO score: N/100`** 输出，因为他们发现：即便解析器 Bug 静默丢弃了被评估页面上的关键定义与来源链接，该综合评分反而会人为*上升*。

对 AEO 团队而言，教训非常明确：一个合成的 0–100 分数可能会掩盖损坏的引用、缺失的结构化数据或被剥离的定义。真正可落地的审计应当报告可核验的拆解检查项——例如爬虫 HTTP 状态、规范标签完整性、对照实时文档的事实准确度，以及分开统计的提及次数与引用次数——正如 Resend 测试所展示的那样。

## 如何负责任地使用新一波技能

* [ ] **先核实联网搜索与爬虫标志：** 在采信智能体技能的审计结果前，确认你的编程智能体确实启用了实时联网搜索，确保它检查的是当前回答而非过时的训练权重。
* [ ] **区分单次诊断与持续追踪：** 使用 OpenAEO、`marmalade audit` 或 OpenSEO 等 MIT 技能进行快速的发布前检查与事实核验；如果你需要每周趋势线，再搭配低成本定时任务或分析归因。
* [ ] **审计事实，而不仅仅是品牌提及：** 将模型关于定价、速率限制与套餐档位的陈述与你的实时文档进行对比，并修复诸如 404 规范标签之类的技术阻塞。
* [ ] **拒绝黑盒 0–100 GEO 评分：** 要求输出原始证据（精确提示词、被引用 URL 与提取出的事实），防止解析器 Bug 虚高汇总分数。

## 相关指南

* [AEO 就绪度审计](/zh/docs/audit/)
* [在 ChatGPT 中付费展示 vs 自然引用：广告、自然流量与归因](/zh/docs/paid-vs-cited-in-chatgpt/)
* [AEO KPI：如何衡量智能体引擎优化](/zh/docs/aeo-kpis-measurement/)
* [智能体引擎优化（AEO）的开源生态](/zh/docs/open-source/)

---

## 常见问题

### OpenAEO 是什么，由谁构建？

OpenAEO 是 Jam（`@spreadjam`）于 2026 年 11 月 30 日发布的基于 MIT 协议的 AEO 审计技能（`wespreadjam/openaeo`）。它会运行 20–30 个买家问题，区分提及、引用与推荐，对照品牌实时官网核验 AI 陈述，并检查爬虫访问权限。

### OpenAEO 在独立 Sulat 测试中表现如何？

在 JP Caparas 于 2026 年 12 月 1 日使用 Codex 0.172.0（GPT-6.2 Sol）对 Resend 进行的 Sulat 测试中，技能辅助运行耗时 7 分 47 秒，覆盖 49 条 Claude 回答，并捕获了三项经核实的问题：免费版域名上限（实际 3 个 vs 宣称 1 个）、API 速率限制（实际 10 req/s vs 宣称 5 个）以及指向 404 的客户案例规范标签。

### Marmalade、OpenSEO 和 Graphed 与 Jam 付费平台相比如何？

Jam 付费平台的持续追踪服务起价为 144 美元/月；而 Marmalade（`AlexjComeau/marmalade`）通过 Treg API 密钥在 6 大引擎上每周追踪 50 条提示词的预估成本约为 4.80 美元/月（并提供无密钥的 `marmalade audit`）；OpenSEO（`every-app/open-seo`）通过 DataForSEO/OpenRouter 每次检查低于 1 美分；Graphed（`graphed-inc/marketing-skills`）则将 AI 搜索检查与 GSC、GA4 打通。

### 为什么 eGEOagents PR #100 移除了 0–100 GEO 评分？

在 2026 年 11 月 27 日的 PR #100 中，eGEOagents 移除了单一的 `GEO score: N/100`，因为一个解析器 Bug 导致即便关键定义和来源链接被丢弃，分数依然上升——这说明可拆解、可核验的检查项比综合评分更安全。

## 主要参考资料

* Jam GitHub 仓库：[wespreadjam/openaeo](https://github.com/wespreadjam/openaeo)（2026 年 11 月 30 日）
* Alex Comeau GitHub 仓库：[AlexjComeau/marmalade](https://github.com/AlexjComeau/marmalade)（2026 年 11 月 29 日）
* Every GitHub 仓库：[every-app/open-seo](https://github.com/every-app/open-seo)（2026 年 12 月 2 日 AEO 重构）
* Graphed GitHub 仓库：[graphed-inc/marketing-skills](https://github.com/graphed-inc/marketing-skills)（2026 年 11 月 30 日–12 月 1 日）
* Jason Colapietro GitHub 仓库：[JasonColapietro/open-geo](https://github.com/JasonColapietro/open-geo)（2026 年 11 月 27–29 日）
