#!/usr/bin/env python3
"""Rebuild localized llms.txt files from the English catalog and translated titles.

English static/llms.txt stays the catalog. This script rewrites link text and
URLs for de, es, pt, ja, ru, zh, and pl, and appends any English article that
the catalog does not list yet.
"""

from __future__ import annotations

import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
DOCS = ROOT / "content" / "docs"
BASE = "https://agent-engine-optimization.com"
LANGS = ("de", "es", "pt", "ja", "ru", "zh", "pl")
FM_RE = re.compile(r"\A---\r?\n(.*?)\r?\n---", re.S)
LINK_RE = re.compile(r"\[([^\]]+)\]\((https://agent-engine-optimization\.com/([^)\s]+))\)")

HEADINGS = {
    "de": {
        "Core definition": "Kerndefinition",
        "Primary concepts": "Grundbegriffe",
        "Start here": "Einstieg",
        "Spanish language version": "Weitere Sprachen",
        "AEO SEO query cluster": "AEO-SEO-Themencluster",
        "June 2026 AI search and agent web updates": "KI-Suche und Agenten-Web, Juni 2026",
        "July 2026 AEO, AI crawler, and agent framework updates": "AEO, KI-Crawler und Agenten-Frameworks, Juli 2026",
        "GitHub and Hugging Face agent infrastructure trends": "Agenten-Infrastruktur auf GitHub und Hugging Face",
        "Agent payment protocols": "Zahlungsprotokolle für Agenten",
        "Daily research additions": "Laufende Recherche",
        "May 2026 protocol, search, and agent infrastructure updates": "Protokolle, Suche und Agenten-Infrastruktur, Mai 2026",
        "May 23, 2026 AI search, crawler trust, MCP, and coding-agent guides": "KI-Suche, Crawler-Vertrauen, MCP und Coding-Agenten, 23. Mai 2026",
        "Search, discovery, and commerce implementation guides": "Leitfäden zu Suche, Auffindbarkeit und Handel",
        "Industry, country, and audience guides": "Branchen, Länder und Zielgruppen",
        "Tools": "Werkzeuge",
        "Services": "Leistungen",
        "Machine-readable resources": "Maschinenlesbare Quellen",
        "Agent security": "Sicherheit für Agenten",
        "Open source for agent engine optimization": "Open Source für Agent Engine Optimization",
        "Last updated": "Zuletzt aktualisiert",
        "Contact and legal notice": "Kontakt und Impressum",
    },
    "es": {
        "Core definition": "Definición",
        "Primary concepts": "Conceptos principales",
        "Start here": "Empieza aquí",
        "Spanish language version": "Otros idiomas",
        "AEO SEO query cluster": "Grupo de consultas AEO y SEO",
        "Tools": "Herramientas",
        "Services": "Servicios",
        "Machine-readable resources": "Recursos legibles por máquinas",
        "Agent security": "Seguridad para agentes",
        "Open source for agent engine optimization": "Código abierto para Agent Engine Optimization",
        "Last updated": "Última actualización",
        "Contact and legal notice": "Contacto y aviso legal",
    },
    "pt": {
        "Core definition": "Definição",
        "Primary concepts": "Conceitos principais",
        "Start here": "Comece aqui",
        "Spanish language version": "Outros idiomas",
        "Tools": "Ferramentas",
        "Services": "Serviços",
        "Machine-readable resources": "Recursos legíveis por máquinas",
        "Agent security": "Segurança para agentes",
        "Open source for agent engine optimization": "Código aberto para Agent Engine Optimization",
        "Last updated": "Última atualização",
        "Contact and legal notice": "Contacto e informação legal",
    },
    "ja": {
        "Core definition": "定義",
        "Primary concepts": "主要な概念",
        "Start here": "はじめに",
        "Spanish language version": "他の言語",
        "Tools": "ツール",
        "Services": "サービス",
        "Machine-readable resources": "機械可読リソース",
        "Agent security": "エージェントセキュリティ",
        "Last updated": "最終更新",
        "Contact and legal notice": "連絡と法的表記",
    },
    "ru": {
        "Core definition": "Определение",
        "Primary concepts": "Основные понятия",
        "Start here": "С чего начать",
        "Spanish language version": "Другие языки",
        "Tools": "Инструменты",
        "Services": "Услуги",
        "Machine-readable resources": "Машиночитаемые ресурсы",
        "Agent security": "Безопасность агентов",
        "Last updated": "Обновлено",
        "Contact and legal notice": "Контакт и правовая информация",
    },
    "zh": {
        "Core definition": "定义",
        "Primary concepts": "核心概念",
        "Start here": "从这里开始",
        "Spanish language version": "其他语言",
        "Tools": "工具",
        "Services": "服务",
        "Machine-readable resources": "机器可读资源",
        "Agent security": "智能体安全",
        "Last updated": "最近更新",
        "Contact and legal notice": "联系与法律声明",
    },
    "pl": {
        "Core definition": "Definicja",
        "Primary concepts": "Główne pojęcia",
        "Start here": "Zacznij tutaj",
        "Spanish language version": "Inne języki",
        "Tools": "Narzędzia",
        "Services": "Usługi",
        "Machine-readable resources": "Zasoby czytelne dla maszyn",
        "Agent security": "Bezpieczeństwo agentów",
        "Last updated": "Ostatnia aktualizacja",
        "Contact and legal notice": "Kontakt i informacja prawna",
    },
}

