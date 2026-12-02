---
title: "OpenAEO and the December 2026 AEO Agent-Skill Wave"
metaTitle: "OpenAEO & December 2026 AEO Agent-Skill Wave"
date: 2026-12-02
lastmod: 2026-12-02
weight: 216
category: "Analysis"
description: "Balanced analysis of OpenAEO by Jam, the independent Sulat Resend test, Marmalade, OpenSEO, Graphed, Suede Open GEO, and the eGEOagents scoring warning."
metaDescription: "OpenAEO by Jam, Sulat's Resend test, Marmalade, OpenSEO, Graphed, and Suede Open GEO: what the Dec 2026 AEO agent-skill wave actually delivers."
summary: "An evidence-based review of OpenAEO (wespreadjam/openaeo) and the late-November to early-December 2026 wave of open-source AEO and AI visibility agent skills, including independent test results, cost comparisons, and scoring pitfalls."
keywords:
  - OpenAEO
  - AEO agent skills
  - wespreadjam openaeo
  - AI visibility skills
  - Marmalade AEO
  - OpenSEO MCP
  - eGEOagents GEO score
  - Agent Engine Optimization tools
---

# OpenAEO and the December 2026 AEO Agent-Skill Wave

Between November 25 and December 2, 2026, a wave of open-source Agent Engine Optimization (AEO) and AI visibility skills hit GitHub, led by Jam's MIT-licensed **OpenAEO** (`wespreadjam/openaeo`). Instead of locking prompt testing behind $100+ SaaS dashboards, these skills run inside coding agents such as Claude Code and OpenAI Codex—though independent testing and early bug reports show clear limits around web-search configuration, recurring tracking, and composite scoring.

## OpenAEO by Jam: capabilities and stated limits

