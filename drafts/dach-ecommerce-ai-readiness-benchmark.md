---
title: "DACH E-Commerce AI Readiness Benchmark: What 32 Retail Homepages Show"
metaTitle: "DACH E-Commerce AI Readiness Benchmark 2026"
date: 2026-12-27
draft: true
weight: 269
category: "Analysis"
description: "Own measurements from 32 retail homepages in Germany, Austria, and Switzerland: llms.txt, JSON-LD, tracking before consent, and access for declared bots."
metaDescription: "Own measurements from 32 retail homepages in Germany, Austria, and Switzerland: llms.txt, JSON-LD, tracking before consent, and bot access."
summary: "Anonymized first-party benchmark of 32 DACH retail homepages, measured on December 20, 2026, with counts, confidence intervals, and stated limits."
keywords:
  - DACH e-commerce benchmark
  - AI readiness benchmark
  - llms.txt adoption
  - JSON-LD e-commerce
  - tracking before consent
---

# DACH E-Commerce AI Readiness Benchmark: What 32 Retail Homepages Show

On December 20, 2026, we tried to check 50 well-known retail websites from Germany, Austria, and Switzerland with one automated, passive homepage visit each. We obtained usable results for 32. All figures below come from that run and are published only as totals.

**Evidence level: SEEN.** Every number on this page was measured by us. Interpretations are marked as such.

## Three key findings

### 1. Structured data is common, llms.txt is not

- **20 of 32 homepages (62.5%)** offered no `llms.txt`.
- **5 of 32 homepages (15.6%)** had no readable JSON-LD block.

Our interpretation: the established standard has arrived on most homepages, the newer convention has not. `llms.txt` is still an emerging convention, and this benchmark does not show that it improves rankings or citations. The guide [llms.txt vs robots.txt](/docs/llms-txt-vs-robots-txt/) explains the difference.

### 2. A consent banner alone does not settle the loading order

- A consent platform was detected on **all 32 homepages**.
- On **3 of 32 (9.4%)**, a tracking request was detected before any recognizable consent.
- On **8 of 32 (25.0%)**, the order could not be determined clearly and needs a manual check.
- On **21 of 32 (65.6%)**, the check found nothing notable.

These are technical observations, not statements about legal compliance.

### 3. One in three websites could not be measured

**16 of 50 websites (32.0%)** returned no page to our declared checker: nine answered with HTTP 403, five had connection errors, and two timed out. Two more returned a page without any usable content and were excluded.

Our interpretation: other declared bots may hit similar limits. We did not test specific AI crawlers. If you want to be found by agents, check your firewall rules as well as your markup. See [AI crawlers and robots.txt](/docs/ai-crawlers-robots-txt/).

## All results

| Signal | Count | Share | 95% interval |
|---|---|---|---|
| No `llms.txt` | 20 of 32 | 62.5% | 45.3 to 77.1% |
| No JSON-LD on the homepage | 5 of 32 | 15.6% | 6.9 to 31.8% |
| Tracking request before recognizable consent | 3 of 32 | 9.4% | 3.2 to 24.2% |
| Tracking order unclear | 8 of 32 | 25.0% | 13.3 to 42.1% |
| Website not measurable | 16 of 50 | 32.0% | 20.8 to 45.8% |

## Methodology and limits

{{< callout >}}
Purely technical preliminary check of publicly accessible data, not legal advice.
{{< /callout >}}

- **Selection:** 50 well-known retail websites, chosen by hand. The sample is not representative of all shops in the region.
- **Scope:** homepage only, one visit with Chromium, no clicks, no forms. Product pages may contain JSON-LD that we did not see.
- **Politeness:** `robots.txt` was respected, the checker identified itself with its own user agent, and there was a pause between websites.
- **Repeatability:** all 32 websites were scanned more than once that day. The JSON-LD and `llms.txt` results were identical across all runs on 31 of 32 websites each. The tracking result was identical on only 18 of 32, partly because we refined the tracking rules between runs. Treat the tracking figures as indications.
- **Uncertainty:** with 32 websites, the 95% intervals are wide.
- **Anonymity:** we name no websites and publish no individual results.

## Check your own website

1. Open `/llms.txt` on your domain. If it returns an error page, decide whether you want to offer the file.
2. Search the source code of your homepage and one product page for `application/ld+json`.
3. Open your homepage in a private window with the network tab active and do not click the banner. Look for requests to analytics or advertising services.
4. Check your firewall logs for declared bots that receive HTTP 403.

The free [AEO Readiness Checker](/tools/aeo-readiness-checker.html) guides you through the readiness points in your browser. For the next steps, use the [AEO and SEO checklist](/docs/aeo-seo-checklist/).

## Frequently asked questions

### Is this benchmark representative?

No. It covers 32 well-known retail websites that were chosen by hand. It shows a snapshot, not a market average.

### Does a missing llms.txt hurt visibility?

This benchmark cannot answer that. It measured whether the file exists, not its effect.

### Which websites were checked?

We do not publish names, because an automated homepage check can be wrong in individual cases.
