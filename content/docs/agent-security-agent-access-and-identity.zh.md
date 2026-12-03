---
title: "智能体访问与身份：区分和验证 AI 智能体"
metaTitle: "智能体访问与身份：Web Bot Auth 与 RFC 9421"
description: "网站如何识别如 ChatGPT Dots 等经过加密签名的智能体、配置机器人防护规则，以及分配专用智能体身份。"
metaDescription: "网站如何验证已签名的 AI 智能体、配置机器人规则，并评估用于智能体 ID 的 Accountable Agents Framework (AAF) 蓝图（2026 年 11 月）。"
summary: "智能体访问与身份分析：Web Bot Auth、Cloudflare Personal Agents 策略、ChatGPT Wallet 以及专用智能体凭证。"
keywords:
  - "智能体访问"
  - "智能体身份"
  - "Web Bot Auth"
  - "RFC 9421"
  - "Cloudflare Personal Agents"
  - "ChatGPT Dots"
date: 2026-11-22
lastmod: 2026-11-28
weight: 202
category: "Security"
---

网站正面临一个新的架构两难：现代机器人防护必须阻止抓取、拒绝服务攻击和自动化漏洞利用，但过于激进地拦截所有自动化流量，又会将通过自主个人智能体完成购买的付费客户拒之门外。

保护智能体访问需要加密验证、精细的边缘策略，以及建立专用的智能体身份，而不是复用脆弱的员工登录凭证。

> **研究状态：** 2026 年 11 月 22 日。所有指标、帖子时间戳（Europe/Berlin）和提供商声明均代表经过验证的研究数据。

---

## 当前行业动态（2026 年 11 月 28 日）

### 1. ChatGPT Wallet 促使商户允许已签名智能体访问
OpenAI 明确要求网站防火墙不要拦截代表用户行事的个人浏览器智能体。OpenAI 文档指导管理员配置 Cloudflare：在 **Personal Agents** 下，将条目 **"dots, OpenAI"** 设置为 **Allow (do not block)**。或者，商户可以部署针对 Bot Detection ID `129220581`（ChatGPT Operator）的 WAF 自定义规则。

