---
title: "Agent Fix Generator：llms.txt・robots.txt・JSON-LD を作成"
metaTitle: "Agent Fix Generator：llms.txt・robots.txt・JSON-LD ビルダー"
description: "無料の Agent Fix Generator が、AI エージェントが必要とする機械可読ファイル（llms.txt、robots.txt ルール、JSON-LD、エージェントマニフェスト）をどのように生成するかを説明します。"
metaDescription: "無料の Agent Fix Generator が、AI エージェントが必要とする機械可読ファイル（llms.txt、robots.txt ルール、JSON-LD、エージェントマニフェスト）をどのように生成するかを説明します。"
summary: "llms.txt、AI エージェント向け robots.txt ルール、JSON-LD、エージェントマニフェストを生成する無料のブラウザツール。"
keywords:
  - "Agent Fix Generator"
  - "llms.txt ジェネレーター"
  - "robots.txt AI エージェント"
  - "JSON-LD ジェネレーター"
  - "エージェントマニフェスト"
date: 2026-12-19
weight: 267
category: "Tool"
---

# Agent Fix Generator

[Agent Fix Generator](/ja/tools/agent-fix-generator.html) は、サイト情報から AI エージェントが探す機械可読ファイルを生成する無料のブラウザツールです。すべてブラウザ内で動作し、アカウント・アップロード・サーバーは不要です。

## 生成されるもの

- **llms.txt**: 連絡先、製品・サービス、FAQ を含む短い機械可読なサイト概要。
- **robots.txt ルール**: GPTBot、ClaudeBot、PerplexityBot、Google-Extended、CCBot の許可・ブロックを明示。
- **JSON-LD**: Organization、WebSite、Product のオファー、FAQPage を 1 つのブロックに。
- **エージェントマニフェスト**: 機能と連絡先を含む `.well-known/agent-manifest.json` のテンプレート。

## 使い方

1. [ジェネレーター](/ja/tools/agent-fix-generator.html) を開きます。
2. ブランド、URL、連絡先、短い説明を入力します。
3. どの AI エージェントにサイトの読み取りを許可するか決めます。
4. 製品・サービスを最大 3 件、FAQ を最大 3 件追加します。
5. 各ファイルをコピーまたはダウンロードし、推奨パスに公開します。

## ファイルの置き場所

- `llms.txt` はサイト直下: `https://your-domain.example/llms.txt`
- `robots.txt` は既存ルールと統合して直下に
- JSON-LD は対象ページの `<head>` 内に
- `agent-manifest.json` は `/.well-known/agent-manifest.json` に

## 制限

このジェネレーターはサイトをクロールせず、公開済みの内容も検証しません。監査ではなく構築ツールです。現状を評価するには [AEO 準備チェッカー](/ja/tools/aeo-readiness-checker.html) または [AEO 準備監査](/ja/docs/audit/) をご利用ください。

## 次のステップ

- [エージェントタスクシミュレーター](/ja/tools/agent-task-simulator.html) で、エージェントが実際にタスクを完了できるか確認する。
- 実行レイヤーの全体像は [AEO 実装ガイド](/ja/docs/implement-aeo/) を参照。