INTRO = {
    "de": """# Agent Engine Optimization

> Forschungszentrum und Strategieberatung. Websites, APIs und digitale Infrastruktur sollen für autonome KI-Agenten lesbar, vertrauenswürdig und nutzbar sein. Betrieben von Peter Lietz.

## Kerndefinition

Agent Engine Optimization (AEO) bereitet Websites, APIs, Daten und digitale Dienste so auf, dass autonome KI-Agenten sie finden, ihre Fähigkeiten verstehen und Handlungen darüber ausführen können.

## Grundbegriffe

- Leseschicht: Inhalte für Entdeckung, Zusammenfassung und Zitate durch KI
- Ausführungsschicht: Infrastruktur für Handlungen autonomer Agenten
- Zentrale Protokolle: MCP, A2A, UCP, x402, ACP, AP2
- Ergebnisse: Auffindbarkeit, Lesbarkeit, Vertrauen, Handlungsfähigkeit, Prüfung
""",
    "es": """# Agent Engine Optimization

> Centro de investigación y práctica de estrategia para que los agentes de IA autónomos puedan leer sitios, API e infraestructura y actuar a través de ellos. Lo dirige Peter Lietz.

## Definición

Agent Engine Optimization (AEO) prepara sitios web, API, datos y servicios digitales para que los agentes de IA autónomos los descubran, entiendan sus capacidades y ejecuten acciones.

## Conceptos principales

- Capa de lectura: contenido para el descubrimiento, el resumen y la cita
- Capa de ejecución: infraestructura para las acciones del agente
- Protocolos: MCP, A2A, UCP, x402, ACP, AP2
- Resultados: descubrimiento, lectura, confianza, acción y verificación
""",
    "pt": """# Agent Engine Optimization

> Centro de pesquisa e prática de estratégia para que agentes de IA autónomos leiam sites, APIs e infraestrutura e ajam através deles. Responsável: Peter Lietz.

## Definição

Agent Engine Optimization (AEO) prepara sites, APIs, dados e serviços digitais para que agentes de IA autónomos os descubram, entendam as suas capacidades e executem ações.

## Conceitos principais

- Camada de leitura: conteúdo para descoberta, resumo e citação
- Camada de execução: infraestrutura para ações do agente
- Protocolos: MCP, A2A, UCP, x402, ACP, AP2
- Resultados: descoberta, leitura, confiança, ação e verificação
""",
    "ja": """# Agent Engine Optimization

> 自律型AIエージェントがウェブサイト、API、デジタル基盤を読み、信頼し、操作できるようにする調査と戦略の拠点。運営は Peter Lietz。

## 定義

Agent Engine Optimization (AEO) は、自律型AIエージェントがウェブサイト、API、データ、デジタルサービスを発見し、能力を理解し、操作を実行できるように整える取り組みです。

## 主要な概念

- 読み取り層: 発見、要約、引用のためのコンテンツ
- 実行層: 自律エージェントの操作のための基盤
- 主なプロトコル: MCP、A2A、UCP、x402、ACP、AP2
- 成果: 発見性、可読性、信頼、実行可能性、検証
""",
    "ru": """# Agent Engine Optimization

> Исследовательский центр и стратегическая практика: сайты, API и инфраструктура, которые автономные ИИ-агенты могут читать и использовать. Ведёт Питер Литц.

## Определение

Agent Engine Optimization (AEO) готовит сайты, API, данные и цифровые сервисы так, чтобы автономные ИИ-агенты находили их, понимали возможности и выполняли действия.

## Основные понятия

- Слой чтения: контент для обнаружения, пересказа и цитирования
- Слой исполнения: инфраструктура для действий агента
- Протоколы: MCP, A2A, UCP, x402, ACP, AP2
- Результаты: обнаружение, читаемость, доверие, исполнимость, проверка
""",
    "zh": """# Agent Engine Optimization

> 研究与策略实践：让自主 AI 智能体能够阅读网站、API 和数字基础设施并据此操作。由 Peter Lietz 运营。

## 定义

Agent Engine Optimization (AEO) 让网站、API、数据和服务能被自主 AI 智能体发现、理解并用于执行动作。

## 核心概念

- 阅读层：用于发现、摘要和引用的内容
- 执行层：用于智能体动作的基础设施
- 主要协议：MCP、A2A、UCP、x402、ACP、AP2
- 结果：可发现、可读、可信、可执行、可验证
""",
    "pl": """# Agent Engine Optimization

> Ośrodek badawczy i praktyka strategii: strony, API i infrastruktura, które autonomiczni agenci AI mogą czytać i używać. Prowadzi Peter Lietz.

## Definicja

Agent Engine Optimization (AEO) przygotowuje strony, API, dane i usługi tak, aby autonomiczni agenci AI mogli je znaleźć, zrozumieć ich możliwości i wykonać działania.

## Główne pojęcia

- Warstwa odczytu: treści do odkrywania, streszczeń i cytowań
- Warstwa wykonania: infrastruktura dla działań agenta
- Protokoły: MCP, A2A, UCP, x402, ACP, AP2
- Wyniki: wykrywalność, czytelność, zaufanie, wykonalność, weryfikacja
""",
}

