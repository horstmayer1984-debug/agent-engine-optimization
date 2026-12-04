---
title: "Dostęp i tożsamość agentów: rozróżnianie i weryfikacja agentów AI"
metaTitle: "Dostęp i tożsamość agentów: Web Bot Auth i RFC 9421"
description: "Jak witryny rozpoznają kryptograficznie podpisane agenty takie jak ChatGPT Dots, konfigurują ochronę przed botami i przypisują dedykowane tożsamości agentów."
metaDescription: "Jak witryny weryfikują podpisane agenty AI, konfigurują reguły botów i oceniają projekt Accountable Agents Framework (AAF) dla identyfikatorów agentów (listopad 2026)."
summary: "Analiza dostępu i tożsamości agentów: Web Bot Auth, polityki Cloudflare Personal Agents, ChatGPT Wallet oraz dedykowane poświadczenia agentów."
keywords:
  - "dostęp agentów"
  - "tożsamość agenta"
  - "Web Bot Auth"
  - "RFC 9421"
  - "Cloudflare Personal Agents"
  - "ChatGPT Dots"
date: 2026-11-22
lastmod: 2026-11-28
weight: 202
category: "Security"
---

Witryny stoją przed nowym dylematem architektonicznym: nowoczesna ochrona przed botami musi zapobiegać scrapingowi, atakom denial-of-service i zautomatyzowanym nadużyciom, lecz agresywne blokowanie całego ruchu automatycznego zablokuje płacących klientów, których zakupy realizują autonomiczne agenty osobiste.

Zabezpieczenie dostępu agentów wymaga weryfikacji kryptograficznej, granularnych polityk brzegowych oraz ustanowienia dedykowanych tożsamości agentów zamiast ponownego wykorzystywania kruchych loginów pracowników.

> **Status badań:** 22 listopada 2026 r. Wszystkie metryki, znaczniki czasu wpisów (Europe/Berlin) oraz oświadczenia dostawców reprezentują zweryfikowane dane badawcze.

---

## Bieżące wydarzenia w branży (28 listopada 2026 r.)

### 1. ChatGPT Wallet wymusza na sprzedawcach dopuszczanie podpisanych agentów
OpenAI wyraźnie nakazuje, aby zapory sieciowe witryn nie blokowały osobistych agentów przeglądarkowych działających w imieniu użytkowników. Dokumentacja OpenAI instruuje administratorów w zakresie konfiguracji Cloudflare: w sekcji **Personal Agents** należy ustawić pozycję **„dots, OpenAI”** na **Allow (do not block)**. Alternatywnie sprzedawcy mogą wdrożyć własną regułę WAF celującą w Bot Detection ID `129220581` (ChatGPT Operator).

