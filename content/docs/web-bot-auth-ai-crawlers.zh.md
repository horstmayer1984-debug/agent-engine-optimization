---
title: "面向 AI 爬虫的 Web Bot Auth：实用 AEO 指南"
metaTitle: "面向 AI 爬虫的 Web Bot Auth：实用 AEO 指南"
date: 2026-05-23
lastmod: 2026-12-03
weight: 257
category: "Architecture"
description: "Web Bot Auth 使用加密 HTTP 签名来验证自动化机器人和智能体。了解它如何融入爬虫信任、AI 搜索与 AEO。"
metaDescription: "Web Bot Auth 使用加密 HTTP 签名来验证自动化机器人和智能体。了解它如何融入爬虫信任、AI 搜索与 AEO。"
summary: "面向 AI 爬虫的 Web Bot Auth 实用指南，涵盖签名智能体、爬虫验证以及智能体可读网站的策略设计。"
keywords:
  - Web Bot Auth
  - AI 爬虫验证
  - 签名智能体
  - HTTP 消息签名
  - 爬虫身份
---

# 面向 AI 爬虫的 Web Bot Auth：实用 AEO 指南

Web Bot Auth 是一种让自动化爬虫和智能体通过加密 HTTP 签名证明其身份的方法。对于 AEO 而言，它之所以重要，是因为爬虫身份正在成为一个信任层：网站所有者需要将有益的搜索、答案和智能体流量与冒充、抓取和滥用区分开来。

## 什么是 Web Bot Auth