OTHER = {
    "de": "Kataloge in anderen Sprachen:",
    "es": "Catálogos en otros idiomas:",
    "pt": "Catálogos noutros idiomas:",
    "ja": "他言語のカタログ:",
    "ru": "Каталоги на других языках:",
    "zh": "其他语言的目录：",
    "pl": "Katalogi w innych językach:",
}

SERVICES = {
    "de": """## Leistungen

- AEO-Readiness-Audit
- Architektur für maschinenlesbare Inhalte
- Strukturierte Daten und Schema
- Roadmap für die Ausführungsschicht
- [Audit anfragen]({base}/{lang}/docs/contact/)
- [Impressum]({base}/{lang}/docs/impressum/)
""",
    "es": """## Servicios

- Auditoría de preparación AEO
- Arquitectura de contenido legible por agentes
- Datos estructurados y schema
- Hoja de ruta de la capa de ejecución
- [Solicitar una auditoría]({base}/{lang}/docs/contact/)
- [Aviso legal]({base}/{lang}/docs/impressum/)
""",
    "pt": """## Serviços

- Auditoria de preparação AEO
- Arquitetura de conteúdo legível por agentes
- Dados estruturados e schema
- Roteiro da camada de execução
- [Pedir uma auditoria]({base}/{lang}/docs/contact/)
- [Informação legal]({base}/{lang}/docs/impressum/)
""",
    "ja": """## サービス

- AEO準備監査
- エージェントが読めるコンテンツ設計
- 構造化データとスキーマ
- 実行層のロードマップ
- [監査を依頼]({base}/{lang}/docs/contact/)
- [法的表記]({base}/{lang}/docs/impressum/)
""",
    "ru": """## Услуги

- Аудит готовности AEO
- Архитектура машиночитаемого контента
- Структурные данные и schema
- Дорожная карта слоя исполнения
- [Запросить аудит]({base}/{lang}/docs/contact/)
- [Правовая информация]({base}/{lang}/docs/impressum/)
""",
    "zh": """## 服务

- AEO 就绪审计
- 可供智能体阅读的内容架构
- 结构化数据与 schema
- 执行层路线图
- [申请审计]({base}/{lang}/docs/contact/)
- [法律声明]({base}/{lang}/docs/impressum/)
""",
    "pl": """## Usługi

- Audyt gotowości AEO
- Architektura treści czytelnych dla agentów
- Dane strukturalne i schema
- Mapa warstwy wykonania
- [Zamów audyt]({base}/{lang}/docs/contact/)
- [Informacja prawna]({base}/{lang}/docs/impressum/)
""",
}


