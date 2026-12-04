---
title: "Nash-GEO: Game-Theoretic Findings on Who Gets Cited in Generative Search"
metaTitle: "Nash-GEO (arXiv:2612.00972): Who Gets Cited in AI Search"
date: 2026-12-03
weight: 262
category: "Research"
description: "Summary of Nash-GEO (arXiv:2612.00972) by Zhang, Wang, and Li: why supporting evidence beats cosmetic presentation tricks in generative search citations."
metaDescription: "Nash-GEO (arXiv:2612.00972) shows supporting evidence outperforms presentation editing by 7.0% and cuts manipulation advantage from 4.99% to 0.51%."
summary: "Game-theoretic findings from Nash-GEO (arXiv:2612.00972, Dec 1, 2026): exposure redistribution under fixed citation slots and quantitative gaps between evidence and formatting manipulation."
keywords:
  - Nash-GEO
  - arXiv 2612.00972
  - generative engine optimization research
  - AI citation game theory
  - who gets cited GEO
---

# Nash-GEO: Game-Theoretic Findings on Who Gets Cited in Generative Search

In the paper [Who Gets Cited? A Game-Theoretic Approach to Generative Engine Optimization (arXiv:2612.00972)](https://arxiv.org/abs/2612.00972), submitted December 1, 2026, authors Luyang Zhang, Jialu Wang, and Beibei Li model generative engine optimization (GEO) as a strategic game between publishers and generative search platforms.

## Why static GEO defenses fail

Generative search creates an incentive for publishers to optimize pages for citation visibility. However, a source can gain visibility either by improving substance—adding verifiable supporting material—or by altering surface presentation without improving factual depth. As Zhang, Wang, and Li note in their abstract, **static GEO defenses can be arbitraged** by publishers once a fixed policy is known.

## How Nash-GEO works

The authors introduce **Nash-GEO**, a game-theoretic framework in which a generative search platform iteratively searches for publisher edits that gain citation exposure under its current policy and uses those candidate responses to refine the policy itself.

Two theoretical results highlighted in the paper's abstract carry direct lessons for [Generative Engine Optimization](/docs/generative-engine-optimization/) and [AI citation strategy](/docs/ai-citation-strategy/):

1. **Invariant presentation normalization:** If a platform strips or normalizes presentation edits before response generation, presentation-only editing provides **no citation advantage** on any engine. Whenever editing has non-zero cost, no publisher benefits from pure presentation manipulation regardless of competitors' behavior.
2. **Zero-sum exposure once slots are full:** Once citation positions are saturated, GEO **redistributes existing exposure rather than creating new exposure**—even if every publisher optimizes, total citation exposure cannot expand beyond the available slots.

## Reported paper results: Evidence vs. presentation manipulation

Across the generative engines evaluated in [arXiv:2612.00972](https://arxiv.org/abs/2612.00972), the authors report the following empirical metrics in their abstract (*paper results*):

| Comparison in arXiv:2612.00972 (paper results) | Measured result | Meaning for AEO & GEO |
|---|---|---|
| Supporting material vs. presentation editing alone | Supporting material outperforms presentation editing alone by **7.0%**, with an advantage on every tested engine | Investing in primary data, benchmarks, and verifiable citations beats cosmetic formatting |
| Manipulation advantage over supporting material (2 search-generated strategies) | Drops from **4.99% to 0.51%** under the Nash-GEO policy | Adaptive platform policies largely neutralize narrow presentation-manipulation tactics |
| Manipulation advantage when additional strategies are tested | Drops from **4.99% to 2.32%** under the Nash-GEO policy | Broader adversarial testing confirms substantial reduction, though residual gaming remains a policy target |

## What this means for AEO and GEO strategy

While platform research like Nash-GEO focuses on how engines defend citation quality, the takeaway for publishers and SaaS documentation teams aligns directly with the read layer of [Agent Engine Optimization](/docs/what-is-aeo/):

- Prioritize **verifiable supporting material**—primary measurements, transparent methodologies, dated tables, and direct links to authoritative sources—over prompt-like phrasing tricks or superficial layout hacks.
- Expect generative engines to become progressively less responsive to cosmetic formatting edits and more selective about substantive evidence when competing for scarce citation slots.
- Track broader visibility alongside citation dynamics in [How to Be Heard Within the AI Search Conversation](/docs/ai-search-conversation/) and [Google AI Mode in Search Console](/docs/google-ai-mode-search-console-reporting/).

## FAQ

### What is Nash-GEO?

Nash-GEO is a game-theoretic policy-design framework introduced in [arXiv:2612.00972](https://arxiv.org/abs/2612.00972) (December 1, 2026) by Luyang Zhang, Jialu Wang, and Beibei Li to reward helpful supporting material over superficial presentation manipulation in generative search citations.

### By how much does supporting material beat presentation editing in the paper?

In the paper's reported evaluation across generative engines, adding supporting material outperforms presentation editing alone by **7.0%**, while the proposed policy reduces manipulation's advantage over supporting material from **4.99% to 0.51%** (for two search-generated strategies) and to **2.32%** when additional strategies are tested.
