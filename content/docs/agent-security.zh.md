---
title: "智能体安全：在自主 AI 时代保护网站"
metaTitle: "智能体安全概览：为 AI 智能体防御 Web 端点"
description: "Agent Engine Optimization 中的智能体安全概览。了解如何验证合法智能体、防范攻击以及保护 API 和商业流程。"
metaDescription: "Agent Engine Optimization 中的智能体安全概览。了解如何验证合法智能体、防范攻击以及保护 API 和商业流程。"
summary: "智能体安全全面介绍：验证优质机器人、威胁态势、提示词注入、安全接口与欺诈预防。"
keywords:
  - "智能体安全"
  - "AI 智能体"
  - "AEO 安全"
  - "机器人防护"
  - "提示词注入"
  - "智能体商业"
date: 2026-11-22
weight: 201
category: "Security"
---

智能体安全（Agent Security）是 Agent Engine Optimization (AEO) 的防御维度。其核心目标十分明确：**必须让合法的 AI 智能体能够在您的网站上采取行动，同时可靠地拦截恶意或攻击性智能体。**

智能体安全不是抽象的网络安全学科或常规 IT 审计。它专门聚焦于自主模型、浏览器智能体和执行协议（如 MCP 和 Web Bot Auth）与 Web 应用、API 及商业平台交互的边界。

> **研究状态：** 2026 年 11 月 22 日。所有引用的指标、发布日期（Europe/Berlin）和提供商声明均反映经过验证的研究基准。

---

## 智能体安全的六大核心领域

为了保护您的数字基础设施以适应智能体工作流，智能体安全被划分为六个专门领域：

1. **[智能体访问与身份](/zh/docs/agent-security-agent-access-and-identity/)**  
   识别并授予经过加密签名的智能体（如通过 RFC 9421 的 ChatGPT Dots 和 Cloudflare Personal Agents）访问权限，同时分配专用智能体身份而非共享员工凭证。

2. **[AI 智能体的攻击](/zh/docs/agent-security-attacks-by-ai-agents/)**  
   了解如 ARTEX 等自主进攻框架的威胁态势，监控初始访问向量（`/.env`、`/.git/config`），并检测冒充已验证智能体的撞库攻击。

3. **[提示词注入与被操纵的内容](/zh/docs/agent-security-prompt-injection-and-manipulated-content/)**  
   保护智能体读取层免受间接提示词注入、隐藏文本（黑帽 GEO）以及工具描述中的供应链风险（MCP 工具投毒）的侵害。

4. **[安全接口：API、MCP 与 WebMCP](/zh/docs/agent-security-secure-interfaces/)**  
   强制执行严格边界：MCP 是集成机制，而非安全授权层。实施 DNS 重绑定防御、Origin 验证、架构验证以及带外人在回路审批。

5. **[智能体商业与欺诈预防](/zh/docs/agent-security-agentic-commerce-and-fraud-prevention/)**  
   区分合法智能体购买（例如通过 ChatGPT Wallet 或 Visa Agentic Ready）与自动化欺诈，将设备信号绑定到云浏览器会话（Know Your Human），并解决拒付责任问题。

6. **[AI 时代的安全开发](/zh/docs/agent-security-secure-development/)**  
   防止通过 AI 编程助手泄漏密钥（如项目配置中的未加密令牌），隔离测试环境，并防御设备码钓鱼。

---

## 即将推出的文章（即将推出）

以下深度实施指南目前已安排发布：

- *Web Bot Auth 详解：如何验证像 ChatGPT Dots 这样的已签名智能体*（即将推出）
- *调优机器人管理：在不降低防御的情况下欢迎付费智能体*（即将推出）
- *专用智能体身份 vs. 借用企业登录凭证*（即将推出）
- *自主渗透测试：分析 FBI ARTEX 警报*（即将推出）
- *野外的黑帽 GEO 与间接提示词注入*（即将推出）
- *MCP 安全检查清单：OAuth、速率限制与 Origin 验证*（即将推出）
