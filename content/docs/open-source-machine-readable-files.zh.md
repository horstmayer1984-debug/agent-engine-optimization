---
title: "最佳开源 llms.txt 工具：排行与对比"
metaTitle: "2026 年最佳开源 llms.txt 工具排行"
description: "精选用于生成、测试与索引 llms.txt 文件的开源工具排行，按 AEO 实用性、活跃度与 GitHub Star 数评估。"
metaDescription: "精选用于生成、测试与索引 llms.txt 文件的开源工具排行，按 AEO 实用性、活跃度与 GitHub Star 数评估。"
summary: "主流开源 llms.txt 工具横向基准测试：claude-seo、OpenGSO、官方规范、VitePress/Starlight 插件以及 llms-txt-hub。"
keywords:
  - llms.txt
  - claude-seo
  - OpenGSO
  - vitepress-plugin-llms
  - starlight-llms-txt
  - AEO 工具
date: 2026-11-22
weight: 209
category: "Open Source"
---

提供 `/llms.txt` 和 `/llms-full.txt` 等机器可读文件，能够让 AI 智能体与答案引擎无需执行沉重的客户端 JavaScript 即可摄取核心文档与服务边界。

本基准评测对用于创建、校验和维护 `llms.txt` 实现的主流开源工具、检查器（linters）和插件进行了排名。

> **调研状态：** 2026 年 11 月 22 日。Star 数与活跃时间戳（`pushed_at`，Europe/Berlin 时区）均于 2026 年 11 月 22 日直接获取自 GitHub API。

---

## 横向排名：机器可读文件工具

| 排名 | 工具 | 类别 | 核心 AEO 价值 | 协议 | Stars (22.11.2026) | 最近活跃 (Europe/Berlin) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **1** | [claude-seo](https://github.com/AgriciDaniel/claude-seo) | Claude Code 审计技能 | 在本地开发环境中针对 GEO、AEO 与智能体就绪度审计页面。 | MIT | 31,471 | 16.11.2026, 07:16 |
| **2** | [OpenGSO](https://github.com/sherwinvishesh/OpenGSO) | 审计与生成套件 | 对网站进行评估（0–100 分）并自动输出 `llms.txt`、`robots.txt` 与 XML 站点地图。 | Apache-2.0 | 398 | 09.11.2026, 16:17 |
| **3** | [llms.txt Specification](https://github.com/AnswerDotAI/llms-txt) | 规范 / 参考标准 | 定义语法与结构的权威参考规范。配套中心：[llmstxt.org](https://llmstxt.org/)。 | Apache-2.0 | 2,699 | 24.09.2026, 19:21 |
| **4** | [vitepress-plugin-llms](https://github.com/okineadev/vitepress-plugin-llms) | 文档插件 | 为 VitePress 文档站自动编译 `llms.txt` 与聚合的全文 Markdown 文件。 | MIT | 418 | 10.11.2026, 15:20 |
| **5** | [starlight-llms-txt](https://github.com/delucis/starlight-llms-txt) | 文档插件 | 为 Astro Starlight 文档平台自动生成干净的 `llms.txt` 文件。 | MIT | 118 | 18.11.2026, 01:12 |
| **6** | [llms-txt-hub](https://github.com/thedaviddias/llms-txt-hub) | 公开目录 | 聚合与索引已采用 `llms.txt` 的线上网站。API 中的协议字段：NOASSERTION。 | 不明确 (NOASSERTION) | 930 | 22.11.2026, 06:05 |

---

## 工具详情解析

### 1. claude-seo
- **定位：** 开发者工作流集成。
- **对 AEO 的意义：** 作为交互式审计技能嵌入 Claude Code 中，`claude-seo` 能在代码推送到生产环境前，于本地验证变更的生成式引擎优化（GEO）与智能体引擎优化（AEO）表现。
- **仓库：** [github.com/AgriciDaniel/claude-seo](https://github.com/AgriciDaniel/claude-seo)

### 2. OpenGSO
- **定位：** 全面的自动化就绪度审计。
- **对 AEO 的意义：** 为网页生成确定性的就绪度评分（0–100），同时自动组装合法的 `llms.txt`、`robots.txt` 与 XML 站点地图配置。
- **仓库：** [github.com/sherwinvishesh/OpenGSO](https://github.com/sherwinvishesh/OpenGSO)

### 3. llms.txt 规范（AnswerDotAI）
- **定位：** 基础标准。
- **对 AEO 的意义：** 定义了标准的 Markdown 区块（`# Project Name`、`> Summary block`、Optional 与 Core 文档区分）。在实现自定义生成流水线之前必须先查阅。
- **仓库：** [github.com/AnswerDotAI/llms-txt](https://github.com/AnswerDotAI/llms-txt)

### 4. vitepress-plugin-llms 与 starlight-llms-txt
- **定位：** 静态站点生成器原生集成。
- **对 AEO 的意义：** 面向 VitePress 和 Astro Starlight 的零配置插件，在标准构建步骤中即可将文档层级打包为规范的机器可读端点。
- **仓库：** [github.com/okineadev/vitepress-plugin-llms](https://github.com/okineadev/vitepress-plugin-llms) 与 [github.com/delucis/starlight-llms-txt](https://github.com/delucis/starlight-llms-txt)

### 5. llms-txt-hub
- **定位：** 生态发现。
- **对 AEO 的意义：** 作为参考索引，用于观察主流开源项目如何组织其公开的 `llms.txt` 文件。需注意其 GitHub 协议字段显示为 `NOASSERTION`。
- **仓库：** [github.com/thedaviddias/llms-txt-hub](https://github.com/thedaviddias/llms-txt-hub)

---

## 选型指南：该选择哪款工具？

- **从零开始搭建实现：** 请务必先阅读 **[llms.txt 规范](https://github.com/AnswerDotAI/llms-txt)**，了解必填元数据字段与链接规则。
- **使用 VitePress 或 Astro 构建：** 直接在静态站点生成流水线中部署 **[vitepress-plugin-llms](https://github.com/okineadev/vitepress-plugin-llms)** 或 **[starlight-llms-txt](https://github.com/delucis/starlight-llms-txt)**。
- **需要自动评分与多文件生成：** 选择 **[OpenGSO](https://github.com/sherwinvishesh/OpenGSO)** 同时生成 `llms.txt`、`robots.txt` 与站点地图。
- **在 Claude Code 内部工作：** 使用 **[claude-seo](https://github.com/AgriciDaniel/claude-seo)** 交互式审计智能体就绪度。
- **调研与对标：** 浏览 **[llms-txt-hub](https://github.com/thedaviddias/llms-txt-hub)**，获取跨生产域名的架构灵感。
