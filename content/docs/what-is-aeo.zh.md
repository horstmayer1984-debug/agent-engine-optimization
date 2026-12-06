---
title: "什么是 Agent Engine Optimization (AEO)？"
metaTitle: "什么是 AEO？读取层、执行层与架构（2026）"
description: "了解 2026 年末 AEO 的含义、它与 SEO 和 GEO 的区别，以及网站如何对 AI 智能体实现可发现、安全且可执行。"
metaDescription: "2026 年 11 月更新指南：什么是 AEO，它如何将 SEO 和 GEO 扩展到执行层，以及如何保护并验证智能体就绪型网站。"
summary: "2026 年更新的 Agent Engine Optimization 定义，涵盖读取层、执行层、实时智能体协议以及智能体安全。"
keywords:
  - 什么是 AEO
  - Agent Engine Optimization
  - 智能体就绪网站
  - 执行层
  - 2026 AI 智能体
date: 2026-11-25
weight: 260
category: "Framework"
sitemap:
  priority: 0.9
  changefreq: weekly
---

Agent Engine Optimization（AEO，智能体引擎优化）是指对网站、API、数据和数字服务进行结构化设计的实践，使自主 AI 智能体能够发现它们、验证其信任边界、理解其能力，并通过它们执行操作——例如预订、购买、数据检索、比较以及多步骤工作流。

![Agent Engine Optimization 的四层：阅读层、执行层、信任层与治理](/images/diagrams/aeo-four-layer.svg)

AEO 基于这样一个前提：数字基础设施的下一代主要用户不是浏览网站的人类，而是代表人类行动的 AI 智能体。

---

## AEO 解决的问题

一个接到“帮我预订下个月飞往里斯本、400 欧元以内的机票”任务的自主智能体需要：

1. **发现**服务该航线的航空公司和预订平台
2. **读取**结构化的价格、可用性和约束条件数据
3. **比较**符合用户预算和偏好的选项
4. **执行**通过机器可读交易接口完成的预订
5. **验证**结果并返回确认信息

如今大多数数字基础设施支持第 1 步和部分第 2 步。第 3 至第 5 步需要机器可读的能力、确定性的约束条件以及安全的交易端点，而大多数机构目前仍未清晰地暴露这些能力。

智能体“能够总结什么”与“能够可靠执行什么”之间的这一缺口，正是 AEO 所要解决的问题。

---

## AEO 不是什么

**AEO 不是换个名字的 SEO。** SEO 针对人类的搜索行为和排名算法进行优化。AEO 则针对机器驱动的发现和任务执行进行优化。

**AEO 与 GEO 不同。** [Generative Engine Optimization](/zh/docs/generative-engine-optimization/) 专注于在 AI 生成的答案中被引用，而 [Answer Engine Optimization](/zh/docs/answer-engine-optimization/) 瞄准直接答案提取。AEO 更进一步进入执行层：作为工具、端点或交易接口被自主智能体使用。

**AEO 不再是早期草案。** 在整个 2026 年，核心规范已进入生产阶段：Google 和 Shopify 推出了 Universal Commerce Protocol（UCP），Anthropic 的 Model Context Protocol（MCP）增加了 OAuth 授权、采样、引出（elicitation）和官方注册表，Chrome 推出了用于浏览器内智能体工具的 WebMCP 源试用（origin trial），加密签名的智能体请求（Web Bot Auth / RFC 9421）以及智能体钱包也已进入真实世界的商务场景。

---

## AEO 的两个层级

### 读取层（Read Layer）

让内容对 AI 系统可发现、可验证且可理解。这包括结构化数据、Schema.org 标记、语义化 HTML、`llms.txt` 发现文件、干净的 Markdown/API 表示以及实体清晰度，以便 AI 系统能够准确引用事实。

### 执行层（Execution Layer）

让数字服务对自主智能体具备可操作性。这包括 OpenAPI 文档化的端点、MCP 服务器、WebMCP 浏览器接口、UCP 和 ACP 商务流程、确定性数据结构、机器可读约束、可观测的状态转换以及验证收据。更多内容请参阅 [AI 智能体执行层指南](/zh/docs/execution-layer/)。

