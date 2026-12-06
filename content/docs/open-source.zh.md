---
title: "智能体引擎优化（AEO）的开源生态"
metaTitle: "开源 AEO 工具：仓库、规范与模型"
description: "精选面向智能体引擎优化（AEO）的开源工具、规范、模型与数据集目录及排行，数据核验截至 2026 年 11 月 22 日。"
metaDescription: "精选面向智能体引擎优化（AEO）的开源工具、规范、模型与数据集目录及排行，数据核验截至 2026 年 11 月 22 日。"
summary: "涵盖六大类别的开源 AEO 工具目录：llms.txt、网页爬虫、结构化数据、MCP 接口、机器人验证以及本地测试模型。"
keywords:
  - 开源 AEO
  - llms.txt 工具
  - Firecrawl
  - Model Context Protocol
  - Web Bot Auth
  - AEO 基准测试
date: 2026-11-22
weight: 208
category: "Open Source"
---

智能体引擎优化（AEO）的生态高度依赖透明的开源软件：协议规范、解析库、爬虫模拟器、执行协议以及本地测试模型。

本目录收集、评估并排名了来自 GitHub、Hugging Face 模型库以及标准规范的核心项目，帮助 Web 架构迈向智能体就绪。

> **调研状态：** 2026 年 11 月 22 日。所有 GitHub Star 数、开源协议（SPDX）以及推送时间戳（Europe/Berlin 时区）均反映 2026 年 11 月 22 日的官方 API 查询结果。
> 
> *方法论说明：* 排名代表结合 AEO 实用性、维护活跃度与采用情况的编辑评估，不构成正式基准奖项或赞助榜单。

---

## 开源 AEO 六大核心类别

按六大基础支柱浏览我们的详细横向评测：

1. **[机器可读文件（llms.txt 及相关工具）](/zh/docs/open-source-machine-readable-files/)**  
   用于 `llms.txt` 与开发者文档中心的生成器、检查器与规范（代表工具：claude-seo、OpenGSO 与官方参考规范）。

2. **[爬虫与提取器：看见智能体所见](/zh/docs/open-source-crawlers-and-extractors/)**  
   模拟 LLM 如何解析并将网页内容清洗为结构化 Markdown 的工具（代表工具：Firecrawl、Crawl4AI 与 Jina Reader）。

3. **[基于 Schema.org 与 JSON-LD 的结构化数据](/zh/docs/open-source-structured-data/)**  
   面向机器可读实体的 TypeScript 类型定义、官方词表与提取审计工具（schemaorg、schema-dts、extruct）。

4. **[智能体接口：MCP、WebMCP 与智能体浏览器](/zh/docs/open-source-agent-interfaces/)**  
   执行层核心：浏览器自动化引擎、官方 Model Context Protocol SDK 与浏览器集成试用项目（browser-use、Playwright MCP、WebMCP）。

5. **[检测与验证 AI 智能体访问](/zh/docs/open-source-identity-and-agent-traffic/)**  
   密码学签名验证（Web Bot Auth / RFC 9421）与专用智能体流量分析工具（AgentCake、mintlify/agent-traffic）。

6. **[模型、数据集与本地测试环境](/zh/docs/open-source-models-datasets-and-local-tests/)**  
   嵌入模型、重排序器、本地推理运行时（llama.cpp、MLX）以及学术评估基准（GEO-bench、Mind2Web）。

---

## 核心研究论文与标准规范

指导 AEO 架构的基础标准与学术评估：

- **生成式引擎优化（GEO）：** Aggarwal 等人，[arXiv:2311.09735](https://arxiv.org/abs/2311.09735)。配套代码：[GEO-optim/GEO](https://github.com/GEO-optim/GEO)（Apache-2.0，352 stars，最近活跃时间 2025 年 10 月 30 日 03:55 Europe/Berlin）。
- **2026 年批判性评估：** [arXiv:2607.14035](https://arxiv.org/abs/2607.14035) —— 证明广为流传的“+40% 可见性”结论仅在受限的实验室条件下成立。
- **理解 ChatGPT 引用机制：** [arXiv:2610.15382](https://arxiv.org/abs/2610.15382)。
- **GEOHunter（联合操纵检测）：** [arXiv:2611.26564](https://arxiv.org/abs/2611.26564)（2026 年 11 月 19 日）。
- **llms.txt 规范：** [AnswerDotAI/llms-txt](https://github.com/AnswerDotAI/llms-txt) 与 [llmstxt.org](https://llmstxt.org/)。
- **HTTP 消息签名：** [RFC 9421](https://www.rfc-editor.org/rfc/rfc9421) 与 IETF 草案 [draft-ietf-webbotauth-httpsig-protocol](https://datatracker.ietf.org/doc/draft-ietf-webbotauth-httpsig-protocol/)。
- **Model Context Protocol：** [MCP 规范](https://modelcontextprotocol.io/specification/2026-07-28/server/tools) 与 [MCP 安全最佳实践](https://modelcontextprotocol.io/docs/2026-07-28/tutorials/security/security_best_practices)。
- **WebMCP（W3C 草案）：** [webmachinelearning/webmcp](https://github.com/webmachinelearning/webmcp)。

---

## 其他持续追踪的仓库

以下仓库也在我们 2026 年 11 月 22 日的调研审计中保持追踪：

| 仓库 | URL | Stars (22.11.2026) | 协议 | 最近活跃 (Europe/Berlin) | 核心方向 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| modelcontextprotocol/servers | https://github.com/modelcontextprotocol/servers | 92,155 | NOASSERTION | 19.11.2026, 17:41 | 参考 MCP 服务器注册表 |
| modelcontextprotocol/modelcontextprotocol | https://github.com/modelcontextprotocol/modelcontextprotocol | 9,744 | NOASSERTION | 22.11.2026, 01:31 | 核心协议规范 |
| firecrawl/llmstxt-generator | https://github.com/firecrawl/llmstxt-generator | 540 | API 中无 | 17.06.2025, 14:37 | 生成器实用工具 |
| firecrawl/create-llmstxt-py | https://github.com/firecrawl/create-llmstxt-py | 327 | API 中无 | 02.06.2025, 16:25 | Python CLI 工具 |
| SecretiveShell/Awesome-llms-txt | https://github.com/SecretiveShell/Awesome-llms-txt | 112 | MIT | 18.10.2026, 10:46 | 精选目录 |
| langchain-ai/mcpdoc | https://github.com/langchain-ai/mcpdoc | 1,029 | MIT | 20.08.2026, 07:34 | MCP 文档工具 |
| coleam00/mcp-crawl4ai-rag | https://github.com/coleam00/mcp-crawl4ai-rag | 2,267 | MIT | 25.07.2025, 16:17 | Crawl4AI MCP 集成 |
| executeautomation/mcp-playwright | https://github.com/executeautomation/mcp-playwright | 5,682 | MIT | 13.12.2025, 05:28 | Playwright 服务器 |
| ServiceNow/WorkArena | https://github.com/ServiceNow/WorkArena | 281 | NOASSERTION | 28.09.2026, 20:31 | 企业级智能体基准 |
| invertase/docs.page | https://github.com/invertase/docs.page | 684 | Apache-2.0 | 19.11.2026, 11:04 | 文档发布平台 |
