---
title: "Agent Access and Identity: Distinguishing and Verifying AI Agents"
metaTitle: "Agent Access and Identity: Web Bot Auth and RFC 9421"
description: "How websites recognize cryptographically signed agents like ChatGPT Dots, configure bot protections, and assign dedicated agent identities."
metaDescription: "How websites verify signed AI agents, configure bot rules, and evaluate the Accountable Agents Framework (AAF) blueprint for agent IDs (Nov 2026)."
summary: "Analysis of agent access and identity: Web Bot Auth, Cloudflare Personal Agents policies, ChatGPT Wallet, and dedicated agent credentials."
keywords:
  - "agent access"
  - "agent identity"
  - "Web Bot Auth"
  - "RFC 9421"
  - "Cloudflare Personal Agents"
  - "ChatGPT Dots"
date: 2026-11-22
lastmod: 2026-11-28
weight: 202
category: "Security"
---

Websites face a new architectural dilemma: modern bot protection must prevent scraping, denial-of-service, and automated exploitation, yet aggressively blocking all automated traffic will lock out paying customers whose purchases are transacted via autonomous personal agents.

Securing agent access requires cryptographic verification, granular edge policies, and establishing dedicated agent identities rather than reusing brittle employee logins.

> **Research Status:** November 22, 2026. All metrics, post timestamps (Europe/Berlin), and provider statements represent verified research data.

---

## Current Industry Developments (November 28, 2026)

### 1. ChatGPT Wallet Forces Merchants to Permit Signed Agents
OpenAI explicitly mandates that site firewalls do not block personal browser agents acting on behalf of users. OpenAI documentation instructs administrators on configuring Cloudflare: under **Personal Agents**, set the entry **"dots, OpenAI"** to **Allow (do not block)**. Alternatively, merchants can deploy a WAF custom rule targeting Bot Detection ID `129220581` (ChatGPT Operator).

