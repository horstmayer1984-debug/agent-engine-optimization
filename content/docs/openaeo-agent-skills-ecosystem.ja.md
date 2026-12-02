---
title: "OpenAEOと2026年12月のAEOエージェントスキル波"
metaTitle: "OpenAEOと2026年12月のAEOエージェントスキル波"
date: 2026-12-02
lastmod: 2026-12-02
weight: 216
category: "Analysis"
description: "JamのOpenAEO、SulatによるResend独立テスト、Marmalade、OpenSEO、Graphed、Suede Open GEO、およびeGEOagentsのスコア警告を中立的に分析。"
metaDescription: "JamのOpenAEO、SulatのResendテスト、Marmalade、OpenSEO、Graphed、Suede Open GEO：2026年12月AEOエージェントスキル波の実力を検証。"
summary: "2026年11月下旬から12月初旬にかけて登場したOpenAEO（wespreadjam/openaeo）およびオープンソースAEO・AI可視性スキルの波について、独立テスト結果、コスト比較、スコアリングの落とし穴を含めて実証的にレビューします。"
keywords:
  - OpenAEO
  - AEOエージェントスキル
  - wespreadjam openaeo
  - AI可視性スキル
  - Marmalade AEO
  - OpenSEO MCP
  - eGEOagents GEOスコア
  - Agent Engine Optimization ツール
---

# OpenAEOと2026年12月のAEOエージェントスキル波

2026年11月25日から12月2日にかけて、JamのMITライセンス版**OpenAEO**（`wespreadjam/openaeo`）を筆頭に、Agent Engine Optimization（AEO）およびAI可視性向けのオープンソーススキルが相次いでGitHubに公開されました。月額100ドル以上のSaaSダッシュボードにプロンプトテストを閉じ込めるのではなく、Claude CodeやOpenAI Codexなどのコーディングエージェント上で直接動作するのが特徴ですが、独立テストや初期のバグ報告からは、Web検索設定、継続トラッキング、合成スコアに関する明確な限界も見えています。

## JamのOpenAEO：機能と明示された限界