- **Ogłoszenie społecznościowe:** [@ChatGPT](https://x.com/ChatGPT/status/2121283151729496235), 13 listopada 2026 r., 17:44 Europe/Berlin (~1 mln wyświetleń na dzień 22 listopada 2026 r.).
- **Główne źródła:** [OpenAI, Introducing ChatGPT Wallet](https://openai.com/index/introducing-chatgpt-wallet/), [OpenAI, Introducing Dots](https://openai.com/index/introducing-dots/) oraz [OpenAI, Help ensure cloud browser access to your site](https://developers.openai.com/commerce/agent-access).
- **Protokół kryptograficzny:** Wdrożenie opiera się na Web Bot Auth oraz [RFC 9421](https://www.rfc-editor.org/rfc/rfc9421) HTTP Message Signatures z nagłówkami `Signature`, `Signature-Input` i `Signature-Agent` (`"https://chatgpt.com"`), rozwiązując klucze publiczne przez `https://chatgpt.com/.well-known/http-message-signatures-directory`.

### 2. Granularna kontrola polityk dla agentów osobistych w Cloudflare
Od 4 listopada 2026 r. administratorzy witryn mogą kontrolować obsługiwane agenty osobiste indywidualnie za pomocą granularnych akcji (**Allow**, **Block** lub **Block on pages with ads**). Domyślnie agenty osobiste dziedziczą nadrzędną politykę witryny dotyczącą agentów AI.

- **Lista zmian:** [Granular access controls for the top Personal Agents, 4 listopada 2026](https://developers.cloudflare.com/changelog/post/2026-11-04-personal-agent-policies/)
- **Blog techniczny:** [See the agents, set the terms, 4 listopada 2026](https://blog.cloudflare.com/personal-agents-visibility-control/)
- **Dokumentacja:** [AI Crawler and Agent access policies](https://developers.cloudflare.com/bots/additional-configurations/block-ai-bots/) oraz [Web Bot Auth at Cloudflare](https://developers.cloudflare.com/bots/reference/bot-verification/web-bot-auth/).

### 3. Podpisy potwierdzają operatora, a nie klienta
Walidacja kryptograficzna w ramach Web Bot Auth potwierdza, że żądanie HTTP pochodzi od operatora infrastruktury (takiego jak OpenAI), ale nie uwierzytelnia konkretnego użytkownika końcowego stojącego za żądaniem ani nie dowodzi, czy konkretna akcja została autoryzowana. Aby zamknąć tę lukę, Cloudflare wprowadziło inicjatywę „Trusted Agent Delegation”.

- **Analiza techniczna:** [Agents aren't humans (but they kinda are), 5 listopada 2026](https://blog.cloudflare.com/trusted-agent-delegation/)
- **Wpis referencyjny:** [@Cloudflare](https://x.com/Cloudflare/status/2118392403874701407), 5 listopada 2026 r., 18:18 Europe/Berlin
- **Ścieżka standaryzacji:** Szkic IETF [draft-ietf-webbotauth-httpsig-protocol](https://datatracker.ietf.org/doc/draft-ietf-webbotauth-httpsig-protocol/) oraz [RFC 9421](https://www.rfc-editor.org/rfc/rfc9421).

### 4. Dedykowane tożsamości agentów vs pożyczone poświadczenia korporacyjne
Dostawcy rozwiązań Identity and Access Management (IAM) coraz częściej traktują autonomiczne agenty jako odrębne podmioty tożsamości, a nie konta usługowe czy pożyczone loginy ludzkie.

- **Ryzyko współdzielonych loginów:** [@Cloudflare](https://x.com/Cloudflare/status/2118288470275674172), 5 listopada 2026 r., 11:25 Europe/Berlin zwraca uwagę, że gdy agenty działają na poświadczeniach pracowników, logi audytu ulegają zniekształceniu, a akcje pojawiają się pod pożyczonymi nazwiskami ludzi.
- **Rozwiązania dla przedsiębiorstw:** [Okta on Agent Identity / CIMD](https://www.okta.com/blog/product-innovation/okta-cimd-ai-agent-identity/) oraz [@okta](https://x.com/okta/status/2107909146351669528), 7 października 2026 r., 21:01 Europe/Berlin. Dalsze wdrożenia obejmują [Auth0 for Agentic Apps](https://www.okta.com/newsroom/articles/auth0-may-2026-product-innovations/) oraz [Microsoft Entra Agent ID](https://learn.microsoft.com/en-us/entra/agent-id/agent-identities).

### 5. WorkOS Agent Vault wybiera przeciwne podejście
W przeciwieństwie do dedykowanych kryptograficznych podmiotów agentowych, WorkOS Agent Vault pozwala użytkownikom ludzkim deponować istniejące poświadczenia sesji, aby agenty mogły logować się w ich imieniu.

- **Dokumentacja i stanowisko:** [WorkOS Agent Vault Documentation](https://workos.com/docs/agent-vault) oraz [WorkOS Agent Vault Launch Blog](https://workos.com/blog/agent-vault).

### 6. Accountable Agents Framework (AAF): projekt identyfikatorów powiązanych z mocodawcą
24 listopada 2026 r. Center for AI Safety ([@CAIS](https://x.com/CAIS/status/2125230881489166444)) oraz współautorzy z organizacji takich jak Stanford, Harvard, MIT, OpenID Foundation, Google DeepMind i Microsoft Research opublikowali [Accountable Agents Framework (AAF)](https://www.accountableagents.ai/) — niezależny od protokołu projekt łączenia agentów AI z odpowiedzialnymi mocodawcami (np. osobą prawną) poprzez pseudonimowe, weryfikowalne identyfikatory. Bezpośrednio odpowiada on na opisaną wyżej lukę: same podpisy kryptograficzne często identyfikują operatora, a nie to, kto ponosi odpowiedzialność, jeśli agent wyrządzi szkodę.

Jak działa proponowana architektura:
- **Rejestracja:** Mocodawca rejestruje siebie i swojego agenta w zaufanym katalogu (porównywalnym do urzędu certyfikacji, lecz dla agentów zamiast stron internetowych).
- **Wydanie:** Katalog weryfikuje tożsamość mocodawcy, przechowuje zapisy rejestracyjne i wydaje pseudonimowe identyfikatory oraz poświadczenia.
- **Weryfikacja lokalna:** Agenty przedstawiają identyfikatory, które witryny mogą weryfikować lokalnie za pomocą klucza publicznego katalogu — bez kontaktowania się z katalogiem przy każdym żądaniu. W przeciwieństwie do tablicy rejestracyjnej agent może przedstawiać inny identyfikator przy każdej wizycie na stronie, dzięki czemu nie można go śledzić w sieci po samym ID.
- **Kontrolowana deanonimizacja:** W normalnych transakcjach tożsamość mocodawcy pozostaje ukryta; jeśli agent wyrządzi szkodę, katalog może ujawnić szczegóły atrybucji w ramach ustalonej procedury.

**Status i ograniczenia:** AAF jest obecnie projektem koncepcyjnym i dokumentem wymagań, a nie działającą, szeroko wdrożoną infrastrukturą. Każdy może prowadzić katalog tylko wtedy, gdy kontrahenci mu ufają — jeśli duża platforma nie ufa katalogowi, może odrzucić jego identyfikatory.

#### Co właściciele witryn powinni zrobić teraz
- [ ] **Nie czekaj z AAF na wzmocnienie dostępu już dziś:** Nadal korzystaj z mechanizmów produkcyjnych, takich jak weryfikacja podpisanych agentów i dedykowane kontrole polityk, dopóki AAF pozostaje propozycją.
- [ ] **Śledź modele zaufania katalogów:** Monitoruj, czy dostawcy tożsamości i główne platformy handlowe przyjmują wspólne zarządzanie katalogami oparte na pięciu zasadach AAF (Accountable, Verifiable, Minimally Disclosing, Proportionate, Interoperable).

Zobacz też: [Tożsamość open-source i ruch agentów](/pl/docs/open-source-identity-and-agent-traffic/), [Uwierzytelnianie agentowe i handel](/pl/docs/agentic-authentication-commerce/) oraz [Bezpieczeństwo agentów i bezpieczny rozwój](/pl/docs/agent-security-secure-development/).

---

## Planowane artykuły pogłębione (wkrótce)

- *Web Bot Auth wyjaśnione: jak weryfikować podpisane agenty takie jak ChatGPT Dots* (wkrótce)
- *Dostrajanie zarządzania botami: przyjmowanie płacących agentów bez opuszczania tarcz* (wkrótce)
- *Dedykowane tożsamości agentów vs pożyczone loginy korporacyjne* (wkrótce)
- *Podpis potwierdza operatora, nie klienta: zrozumienie delegacji* (wkrótce)
- *Przewodnik krok po kroku: konfiguracja reguł Cloudflare Personal Agents* (wkrótce)
