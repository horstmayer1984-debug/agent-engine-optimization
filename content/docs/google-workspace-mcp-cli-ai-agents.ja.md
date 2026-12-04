---
title: "AIエージェント向け Google Workspace MCP サーバーと CLI：期限・OAuth・ガバナンス"
metaTitle: "Google Workspace MCP・CLI と AIエージェント（2027年期限）"
date: 2026-12-03
weight: 264
category: "Guide"
description: "2026年11月24日発表の Google Workspace MCP サーバーおよび CLI に関する要点：2027年2月1日の強制適用、4月1日の Scaled 課金、is_agentic OAuth、HITL。"
metaDescription: "Google Workspace は2027年2月1日から AIエージェントに REST ではなく MCP サーバーまたは CLI 利用を義務化。4月1日 Scaled 課金開始と is_agentic OAuth 対応。"
summary: "2026年11月24日の Google Workspace アップデート解説：AIエージェント向け管理型 MCP サーバーと CLI、2027年期限、OAuth is_agentic フラグ、人的確認および監査ログ。"
keywords:
  - Google Workspace MCP サーバー
  - Google Workspace CLI
  - is_agentic OAuth
  - Workspace AIエージェント 2027
  - Human-in-the-loop Workspace
  - MCP ガバナンス
---

# AIエージェント向け Google Workspace MCP サーバーと CLI：期限・OAuth・ガバナンス

2026年11月24日、Google は Google ホストの **Workspace Model Context Protocol（MCP）サーバー** と公式 **Google Workspace CLI** の一般提供（GA）を開始するとともに、標準化された利用ティアと新たな管理者向けガバナンス機能を発表しました（[Google Workspace Updates Blog、2026年11月24日](https://workspaceupdates.googleblog.com/2026/11/mcp-servers-cli-standardized-usage-tiers-now-available.html)）。AEO および開発チームにとっては、エージェントを従来の直接 REST 呼び出しから移行するための具体的な仕様と期限が示された形となります。

## MCP サーバーと Workspace CLI がエージェント向けの直接 REST 呼び出しを代替

Google は、**AIエージェントまたは同様のアクセスツールが Workspace データへアクセスする際は、Workspace REST API を直接呼び出すのではなく Workspace MCP サーバーまたは Workspace CLI を使用しなければならない** と明記しています（[Google Workspace Updates、2026年11月24日](https://workspaceupdates.googleblog.com/2026/11/mcp-servers-cli-standardized-usage-tiers-now-available.html)）。

- **Workspace MCP サーバー：** オープンな MCP 標準に基づき、クラウド／ウェブ型エージェントが Gmail、Google ドライブ、ドキュメント、スプレッドシート、スライド、カレンダー、Chat、Tasks（Google Keep は近日対応予定）向けの事前構築ツールを安全に呼び出せる Google 管理サーバーです。
- **Workspace CLI：** 開発者端末、VM、コンテナサンドボックスなどのローカル環境向けに提供され、エージェントスキル、動的コマンド探索、スコープ制限付きサインインを備えたコマンドラインツールです。

Google によると、REST で行単位の生データを取得する場合に比べてトークン消費量とレイテンシを抑え、セキュリティ・コンプライアンス統制を一元化できます。

## 主なスケジュールと利用ティア

| マイルストーン | 日付 | 変更内容 |
|---|---|---|
| 発表および GA 展開 | **2026年11月24日** | Workspace MCP サーバー、Workspace CLI、管理コンソールの HITL／監査ログ統制、Standard／Scaled ティアが2週間かけて展開開始 |
| AIエージェントへの技術的強制適用 | **2027年2月1日** | AIエージェントに対し、直接 REST API ではなく Workspace MCP サーバーまたは Workspace CLI の利用を技術的に必須化 |
| Scaled ティアの課金開始 | **2027年4月1日** | 日次無料枠を超過する利用に対する **Scaled ティア** 課金を開始（Gmail・Calendar・Drive API および Workspace CLI／MCP サーバー対象）。未対応プロジェクトは Standard ティアの上限へ移行 |

Google は、アクティブ開発者の **99% 以上** が無料の **Standard ティア** の枠内で運用されているとし、組織内部限定プロジェクトについては管理者が「内部利用」とマークして高い上限を維持できると説明しています。

## 新たな認証・確認・監査コントロール

企業データへのエージェントアクセスを管理者が把握できるよう、Google は3つの中核コントロールを導入しました。

1. **OAuth クライアントフラグ `is_agentic`：** Google Cloud コンソールで AIエージェント用の OAuth 2.0 クライアントを設定する際、開発者は **「Use this client for an AI-powered agent（`is_agentic`）」** を選択します（従来の非エージェント機能は別クライアントに分離）。これにより外部エージェントが OAuth 上で自己申告でき、管理コンソールでの一元管理が可能になります。
2. **人的確認（Human-in-the-loop：HITL）：** 管理者は *セキュリティ > API 制御* から、外部ファイルの読み取りやデータ共有といった機微な操作の前にユーザー確認を求めるルールを設定できます（下書き作成などの定常操作はシームレスに維持）。
3. **管理者監査ログと自動 DLP：** 既存のユーザー単位 DLP ルールがエージェント利用時にも自動適用され、エージェントの操作とユーザー確認履歴が **管理者監査ログ** に記録されます（長期データ保持や API スクレイピングを禁じる Workspace AI Tools Addendum と連動）。

認証設計やツール保護の詳細は、[AIエージェント向け OAuth による MCP 認可](/ja/docs/mcp-authorization-oauth-ai-agents/)、[安全なインターフェース：API・MCP・WebMCP](/ja/docs/agent-security-secure-interfaces/)、および [エージェントアクセスとアイデンティティ](/ja/docs/agent-security-agent-access-and-identity/) を参照してください。

## よくある質問

### 2027年以降も AIエージェントから Google Workspace REST API を直接呼べますか?

いいえ。[2026年11月24日の Google 発表](https://workspaceupdates.googleblog.com/2026/11/mcp-servers-cli-standardized-usage-tiers-now-available.html)によると、AIエージェントは直接の REST API ではなく Workspace MCP サーバーまたは Workspace CLI を使用する必要があり、**2027年2月1日から技術的な強制適用が開始**されます。

### Google Workspace の OAuth 設定における `is_agentic` とは何ですか?

`is_agentic` は、Google Cloud コンソール上で AIエージェント利用の OAuth 2.0 クライアントを明示的に識別するための設定項目（*「Use this client for an AI-powered agent（`is_agentic`）」*）であり、管理者が権限管理・人的確認・監査ログを適用できるようにします。
