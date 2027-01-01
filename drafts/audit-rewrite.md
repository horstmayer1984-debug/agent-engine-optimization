---
title: "AEO Audit: What It Covers, Process and Checklist"
metaTitle: "AEO Audit: Scope, Process and Checklist"
date: 2027-01-01
draft: true
weight: 10
category: "Tool"
description: "What belongs in an AEO audit, how the process works in five steps, and a checklist with the evidence every finding needs."
metaDescription: "What belongs in an AEO audit, how the process works in five steps, and a checklist with the evidence every finding needs."
summary: "An AEO audit checks whether AI systems can find, understand and use your website. This page shows scope, process, checklist and limits."
keywords:
  - "aeo audit"
  - "what is an aeo audit"
  - "aeo audit process"
  - "aeo readiness audit"
---

# AEO Audit: What It Covers, Process and Checklist

An AEO audit checks whether AI systems can find, understand and use your website. It ends with a short, prioritized list. Every finding names the tested URL, what was observed, what was expected and how to fix it.

## What belongs in an audit

| Area | Question | Evidence |
|---|---|---|
| Access | May search and answer crawlers load the important pages? | `robots.txt`, HTTP status, server logs |
| Content without JavaScript | Is the main content in the delivered HTML? | Raw HTML next to the rendered page |
| Facts | Do price, availability and company data match everywhere? | Page, structured data and feed side by side |
| Structured data | Is the markup valid, and does it match the visible page? | Validator output |
| Answers | Does the page answer the main question early and clearly? | Query list with matching section |
| Actions | Can a user or agent finish the task, and is an error clear? | Test run with a success and a failure path |

An enterprise website also needs owners per template, a sample from every page type and a rule for who approves changes.

## The process in five steps

1. **Define the sample.** Take one page per template and the queries that matter for revenue.
2. **Measure.** Save raw HTML, headers, screenshots and the date.
3. **Rate by consequence.** A wrong price comes before a missing optional field.
4. **Fix.** One ticket per cause, not per page.
5. **Repeat with the same sample.** Keep unchanged pages for comparison.

## Checklist

- [ ] Important pages return status 200 and are not blocked
- [ ] Main content is visible without JavaScript
- [ ] One clear canonical URL per page
- [ ] Title, heading and first paragraph answer the same question
- [ ] Price, currency, availability and returns match the structured data
- [ ] Organization, author and date are stated and correct
- [ ] Sources are linked where the page makes a factual claim
- [ ] Forms and checkout report errors in text
- [ ] The measurement is saved and can be repeated

## How it fits with your SEO platform

An SEO platform shows rankings, links and crawl errors. The audit adds what it usually does not test: whether facts agree across page, markup and feed, and whether a task can be completed. Use the crawl export as input instead of crawling twice.

## Limits

An audit shows technical obstacles. It cannot promise mentions in AI answers. A score only helps to compare two measurements of the same site made with the same method.

## Start yourself

The [free readiness checker](/tools/aeo-readiness-checker.html) is a self-assessment: you answer the questions, the tool does not scan your site. If you want help, read [AEO agency or in-house](/docs/aeo-agency/) first.

## FAQ

### What does an AEO audit cost?

That depends on the number of templates, languages and interfaces. We have no reliable market data and publish no estimate. Ask for a fixed price based on a defined sample.

### How often should you repeat it?

After changes to templates, feeds, prices or crawler rules. Otherwise a smaller sample at regular intervals is enough.