def titles() -> dict[str, dict[str, str]]:
    found: dict[str, dict[str, str]] = {}
    for path in DOCS.glob("*.md"):
        match = re.match(r"(.+)\.(es|pt|de|ja|ru|zh|pl)\.md$", path.name)
        if match:
            slug, lang = match.group(1), match.group(2)
        else:
            slug, lang = path.stem, "en"
        front = FM_RE.match(path.read_text(encoding="utf-8"))
        if not front:
            continue
        title_match = re.search(r'(?m)^title:\s*"?(.*?)"?\s*$', front.group(1))
        if not title_match:
            continue
        found.setdefault(slug, {})[lang] = title_match.group(1).strip().strip('"')
    return found


def slug_from_target(target: str) -> str | None:
    target = target.split("?", 1)[0].strip("/")
    parts = target.split("/")
    if len(parts) >= 2 and parts[0] == "docs":
        return parts[1]
    if len(parts) >= 3 and parts[1] == "docs":
        return parts[2]
    return None


def ensure_english_catalog(text: str, known: dict[str, dict[str, str]]) -> str:
    listed = set()
    for match in LINK_RE.finditer(text):
        slug = slug_from_target(match.group(3))
        if slug:
            listed.add(slug)
    missing = [slug for slug in sorted(known) if slug != "_index" and slug not in listed]
    if not missing and "/docs/contact/" in text and "/docs/impressum/" in text:
        return text
    block = ["", "## Contact and legal notice", ""]
    for slug in missing:
        title = known[slug]["en"]
        block.append(f"- [{title}]({BASE}/docs/{slug}/)")
    if "llms-full.txt" not in text:
        block.extend([
            "",
            f"- Full catalog: {BASE}/llms-full.txt",
            f"- Agent manifest: {BASE}/.well-known/agent-manifest.json",
        ])
    if not text.endswith("\n"):
        text += "\n"
    return text + "\n".join(block) + "\n"


