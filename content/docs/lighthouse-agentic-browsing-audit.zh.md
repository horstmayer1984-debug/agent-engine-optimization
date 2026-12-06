---
title: "Lighthouse 智能体浏览审计指南"
metaTitle: "Lighthouse 智能体浏览审计：AEO 指南"
date: 2026-05-17
weight: 240
category: "Guide"
description: "Chrome Lighthouse 现已包含实验性的智能体浏览检查项。了解 llms.txt、WebMCP 与智能体就绪度审计的含义。"
metaDescription: "Chrome Lighthouse 现已包含实验性的智能体浏览检查项。了解 llms.txt、WebMCP 与智能体就绪度审计的含义。"
summary: "Chrome Lighthouse 智能体浏览审计实用指南，涵盖 llms.txt 检查、WebMCP 工具可见性、评分机制与 AEO 下一步行动。"
keywords:
  - Lighthouse 智能体浏览
  - llms.txt 审计
  - WebMCP 审计
  - 智能体浏览 SEO
  - AEO 审计
---

# Lighthouse 智能体浏览审计指南

Chrome Lighthouse 新增的智能体浏览（agentic browsing）类别之所以重要，是因为它将智能体就绪度检查带入了主流开发者的日常审计工作流中。目前的检查项仍处于实验阶段，但它们指明了 Web 的发展方向：AI 智能体需要机器可读的摘要、可发现的工具以及确定性的交互界面。

## 发生了什么变化

Chrome for Developers 现已为智能体浏览记录了专门的 Lighthouse 审计项，包括 `llms.txt` 审计以及针对已注册 WebMCP 工具的信息性审计。Chrome 表示该类别仍处于实验阶段且基于拟议标准，因此应将其视为早期诊断层，而非最终评分标准。

主要参考来源：

- [Chrome：Lighthouse llms.txt 审计](https://developer.chrome.com/docs/lighthouse/agentic-browsing/llms-txt)
- [Chrome：Lighthouse 智能体浏览评分](https://developer.chrome.com/docs/lighthouse/agentic-browsing/scoring)
- [Chrome：已注册 WebMCP 工具审计](https://developer.chrome.com/docs/lighthouse/agentic-browsing/registered-webmcp-tools)

## 审计检查的内容

| 审计项 | 含义 | 实用 AEO 应对措施 |
|---|---|---|
| llms.txt | 检查站点根目录是否提供机器可读摘要 | 发布一份简明且包含关键链接的 `llms.txt` |
| 已注册 WebMCP 工具 | 列出页面向浏览器智能体暴露的工具 | 为操作添加清晰的工具名称与描述 |
| 智能体浏览类别 | 展示通过/失败及信息性就绪信号 | 将其作为技术检查清单，而非排名评分 |

Chrome 的 `llms.txt` 文档做出了一个重要区分：由于该文件目前是可选的，缺失文件会被标记为“不适用（Not Applicable）”，但服务器错误则会被标记为异常。这意味着一个损坏的 `llms.txt` 比没有文件更糟糕。

## 为什么这对 AEO 很重要

[AEO 就绪度审计](/zh/docs/audit/)已经覆盖了发现层、读取层、执行层与信任层。Lighthouse 则为开发者提供了一种在熟悉的工具环境中捕获部分信号的方式。

它不能替代完整的 AEO 审计，但能帮助开发者验证具体的技术细节：

- 站点根目录是否正确提供 `llms.txt`？
- 页面操作是否作为 WebMCP 工具可见？
- 浏览器测试期间能否看到实验性的智能体就绪信号？

## 如何准备 llms.txt

面向智能体浏览的 `llms.txt` 应当简短且实用，它不是站点地图的翻版。

一个实用的文件应包含：

- 网站定位与目的
- 核心概念
- 最佳起始页面
- 关键工具或服务
- 机器可读资源
- 更新日期

[llms.txt 指南](/zh/docs/programming-llms-txt/)详细说明了如何组织其结构。核心原则很简单：帮助智能体理解应该先读什么。

## 如何准备 WebMCP 工具

已注册 WebMCP 工具审计属于信息性检查。如果页面没有注册任何工具，列表就会为空。这并不自动意味着失败，但它能反映页面是否以对浏览器智能体友好的方式暴露了操作。

适合首批注册的工具包括：

- 申请审计（request audit）
- 预约日程（book appointment）
- 请求报价（request quote）
- 加入购物车（add to cart）
- 查询可用性（check availability）
- 提交支持工单（submit support ticket）
- 产品对比（compare products）

[WebMCP 指南](/zh/docs/webmcp-agent-ready-websites/)说明了何时使用页面级工具，何时使用服务端 MCP。

## 建议的工作流

| 步骤 | 操作 | 产出 |
|---|---|---|
| 1 | 在首页及重要模板上运行 Lighthouse | 获取智能体浏览基准信号 |
| 2 | 修复 `llms.txt` 响应错误 | 稳定的根目录机器可读摘要 |
| 3 | 为一个低风险操作页面添加 WebMCP | 可见的已注册工具 |
| 4 | 重新运行 Lighthouse | 确认检测通过 |
| 5 | 为智能体操作添加服务端日志 | 建立效果衡量层 |

该工作流将技术验证与[执行层](/zh/docs/execution-layer/)连接起来。通过审计本身并不如证明智能体能够完成一项有用任务重要。

## 不该做的事

不要为了通过检查而添加一个虚假的 `llms.txt` 文件；不要注册像 `submit_form` 这样缺乏有意义描述的通用 WebMCP 工具；也不要仅仅因为存在这项审计就暴露高风险操作。

最好的智能体浏览实现往往是“平淡无奇”的：清晰的内容、稳定的操作、明确的权限以及完善的日志。

## 常见问题

### Lighthouse 智能体浏览评分是排名因素吗？

目前没有任何官方来源这样表示。请将其视为实验性的就绪度信号，而不是 Google 排名因素。

### llms.txt 是强制要求吗？

Chrome 文档指出它目前是可选的。缺失该文件可能显示为“不适用”，而服务器返回错误则会被标记。

### 我应该为每个表单都添加 WebMCP 吗？

不需要。从高价值、低风险且智能体执行能真正帮助用户的操作开始。

### 这与普通 SEO 审计有什么不同？

传统 SEO 审计关注可抓取性、速度、元数据与内容；而智能体浏览审计关注智能体能否理解网站并在其上执行操作。

### 实施后应该衡量什么？

追踪由智能体触发的操作、表单完成率、失败情况、无效请求，以及智能体在采取行动前阅读了哪些页面。