- **社交公告：** [@ChatGPT](https://x.com/ChatGPT/status/2121283151729496235)，2026 年 11 月 13 日 17:44 Europe/Berlin（截至 2026 年 11 月 22 日约 100 万次展示）。
- **主要来源：** [OpenAI, Introducing ChatGPT Wallet](https://openai.com/index/introducing-chatgpt-wallet/)、[OpenAI, Introducing Dots](https://openai.com/index/introducing-dots/) 以及 [OpenAI, Help ensure cloud browser access to your site](https://developers.openai.com/commerce/agent-access)。
- **加密协议：** 实现依赖于 Web Bot Auth 和 [RFC 9421](https://www.rfc-editor.org/rfc/rfc9421) HTTP 消息签名，使用请求头 `Signature`、`Signature-Input` 和 `Signature-Agent`（`"https://chatgpt.com"`），并通过 `https://chatgpt.com/.well-known/http-message-signatures-directory` 解析公钥。

### 2. Cloudflare 上个人智能体的精细策略控制
自 2026 年 11 月 4 日起，网站管理员可以通过精细操作（**Allow**、**Block** 或 **Block on pages with ads**）单独控制受支持的个人智能体。默认情况下，个人智能体继承网站的总体 AI 智能体策略。

- **更新日志：** [Granular access controls for the top Personal Agents, November 4, 2026](https://developers.cloudflare.com/changelog/post/2026-11-04-personal-agent-policies/)
- **技术博客：** [See the agents, set the terms, November 4, 2026](https://blog.cloudflare.com/personal-agents-visibility-control/)
- **文档：** [AI Crawler and Agent access policies](https://developers.cloudflare.com/bots/additional-configurations/block-ai-bots/) 和 [Web Bot Auth at Cloudflare](https://developers.cloudflare.com/bots/reference/bot-verification/web-bot-auth/)。

### 3. 签名证明的是运营商，而非客户
Web Bot Auth 下的加密验证确认了 HTTP 请求来自基础设施运营商（如 OpenAI），但它既不验证请求背后的具体终端用户，也不证明特定操作是否获得了授权。为了填补这一空白，Cloudflare 推出了“Trusted Agent Delegation”计划。

- **技术分析：** [Agents aren't humans (but they kinda are), November 5, 2026](https://blog.cloudflare.com/trusted-agent-delegation/)
- **参考帖子：** [@Cloudflare](https://x.com/Cloudflare/status/2118392403874701407)，2026 年 11 月 5 日 18:18 Europe/Berlin
- **标准轨道：** IETF 草案 [draft-ietf-webbotauth-httpsig-protocol](https://datatracker.ietf.org/doc/draft-ietf-webbotauth-httpsig-protocol/) 和 [RFC 9421](https://www.rfc-editor.org/rfc/rfc9421)。

### 4. 专用智能体身份 vs. 借用企业凭证
身份和访问管理（IAM）提供商越来越多地将自主智能体视为独立的身份主体，而非服务账户或借用的人类登录凭证。

- **共享登录的风险：** [@Cloudflare](https://x.com/Cloudflare/status/2118288470275674172)（2026 年 11 月 5 日 11:25 Europe/Berlin）指出，当智能体使用员工凭证运行时，审计日志会受到污染，操作会出现在借用的人类姓名下。
- **企业解决方案：** [Okta on Agent Identity / CIMD](https://www.okta.com/blog/product-innovation/okta-cimd-ai-agent-identity/) 和 [@okta](https://x.com/okta/status/2107909146351669528)（2026 年 10 月 7 日 21:01 Europe/Berlin）。其他实现包括 [Auth0 for Agentic Apps](https://www.okta.com/newsroom/articles/auth0-may-2026-product-innovations/) 和 [Microsoft Entra Agent ID](https://learn.microsoft.com/en-us/entra/agent-id/agent-identities)。

### 5. WorkOS Agent Vault 采取相反的方法
与专用的加密智能体主体不同，WorkOS Agent Vault 允许人类用户存入现有的会话凭证，以便智能体代表他们登录。

- **文档与立场：** [WorkOS Agent Vault 文档](https://workos.com/docs/agent-vault) 和 [WorkOS Agent Vault 发布博客](https://workos.com/blog/agent-vault)。

### 6. Accountable Agents Framework (AAF)：主体关联 ID 蓝图
2026 年 11 月 24 日，Center for AI Safety（[@CAIS](https://x.com/CAIS/status/2125230881489166444)）与来自斯坦福大学、哈佛大学、MIT、OpenID Foundation、Google DeepMind 和 Microsoft Research 等机构的合著者共同发布了 [Accountable Agents Framework (AAF)](https://www.accountableagents.ai/)——一个与协议无关的蓝图，通过化名、可验证的 ID 将 AI 智能体与责任主体（如法人）关联起来。它直接解决了上述缺口：仅靠加密签名往往只能识别运营商，而无法识别当智能体造成损害时谁应承担责任。

拟议架构的运作方式如下：
- **注册：** 主体在受信任的目录中注册自己及其智能体（类似于证书颁发机构，但面向智能体而非网站）。
- **签发：** 目录验证主体身份、保留注册记录，并签发化名 ID 和证明。
- **本地验证：** 智能体出示 ID，网站可以使用目录的公钥在本地进行验证——无需在每次请求时联系目录。与车牌不同，智能体在每次访问网站时可以出示不同的 ID，因此无法仅凭其 ID 在网络上被追踪。
- **受控去匿名化：** 在正常交易中，主体身份保持隐藏；如果智能体造成损害，目录可以根据既定流程披露归属详情。

**状态与局限性：** AAF 目前是一份蓝图和需求论文，而非广泛部署的实时基础设施。只有当交易对手信任目录时，任何人才能运营目录——如果主要平台不信任某个目录，它可以拒绝其 ID。

#### 网站所有者现在应该做什么
- [ ] **不要等待 AAF 才加固今天的访问控制：** 在 AAF 仍处于提案阶段时，继续使用已签名智能体验证和专用策略控制等生产机制。
- [ ] **追踪目录信任模型：** 关注身份提供商和主要商业平台是否基于 AAF 的五项原则（可问责、可验证、最小披露、相称性、互操作性）采用共享目录治理。

另请参阅：[开源身份与智能体流量](/zh/docs/open-source-identity-and-agent-traffic/)、[智能体认证与商业](/zh/docs/agentic-authentication-commerce/) 以及 [智能体安全与安全开发](/zh/docs/agent-security-secure-development/)。

---

## 计划中的深度文章（即将推出）

- *Web Bot Auth 详解：如何验证像 ChatGPT Dots 这样的已签名智能体*（即将推出）
- *调优机器人管理：在不降低防御的情况下欢迎付费智能体*（即将推出）
- *专用智能体身份 vs. 借用企业登录凭证*（即将推出）
- *签名证明的是运营商而非客户：理解委托机制*（即将推出）
- *分步指南：配置 Cloudflare 个人智能体规则*（即将推出）
