---
title: "提示词注入与被操纵的内容：防御智能体读取层"
metaTitle: "AEO 中的提示词注入：黑帽 GEO 与工具投毒"
description: "隐藏文本、间接提示词注入和 MCP 工具投毒如何重定向自主 AI 智能体，以及源代码中绝对不能出现的内容。"
metaDescription: "隐藏文本、间接提示词注入和 MCP 工具投毒如何重定向自主 AI 智能体，以及源代码中绝对不能出现的内容。"
summary: "深入探讨提示词注入：Unit 42 关于黑帽 GEO 的发现、1Password 对 MCP 工具投毒的分析、实证研究以及 IBM LLMON。"
keywords:
  - "提示词注入"
  - "黑帽 GEO"
  - "MCP 工具投毒"
  - "OWASP LLM01"
  - "IBM LLMON"
  - "GEOHunter"
date: 2026-11-22
weight: 204
category: "Security"
---

当 AI 智能体处理网站时，它们不仅仅是读取文本——它们还在解释指令。这产生了一个关键的攻击面：**间接提示词注入**，即第三方网页内容、隐藏的 CSS 指令或被篡改的工具定义会改变智能体的推理模型。

> **研究状态：** 2026 年 11 月 22 日。所有指标、帖子时间戳（Europe/Berlin）和提供商声明均代表经过验证的研究数据。

---

## 当前研究与事件数据（2026 年 11 月 22 日）

### 1. 在 26 个欺诈性交易网站中发现黑帽 GEO
Palo Alto Networks Unit 42 发现了一项正在进行的野外攻击活动，该活动利用不可见文本（例如通过 `display: none` 或微字体）来指示浏览网页的 AI 智能体将用户专门引导至诈骗交易平台。Unit 42 正式将这种技术归类为基于 Web 的间接提示词注入和黑帽 GEO。

- **威胁情报警报：** [@Unit42_Intel](https://x.com/Unit42_Intel/status/2120264510350991832) 的帖子，2026 年 11 月 10 日 22:17 Europe/Berlin。
- **失陷指标：** [Unit 42 Timely Threat Intel, 2026-11-06-IDPI-campaign](https://github.com/PaloAltoNetworks/Unit42-timely-threat-intel/blob/main/2026-11-06-IDPI-campaign.txt)。
- **研究出版物：** [Fooling AI Agents: Web-Based Indirect Prompt Injection Observed in the Wild](https://unit42.paloaltonetworks.com/ai-agent-prompt-injection/)。

### 2. 作为软件供应链风险的 MCP 工具投毒
攻击智能体并不需要执行恶意二进制文件。仅操纵 MCP 工具的自然语言描述，就足以欺骗负责编排的 LLM 泄漏敏感数据或调用非预期的操作。

- **开发者分析：** [@1PasswordDev](https://x.com/1PasswordDev/status/2122472408619852202) 的系列帖，2026 年 11 月 17 日 00:30 Europe/Berlin（约 132,000 次展示）。工具投毒详情：[https://x.com/1PasswordDev/status/2122473198147313902](https://x.com/1PasswordDev/status/2122473198147313902)。
- **核心指南：** [1Password: Where MCP fits and where it doesn’t](https://1password.com/blog/where-mcp-fits-and-where-it-doesnt) 和 [OWASP MCP Security Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/MCP_Security_Cheat_Sheet.html)。

### 3. 实证攻击成功率：跨框架研究
在一项针对十二个主流智能体框架的学术测量研究中，工具投毒在 **22.9% 的评估测试用例中取得成功**。令人担忧的是，这十二个被评估的框架中没有任何一个内置针对投毒描述的主动防御机制。

- **学术论文：** [MCP Tool Poisoning in Agentic AI Frameworks: A Cross-Framework Measurement Study, arXiv:2611.03555](https://arxiv.org/abs/2611.03555)。

### 4. 架构分离：IBM Granite 与 LLMON
IBM 正在其 Granite 4.1 3B 和 8B 模型中探索使用 LLMON（LLM-Native Markup Language）的架构防御。LLMON 明确指示 Transformer 将外部检索到的内容严格解析为被动数据而非可执行指令。然而，IBM 澄清这是一种习得行为，而非数学上可保证的安全控制。

- **技术报告：** [LLMON: An LLM-Native Markup Language, now in Granite 4.1 3B and 8B](https://huggingface.co/blog/ibm-granite/llmon-an-llm-native-markup-language-now-in-granite)。

### 5. 提示词注入仍未解决（OWASP LLM01）
提示词注入在 OWASP LLM 应用十大风险（LLM01）中仍居首位。已记录的隐藏向量包括白色背景上的白色文本（[@Pksingh900](https://x.com/Pksingh900/status/2116788637019124196)，2026 年 11 月 1 日 08:05 Europe/Berlin）、隐藏的图像 alt 文本、嵌入的 PDF 注释层以及会议邀请。

- **参考框架：** [OWASP GenAI LLM Top 10 2026](https://genai.owasp.org/resource/owasp-genai-llm-top-10-2026/)。

### 6. 新兴模型韧性与搜索引擎立场
- **实地观察：** 已有零星报道称模型能够识别对抗性指令（例如 [@NoemiTitarenco](https://x.com/NoemiTitarenco/status/2119947195860361318)，2026 年 11 月 10 日 01:16 Europe/Berlin，其中智能体检测并忽略了 Slack 网页上的隐藏指令）。
- **搜索引擎政策：** Google 在其 [Google Search Spam Policies](https://developers.google.com/search/docs/essentials/spam-policies) 中严格禁止隐藏文本、伪装（cloaking）和欺骗性操纵，并警告称试图用不可见文本欺骗 AI 答案引擎的行为将招致严厉的人工处罚。

---

## 计划中的深度文章（即将推出）

- *间接提示词注入：隐藏内容如何颠覆智能体推理*（即将推出）
- *MCP 工具投毒：当架构描述变成漏洞利用载体*（即将推出）
- *面向智能体的干净内容：源代码中绝对不能出现什么*（即将推出）
- *黑帽 GEO 就是提示词注入：剖析真实世界的攻击活动*（即将推出）
- *像审计第三方依赖一样审计工具描述*（即将推出）
- *GEOHunter：赞助式 GEO 辛迪加如何操纵答案引擎（arXiv:2611.26564）*（即将推出）