On November 30, 2026, Jam (`@spreadjam`) released [OpenAEO on GitHub](https://github.com/wespreadjam/openaeo) under the MIT license. By December 2, 2026, the repository had reached **754 stars** and **79 forks**. It packages an AEO audit workflow as both a Claude Code plugin and a portable `SKILL.md` file for other coding agents.

In practice, OpenAEO runs a structured four-part check:

* **Buyer-intent prompting:** Generates and evaluates 20–30 realistic buyer questions rather than generic brand-name queries.
* **Three-way visibility split:** Separates raw **mentions**, **citations** (linked sources), and **recommendations** (explicitly endorsed choices).
* **Live-site fact verification:** Cross-checks claims made by AI models against the target brand's live website to surface stale pricing, tier limits, or broken canonicals.
* **Crawler access check:** Inspects whether AI bots can fetch key pages.

At the same time, teams evaluating OpenAEO should separate verifiable repository behavior from commercial positioning:

* **Vendor-reported scale:** Jam cites **29,025 AI answers across 40 audits** as vendor-reported benchmark data; those aggregate figures have not been independently audited.
* **Follow-wall distribution:** The companion web page at `openaeo.spreadjam.com` gates access behind a social follow-wall, even though the underlying MIT repository is public on GitHub.
* **One-off audit vs. continuous monitoring:** OpenAEO is a manual, point-in-time skill. Continuous tracking, scheduling, and historical trendlines remain part of Jam's paid platform (launched November 25, 2026 by `@jia_seed` at a **$144/month** entry tier).

## Independent Sulat test on Resend (December 1, 2026)

On December 1, 2026, JP Caparas published an independent test (Sulat) running OpenAEO inside **Codex 0.172.0** (powered by GPT-6.2 Sol) against **Resend**. The test highlights both where agent-skill audits shine and where configuration mistakes skew results.

The initial Claude pass ran without the web-search flag enabled, limiting its ability to verify live answers. Once configured properly with the skill, the Codex run completed in **7 minutes and 47 seconds**, evaluated **49 Claude answers**, and surfaced **three verified factual and technical findings** on Resend's public footprint:

1. **Free tier domain limit:** AI answers claimed 1 domain on Resend's Free tier, whereas the live site documented **3 domains**.
2. **API rate limit:** AI answers stated 5 requests per second, while live documentation specified **10 req/s**.
3. **Broken customer story canonical:** A customer story page carried a canonical tag pointing to a **404** URL.

The Resend test confirms that an open-source skill can uncover concrete, fixable discrepancies in under eight minutes—provided the underlying agent actually has live web search enabled.

## The November 25 – December 2, 2026 AEO skill wave

OpenAEO arrived alongside several competing open-source skills and CLI tools targeting AI visibility and AEO:

* **Marmalade (`AlexjComeau/marmalade`, Nov 29, 2026 — 78 stars):** Focuses on local, recurring tracking across **6 AI engines**. Its `marmalade audit` command works without an API key; for ongoing prompt tracking via a Treg API key, 50 weekly prompts cost roughly **$4.80/month**, compared with Jam's **$144/month** entry tier.
* **OpenSEO (`every-app/open-seo`, MIT — 29,488 stars):** A broader open-source SEO suite with an MCP server and AI visibility skills. Redesigned with an explicit AEO focus on December 2, 2026, it routes checks through DataForSEO and OpenRouter at **under 1 cent per check**.
* **Graphed Marketing Skills (`graphed-inc/marketing-skills`, Cody Schneider, Nov 30–Dec 1, 2026 — 308 stars):** Bundles `ai-seo-tool` and `ai-search` skills wired to DataForSEO, Google Search Console (GSC), GA4, and Cloro for teams combining classic search telemetry with AI answer checks.
* **Suede Open GEO 0.1.1 (`JasonColapietro/open-geo`, Nov 27–29, 2026 — 0 stars as of Dec 2):** Ships **23 MIT-licensed skills** covering generative engine optimization workflows, though adoption remained nascent in its first week.
* **Smaller local experiments:** Developers also shared lightweight prototypes such as the **Glasser `/ai-visibility` demo** (40 answers in under 2 minutes for **$0.195**) and the local **`ai-visibility-skills`** repository (1 star as of Dec 2).

### Comparison of December 2026 AEO and AI visibility skills

| Tool / Repository | Stars (Dec 2, 2026) | License / Model | Primary Focus | Cost & Key Requirement | Notable Limitation |
|---|---|---|---|---|---|
| **OpenAEO** (`wespreadjam/openaeo`) | 754 (79 forks) | MIT (`SKILL.md` + Claude Code plugin) | 20–30 buyer questions, mention/citation/rec split, live fact-check, crawler check | Free skill; paid Jam platform from $144/mo | Manual one-off runs; follow-wall on `openaeo.spreadjam.com`; requires web-search flag |
| **Marmalade** (`AlexjComeau/marmalade`) | 78 | Open-source CLI/skill | Local tracking across 6 AI engines + keyless `marmalade audit` | ~$4.80/mo for 50 weekly prompts (Treg API key) | Smaller community than OpenAEO; tracking needs Treg key |
| **OpenSEO** (`every-app/open-seo`) | 29,488 | MIT (SEO suite + MCP + skills) | Full technical SEO + redesigned Dec 2 AEO visibility checks | <$0.01/check via DataForSEO / OpenRouter | Broad SEO surface; requires DataForSEO/OpenRouter keys |
| **Graphed Marketing Skills** (`graphed-inc/marketing-skills`) | 308 | Open-source agent skills | `ai-seo-tool` and `ai-search` integrated with GSC and GA4 | API costs for DataForSEO / Cloro + Google properties | Tied to external SEO/analytics APIs |
| **Suede Open GEO 0.1.1** (`JasonColapietro/open-geo`) | 0 | MIT (23 skills) | Modular GEO prompt and content-readiness skills | Free local skill pack | Early 0.1.1 release with minimal community validation |

## Methodological warning: eGEOagents PR #100 and composite scores

While new skills rush to quantify AI visibility, **eGEOagents PR #100** (merged November 27, 2026) delivered a timely warning against single composite metrics. Maintainers **removed the single `GEO score: N/100`** output after discovering that scores artificially *rose* even as a parser bug silently dropped key definitions and source links from the evaluated pages.

For AEO teams, the lesson is straightforward: a synthetic 0–100 score can mask broken citations, missing structured data, or stripped definitions. Actionable audits should report verifiable, disaggregate checks—such as crawler HTTP status, canonical integrity, fact accuracy against live docs, and separate mention vs. citation counts—just as the Resend test demonstrated.

## How to use the new skill wave responsibly

* [ ] **Verify web-search and crawler flags first:** Before trusting an agent-skill audit, confirm that your coding agent actually has live web search enabled so it checks current answers rather than stale training weights.
* [ ] **Separate one-off diagnostics from ongoing tracking:** Use MIT skills like OpenAEO, `marmalade audit`, or OpenSEO for fast pre-release and factual checks; pair them with low-cost scheduled runs or analytics attribution if you need weekly trendlines.
* [ ] **Audit facts, not just brand mentions:** Compare what models say about pricing, rate limits, and tiers against your live documentation, and fix technical blockers such as 404 canonicals.
* [ ] **Reject black-box 0–100 GEO scores:** Require raw evidence (exact prompts, cited URLs, and extracted facts) so parser bugs cannot inflate a summary score.

## Related guides

* [AEO Readiness Audit](/docs/audit/)
* [Paid vs. Cited in ChatGPT: Ads, Organic & Attribution](/docs/paid-vs-cited-in-chatgpt/)
* [AEO KPIs: How to Measure Agent Engine Optimization](/docs/aeo-kpis-measurement/)
* [Open Source for Agent Engine Optimization (AEO)](/docs/open-source/)

---

## FAQ

### What is OpenAEO and who built it?

OpenAEO is an MIT-licensed AEO audit skill (`wespreadjam/openaeo`) launched on November 30, 2026 by Jam (`@spreadjam`). It runs 20–30 buyer questions, separates mentions, citations, and recommendations, checks AI claims against a brand's live website, and verifies crawler access.

### How did OpenAEO perform in the independent Sulat test?

In JP Caparas's December 1, 2026 Sulat test using Codex 0.172.0 (GPT-6.2 Sol) on Resend, the skill-assisted run took 7 minutes and 47 seconds across 49 Claude answers and caught three verified issues: Free tier domain limits (3 vs. 1 claimed), API rate limits (10 req/s vs. 5 claimed), and a customer story canonical pointing to a 404.

### How do Marmalade, OpenSEO, and Graphed compare to Jam's paid platform?

Jam's paid platform starts at $144/month for continuous tracking, whereas Marmalade (`AlexjComeau/marmalade`) estimates ~$4.80/month for 50 weekly prompts across 6 engines via a Treg API key (plus a keyless `marmalade audit`). OpenSEO (`every-app/open-seo`) costs under 1 cent per check via DataForSEO/OpenRouter, and Graphed (`graphed-inc/marketing-skills`) connects AI search checks with GSC and GA4.

### Why did eGEOagents PR #100 remove its 0–100 GEO score?

In PR #100 on November 27, 2026, eGEOagents removed its single `GEO score: N/100` because a parser bug caused scores to rise even while key definitions and source links were being dropped—showing why disaggregate, verifiable checks are safer than composite scores.

## Primary references

* Jam on GitHub: [wespreadjam/openaeo](https://github.com/wespreadjam/openaeo) (November 30, 2026)
* Alex Comeau on GitHub: [AlexjComeau/marmalade](https://github.com/AlexjComeau/marmalade) (November 29, 2026)
* Every on GitHub: [every-app/open-seo](https://github.com/every-app/open-seo) (AEO redesign December 2, 2026)
* Graphed on GitHub: [graphed-inc/marketing-skills](https://github.com/graphed-inc/marketing-skills) (November 30–December 1, 2026)
* Jason Colapietro on GitHub: [JasonColapietro/open-geo](https://github.com/JasonColapietro/open-geo) (November 27–29, 2026)