def localize(text: str, lang: str, known: dict[str, dict[str, str]]) -> str:
    headings = HEADINGS[lang]

    def link_sub(match: re.Match[str]) -> str:
        target = match.group(3)
        slug = slug_from_target(target)
        if slug is None:
            if target.startswith("tools/"):
                label = {
                    "de": "Kostenloser AEO-Bereitschaftstest",
                    "es": "Comprobador gratuito de preparación AEO",
                    "pt": "Teste gratuito de preparação AEO",
                    "ja": "無料のAEO準備チェッカー",
                    "ru": "Бесплатная проверка готовности AEO",
                    "zh": "免费的 AEO 就绪检测",
                    "pl": "Bezpłatny test gotowości AEO",
                }[lang]
                return f"[{label}]({BASE}/{lang}/tools/aeo-readiness-checker.html)"
            return match.group(0)
        title = known.get(slug, {}).get(lang) or match.group(1)
        return f"[{title}]({BASE}/{lang}/docs/{slug}/)"

    # Drop the English intro through "Start here" block; localized intro replaces it.
    start = text.find("## Start here")
    if start == -1:
        body = text
    else:
        body = text[start:]
    body = LINK_RE.sub(link_sub, body)
    lines = []
    skipping_spanish = False
    for line in body.splitlines():
        if line.startswith("## "):
            heading = line[3:].strip()
            if heading == "Spanish language version":
                skipping_spanish = True
                lines.append("## " + headings.get(heading, heading))
                lines.append("")
                lines.append(OTHER[lang])
                for other in ("en",) + LANGS:
                    if other == lang:
                        continue
                    prefix = "" if other == "en" else f"/{other}"
                    lines.append(f"- {BASE}{prefix}/llms.txt")
                lines.append("")
                continue
            skipping_spanish = False
            lines.append("## " + headings.get(heading, heading))
            continue
        if skipping_spanish:
            continue
        if line.startswith("## Services") or line == "## " + headings.get("Services", "Services"):
            lines.append(line)
            continue
        lines.append(line)
    rendered = INTRO[lang].rstrip() + "\n\n" + "\n".join(lines).strip() + "\n"
    services = SERVICES[lang].format(base=BASE, lang=lang).strip()
    rendered = re.sub(r"## (Leistungen|Servicios|Serviços|サービス|Услуги|服务|Usługi)\n(?:.*\n)*?(?=\n## )", services + "\n\n", rendered, count=1)
    tool = f"{BASE}/{lang}/tools/aeo-readiness-checker.html"
    resources = {
        "de": f"## Maschinenlesbare Quellen\n\n- Sitemap: {BASE}/sitemap.xml\n- Katalog: {BASE}/{lang}/llms.txt\n- Vollständiger Katalog: {BASE}/{lang}/llms-full.txt\n- Bereitschaftstest: {tool}\n- Agent-Manifest: {BASE}/.well-known/agent-manifest.json\n- Strukturierte Daten: JSON-LD auf den zentralen Seiten\n",
        "es": f"## Recursos legibles por máquinas\n\n- Sitemap: {BASE}/sitemap.xml\n- Catálogo: {BASE}/{lang}/llms.txt\n- Catálogo completo: {BASE}/{lang}/llms-full.txt\n- Comprobador: {tool}\n- Manifiesto: {BASE}/.well-known/agent-manifest.json\n",
        "pt": f"## Recursos legíveis por máquinas\n\n- Sitemap: {BASE}/sitemap.xml\n- Catálogo: {BASE}/{lang}/llms.txt\n- Catálogo completo: {BASE}/{lang}/llms-full.txt\n- Teste: {tool}\n- Manifesto: {BASE}/.well-known/agent-manifest.json\n",
        "ja": f"## 機械可読リソース\n\n- Sitemap: {BASE}/sitemap.xml\n- カタログ: {BASE}/{lang}/llms.txt\n- 完全版: {BASE}/{lang}/llms-full.txt\n- チェッカー: {tool}\n- マニフェスト: {BASE}/.well-known/agent-manifest.json\n",
        "ru": f"## Машиночитаемые ресурсы\n\n- Sitemap: {BASE}/sitemap.xml\n- Каталог: {BASE}/{lang}/llms.txt\n- Полный каталог: {BASE}/{lang}/llms-full.txt\n- Проверка: {tool}\n- Манифест: {BASE}/.well-known/agent-manifest.json\n",
        "zh": f"## 机器可读资源\n\n- Sitemap: {BASE}/sitemap.xml\n- 目录: {BASE}/{lang}/llms.txt\n- 完整目录: {BASE}/{lang}/llms-full.txt\n- 检测: {tool}\n- 清单: {BASE}/.well-known/agent-manifest.json\n",
        "pl": f"## Zasoby czytelne dla maszyn\n\n- Sitemap: {BASE}/sitemap.xml\n- Katalog: {BASE}/{lang}/llms.txt\n- Pełny katalog: {BASE}/{lang}/llms-full.txt\n- Test: {tool}\n- Manifest: {BASE}/.well-known/agent-manifest.json\n",
    }[lang]
    rendered = re.sub(r"## .+\n\n- Sitemap:.*\n(?:- .+\n)*", resources, rendered, count=1)
    return rendered


def main() -> None:
    known = titles()
    english_path = ROOT / "static" / "llms.txt"
    english = ensure_english_catalog(english_path.read_text(encoding="utf-8"), known)
    english_path.write_text(english, encoding="utf-8")
    for lang in LANGS:
        target = ROOT / "static" / lang / "llms.txt"
        target.write_text(localize(english, lang, known), encoding="utf-8")
        print(lang, target.stat().st_size)


if __name__ == "__main__":
    main()
