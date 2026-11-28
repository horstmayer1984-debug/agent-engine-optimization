---
title: "エージェントのアクセスとアイデンティティ：正当なAIエージェントの識別と検証"
metaTitle: "エージェントアクセスとアイデンティティ：Web Bot AuthとRFC 9421"
description: "暗号署名された正規エージェント（ChatGPT Dotsなど）の識別、ボット対策の最適化、専用エージェントIDの運用方法。"
metaDescription: "署名済みAIエージェントの検証、ボットルール設定、およびエージェントID向けのAccountable Agents Framework（AAF）設計案（2026年11月）の評価方法を解説。"
summary: "エージェントのアクセスとID管理の分析：Web Bot Auth、Cloudflareポリシー、ChatGPT Wallet、個別クレデンシャル。"
keywords:
  - "エージェントアクセス"
  - "エージェントアイデンティティ"
  - "Web Bot Auth"
  - "RFC 9421"
  - "Cloudflare"
date: 2026-11-22
lastmod: 2026-11-28
weight: 202
category: "セキュリティ"
---

ウェブサイトは、スクレイピングや不正アクセスを防ぎつつ、正規ユーザーの代理で購入を行うパーソナルAIエージェントを確実に通過させる必要があります。

暗号署名（Web Bot Auth / RFC 9421）、エッジでのきめ細かな制御、および人間用アカウントの使い回しを防ぐエージェント専用IDの確立が必須となります。

> **調査基準日:** 2026年11月22日。時刻表記はEurope/Berlin。

---

## 最新動向（2026年11月28日調査）

### 1. ChatGPT Walletによる署名済みエージェントの受け入れ要請
OpenAIは、ボット対策ツールがDotsエージェントを遮断しないよう明示的に要求しています。Cloudflareでは、**Personal Agents**設定で**「dots, OpenAI」**を**Allow (do not block)**にするか、Bot Detection ID `129220581`（ChatGPT Operator）のWAFルールを設定します。

- **公式ポスト:** [@ChatGPT](https://x.com/ChatGPT/status/2121283151729496235), 2026年11月13日 17:44 Europe/Berlin（約100万インプレッション）。
- **一次情報:** [OpenAI ChatGPT Wallet](https://openai.com/index/introducing-chatgpt-wallet/), [OpenAI Dots](https://openai.com/index/introducing-dots/), [OpenAI Agent Access](https://developers.openai.com/commerce/agent-access)。
- **署名仕様:** [RFC 9421](https://www.rfc-editor.org/rfc/rfc9421) HTTP Message Signatures、`Signature`、`Signature-Input`、`Signature-Agent`（`"https://chatgpt.com"`）、公開鍵ディレクトリ `https://chatgpt.com/.well-known/http-message-signatures-directory`。

### 2. CloudflareのPersonal Agents個別制御機能
2026年11月4日より、Cloudflare管理画面で主要Personal AgentsごとにAllow / Block / Block on pages with adsを設定可能になりました（[Changelog](https://developers.cloudflare.com/changelog/post/2026-11-04-personal-agent-policies/)）。

### 3. 署名が証明するのは「運営事業者」であり「顧客」ではない
Web Bot AuthはリクエストがOpenAIなどの事業者から送信されたことを証明しますが、背後にいるユーザーの身元や承認状態は証明しません。Cloudflareは「Trusted Agent Delegation」構想を発表しました（[Cloudflare Blog](https://blog.cloudflare.com/trusted-agent-delegation/), [draft-ietf-webbotauth-httpsig-protocol](https://datatracker.ietf.org/doc/draft-ietf-webbotauth-httpsig-protocol/)）。

### 4. 借り物のログインではなくエージェント専用のIDを
- [@Cloudflare警告](https://x.com/Cloudflare/status/2118288470275674172)：従業員のログインをエージェントに使い回すと監査ログが破綻します。
- ソリューション：[Okta CIMD](https://www.okta.com/blog/product-innovation/okta-cimd-ai-agent-identity/)、[Auth0](https://www.okta.com/newsroom/articles/auth0-may-2026-product-innovations/)、[Microsoft Entra Agent ID](https://learn.microsoft.com/en-us/entra/agent-id/agent-identities)。

### 5. WorkOS Agent Vaultのアプローチ
人間が認証情報を預け、エージェントが代理ログインする逆のアプローチ（[WorkOS](https://workos.com/docs/agent-vault)）。

### 6. Accountable Agents Framework (AAF)：責任主体に紐づくIDの設計案
2026年11月24日、Center for AI Safety（[@CAIS](https://x.com/CAIS/status/2125230881489166444)）およびスタンフォード大学、ハーバード大学、MIT、OpenID Foundation、Google DeepMind、Microsoft Researchなどの共著者は、[Accountable Agents Framework（AAF）](https://www.accountableagents.ai/)を公開しました。これは、AIエージェントを仮名化され検証可能なIDを介して責任ある主体（法人などのプリンシパル）に紐づける、プロトコル非依存の設計案です。暗号署名だけでは運営事業者しか特定できず、エージェントが損害を与えた際に誰が責任を負うのかが分からないという上記の課題を直接補うものです。

提案されているアーキテクチャの仕組みは以下の通りです。
- **登録:** プリンシパルは、自身とエージェントを信頼されたディレクトリ（ウェブサイトではなくエージェント向けの認証局に相当）に登録します。
- **発行:** ディレクトリはプリンシパルの身元を確認し、登録記録を保持したうえで、仮名IDおよびアテステーションを発行します。
- **ローカル検証:** エージェントが提示するIDは、ディレクトリの公開鍵を用いてウェブサイト側でローカルに検証でき、リクエストごとにディレクトリへ問い合わせる必要はありません。車のナンバープレートとは異なり、エージェントは訪問サイトごとに異なるIDを提示できるため、IDだけでウェブ全体を横断して追跡されることを防ぎます。
- **制御された匿名解除:** 通常の取引ではプリンシパルの身元は秘匿されますが、エージェントが損害を引き起こした場合には、確立された手続きのもとでディレクトリが帰属情報を開示できます。

**現状と限界:** AAFは現時点では設計案および要件定義の論文であり、広く展開された実運用インフラではありません。ディレクトリは相手方が信頼して初めて機能するため、主要プラットフォームがあるディレクトリを信頼しない場合、そのIDを拒否することができます。

#### サイト運営者が今すべきこと
- [ ] **AAFを待たずに現在のアクセス制御を強化する:** AAFが提案段階にある間は、署名済みエージェント検証や専用のポリシー制御など、実運用中の仕組みを引き続き利用してください。
- [ ] **ディレクトリの信頼モデルを追跡する:** IDプロバイダーや主要なコマースプラットフォームが、AAFの5原則（Accountable、Verifiable、Minimally Disclosing、Proportionate、Interoperable）に基づく共通のディレクトリガバナンスを採用するかを注視してください。

関連ページ：[オープンソースのID管理とエージェントトラフィック](/ja/docs/open-source-identity-and-agent-traffic/)、[エージェンティック認証とコマース](/ja/docs/agentic-authentication-commerce/)、[エージェントセキュリティと安全な開発](/ja/docs/agent-security-secure-development/)。

---

## 公開予定記事（近日公開）

- *Web Bot Auth解説：ChatGPT Dotsなどの署名済みエージェントを識別する方法*（近日公開）
- *正当な購買エージェントを排除しないボット管理の再設定*（近日公開）
