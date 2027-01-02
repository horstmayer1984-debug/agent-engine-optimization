---
title: "Audyty GEO, lokalne katalogi B2B i wezwania BFSG: przegląd tygodnia (26 gru 2026 – 2 sty 2027)"
metaTitle: "Audyty GEO, katalogi B2B i BFSG (styczeń 2027)"
date: 2027-01-02
weight: 270
category: "Research"
description: "Pięć kluczowych dyskusji z X i sieci z końca grudnia 2026: audyty GEO, sceptycyzm wobec llms.txt, lokalne katalogi B2B, wezwania BFSG w DACH oraz podział znaczenia AEO."
metaDescription: "Tygodniowy raport AEO/GEO (26 gru 2026 – 2 sty 2027): zmęczenie llms.txt, spadki cytowań w ChatGPT, dane BFSG, lokalne katalogi oraz Read Layer vs Execution Layer."
summary: "Krótkie podsumowanie ostatniego tygodnia 2026 roku na X i w sieci: dlaczego audyty za 5 000 dolarów budzą krytykę, dlaczego liczy się powtarzalny pomiar, co pokazują dane BFSG oraz jak oddzielać Read Layer od Execution Layer."
keywords:
  - audyt GEO 2027
  - Agent Engine Optimization
  - llms.txt
  - wezwania BFSG DACH
  - lokalne katalogi B2B AI
  - cytowania ChatGPT Shopping
  - Read Layer vs Execution Layer
---

# Audyty GEO, lokalne katalogi B2B i wezwania BFSG: przegląd tygodnia (26 gru 2026 – 2 sty 2027)

*Ocena techniczna publicznie dostępnych źródeł z okresu od 26 grudnia 2026 do 2 stycznia 2027. Nie stanowi porady prawnej.*

Na przełomie 2026 i 2027 roku debata na X oraz w serwisach branżowych skupiła się wokół jednego wniosku: **ogólne checklisty tracą wiarygodność, a weryfikowalne dowody zyskują wartość**. Zarówno w audytach GEO, lokalnych portalach B2B, jak i badaniach dostępności w regionie DACH rynek oczekuje powtarzalnych znalezisk zamiast niejasnych ocen punktowych.

| Data | Temat | Kluczowy sygnał | Ryzyko lub szansa |
| --- | --- | --- | --- |
| 28–29 gru | Audyty GEO i `llms.txt` | Krytyka audytów za 5 000 USD; Google Search/AIO ignorują `llms.txt` | **Ryzyko:** Zielony status zależny od `/llms.txt` wygląda jak teatr checklist |
| 27–28 gru | Powtarzalność i grounding | Prompty bez marki, Presence/Accuracy/Citability, spadki po blokadach | **Szansa:** Share of Voice, weryfikacja źródeł i top cytowane domeny |
| 16–31 gru | Wezwania BFSG (DACH) | Nadal brak wyroku niemieckiego sądu; nacisk na konkretne wady | **Ryzyko:** Nazywanie wyniku procentowego «zgodnością z BFSG» jest słabe |
| 28 gru | Cytowania zewnętrzne | LinkedIn `/company/` wypada z AI Overviews; dominują katalogi niszowe | **Szansa:** Podział domen wg typu i kontrola `sameAs`/NAP |
| 30 gru | Handel agentowy i AEO | Postulat audytu z 5 promptami zakupowymi; podział znaczenia AEO | **Ryzyko:** Mieszanie Read Layer i Execution Layer obniża zaufanie |

## 1. Zmęczenie checklistami z `llms.txt` i audytami za 5 000 USD