---

## 谁现在需要 AEO

**立即可行（2026 年末）：**
- 电商平台与在线零售商（UCP、ACP 和智能体钱包已上线）
- 旅游与预订服务（具有实时约束的航班、酒店、行程）
- 拥有 API 产品的 B2B SaaS（已具备机器可读性，需要智能体发现与受限作用域 OAuth）
- 开发者工具与 API 平台（MCP 集成与机器可读文档是直接的采用驱动力）

**快速加速（2027 年展望）：**
- 金融科技、保险与支付提供商（AP2 授权与 x402 机器支付）
- B2B 采购与供应链工作流
- 采用可审计“人在回路（human-in-the-loop）”智能体审批的受监管行业

---

## 2026 年协议格局

| 协议 | 主要维护方 | 在 AEO 中的用途 |
|---|---|---|
| **UCP** | Google / Shopify | 标准化的智能体到商家商务流程 |
| **MCP** | Anthropic / Linux Foundation | 面向 AI 模型的通用工具、资源、提示词与 OAuth 访问 |
| **WebMCP** | W3C / Chrome | 网页直接暴露的标准化浏览器端工具契约 |
| **A2A** | Google | 直接的智能体间发现与协调 |
| **ACP** | OpenAI / Stripe | 安全的智能体结账与凭据委派 |
| **AP2** | Google | 经过加密验证的支付授权 |
| **Web Bot Auth** | IETF (RFC 9421) | 合法 AI 智能体流量的加密验证 |

这些协议是互补而非竞争关系。一次完整的交互可以使用 Web Bot Auth 进行调用方验证，使用 MCP 或 WebMCP 进行工具调用，使用 UCP 或 ACP 进行结账，并使用 AP2 或 x402 进行支付结算。

---

## 保护与构建智能体就绪型系统

在没有防御的情况下暴露执行路径会带来严重风险。生产级 AEO 需要将可用性与严格的边界结合起来：

- **[智能体安全](/zh/docs/agent-security/)：** 将加密签名的智能体与恶意爬虫区分开来，加固 MCP 和 API 接口，并防御读取层的间接提示词注入。
- **[开源 AEO 工具](/zh/docs/open-source/)：** 在从头构建之前，评估开源爬虫、`llms.txt` 生成器、JSON-LD 验证器、MCP SDK 和 Web Bot Auth 库。
- **[AEO vs. SEO vs. GEO](/zh/docs/aeo-vs-seo-vs-geo/)：** 清晰区分搜索排名、AI 答案引用和执行层就绪度。
- **[AEO 就绪度审计](/zh/docs/audit/)：** 系统评估你当前的读取层、执行层和安全态势，或运行[免费 AEO 就绪度检查器](/tools/aeo-readiness-checker.html)。

---

## 常见问题

### Agent Engine Optimization 和 Answer Engine Optimization 是一样的吗？

不一样。Answer Engine Optimization 专注于生成答案中的可见性和直接引用。Agent Engine Optimization 则包括读取层以及自主智能体完成并验证真实任务所需的接口、API、协议和安全控制。

### 每个网站都需要 MCP、WebMCP 或 UCP 吗？

不需要。以内容为主的网站可以从干净的 HTML、Schema.org 结构化数据、来源归因和 `llms.txt` 开始。当网站暴露交互式工具、预订、结账或智能体间工作流时，执行协议才变得相关。

### 2026 年末公司应该首先实施什么？

首先审计值得委派的用户任务，验证读取层的爬虫访问权限和结构化数据，通过[智能体安全](/zh/docs/agent-security/)保护 API 和表单边界，并通过 [AEO 就绪度审计](/zh/docs/audit/)测试确定性端点。

## 主要参考资料

* [NIST AI 风险管理框架](https://www.nist.gov/itl/ai-risk-management-framework)
* [Schema.org 文档](https://schema.org/docs/documents.html)
* [Model Context Protocol 规范](https://modelcontextprotocol.io/specification/2026-07-28/server/tools)
* [RFC 9421: HTTP 消息签名](https://www.rfc-editor.org/rfc/rfc9421)
