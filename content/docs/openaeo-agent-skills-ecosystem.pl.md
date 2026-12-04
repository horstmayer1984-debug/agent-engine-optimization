---
title: "OpenAEO i fala umiejętności agentowych AEO z grudnia 2026 roku"
metaTitle: "OpenAEO i fala umiejętności agentowych AEO (grudzień 2026)"
date: 2026-12-02
lastmod: 2026-12-02
weight: 216
category: "Analysis"
description: "Wyważona analiza OpenAEO od Jam, niezależnego testu Sulat na Resend, Marmalade, OpenSEO, Graphed, Suede Open GEO oraz ostrzeżenia dotyczącego punktacji eGEOagents."
metaDescription: "OpenAEO od Jam, test Sulat na Resend, Marmalade, OpenSEO, Graphed i Suede Open GEO: co faktycznie dostarcza fala umiejętności agentowych AEO z grudnia 2026 r."
summary: "Oparty na dowodach przegląd OpenAEO (wespreadjam/openaeo) oraz fali umiejętności open-source AEO i widoczności w AI z przełomu listopada i grudnia 2026 r., wraz z wynikami niezależnych testów i porównaniem kosztów."
keywords:
  - OpenAEO
  - umiejętności agentowe AEO
  - wespreadjam openaeo
  - umiejętności widoczności AI
  - Marmalade AEO
  - OpenSEO MCP
  - wynik GEO eGEOagents
  - narzędzia Agent Engine Optimization
---

# OpenAEO i fala umiejętności agentowych AEO z grudnia 2026 roku

Między 25 listopada a 2 grudnia 2026 r. na GitHub trafiła fala umiejętności open-source dla Agent Engine Optimization (AEO) i widoczności w AI, na czele z wydanym na licencji MIT projektem **OpenAEO** (`wespreadjam/openaeo`) od Jam. Zamiast zamykać testowanie promptów za płatnymi pulpitami SaaS za ponad 100 dolarów, umiejętności te działają wewnątrz agentów kodujących, takich jak Claude Code i OpenAI Codex — choć niezależne testy i wczesne zgłoszenia błędów pokazują wyraźne ograniczenia w zakresie konfiguracji wyszukiwania w sieci, cyklicznego śledzenia oraz złożonej punktacji.

## OpenAEO od Jam: możliwości i deklarowane granice

