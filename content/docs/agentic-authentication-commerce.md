---
title: "Agentic Authentication for Commerce: FIDO, AP2, and Verifiable Intent"
metaTitle: "Agentic Authentication for Commerce"
date: 2026-05-25
lastmod: 2026-11-28
weight: 152
category: "Architecture"
description: "Learn how agentic authentication is emerging for commerce, how FIDO, AP2, and Verifiable Intent support delegated buying, and what merchants should prepare."
metaDescription: "Why credential sharing fails for AI agents and how FIDO, AP2, and Verifiable Intent enable delegated buying—with Nov 2026 US bank liability rules."
summary: "A guide to agentic authentication in commerce, covering FIDO working groups, AP2 mandates, Mastercard Verifiable Intent, identity, privacy, and merchant trust."
keywords:
  - agentic authentication commerce
  - FIDO agentic authentication
  - Verifiable Intent
  - AP2 agent payments
  - agent identity commerce
---

# Agentic Authentication for Commerce: FIDO, AP2, and Verifiable Intent

Agentic authentication is the trust layer that proves a user authorized an AI agent to act. It matters because commerce moves real money, inventory, loyalty, and liability. AP2, Verifiable Intent, and FIDO's agentic authentication work are converging around one core need: make delegated intent explicit, verifiable, private, and auditable.

## Why normal login is not enough

Traditional checkout assumes the human is present. They log in, click buy, authenticate, and pay. Agentic commerce changes that. The agent may search, build a cart, and execute within a user's rules.

That raises new questions:

- Who authorized the agent?
- What exactly was the agent allowed to do?
- Was the user present or not present?
- Did the merchant receive the same intent the user gave?
- What evidence exists if the transaction is disputed?

The [AP2 documentation](https://ap2-protocol.org/) frames this as a need for verifiable intent and audit trails.

### Why credential delegation is now a legal liability (Nov 2026)

In late 2026, major US financial institutions moved from discouraging password sharing to making it an explicit contractual and liability boundary. JPMorgan Chase's Digital Services Agreement (effective October 27, 2026) prohibits External AI from using customer login credentials and restricts access to approved APIs, while Wells Fargo's Online Access Agreement (effective November 24, 2026) warns that third-party AI agent use is "AT YOUR OWN RISK" and leaves the customer liable for unauthorized, unintended, or erroneous actions.

This makes standards-based delegation essential. Instead of handing an agent a human password, FIDO's agentic authentication work, Google's AP2 mandates, and Mastercard's Verifiable Intent give merchants and banks cryptographic proof of scope, identity, and user consent—aligning [AEO for financial services](/docs/aeo-for-financial-services/), [agent security and identity](/docs/agent-security-agent-access-and-identity/), and [AP2 vs x402](/docs/ap2-vs-x402/) architectures.

## What FIDO is doing

The FIDO Alliance announced work on trusted AI agent interactions and commerce. It includes an Agentic Authentication Technical Working Group focused on how users can delegate actions to AI agents with strong authentication, privacy, and security.

Google also announced that it is donating AP2 to FIDO, and Mastercard's Verifiable Intent framework is being contributed into the same standards path.

For merchants, the signal is clear: agent identity and delegated authentication are becoming commerce infrastructure.

## AP2 vs Verifiable Intent vs FIDO

| Layer | Role |
|---|---|
| AP2 | Payment authorization protocol with checkout and payment mandates |
| Verifiable Intent | Trust layer that links identity, intent, and action in a privacy-preserving record |
| FIDO | Standards body for authentication and related agentic interaction work |
| Merchant systems | Enforce policy, checkout, fulfillment, and support decisions |

This connects to [AP2 vs x402](/docs/ap2-vs-x402/) and [Visa TAP vs Mastercard Agent Pay](/docs/visa-tap-mastercard-agent-pay/).

## Merchant implementation implications

Merchants should prepare to store and validate:

- agent identity or verified agent status
- user authorization status
- intent scope
- cart reference
- payment mandate reference
- policy decision
- timestamped audit events
- revocation and cancellation states

This is not just a payment feature. It affects support, fraud, refunds, loyalty, and compliance.

## Authentication readiness table

| Merchant question | Why it matters |
|---|---|
| Can we tell a human session from an agent session? | Policy and risk differ |
| Can we verify who authorized the agent? | Delegated buying needs proof |
| Can we see the intent scope? | Agents must stay within constraints |
| Can we store audit evidence? | Disputes need facts |
| Can users revoke agent authority? | Control must remain with the user |

The [agentic commerce dispute evidence](/docs/agentic-commerce-dispute-evidence/) page goes deeper into the audit layer.

## FAQ

### Is agentic authentication the same as payment authentication?

No. Payment authentication verifies a payment action. Agentic authentication also needs to verify delegation, scope, agent identity, and user intent.

### Why does FIDO matter?

FIDO has experience building open authentication standards. Its new working groups can help agentic commerce avoid fragmented proprietary trust systems.

### Is this ready for every merchant?

Not yet. Most merchants should first prepare product data, policies, and checkout observability while monitoring AP2, Verifiable Intent, and FIDO adoption.

### How does this affect AEO?

Agents need trusted execution paths. Authentication is one of the gates between readable content and safe action.

### Why can't users just give their login credentials to an AI shopping or banking agent?

Sharing credentials violates major terms of service and shifts full liability to the user. In late 2026, both JPMorgan Chase (effective October 27, 2026) and Wells Fargo (effective November 24, 2026) updated their agreements so customers bear full risk for unauthorized, unintended, or erroneous actions taken by third-party AI agents using their logins.

## Sources

Primary sources: [FIDO on trusted AI agent interactions](https://fidoalliance.org/fido-alliance-to-develop-standards-for-trusted-ai-agent-interactions/), [Google AP2 donation to FIDO](https://blog.google/products-and-platforms/platforms/google-pay/agent-payments-protocol-fido-alliance/), [AP2 documentation](https://ap2-protocol.org/), and [Mastercard Verifiable Intent](https://www.mastercard.com/europe/en/news-and-trends/stories/2026/verifiable-intent.html).