Cloudflare 的 [Web Bot Auth 文档](https://developers.cloudflare.com/bots/reference/bot-verification/web-bot-auth/)将其描述为一种在 HTTP 消息中使用加密签名来验证请求是否来自自动化机器人的身份验证方法。Cloudflare 将其用于已验证的机器人和签名智能体，并依赖正在推进的 IETF 草案来规范公钥目录和请求签名行为。

用通俗的话来说：爬虫发布公钥，用私钥对请求进行签名，接收方基础设施可以检查该请求是否确实来自该爬虫。

这与 [面向 AI 爬虫的 robots.txt](/zh/docs/ai-crawlers-robots-txt/) 是不同的问题。Robots.txt 说明爬虫应该做什么，而 Web Bot Auth 帮助证明爬虫是谁。

## 为什么爬虫身份现在很重要

AI 搜索和自主智能体造成了混杂的流量构成：

- 传统搜索爬虫
- AI 答案爬虫
- 训练爬虫
- 代表用户行动的浏览器智能体
- 商业抓取系统
- 使用受信任 User-Agent 字符串的虚假机器人
- 安全扫描器与监控器

如果所有这些流量看起来都一样，网站所有者就只有生硬的选择：允许太多或拦截太多。AEO 需要一个中间层，让受信任的智能体可以访问公共内容，而不可信的流量可以被质询或限制。

## Web Bot Auth vs 常见验证方法

| 方法 | 证明内容 | 优势 | 劣势 |
|---|---|---|---|
| User-Agent 字符串 | 请求方声称自己是谁 | 易于读取 | 极易伪造 |
| 反向 DNS | IP 是否属于已知提供商 | 对主流爬虫较为成熟 | IP 段和基础设施会变化 |
| IP 白名单 | 请求来自允许的地址 | 对稳定合作伙伴简单 | 脆弱且难以扩展 |
| Web Bot Auth | 请求由已注册密钥签名 | 更强的身份证明 | 需要爬虫采用及正确实施 |
| 登录/API 令牌 | 已授权的账号访问 | 对私有系统很强 | 不适用于单纯的公共抓取 |

未来的趋势不太可能是一种方法取代所有其他方法，而是分层验证。

## 流程如何运作

从宏观上看：

1. 爬虫生成签名密钥。
2. 爬虫在 well-known 位置下托管密钥目录。
3. 爬虫向验证提供商注册机器人和密钥目录。
4. 验证通过后，爬虫对请求进行签名。
5. 接收系统校验签名并应用策略。

Cloudflare 的文档包含具体要求，例如 Ed25519 密钥、密钥目录、HTTPS 以及签名的 HTTP 标头。

### 加密算法与后量子密码就绪度

尽管 Cloudflare 当前的 Web Bot Auth 文档（[Cloudflare Web Bot Auth 文档](https://developers.cloudflare.com/bots/reference/bot-verification/web-bot-auth/)）要求使用 **Ed25519** 密钥，但底层 HTTP Message Signatures 标准注册表已加入后量子算法选项。自 **2026 年 10 月 23 日**起，[IANA HTTP Message Signature 注册表](https://www.iana.org/assignments/http-message-signature/http-message-signature.xhtml)在保持 **`ed25519`** 为 **Active** 状态的同时，也将基于 NIST FIPS 204 的 **`ml-dsa-44`**、**`ml-dsa-65`** 和 **`ml-dsa-87`** 列为 **Active** 签名算法。此外，在 [2026 年 12 月 2 日关于后量子密码的联合声明](https://www.anthropic.com/news/joint-statement-post-quantum-cryptography)中，Amazon、Anthropic、Apple、Cloudflare、Google、Microsoft、OpenAI 和 Oracle 表态支持美国政府加速向 NIST 后量子密码（PQC）标准迁移的指导意见。

## AEO 策略启示

Web Bot Auth 帮助回答一个实际问题：“这个机器请求是否足够可信，可以访问我们面向智能体的公共可读表面？”

对于一个智能体就绪型网站，这可能会影响：

- AI 爬虫是否能触达文档
- 智能体流量是否被允许读取公共指南
- 高频抓取是否会被速率限制
- API 文档是否可见但执行端点需要鉴权
- 签名智能体是否能获得与匿名机器人不同的待遇

这直接连接到[执行层](/zh/docs/execution-layer/)和[智能体可观测性护栏](/zh/docs/agent-observability-guardrails/)。

## 推荐的访问设计

| 网站表面 | 建议的访问策略 |
|---|---|
| 公共指南 | 允许信誉良好的爬虫；监控流量 |
| llms.txt 与 sitemap | 保持可访问 |
| API 参考文档 | 允许发现；保护凭据与执行 |
| 定价与产品页面 | 允许搜索与答案检索 |
| 结账、账号、管理后台 | 身份验证与速率限制 |
| 仅限合作伙伴的数据 | 要求签名鉴权或账号令牌 |

目标是在不把私有系统变成开放工具的前提下，让公共 Web 对智能体有用。

## 实施清单

1. 盘点当前访问网站的机器人。
2. 分离搜索、AI、训练、监控和抓取流量。
3. 保持 [llms.txt](/zh/docs/llms-txt-vs-robots-txt/) 和公共文档可访问。
4. 添加不会意外拦截 Googlebot、Bingbot 和其他已知发现系统的机器人规则。
5. 在受支持的地方使用 Web Bot Auth 或类似验证。
6. 将验证状态与 URL、状态码和速率限制操作一同记录在日志中。
7. 每次 CDN、防火墙或网站迁移变更后重新检查规则。

## 常见问题

### Web Bot Auth 只适用于 Cloudflare 吗？

Cloudflare 记录了其实现，但该理念依赖于更广泛的 HTTP 消息签名和密钥目录草案。采用情况取决于爬虫和基础设施的支持。

### Web Bot Auth 会告诉爬虫它们可以使用内容做什么吗？

不会。它只验证身份。使用偏好仍然需要 robots.txt、内容信号、合同或访问规则等策略层。

### Web Bot Auth 能取代反向 DNS 验证吗？

不能立即取代。许多网站会同时使用两者，尤其是在签名爬虫的采用尚不均衡的阶段。

### 为什么这对 AI 智能体很重要？

智能体将越来越多地代表用户或系统发出 Web 请求。签名身份使得对受信任智能体、匿名爬虫和滥用自动化应用不同规则变得更容易。

## 总结

Web Bot Auth 是一种爬虫信任原语。它本身无法解决内容授权或 AI 可见性问题，但它为 AEO 团队提供了更好的基础，以决定哪些机器流量值得获得访问权限。
