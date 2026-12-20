---
title: "Agent Task Simulator：AI エージェントはあなたのサイトでタスクを完了できるか？"
metaTitle: "Agent Task Simulator：AI エージェントがタスクを完了できるか確認"
description: "無料の Agent Task Simulator が AI エージェントをサイト上で一歩ずつ動かす方法：価格、予約、製品比較、問い合わせ。"
metaDescription: "無料の Agent Task Simulator が AI エージェントをサイト上で一歩ずつ動かす方法：価格、予約、製品比較、問い合わせ。"
summary: "AI エージェントがサイトのどこで失敗し、どの修正がブロックを解消するかを示すヒューリスティックなシミュレーター。"
keywords:
  - "Agent Task Simulator"
  - "AI エージェント準備"
  - "実行レイヤー"
  - "構造化データ"
  - "エージェントマニフェスト"
date: 2026-12-19
weight: 268
category: "Tool"
---

# Agent Task Simulator

[Agent Task Simulator](/ja/tools/agent-task-simulator.html) は、AI エージェントの目でサイトを見るツールです。タスクを選び、サイトが提供している機能をチェックすると、シミュレーターがエージェントの各ステップをたどり、どこで止まるかを示します。

## タスク

- 製品と価格を探す
- 予約する
- 企業に問い合わせる
- 製品を比較する

## チェックする内容

- robots.txt で AI クローラーが許可されているか
- llms.txt と Schema.org JSON-LD
- 機械可読の価格と在庫
- 予約・問い合わせ用のアクションエンドポイント
- FAQ スキーマ、連絡先、リアルタイムフィード、構造化エラー

## 結果の読み方

- **OK**: エージェントはこのステップを完了できます。
- **!**: 任意のステップが失敗。完了は可能だが品質が下がります。
- **X**: 必須のステップが失敗。具体的なブロッカーで止まります。

各ブロッカーは解消する修正にリンクします。判定は必須ステップのみを数えます。

## 正直な限界

シミュレーションは回答に基づく決定論的なヒューリスティックです。サイトをクロールせず、LLM も呼びません。エージェントのロジックを示すもので、実際の測定ではありません。後で実際のクロールや [AEO 準備監査](/ja/docs/audit/) で確認してください。

## 次のステップ

- 不足しているファイルは [Agent Fix Generator](/ja/tools/agent-fix-generator.html) で生成できます。
- より広いスコアには [AEO 準備チェッカー](/ja/tools/aeo-readiness-checker.html) を使ってください。