28 grudnia [@ChadSE0](https://teapaw.org/ChadSE0) nazwał audyty „widoczności w AI” za 5 000 dolarów teatrem checklist i zalecił rezygnację z `llms.txt` oraz pogoni za PageSpeed 100. Zamiast tego wskazał dane generatywne w GSC, grounding w Bing Copilot oraz **konkretne katalogi niszowe cytowane przez modele**. 29 grudnia Seg/Resoneo potwierdził ten sceptycyzm: tylko w domenach Google znaleziono 957 plików `llms.txt`, mimo że Google Search i AI Overviews je ignorują.

- **Ryzyko dla automatycznych sprawdzarek:** Test plików odkrywania (np. `geo_discovery_files`) wygląda jak kolejna powierzchowna checklista, jeśli zielona ocena zależy od [`/llms.txt`](/pl/docs/llms-txt-vs-robots-txt/).
- **Praktyczna zmiana:** Traktować `llms.txt` jako opcjonalną higienę dla wybranych agentów, nigdy jako główny warunek widoczności.

## 2. Powtarzalny pomiar GEO wygrywa ze statycznym PDF

27 grudnia [Flinty](https://www.flinty.ai/resources/geo-audit) zaktualizował metodykę GEO wokół trzech zasad: pytań klientów bez nazwy marki, powtarzalnych pomiarów oraz wyraźnego podziału na **Presence, Accuracy i Citability**.

Na X [@spreadjam](https://xitter.gq/spreadjam) (28 grudnia) opisał spadek cytowań Amazona w ChatGPT Shopping z **61,7% do 2,6%** po blokadach crawlerów, przy czym zostały same **wzmianki bez URL produktu**. Tego samego dnia [Chris Tweten](https://www.dailyseobrief.com/social) zalecił weryfikację cen i limitów z odpowiedzi ChatGPT względem źródeł pierwotnych.

- **Szansa dla automatycznych sprawdzarek:** Monitoring oparty na promptach (Share of Voice, halucynacje od pewności >= 85 i główne cytowane domeny) odróżnia stały monitoring od jednorazowych raportów PDF.

## 3. Wezwania BFSG w DACH: datowane usterki zamiast procentów

31 grudnia [BFSG-Radar](https://bfsgradar.de/ratgeber/bfsg-abmahnung-was-tun) potwierdził, że nadal **nie ma niemieckiego wyroku sądowego** w sprawie wezwań BFSG. Znane są dwie fale (~600 € oraz 2 706,18 € z raportem K3). W próbie 60 sklepów najczęstsze wady techniczne to:

- **Błędy kontrastu:** 52%
- **Puste lub nienazwane linki:** 40%
- **Brak tekstu alternatywnego:** 28%
- **Brak deklaracji dostępności:** 21–25%

Podsumowanie roku [Casoon](https://insights.casoon.de/artikel/bfsg-abmahnungen-marktueberwachung-stand-2026/) (16 grudnia) wskazuje ok. 500 zapytań organu nadzoru (MLBF), ale **bez potwierdzonej masowej fali**.

- **Ryzyko dla automatycznych sprawdzarek:** Prezentowanie wyniku procentowego jako „bezpiecznego pod kątem BFSG” naraża na krytykę. Rynek kupuje **datowane, odtwarzalne lokalizacje błędów**, a nie ogólne oceny.

## 4. Portale zewnętrzne i lokalne katalogi dominują w cytowaniach AI

28 grudnia [Glenn Gabe](https://www.dailyseobrief.com/social) przekazał, że strony `/company/` na LinkedIn wypadły z Google AI Overviews po ostatnich aktualizacjach. Razem z obserwacją @ChadSE0 widać wyraźny schemat: AI często cytuje **portale trzecie i lokalne katalogi B2B** zamiast strony samej firmy.

- **Szansa dla automatycznych sprawdzarek:** Podział cytowanych domen według typu (**własna domena / Google / LinkedIn / lokalny katalog**) oraz porównanie `sameAs` i spójności NAP z tymi źródłami.

## 5. Handel agentowy i podział nazw wokół AEO

30 grudnia [Seijin Jung](https://www.dailyseobrief.com/social) zaproponował na 2027 rok audyt **handlu agentowego** oparty na pięciu promptach zakupowych bez marki. Pokrywa się to z podziałem pojęć: HubSpot (17 grudnia) rozumie przez AEO widoczność w silnikach odpowiedzi, natomiast [Agent Engine Optimization](/pl/docs/what-is-aeo/) skupia się na [warstwie wykonawczej](/pl/docs/execution-layer/) (API, MCP, checkout).

- **Ryzyko dla automatycznych sprawdzarek:** Sprzedaż „audytu AEO” bez rozdzielenia **Read Layer** (crawlery, SSR, schema) i **Execution Layer** (API, MCP, checkout) ściąga tę samą krytykę co checklisty za 5 000 USD. Deterministyczne testy crawlerów (`geo_crawler_access`) tworzą solidną warstwę odczytu; nie należy obiecywać MCP ani checkoutu bez realnego testu.

## Praktyczne priorytety dla zespołów audytowych

1. **Oddzielić `llms.txt` od oceny końcowej:** Traktować jako informację dodatkową, nie czynnik rankingowy.
2. **Mierzyć serie promptów bez marki:** Rozdzielać Presence, Accuracy i klikalną Citability.
3. **Dostarczać datowane dowody dostępności:** Eksportować selektory DOM, kontrast, braki alt oraz status deklaracji wraz z jasną informacją o braku porady prawnej.
4. **Segmentować cytowane domeny:** Porównywać własną domenę z Google, LinkedIn i lokalnymi katalogami, wykrywając rozbieżności `sameAs`/NAP.
5. **Uczciwie nazywać warstwy audytu:** Oddzielać audyty Read Layer ([Audyt gotowości AEO](/pl/docs/audit/)) od integracji Execution Layer.

## Częste pytania

### Czy `llms.txt` poprawia widoczność w Google AI Overviews?

Obecne obserwacje nie wskazują, aby Google Search lub AI Overviews wykorzystywały `llms.txt` jako sygnał rankingowy lub cytowania. Warto traktować ten plik jako lekki indeks pomocniczy dla wybranych agentów.

### Czy w Niemczech występuje masowa fala wezwań BFSG?

Na 31 grudnia 2026 roku nie ma wyroku niemieckiego sądu ani udokumentowanej masowej fali. Działania MLBF (~500 zapytań) i skanery koncentrują się na konkretnych usterkach: kontraście, pustych linkach, brakach alt i deklaracji dostępności.

### Jak definiować audyt AEO w 2027 roku?

Należy wyraźnie rozdzielić **Read Layer** (uprawnienia crawlerów, SSR HTML, schema i monitoring cytowań) od **Execution Layer** (typowane API, narzędzia WebMCP/MCP i agentowy checkout).

## Podsumowanie

Ostatni tydzień 2026 roku wysłał jasny sygnał: zautomatyzowane audyty budują zaufanie, gdy mierzą to, co naprawdę sprawdzają modele i organy nadzoru: **zweryfikowany dostęp crawlerów, powtarzalność cytowań bez marki, spójność z katalogami zewnętrznymi oraz datowane dowody usterek**.
