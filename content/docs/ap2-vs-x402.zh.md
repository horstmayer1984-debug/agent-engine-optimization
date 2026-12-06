---
title: "AP2 vs x402：授权层 vs 支付结算层"
metaTitle: "AP2 vs x402：授权层 vs 支付结算层"
date: 2026-05-08
lastmod: 2026-11-28
weight: 221
category: "Architecture"
description: "面向 AI 智能体支付的 AP2 与 x402 对比：授权书（mandates）、信任、授权、HTTP 402 结算、稳定币及混合技术栈。"
metaDescription: "对比 AP2 授权与 x402 支付结算。2026 年 11 月更新：AWS Marketplace 通过 AgentCore 支持无需加密钱包的 x402 美元计费。"
summary: "Google 的 AP2 与 x402 对比，解释为何 AP2 是信任层，而 x402 是支付结算层。"
keywords:
  - AP2 vs x402
  - Agent Payments Protocol
  - x402 支付协议
  - AI 智能体授权
---

# AP2 vs x402：授权层 vs 支付结算层

AP2 和 x402 更多是互补关系，而非直接替代关系。AP2 回答的是智能体是否被授权进行支付；x402 回答的是受保护的 HTTP 资源如何请求并验证支付。一个严谨的智能体商业技术栈可能两者都需要。

混淆源于“支付”一词。AP2 关乎权限、证明与问责；x402 关乎结算与访问。

## 简明对比

| 标准 | AP2 | x402 |
|---|---|---|
| 主要功能 | 证明授权与用户意图 | 通过 HTTP 请求并验证支付 |
| 主要产物 | 授权书（Mandates）与加密证明 | HTTP 402 支付请求与支付凭证 |
| 最佳适用场景 | 智能体结账、委托商业、可审计性 | 付费 API、MCP 工具、数据访问、微交易 |
| 支付轨道 | 与支付方式无关 | 通常基于稳定币，正通过生态系统支持不断扩展 |
| 解决的核心风险 | 该智能体是否被允许购买此商品？ | 该资源是否已完成付费？ |

## AP2 旨在解决什么问题

Google 推出 AP2 是为了使跨平台的智能体主导支付更加安全。核心问题不仅仅是支付执行，而是授权。

商户、发卡机构或支付处理商需要证据，证明人类授予了智能体行动的权限。该证据还需要与最终购物车匹配。如果用户要求购买 120 美元以下的跑鞋，智能体就不应该悄无声息地买下一件 230 美元的夹克。

AP2 通过授权书（mandate）概念解决这一问题。该协议以事后可验证的方式记录用户意图和支付上下文。Google 随后的 AP2 更新还引入了围绕自主交易的机制，即基于预先授权，人类在支付发生的确切时刻可能并不在场。

这就是信任层。

## x402 旨在解决什么问题

x402 解决了一个更窄且非常实际的问题：服务器如何在授予资源访问权限之前请求支付？

客户端请求资源。服务器返回 `HTTP 402 Payment Required` 及支付详情。客户端进行支付或附上支付凭证。服务器验证后返回资源。

这种模式对智能体尤其有用，因为小额、自动化的交易在传统结账系统中显得十分笨拙。智能体不应该仅仅为了购买一次 API 响应就去创建账户并协商订阅。

## 为什么 AP2 和 x402 可以结合使用

在混合技术栈中，AP2 可以证明授权，而 x402 处理结算。

示例流程：

1. 用户授权智能体在规定预算内购买高级市场数据。
2. AP2 捕获用户意图和授权边界。
3. 智能体调用受保护的数据端点。
4. 端点返回 x402 支付要求。
5. 智能体在授权限额内通过 x402 完成结算。
6. 商户或服务方保留授权和支付的双重证明。

这种技术栈比单独使用任一层都要强大。

## AP2 的优势场景

当交易存在法律、合规、欺诈或问责风险时，AP2 更具优势。

良好的 AP2 使用场景包括：

1. 由助手完成的零售购买
2. 基于智能体的采购
3. 差旅预订
4. 保险保单服务
5. 带有预授权限制的高价值购买
6. 责任归属至关重要的智能体间支付

## x402 的优势场景

