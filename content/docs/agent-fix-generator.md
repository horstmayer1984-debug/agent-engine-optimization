---
title: "Agent Fix Generator: Create llms.txt, robots.txt and JSON-LD"
metaTitle: "Agent Fix Generator: llms.txt, robots.txt and JSON-LD Generator"
description: "How the free Agent Fix Generator creates the machine-readable files AI agents need: llms.txt, robots.txt rules, JSON-LD structured data and an agent manifest."
metaDescription: "How the free Agent Fix Generator creates the machine-readable files AI agents need: llms.txt, robots.txt rules, JSON-LD structured data and an agent manifest."
summary: "Free browser tool that generates llms.txt, robots.txt AI-agent rules, JSON-LD and an agent manifest."
keywords:
  - "Agent Fix Generator"
  - "llms.txt generator"
  - "robots.txt AI agents"
  - "JSON-LD generator"
  - "agent manifest"
date: 2026-12-19
weight: 267
category: "Tool"
---

# Agent Fix Generator

The [Agent Fix Generator](/tools/agent-fix-generator.html) is a free browser tool that turns your site details into the machine-readable files AI agents look for. It runs entirely in your browser: no account, no upload, no server.

## What it generates

- **llms.txt**: a short, machine-readable summary of your site with contact data, products or services, and FAQ entries.
- **robots.txt rules**: explicit allow or block entries for GPTBot, ClaudeBot, PerplexityBot, Google-Extended and CCBot.
- **JSON-LD**: Organization, WebSite, Product offers and FAQPage in one copyable block.
- **Agent manifest**: a template for `.well-known/agent-manifest.json` with capabilities and contact data.

## How to use it

1. Open the [generator](/tools/agent-fix-generator.html).
2. Enter brand, URL, contact data and a short description.
3. Decide which AI agents may read your site.
4. Add up to three products or services and up to three FAQ entries.
5. Copy or download each file and publish it at the suggested path.

## Where the files belong

- `llms.txt` in the site root: `https://your-domain.example/llms.txt`
- `robots.txt` in the site root, merged with your existing rules
- JSON-LD inside the `<head>` of the relevant pages
- `agent-manifest.json` under `/.well-known/agent-manifest.json`

## Limits

The generator does not crawl your site and does not check what is already published. It is a builder, not an audit. To assess your current state, use the [AEO Readiness Checker](/tools/aeo-readiness-checker.html) or the [AEO readiness audit](/docs/audit/).

## Next steps

- Check whether an agent can actually complete a task with the [Agent Task Simulator](/tools/agent-task-simulator.html).
- Read the [AEO implementation guide](/docs/implement-aeo/) for the full execution layer.
