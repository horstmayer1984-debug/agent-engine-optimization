---
title: "智能体商业与欺诈预防：授权真实的智能体购买"
metaTitle: "智能体商业安全：ChatGPT Wallet、KYH 与欺诈预防"
description: "为什么真实的 AI 智能体购买在传统风险引擎看来像欺诈、Know Your Human (KYH) 如何连接会话，以及由谁承担责任。"
metaDescription: "为什么真实的 AI 智能体购买在传统风险引擎看来像欺诈、Know Your Human (KYH) 如何连接会话，以及由谁承担责任。"
summary: "智能体商业欺诈综合分析：ChatGPT Wallet、Sardine KYH、Forter 厂商统计数据、Riskified 测试版以及 Visa/Mastercard 轨道。"
keywords:
  - "智能体商业"
  - "欺诈预防"
  - "ChatGPT Wallet"
  - "Know Your Human"
  - "Sardine KYH"
  - "Visa Agentic Ready"
date: 2026-11-22
weight: 206
category: "Security"
---

当自主智能体代表消费者购买商品时，传统的欺诈检测模型会触发误报。智能体从云数据中心 IP 地址连接，没有物理设备指纹或人类生物特征打字节奏——这完全模仿了账户接管和撞库攻击的信号。

电商商户必须演进风险架构，以区分合法的智能体交易与自动化机器人欺诈，同时明确拒付责任归属。

> **研究状态：** 2026 年 11 月 22 日。所有指标、帖子时间戳（Europe/Berlin）和提供商声明均代表经过验证的研究数据。

---

## 当前行业动态（2026 年 11 月 22 日）

### 1. ChatGPT Wallet 与云浏览器摩擦
OpenAI 已为美国 Pro 订阅用户推出了 ChatGPT Wallet。OpenAI 明确承认，商户防火墙和欺诈引擎经常拦截云浏览器访问，导致结账中止。

- **公告：** [@ChatGPT](https://x.com/ChatGPT/status/2121283151729496235)，2026 年 11 月 13 日 17:44 Europe/Berlin（约 100 万次展示）。
- **官方文档：** [Introducing ChatGPT Wallet](https://openai.com/index/introducing-chatgpt-wallet/) 和 [Help ensure cloud browser access](https://developers.openai.com/commerce/agent-access)。

### 2. 架构两难：合法购买酷似欺诈
云浏览器智能体缺乏硬件熵、电池状态和标准住宅 IP 位置。
- **行业讨论：** 支付基础设施公司 Sardine 分析了云浏览器如何看起来与被盗会话完全相同（[@sardine](https://x.com/sardine/status/2119825121154048401)，2026 年 11 月 9 日 17:11 Europe/Berlin 以及 [@sardine](https://x.com/sardine/status/2118416600529264672)，2026 年 11 月 5 日 19:54 Europe/Berlin）。
- **网络遥测：** OpenAI 尝试通过将客户端元数据注入 HTTP `Forwarded` 请求头（包括 `asn`、`for` 和 `ip-country`）来弥合这一差距：[OpenAI Accept Payments Guide](https://developers.openai.com/commerce/guides/accept-payments)。

### 3. Sardine 的 Know Your Human (KYH)
Sardine 推出了 **Know Your Human (KYH)** 协议（*提供商产品描述*）。KYH 以加密方式将用户的真实设备和 IP 遥测数据直接绑定到智能体的云会话，使欺诈引擎能够验证消费者意图。

- **技术简报：** [Know Your Human: Fraud Prevention for Agentic Commerce](https://www.sardine.ai/blog/know-your-human-agentic-commerce) 和 [KYH 产品页面](https://www.sardine.ai/know-your-human)。
- **合作背景：** [@sardine](https://x.com/sardine/status/2122366653388189822) 的帖子，2026 年 11 月 16 日 17:30 Europe/Berlin。

### 4. 市场激增：来自 Forter 和 Riskified 的厂商遥测
欺诈预防厂商 Forter 报告称，自 2026 年 8 月以来，智能体发起的订单激增了 400% 以上，而同期自动化欺诈企图翻了一番（*厂商声明*）。与此同时，Riskified 宣布计划于 2026 年 12 月为其 Agent Identity Risk Intelligence 启动企业测试版。

- **厂商新闻稿：** [Forter turns the AI shopping agent surge into a secure revenue channel, PR Newswire](https://www.prnewswire.com/news-releases/forter-turns-the-ai-shopping-agent-surge-into-a-secure-revenue-channel-for-merchants-302906333.html)。
- **厂商路线图：** [Riskified: Agent Identity Risk Intelligence](https://www.riskified.com/press/agent-identity-risk-intelligence/)。

### 5. 未解决的责任问题：谁为自主错误买单？
主要银行卡支付网络尚未针对非预期的智能体购买敲定具有约束力的争议规则。在 Sardine 讨论的一个说明性场景中，当客户指定 1,000 美元预算上限时，智能体购买了一台 1,400 美元的笔记本电脑。

- **责任辩论：** [@sardine](https://x.com/sardine/status/2122428753917665751)（2026 年 11 月 16 日 21:37 Europe/Berlin）和 [@sardine](https://x.com/sardine/status/2122728047593824695)（2026 年 11 月 17 日 17:26 Europe/Berlin）。

### 6. Visa 和 Mastercard 基础设施部署
虽然 ChatGPT Wallet 仍以美国市场为主，但欧洲支付网络已迅速行动：
- **Visa Europe：** Visa 宣布自 2026 年 7 月以来，已与包括 Commerzbank、DKB、S-Payment 和 Klarna 在内的 30 多家欧洲银行合作伙伴处理了实时 AI 智能体交易（[Visa 德国新闻稿](https://www.visa.de/uber-visa/newsroom/press-releases.3457335.html) 和 [Visa 英国新闻稿](https://www.visa.co.uk/about-visa/newsroom/press-releases.3457328.html)）。
- **Mastercard：** 在黑客松展示中重点推介其“Agent Pay for Machines”框架（[@Mastercard](https://x.com/Mastercard/status/2122377314142916918)，2026 年 11 月 16 日 18:12 Europe/Berlin，约 318,000 次展示）。

---

## 计划中的深度文章（即将推出）

- *ChatGPT Wallet：为什么欺诈引擎会错误拒绝合法的智能体结账*（即将推出）
- *智能体客户 vs. 智能体欺诈者：Forter 和 Riskified 如何对机器人分类*（即将推出）
- *Visa Agentic Ready 与 Mastercard Agent Pay：对商户的技术要求*（即将推出）
- *当智能体买错商品时：解决争议拒付*（即将推出）
- *ChatGPT Wallet vs. 欧洲银行轨道：智能体支付的地域现实*（即将推出）