当交易金额小、数字化且直接与资源访问挂钩时，x402 更具优势。

良好的 x402 使用场景包括：

1. 付费 API 调用
2. MCP 工具调用
3. 面向智能体的付费网页内容
4. 数据包
5. 按次请求推理
6. 机器可读的研究文件

### 通过 x402 进行法币结算：AWS Marketplace 与 AgentCore（2026 年 11 月）

在 2026 年的大部分时间里，对比 AP2 和 x402 意味着将支付方式无关的信任层（AP2）与加密优先的 HTTP 结算轨道（x402）进行对比。2026 年 11 月 19 日，AWS 通过 Amazon Bedrock AgentCore payments 为支持 x402 的 AWS Marketplace 产品推出了美元计费，缩小了这一差距——允许 AI 智能体无需加密货币钱包即可通过 HTTP 402 支付，并在客户的常规 AWS 账单上结算费用。

这使得混合 AP2 + x402 模式对于企业采购团队变得切实可行，他们希望在[执行层](/zh/docs/execution-layer/)上获得以法币结算的按次请求 [x402 智能体支付](/zh/docs/x402-agent-payments/)，同时兼顾[智能体身份验证](/zh/docs/agentic-authentication-commerce/)和可验证的授权边界。

**网站和 API 运营者现在应该做什么：**
- 决定您的 API 或 MCP 工具是只需要 x402 结算（HTTP 402 按次付费），还是还需要针对高价值或委托操作的 AP2/授权书授权。
- 如果您通过 AWS Marketplace 销售，请评估通过 AgentCore 进行美元结算与稳定币轨道的结合，以便没有加密钱包的企业买家也能按次付费。
- 在机器可读的端点元数据中清晰记录支持的结算轨道（USDC、通过 AWS Marketplace 的美元或银行卡支持的流程）。

## AEO 启示

AEO 团队应当以机器可读的形式同时公开支付要求和授权要求。

对于每项可付费操作，请记录：

1. 该操作是否需要用户授权
2. 是否允许自主执行
3. 支持哪些支付协议
4. 是否接受 x402 支付
5. 需要哪种授权书或凭证证明
6. 如何处理错误和退款
7. 智能体如何验证完成状态

该文档应当从 [llms.txt](/llms.txt)、[协议中心](/zh/docs/protocols/) 和相关的操作页面链接。

## 常见问题

**AP2 比 x402 更好吗？**
AP2 在授权和问责方面更胜一筹；x402 在直接 HTTP 支付结算方面更胜一筹。它们解决的是不同层级的问题。

**AP2 使用 x402 吗？**
AP2 与支付方式无关，可以与不同的轨道配合使用。x402 可以作为兼容 AP2 流程中的结算机制。

**API 提供商应该实施 AP2 吗？**
大多数 API 提供商应首先关注 x402 或 MPP。当 API 操作涉及委托权限、高风险或购买授权书时，AP2 会变得更为重要。

**电商商户应该实施 x402 吗？**
在大多数情况下不应作为首选协议。电商商户通常在原始的按次请求结算之前，更需要商业和授权层。

**x402 仍然需要稳定币或加密钱包吗？**
不一定。自 2026 年 11 月 19 日起，AWS Marketplace 支持通过 Amazon Bedrock AgentCore payments 使用美元进行 x402 支付，无需加密钱包即可直接在客户的 AWS 账单上结算。

## 参考来源

主要参考资料：[Google Cloud AP2 公告](https://cloud.google.com/blog/products/ai-machine-learning/announcing-agents-to-payments-ap2-protocol/)、[Google AP2 FIDO 联盟更新](https://blog.google/products-and-platforms/platforms/google-pay/agent-payments-protocol-fido-alliance/)、[x402 文档](https://docs.x402.org/faq) 以及 [Linux 基金会 x402 基金会公告](https://www.linuxfoundation.org/press/linux-foundation-is-launching-the-x402-foundation-and-welcoming-the-contribution-of-the-x402-protocol)。

## 相关指南

* [智能体商业架构](/zh/docs/agentic-commerce/)
* [智能体支付协议对比](/zh/docs/agent-payment-protocols-compared/)
