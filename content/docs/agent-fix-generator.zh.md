---
title: "Agent Fix Generator：创建 llms.txt、robots.txt 与 JSON-LD"
metaTitle: "Agent Fix Generator：llms.txt、robots.txt 与 JSON-LD 生成器"
description: "免费的 Agent Fix Generator 如何生成 AI 智能体所需的机器可读文件：llms.txt、robots.txt 规则、JSON-LD 和智能体清单。"
metaDescription: "免费的 Agent Fix Generator 如何生成 AI 智能体所需的机器可读文件：llms.txt、robots.txt 规则、JSON-LD 和智能体清单。"
summary: "免费浏览器工具，生成 llms.txt、面向 AI 智能体的 robots.txt 规则、JSON-LD 和智能体清单。"
keywords:
  - "Agent Fix Generator"
  - "llms.txt 生成器"
  - "robots.txt AI 智能体"
  - "JSON-LD 生成器"
  - "智能体清单"
date: 2026-12-19
weight: 267
category: "Tool"
---

# Agent Fix Generator

[Agent Fix Generator](/zh/tools/agent-fix-generator.html) 是一款免费的浏览器工具，可将您的网站信息转换为 AI 智能体所寻找的机器可读文件。一切都在浏览器中运行：无需账号、无需上传、无需服务器。

## 它会生成什么

- **llms.txt**：包含联系方式、产品或服务以及 FAQ 条目的简短机器可读网站摘要。
- **robots.txt 规则**：针对 GPTBot、ClaudeBot、PerplexityBot、Google-Extended 和 CCBot 的明确允许或禁止条目。
- **JSON-LD**：Organization、WebSite、Product 报价和 FAQPage 合为一个可复制区块。
- **智能体清单**：包含能力与联系方式的 `.well-known/agent-manifest.json` 模板。

## 如何使用

1. 打开[生成器](/zh/tools/agent-fix-generator.html)。
2. 填写品牌、URL、联系方式和简短描述。
3. 决定哪些 AI 智能体可以读取您的网站。
4. 最多添加三个产品或服务和三个 FAQ 条目。
5. 复制或下载每个文件，并发布到建议的路径。

## 文件放在哪里

- `llms.txt` 放在网站根目录：`https://your-domain.example/llms.txt`
- `robots.txt` 放在根目录，与现有规则合并
- JSON-LD 放在相关页面的 `<head>` 中
- `agent-manifest.json` 放在 `/.well-known/agent-manifest.json`

## 局限

该生成器不会抓取您的网站，也不会检查已发布的内容。它是构建工具，不是审计。要评估现状，请使用 [AEO 就绪度检查器](/zh/tools/aeo-readiness-checker.html) 或 [AEO 就绪度审计](/zh/docs/audit/)。

## 下一步

- 用[智能体任务模拟器](/zh/tools/agent-task-simulator.html)检查智能体是否真能完成任务。
- 阅读 [AEO 实施指南](/zh/docs/implement-aeo/) 了解完整的执行层。
