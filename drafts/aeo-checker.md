---
title: "AEO Checker: Test Your Website in 15 Minutes"
metaTitle: "AEO Checker: Test Your Site in 15 Minutes"
date: 2027-01-01
draft: true
weight: 271
category: "Tool"
description: "Six checks you can run yourself with a browser and a terminal, plus a free self-assessment. No sign-up, no promised score."
metaDescription: "Six checks you can run yourself with a browser and a terminal, plus a free self-assessment. No sign-up, no promised score."
summary: "An AEO check you can do yourself: crawler access, raw HTML, canonical URL, structured data, facts and the answer."
keywords:
  - "aeo checker"
  - "aeo checking tool"
  - "aeo test"
  - "aeo score"
---

# AEO Checker: Test Your Website in 15 Minutes

These six checks show common technical obstacles for AI systems. They cannot see a firewall or CDN that blocks certain bots. Your server logs show that. You need a browser and a terminal. For a quick overview, use the [free self-assessment](/tools/aeo-readiness-checker.html). It asks questions and does not load your website.

Replace `https://www.example.com/page` with your own address. Only test websites you are responsible for.

## 1. Are crawlers allowed in?

```bash
curl -s https://www.example.com/robots.txt
```

Look for `OAI-SearchBot`, `PerplexityBot`, `Googlebot` and `User-agent: *`. Blocking a training crawler such as `GPTBot` is a separate decision. OpenAI [describes its crawlers separately](https://developers.openai.com/api/docs/bots).

## 2. Does the page load?

```bash
curl -sIL https://www.example.com/page | grep -i -E "^HTTP|^location|^x-robots-tag"
```

Good: status 200 after at most one redirect and no `noindex`. The rule can also be in the HTML:

```bash
curl -sL https://www.example.com/page | grep -i -o '<meta[^>]*robots[^>]*>'
```

## 3. Is the content in the HTML?

```bash
curl -sL https://www.example.com/page | grep -c "a sentence from your page"
```

The result `0` means the sentence is not in the delivered HTML. The page then probably needs JavaScript to show it.

## 4. Is the address clear?

```bash
curl -sL https://www.example.com/page | grep -o '<link[^>]*canonical[^>]*>'
```

There should be one line with exactly the address you want to appear in search.

## 5. Are the structured data correct?

Test the page with the [Schema.org validator](https://validator.schema.org/). Then compare name, price, currency and availability with the visible page. Valid but wrong data are worse than none.

## 6. Does the page answer its question?

Read only the heading and the first paragraph. Do they answer the question people search for? If not, move the answer up.

## How to read the result

| Result | Next step |
|---|---|
| Check 1 or 2 fails | Fix this first. Nothing else helps if the page cannot be loaded |
| Check 3 fails | Deliver the main content in the HTML |
| Check 4 or 5 fails | Correct the template, then test a second page |
| Only check 6 fails | Edit the text |
| Everything passes | Go deeper with [the audit](/docs/audit/) |

## What an AEO score can tell you

A score sums up the checks a tool has chosen. Two tools can rate the same page differently. Use it to compare the same page over time, not as a promise of visibility.

## FAQ

### Does a good result get me into ChatGPT?

No check can promise that. It only shows technical obstacles.

### Do I need llms.txt?

Not to pass this check. It is a young convention, and we know of no evidence that it improves rankings or citations. More in [llms.txt and robots.txt](/docs/llms-txt-vs-robots-txt/).