2026年11月30日、Jam（`@spreadjam`）はMITライセンスで[OpenAEOをGitHubに公開](https://github.com/wespreadjam/openaeo)しました。2026年12月2日時点でリポジトリは**754スター**・**79フォーク**に達しています。AEO監査ワークフローをClaude Codeプラグインおよび他エージェント向けのポータブルな`SKILL.md`として提供しています。

実務上、OpenAEOは次の4部構成のチェックを実行します。

* **購買意図プロンプト：** 一般的なブランド名検索ではなく、20〜30件の現実的な購買者向け質問を生成・評価します。
* **3分類の可視性評価：** 単なる**言及（Mentions）**、リンク付きソースである**引用（Citations）**、明示的な**推奨（Recommendations）**を分離して集計します。
* **ライブサイトとの事実照合：** AIモデルの回答内容をブランドのライブサイトと突き合わせ、古い価格情報、プラン上限の誤り、壊れたcanonicalを検出します。
* **クローラーアクセス確認：** AIボットが主要ページを取得できるかを検査します。

一方で、OpenAEOを評価するチームは、検証可能なリポジトリの挙動と商用ポジショニングを切り分けて見る必要があります。

* **ベンダー公表の規模：** Jamは**40件の監査で29,025件のAI回答**というベンチマーク数値を挙げていますが、これらはベンダー報告値であり第三者による監査は行われていません。
* **フォローウォールによる配布：** 関連Webページ`openaeo.spreadjam.com`はSNSフォローウォールでアクセスを制限しています（MITリポジトリ自体はGitHubで公開されています）。
* **単発監査と継続モニタリングの差：** OpenAEOは手動の単発スキルです。継続トラッキング、スケジュール実行、時系列トレンドはJamの有料プラットフォーム（`@jia_seed`が2026年11月25日に公開、エントリープラン**月額144ドル**）側に残されています。

## Resendを対象としたSulatの独立テスト（2026年12月1日）

2026年12月1日、JP Caparas氏は**Codex 0.172.0**（GPT-6.2 Sol搭載）上でOpenAEOを**Resend**に対して実行した独立テスト（Sulat）を公開しました。このテストは、エージェントスキル監査の強みと、設定ミスが結果を歪めるリスクの両方を示しています。

最初のClaude実行ではWeb検索フラグが有効化されておらず、ライブ回答の検証が制限されました。スキルを正しく設定して実行したCodexテストは**7分47秒**で完了し、**49件のClaude回答**を評価して、Resendの公開情報から**3つの検証済み課題**を特定しました。

1. **Freeプランのドメイン上限：** AI回答ではResendのFreeプランは1ドメインとされていましたが、ライブサイトでは**3ドメイン**と記載されていました。
2. **APIレート制限：** AI回答では毎秒5リクエストとされていましたが、ライブドキュメントでは**10 req/s**と明記されていました。
3. **導入事例ページの壊れたcanonical：** 導入事例ページのcanonicalタグが**404**のURLを指していました。

Resendテストは、エージェント側でライブWeb検索が有効になっていれば、オープンソーススキルが8分未満で具体的かつ修正可能な不整合を発見できることを裏付けています。

## 2026年11月25日〜12月2日のAEOスキル波

OpenAEOと同時期に、AI可視性とAEOを狙った複数のオープンソーススキルやCLIツールが登場しました。

* **Marmalade（`AlexjComeau/marmalade`、2026年11月29日公開 — 78スター）：** **6つのAIエンジン**を対象としたローカルでの継続トラッキングに特化。`marmalade audit`コマンドはAPIキー不要で動作し、Treg APIキーを使った継続トラッキングは週50プロンプトで**月額約4.80ドル**（Jamの月額144ドルと対照的）と見積もられています。
* **OpenSEO（`every-app/open-seo`、MIT — 29,488スター）：** MCPサーバーとAI可視性スキルを備えた総合オープンソースSEOスイート。2026年12月2日に明確なAEOフォーカスで再設計され、DataForSEOとOpenRouter経由で**1チェックあたり1セント未満**で実行できます。
* **Graphed Marketing Skills（`graphed-inc/marketing-skills`、Cody Schneider氏、2026年11月30日〜12月1日 — 308スター）：** DataForSEO、Google Search Console（GSC）、GA4、Cloroと連携する`ai-seo-tool`および`ai-search`スキルを同梱し、従来の検索テレメトリーとAI回答チェックを統合します。
* **Suede Open GEO 0.1.1（`JasonColapietro/open-geo`、2026年11月27日〜29日 — 12月2日時点で0スター）：** 生成エンジン最適化ワークフロー向けの**23個のMITライセンススキル**を提供しますが、公開初週の採用はまだ初期段階でした。
* **小規模なローカル実験：** **Glasser `/ai-visibility`デモ**（40回答を2分未満・**0.195ドル**で取得）やローカルの**`ai-visibility-skills`**（12月2日時点で1スター）といった軽量プロトタイプも共有されました。

### 2026年12月 AEO・AI可視性スキルの比較

| ツール / リポジトリ | スター数（12/2時点） | ライセンス / 形態 | 主な用途 | コストとキー要件 | 主な制約 |
|---|---|---|---|---|---|
| **OpenAEO**（`wespreadjam/openaeo`） | 754（79フォーク） | MIT（`SKILL.md` + Claude Codeプラグイン） | 20〜30の購買質問、言及/引用/推奨の分離、ライブ事実照合、クローラー確認 | スキル無料；Jamプラットフォームは月額144ドル〜 | 手動の単発実行；`openaeo.spreadjam.com`にフォローウォール；Web検索フラグ必須 |
| **Marmalade**（`AlexjComeau/marmalade`） | 78 | オープンソースCLI/スキル | 6 AIエンジンでのローカルトラッキング + キー不要の`marmalade audit` | 週50プロンプトで約4.80ドル/月（Treg APIキー） | OpenAEOよりコミュニティが小規模；トラッキングにTregキーが必要 |
| **OpenSEO**（`every-app/open-seo`） | 29,488 | MIT（SEOスイート + MCP + スキル） | 総合テクニカルSEO + 12月2日再設計のAEO可視性チェック | DataForSEO / OpenRouter経由で1チェック0.01ドル未満 | SEO機能範囲が広い；DataForSEO/OpenRouterキーが必要 |
| **Graphed Marketing Skills**（`graphed-inc/marketing-skills`） | 308 | オープンソースエージェントスキル | GSCおよびGA4と連携する`ai-seo-tool`と`ai-search` | DataForSEO / CloroのAPI費用 + Googleプロパティ | 外部SEO・アナリティクスAPIに依存 |
| **Suede Open GEO 0.1.1**（`JasonColapietro/open-geo`） | 0 | MIT（23スキル） | モジュール化されたGEOプロンプトおよびコンテンツ準備スキル | 無料のローカルスキルパック | 初期0.1.1リリースでコミュニティ検証は最小限 |

## 方法論上の警告：eGEOagents PR #100と合成スコア

新しいスキルがAI可視性の数値化を競う一方、2026年11月27日にマージされた**eGEOagents PR #100**は、単一の合成指標に対する重要な警鐘を鳴らしました。メンテナーは、パーサーのバグによって重要定義や出典リンクが評価対象ページから欠落していたにもかかわらずスコアが人為的に*上昇*したことを確認し、**単一の`GEO score: N/100`出力を削除**しました。

AEOチームにとっての教訓は明確です。0〜100の合成スコアは、壊れた引用、構造化データの欠落、定義の脱落を覆い隠す恐れがあります。実務で使える監査は、Resendテストが示したように、クローラーのHTTPステータス、canonicalの整合性、ライブドキュメントとの事実精度、言及数と引用数の分離といった検証可能な個別指標を報告すべきです。

## 新しいスキル波を適切に活用するためのチェックリスト

* [ ] **Web検索とクローラーのフラグを最初に確認する：** エージェントスキル監査の結果を信頼する前に、コーディングエージェントのライブWeb検索が有効になっており、古い学習済み重みに依存していないか確認します。
* [ ] **単発診断と継続トラッキングを分離する：** OpenAEO、`marmalade audit`、OpenSEOなどのMITスキルはリリース前チェックや事実照合に使い、週次トレンドには低コストの定期実行やアナリティクス計測を組み合わせます。
* [ ] **ブランド言及だけでなく事実関係を監査する：** 価格、レート制限、プラン上限に関するモデルの回答をライブドキュメントと比較し、404 canonicalなどの技術的阻害要因を修正します。
* [ ] **ブラックボックスな0〜100 GEOスコアを拒否する：** パーサーのバグで集計スコアが水増しされないよう、生データ（正確なプロンプト、引用URL、抽出された事実）の提示を求めます。

## 関連ガイド

* [AEO対応状況監査（AEO Readiness Audit）](/ja/docs/audit/)
* [ChatGPTの有料広告とオーガニック引用：露出とアトリビューションの実態](/ja/docs/paid-vs-cited-in-chatgpt/)
* [AEO KPI：Agent Engine Optimizationの測定方法](/ja/docs/aeo-kpis-measurement/)
* [Agent Engine Optimization（AEO）向けオープンソース](/ja/docs/open-source/)

---

## FAQ

### OpenAEOとは何ですか？誰が開発しましたか？

OpenAEOは、2026年11月30日にJam（`@spreadjam`）が公開したMITライセンスのAEO監査スキル（`wespreadjam/openaeo`）です。20〜30の購買者質問を実行し、言及・引用・推奨を分離し、AIの主張をブランドのライブサイトと照合してクローラーアクセスを確認します。

### 独立したSulatテストでOpenAEOはどのような結果を出しましたか？

2026年12月1日にJP Caparas氏がCodex 0.172.0（GPT-6.2 Sol）を用いてResendで実施したSulatテストでは、スキル支援実行が49件のClaude回答を7分47秒で処理し、Freeプランのドメイン上限（主張1件に対し実際は3件）、APIレート制限（主張5 req/sに対し実際は10 req/s）、404を指す導入事例canonicalの3つの検証済み問題を検出しました。

### Marmalade、OpenSEO、GraphedはJamの有料プラットフォームとどう違いますか？

Jamの有料プラットフォームは継続トラッキングで月額144ドルからですが、Marmalade（`AlexjComeau/marmalade`）はTreg APIキー経由で6エンジンの週50プロンプトを月額約4.80ドルと見積もっています（キー不要の`marmalade audit`も搭載）。OpenSEO（`every-app/open-seo`）はDataForSEO/OpenRouter経由で1チェック1セント未満、Graphed（`graphed-inc/marketing-skills`）はAI検索チェックをGSCやGA4と連携させます。

### なぜeGEOagents PR #100は0〜100のGEOスコアを削除したのですか？

2026年11月27日のPR #100で、eGEOagentsはパーサーのバグにより重要定義や出典リンクが欠落しているにもかかわらずスコアが上昇してしまう問題を確認し、単一の`GEO score: N/100`を削除しました。合成スコアよりも検証可能な個別チェックが安全であることを示しています。

## 一次参照資料

* Jam（GitHub）：[wespreadjam/openaeo](https://github.com/wespreadjam/openaeo)（2026年11月30日）
* Alex Comeau（GitHub）：[AlexjComeau/marmalade](https://github.com/AlexjComeau/marmalade)（2026年11月29日）
* Every（GitHub）：[every-app/open-seo](https://github.com/every-app/open-seo)（2026年12月2日 AEO再設計）
* Graphed（GitHub）：[graphed-inc/marketing-skills](https://github.com/graphed-inc/marketing-skills)（2026年11月30日〜12月1日）
* Jason Colapietro（GitHub）：[JasonColapietro/open-geo](https://github.com/JasonColapietro/open-geo)（2026年11月27日〜29日）