- **Social Announcement:** [@ChatGPT](https://x.com/ChatGPT/status/2121283151729496235), November 13, 2026, 17:44 Europe/Berlin (~1M impressions as of November 22, 2026).
- **Primary Sources:** [OpenAI, Introducing ChatGPT Wallet](https://openai.com/index/introducing-chatgpt-wallet/), [OpenAI, Introducing Dots](https://openai.com/index/introducing-dots/), and [OpenAI, Help ensure cloud browser access to your site](https://developers.openai.com/commerce/agent-access).
- **Cryptographic Protocol:** Implementation relies on Web Bot Auth and [RFC 9421](https://www.rfc-editor.org/rfc/rfc9421) HTTP Message Signatures with headers `Signature`, `Signature-Input`, and `Signature-Agent` (`"https://chatgpt.com"`), resolving public keys via `https://chatgpt.com/.well-known/http-message-signatures-directory`.

### 2. Granular Policy Controls for Personal Agents on Cloudflare
As of November 4, 2026, webmasters can control supported personal agents individually with granular actions (**Allow**, **Block**, or **Block on pages with ads**). By default, personal agents inherit a site's overarching AI agent policy.

- **Changelog:** [Granular access controls for the top Personal Agents, November 4, 2026](https://developers.cloudflare.com/changelog/post/2026-11-04-personal-agent-policies/)
- **Technical Blog:** [See the agents, set the terms, November 4, 2026](https://blog.cloudflare.com/personal-agents-visibility-control/)
- **Documentation:** [AI Crawler and Agent access policies](https://developers.cloudflare.com/bots/additional-configurations/block-ai-bots/) and [Web Bot Auth at Cloudflare](https://developers.cloudflare.com/bots/reference/bot-verification/web-bot-auth/).

### 3. Signatures Prove the Operator, Not the Customer
Cryptographic validation under Web Bot Auth confirms that an HTTP request originated from an infrastructure operator (such as OpenAI), but it does not authenticate the specific end-user behind the request nor prove whether a specific action was authorized. To close this gap, Cloudflare introduced its "Trusted Agent Delegation" initiative.

- **Technical Analysis:** [Agents aren't humans (but they kinda are), November 5, 2026](https://blog.cloudflare.com/trusted-agent-delegation/)
- **Reference Post:** [@Cloudflare](https://x.com/Cloudflare/status/2118392403874701407), November 5, 2026, 18:18 Europe/Berlin
- **Standards Track:** IETF draft [draft-ietf-webbotauth-httpsig-protocol](https://datatracker.ietf.org/doc/draft-ietf-webbotauth-httpsig-protocol/) and [RFC 9421](https://www.rfc-editor.org/rfc/rfc9421).

### 4. Dedicated Agent Identities vs. Borrowed Corporate Credentials
Identity and Access Management (IAM) providers increasingly treat autonomous agents as distinct identity principals rather than service accounts or borrowed human logins.

- **Risk of Shared Logins:** [@Cloudflare](https://x.com/Cloudflare/status/2118288470275674172), November 5, 2026, 11:25 Europe/Berlin notes that when agents operate under employee credentials, audit logs become corrupted and actions appear under borrowed human names.
- **Enterprise Solutions:** [Okta on Agent Identity / CIMD](https://www.okta.com/blog/product-innovation/okta-cimd-ai-agent-identity/) and [@okta](https://x.com/okta/status/2107909146351669528), October 7, 2026, 21:01 Europe/Berlin. Further implementations include [Auth0 for Agentic Apps](https://www.okta.com/newsroom/articles/auth0-may-2026-product-innovations/) and [Microsoft Entra Agent ID](https://learn.microsoft.com/en-us/entra/agent-id/agent-identities).

### 5. WorkOS Agent Vault Takes the Opposite Approach
In contrast to dedicated cryptographic agent principals, WorkOS Agent Vault allows human users to deposit existing session credentials for agents to log in on their behalf.

- **Documentation & Stance:** [WorkOS Agent Vault Documentation](https://workos.com/docs/agent-vault) and [WorkOS Agent Vault Launch Blog](https://workos.com/blog/agent-vault).

### 6. Accountable Agents Framework (AAF): Blueprint for Principal-Linked IDs
On November 24, 2026, the Center for AI Safety ([@CAIS](https://x.com/CAIS/status/2125230881489166444)) and co-authors from organizations including Stanford, Harvard, MIT, the OpenID Foundation, Google DeepMind, and Microsoft Research published the [Accountable Agents Framework (AAF)](https://www.accountableagents.ai/)—a protocol-agnostic blueprint for linking AI agents to responsible principals (such as a legal person) via pseudonymous, verifiable IDs. It directly addresses the gap noted above: cryptographic signatures alone often identify an operator, not who is accountable if an agent causes harm.

How the proposed architecture works:
- **Registration:** A principal registers itself and its agent with a trusted directory (comparable to a certificate authority, but for agents instead of websites).
- **Issuance:** The directory verifies the principal's identity, keeps registration records, and issues pseudonymous IDs and attestations.
- **Local verification:** Agents present IDs that websites can verify locally using the directory's public key—without contacting the directory on every request. Unlike a license plate, an agent can present a different ID per site visit so it cannot be tracked across the web by its ID alone.
- **Controlled deanonymization:** In normal transactions, the principal's identity stays hidden; if an agent causes harm, the directory can disclose attribution details under an established process.

**Status and limits:** AAF is currently a blueprint and requirements paper, not live, widely deployed infrastructure. Anyone can operate a directory only if counterparties trust it—if a major platform does not trust a directory, it can reject its IDs.

#### What site owners should do now
- [ ] **Do not wait for AAF to harden access today:** Continue using production mechanisms such as signed agent verification and dedicated policy controls while AAF remains a proposal.
- [ ] **Track directory trust models:** Monitor whether identity providers and major commerce platforms adopt shared directory governance based on AAF's five principles (Accountable, Verifiable, Minimally Disclosing, Proportionate, Interoperable).

See also: [Open-Source Identity and Agent Traffic](/docs/open-source-identity-and-agent-traffic/), [Agentic Authentication & Commerce](/docs/agentic-authentication-commerce/), and [Agent Security & Secure Development](/docs/agent-security-secure-development/).

---

## Planned In-Depth Articles (Coming Soon)

- *Web Bot Auth Explained: How to Verify Signed Agents like ChatGPT Dots* (Coming Soon)
- *Tuning Bot Management: Welcoming Paying Agents Without Dropping Shields* (Coming Soon)
- *Dedicated Agent Identities vs. Borrowed Corporate Logins* (Coming Soon)
- *The Signature Proves the Operator, Not the Customer: Understanding Delegation* (Coming Soon)
- *Step-by-Step Guide: Configuring Cloudflare Personal Agent Rules* (Coming Soon)