30 listopada 2026 r. Jam (`@spreadjam`) opublikował [OpenAEO na GitHub](https://github.com/wespreadjam/openaeo) na licencji MIT. Do 2 grudnia 2026 r. repozytorium osiągnęło **754 gwiazdki** i **79 forków**. Pakuje ono przepływ pracy audytu AEO zarówno jako wtyczkę Claude Code, jak i przenośny plik `SKILL.md` dla innych agentów kodujących.

W praktyce OpenAEO wykonuje ustrukturyzowane czteroczęściowe sprawdzenie:

* **Promptowanie intencji zakupowej:** Generuje i ocenia 20–30 realistycznych pytań kupujących zamiast ogólnych zapytań o nazwę marki.
* **Trójpodział widoczności:** Rozdziela surowe **wzmianki (mentions)**, **cytowania (citations)** (linkowane źródła) oraz **rekomendacje** (wyraźnie polecane wybory).
* **Weryfikacja faktów na żywej witrynie:** Porównuje twierdzenia modeli AI z działającą stroną docelowej marki, aby wykryć nieaktualne ceny, limity planów lub uszkodzone tagi kanoniczne.
* **Sprawdzenie dostępu crawlerów:** Bada, czy boty AI mogą pobierać kluczowe strony.

Jednocześnie zespoły oceniające OpenAEO powinny oddzielić weryfikowalne zachowanie repozytorium od pozycjonowania komercyjnego:

* **Skala podawana przez dostawcę:** Jam powołuje się na **29 025 odpowiedzi AI w 40 audytach** jako dane benchmarkowe dostawcy; te zagregowane liczby nie zostały niezależnie zaudytowane.
* **Dystrybucja za ścianą obserwujących (follow-wall):** Towarzysząca strona internetowa `openaeo.spreadjam.com` blokuje dostęp za ścianą obserwujących w mediach społecznościowych, mimo że samo repozytorium MIT jest publiczne na GitHub.
* **Jednorazowy audyt vs ciągłe monitorowanie:** OpenAEO to ręczna umiejętność punktowa. Ciągłe śledzenie, harmonogramowanie i historyczne linie trendów pozostają częścią płatnej platformy Jam (uruchomionej 25 listopada 2026 r. przez `@jia_seed` w cenie od **144 $/miesiąc**).

## Niezależny test Sulat na Resend (1 grudnia 2026 r.)

1 grudnia 2026 r. JP Caparas opublikował niezależny test (Sulat), uruchamiając OpenAEO wewnątrz **Codex 0.172.0** (napędzanego przez GPT-6.2 Sol) przeciwko **Resend**. Test pokazuje zarówno to, gdzie audyty oparte na umiejętnościach agentowych błyszczą, jak i to, gdzie błędy konfiguracji zniekształcają wyniki.

Początkowy przebieg w Claude został uruchomiony bez włączonej flagi wyszukiwania w sieci, co ograniczyło jego zdolność do weryfikacji odpowiedzi na żywo. Po prawidłowym skonfigurowaniu z umiejętnością przebieg Codex zakończył się w **7 minut i 47 sekund**, ocenił **49 odpowiedzi Claude** i ujawnił **trzy zweryfikowane odkrycia faktograficzne i techniczne** na publicznej obecności Resend:

1. **Limit domen w planie Free:** Odpowiedzi AI twierdziły, że w planie Free Resend przysługuje 1 domena, podczas gdy żywa strona dokumentowała **3 domeny**.
2. **Limit zapytań API:** Odpowiedzi AI podawały 5 żądań na sekundę, podczas gdy dokumentacja na żywo określała **10 req/s**.
3. **Uszkodzony tag kanoniczny historii klienta:** Strona z historią klienta zawierała tag kanoniczny wskazujący na adres URL **404**.

Test Resend potwierdza, że umiejętność open-source potrafi wykryć konkretne, możliwe do naprawienia rozbieżności w niecałe osiem minut — pod warunkiem, że bazowy agent ma faktycznie włączone wyszukiwanie w sieci na żywo.

## Fala umiejętności AEO z 25 listopada – 2 grudnia 2026 r.

OpenAEO pojawiło się obok kilku konkurencyjnych umiejętności open-source i narzędzi CLI ukierunkowanych na widoczność w AI i AEO:

* **Marmalade (`AlexjComeau/marmalade`, 29 listopada 2026 r. — 78 gwiazdek):** Skupia się na lokalnym, cyklicznym śledzeniu w **6 silnikach AI**. Polecenie `marmalade audit` działa bez klucza API; do ciągłego śledzenia promptów przez klucz Treg API 50 cotygodniowych promptów kosztuje około **4,80 $/miesiąc**, w porównaniu z progiem wejścia Jam wynoszącym **144 $/miesiąc**.
* **OpenSEO (`every-app/open-seo`, MIT — 29 488 gwiazdek):** Szerszy pakiet SEO open-source z serwerem MCP i umiejętnościami widoczności w AI. Przeprojektowany z wyraźnym naciskiem na AEO 2 grudnia 2026 r., kieruje sprawdzenia przez DataForSEO i OpenRouter w cenie **poniżej 1 centa za sprawdzenie**.
* **Graphed Marketing Skills (`graphed-inc/marketing-skills`, Cody Schneider, 30 listopada – 1 grudnia 2026 r. — 308 gwiazdek):** Łączy umiejętności `ai-seo-tool` oraz `ai-search` podpięte do DataForSEO, Google Search Console (GSC), GA4 i Cloro dla zespołów łączących klasyczną telemetrię wyszukiwania ze sprawdzeniami odpowiedzi AI.
* **Suede Open GEO 0.1.1 (`JasonColapietro/open-geo`, 27–29 listopada 2026 r. — 0 gwiazdek na 2 grudnia):** Dostarcza **23 umiejętności na licencji MIT** obejmujące przepływy pracy generative engine optimization, choć adopcja w pierwszym tygodniu pozostała w powijakach.
* **Mniejsze lokalne eksperymenty:** Programiści udostępnili również lekkie prototypy, takie jak **demo Glasser `/ai-visibility`** (40 odpowiedzi w niecałe 2 minuty za **0,195 $**) oraz lokalne repozytorium **`ai-visibility-skills`** (1 gwiazdka na 2 grudnia).

### Porównanie umiejętności AEO i widoczności AI z grudnia 2026 r.

| Narzędzie / Repozytorium | Gwiazdki (2.12.2026) | Licencja / Model | Główne skupienie | Koszt i kluczowe wymaganie | Istotne ograniczenie |
|---|---|---|---|---|---|
| **OpenAEO** (`wespreadjam/openaeo`) | 754 (79 forków) | MIT (`SKILL.md` + wtyczka Claude Code) | 20–30 pytań kupujących, podział wzmianki/cytowania/rekomendacje, fact-check na żywo, test crawlera | Darmowa umiejętność; płatna platforma Jam od 144 $/mies. | Ręczne pojedyncze przebiegi; follow-wall na `openaeo.spreadjam.com`; wymaga flagi web-search |
| **Marmalade** (`AlexjComeau/marmalade`) | 78 | Open-source CLI/skill | Lokalne śledzenie w 6 silnikach AI + `marmalade audit` bez klucza | ~4,80 $/mies. za 50 cotygodniowych promptów (klucz Treg API) | Mniejsza społeczność niż OpenAEO; śledzenie wymaga klucza Treg |
| **OpenSEO** (`every-app/open-seo`) | 29 488 | MIT (pakiet SEO + MCP + skills) | Pełne techniczne SEO + przeprojektowane 2 grudnia testy widoczności AEO | <0,01 $/sprawdzenie przez DataForSEO / OpenRouter | Szeroka powierzchnia SEO; wymaga kluczy DataForSEO/OpenRouter |
| **Graphed Marketing Skills** (`graphed-inc/marketing-skills`) | 308 | Umiejętności agentowe open-source | `ai-seo-tool` i `ai-search` zintegrowane z GSC i GA4 | Koszty API dla DataForSEO / Cloro + usługi Google | Powiązane z zewnętrznymi API SEO/analityki |
| **Suede Open GEO 0.1.1** (`JasonColapietro/open-geo`) | 0 | MIT (23 umiejętności) | Modularne umiejętności promptów GEO i gotowości treści | Darmowy lokalny pakiet umiejętności | Wczesne wydanie 0.1.1 z minimalną walidacją społeczności |

## Ostrzeżenie metodologiczne: eGEOagents PR #100 i wyniki złożone

Podczas gdy nowe umiejętności ścigają się w kwantyfikowaniu widoczności AI, **eGEOagents PR #100** (zmergowany 27 listopada 2026 r.) dostarczył ważnego ostrzeżenia przed pojedynczymi metrykami złożonymi. Opiekunowie **usunęli pojedynczy wynik `GEO score: N/100`** po odkryciu, że wyniki sztucznie *rosły*, nawet gdy błąd parsera po cichu usuwał kluczowe definicje i linki źródłowe z ocenianych stron.

Dla zespołów AEO lekcja jest prosta: syntetyczny wynik 0–100 może maskować zepsute cytowania, brakujące dane strukturalne lub usunięte definicje. Praktyczne audyty powinny raportować weryfikowalne, zdezagregowane sprawdzenia — takie jak status HTTP crawlera, integralność tagów kanonicznych, dokładność faktów względem żywej dokumentacji oraz osobne liczby wzmianek i cytowań — dokładnie tak, jak pokazał test Resend.

## Jak odpowiedzialnie korzystać z nowej fali umiejętności

* [ ] **Najpierw zweryfikuj flagi wyszukiwania w sieci i crawlera:** Zanim zaufasz audytowi umiejętności agentowej, potwierdź, że Twój agent kodujący ma faktycznie włączone wyszukiwanie w sieci na żywo, aby sprawdzał bieżące odpowiedzi zamiast przestarzałych wag treningowych.
* [ ] **Oddziel jednorazową diagnostykę od ciągłego śledzenia:** Używaj umiejętności MIT, takich jak OpenAEO, `marmalade audit` lub OpenSEO, do szybkich sprawdzeń przed wydaniem i weryfikacji faktów; łącz je z tanimi cyklicznymi uruchomieniami lub atrybucją analityczną, jeśli potrzebujesz cotygodniowych linii trendów.
* [ ] **Audytuj fakty, a nie tylko wzmianki o marce:** Porównuj to, co modele mówią o cenach, limitach zapytań i planach, z żywą dokumentacją i usuwaj blokery techniczne, takie jak tagi kanoniczne 404.
* [ ] **Odrzucaj czarnoskrzynkowe wyniki GEO 0–100:** Wymagaj surowych dowodów (dokładnych promptów, cytowanych adresów URL i wyodrębnionych faktów), aby błędy parsera nie mogły zawyżać wyniku podsumowującego.

## Powiązane przewodniki

* [Audyt gotowości AEO](/pl/docs/audit/)
* [Płatne vs cytowane w ChatGPT: reklamy, wyniki organiczne i atrybucja](/pl/docs/paid-vs-cited-in-chatgpt/)
* [KPI AEO: jak mierzyć Agent Engine Optimization](/pl/docs/aeo-kpis-measurement/)
* [Open Source dla Agent Engine Optimization (AEO)](/pl/docs/open-source/)

---

## Często zadawane pytania

### Czym jest OpenAEO i kto je stworzył?

OpenAEO to udostępniona na licencji MIT umiejętność audytu AEO (`wespreadjam/openaeo`) uruchomiona 30 listopada 2026 r. przez Jam (`@spreadjam`). Uruchamia 20–30 pytań kupujących, rozdziela wzmianki, cytowania i rekomendacje, sprawdza twierdzenia AI względem żywej strony marki oraz weryfikuje dostęp crawlerów.

### Jak OpenAEO wypadło w niezależnym teście Sulat?

W teście Sulat przeprowadzonym 1 grudnia 2026 r. przez JP Caparasa z użyciem Codex 0.172.0 (GPT-6.2 Sol) na Resend przebieg wspomagany umiejętnością zajął 7 minut i 47 sekund dla 49 odpowiedzi Claude i wykrył trzy zweryfikowane problemy: limity domen w planie Free (3 zamiast deklarowanej 1), limity zapytań API (10 req/s zamiast deklarowanych 5) oraz tag kanoniczny historii klienta wskazujący na 404.

### Jak Marmalade, OpenSEO i Graphed wypadają na tle płatnej platformy Jam?

Płatna platforma Jam zaczyna się od 144 $/miesiąc za ciągłe śledzenie, podczas gdy Marmalade (`AlexjComeau/marmalade`) szacuje koszt na ~4,80 $/miesiąc za 50 cotygodniowych promptów w 6 silnikach przez klucz Treg API (plus darmowy `marmalade audit`). OpenSEO (`every-app/open-seo`) kosztuje poniżej 1 centa za sprawdzenie przez DataForSEO/OpenRouter, a Graphed (`graphed-inc/marketing-skills`) łączy sprawdzenia wyszukiwania AI z GSC i GA4.

### Dlaczego eGEOagents PR #100 usunęło swój wynik GEO 0–100?

W PR #100 z 27 listopada 2026 r. eGEOagents usunęło pojedynczy wynik `GEO score: N/100`, ponieważ błąd parsera powodował wzrost wyników nawet wtedy, gdy kluczowe definicje i linki źródłowe były pomijane — co pokazuje, dlaczego zdezagregowane, weryfikowalne sprawdzenia są bezpieczniejsze niż wyniki złożone.

## Główne źródła

* Jam na GitHub: [wespreadjam/openaeo](https://github.com/wespreadjam/openaeo) (30 listopada 2026 r.)
* Alex Comeau na GitHub: [AlexjComeau/marmalade](https://github.com/AlexjComeau/marmalade) (29 listopada 2026 r.)
* Every na GitHub: [every-app/open-seo](https://github.com/every-app/open-seo) (przeprojektowanie AEO 2 grudnia 2026 r.)
* Graphed na GitHub: [graphed-inc/marketing-skills](https://github.com/graphed-inc/marketing-skills) (30 listopada – 1 grudnia 2026 r.)
* Jason Colapietro na GitHub: [JasonColapietro/open-geo](https://github.com/JasonColapietro/open-geo) (27–29 listopada 2026 r.)
