window.CHECKER_I18N = {
  de: {
    categories: {"Discovery":"Auffindbarkeit","Read Layer":"Leseschicht","Execution Layer":"Ausführungsschicht","Trust Layer":"Vertrauensschicht"},
    answers: {yes:"Ja", partial:"Teilweise", no:"Nein"},
    grades: {"A+":"Agentenfähig","A":"Solide Grundlage","B":"Guter Fortschritt","C":"Nacharbeit nötig","D":"Frühe Phase","F":"Nicht agentenfähig"},
    labels: {
      llms_txt:"llms.txt", agent_card:"agent-card.json", robots_ai:"KI-Crawler in robots.txt erlaubt",
      schema_org:"Strukturierte Daten nach Schema.org", answer_first:"Antwort zuerst", faq_schema:"FAQ mit FAQPage-Schema",
      api_endpoints:"Dokumentierte API-Endpunkte", action_schema:"Action-Schema", realtime_data:"Echtzeitdaten",
      mcp_server:"MCP-Server oder Protokoll", idempotent:"Idempotente Transaktionen", policies_structured:"Maschinenlesbare Richtlinien",
      error_responses:"Strukturierte Fehler", feedback_endpoint:"Feedback-Endpunkt für Agenten"
    },
    descriptions: {
      llms_txt:"Maschinenlesbare Zusammenfassung der Website für KI-Agenten",
      agent_card:"Fähigkeitsbeschreibung für die Zusammenarbeit von Agenten",
      robots_ai:"GPTBot, ClaudeBot und PerplexityBot sind nicht blockiert",
      schema_org:"JSON-LD für Produkte, Leistungen oder Artikel",
      answer_first:"Direkte Antwort in den ersten 60 Wörtern wichtiger Seiten",
      faq_schema:"Strukturierte Fragen und Antworten, die Agenten direkt entnehmen können",
      api_endpoints:"Aufrufbare Aktionen wie Buchung, Preis oder Verfügbarkeit",
      action_schema:"PotentialAction, BuyAction oder ReserveAction im JSON-LD",
      realtime_data:"Aktuelle Preise, Bestände oder Verfügbarkeit über eine API",
      mcp_server:"Model Context Protocol für die dynamische Werkzeugfindung",
      idempotent:"Sichere Wiederholung, wenn ein Agent eine Aktion erneut sendet",
      policies_structured:"Rückgabe, Storno und Versand als strukturierte Daten",
      error_responses:"JSON-Fehler mit konkretem Grund",
      feedback_endpoint:"Öffentlicher Endpunkt, über den Agenten Datenfehler melden"
    },
    ui: {
      lede:"Prüfen Sie, ob Ihre Website für autonome KI-Agenten lesbar, nutzbar und vertrauenswürdig ist. Antworten Sie ehrlich: Der Wert zeigt, wie ein Agent Ihre Infrastruktur sehen würde.",
      url:"Website-URL (optional)", score:"AEO-Bereitschaftswert", missing:"Größte Lücken",
      adviceHigh:"Die Grundlage ist stark. Als Nächstes vertiefen Sie Ausführungsschicht und Vertrauensschicht.",
      adviceMid:"Die Leseschicht entwickelt sich, die Ausführungsschicht noch nicht. Agenten finden Sie, können aber schlecht handeln.",
      adviceLow:"Sie stehen am Anfang. Beginnen Sie mit llms.txt und Schema (Leseschicht) und bauen Sie dann API-Endpunkte (Ausführungsschicht).",
      guide:"Umsetzungsleitfaden", audit:"Audit anfragen", reset:"Zurücksetzen",
      prompt:"Beantworten Sie mindestens 5 Punkte, um den Wert zu sehen",
      guideHref:"/de/docs/implement-aeo/", auditHref:"/de/docs/contact/"
    }
  },
  es: {
    categories: {"Discovery":"Descubrimiento","Read Layer":"Capa de lectura","Execution Layer":"Capa de ejecución","Trust Layer":"Capa de confianza"},
    answers: {yes:"Sí", partial:"Parcial", no:"No"},
    grades: {"A+":"Listo para agentes","A":"Base sólida","B":"Buen avance","C":"Hay que trabajar","D":"Fase inicial","F":"No está listo"},
    labels: {
      llms_txt:"llms.txt", agent_card:"agent-card.json", robots_ai:"Rastreadores de IA permitidos",
      schema_org:"Datos estructurados Schema.org", answer_first:"Respuesta al principio", faq_schema:"FAQ con esquema FAQPage",
      api_endpoints:"Endpoints de API documentados", action_schema:"Esquema de acciones", realtime_data:"Datos en tiempo real",
      mcp_server:"Servidor o protocolo MCP", idempotent:"Transacciones idempotentes", policies_structured:"Políticas legibles por máquina",
      error_responses:"Errores estructurados", feedback_endpoint:"Endpoint de feedback"
    },
    descriptions: {
      llms_txt:"Resumen del sitio legible por máquinas para agentes de IA",
      agent_card:"Manifiesto de capacidades para la colaboración entre agentes",
      robots_ai:"GPTBot, ClaudeBot y PerplexityBot no están bloqueados",
      schema_org:"JSON-LD para productos, servicios o artículos",
      answer_first:"Respuesta directa en las primeras 60 palabras de las páginas clave",
      faq_schema:"Preguntas y respuestas que un agente puede extraer",
      api_endpoints:"Acciones invocables: reserva, precio, disponibilidad",
      action_schema:"PotentialAction, BuyAction o ReserveAction en JSON-LD",
      realtime_data:"Precio, inventario o disponibilidad en vivo por API",
      mcp_server:"Model Context Protocol para descubrir herramientas",
      idempotent:"Reintento seguro si el agente repite una acción",
      policies_structured:"Devolución, cancelación y envío como datos estructurados",
      error_responses:"Errores JSON con el motivo concreto",
      feedback_endpoint:"Endpoint público para que los agentes informen de datos incorrectos"
    },
    ui: {
      lede:"Evalúa si tu sitio es legible, accionable y fiable para agentes de IA autónomos. Responde con honestidad: la puntuación es la que vería un agente.",
      url:"URL del sitio (opcional)", score:"Puntuación de preparación AEO", missing:"Mayor impacto ausente",
      adviceHigh:"La base es sólida. El siguiente paso es la capa de ejecución y la de confianza.",
      adviceMid:"La capa de lectura avanza, la de ejecución no. Los agentes te encuentran, pero les cuesta actuar.",
      adviceLow:"Estás al principio. Empieza por llms.txt y el schema (lectura) y sigue con endpoints de API (ejecución).",
      guide:"Guía de implementación", audit:"Pedir auditoría", reset:"Reiniciar",
      prompt:"Responde al menos 5 comprobaciones para ver la puntuación",
      guideHref:"/es/docs/implement-aeo/", auditHref:"/es/docs/contact/"
    }
  },
  pt: {
    categories: {"Discovery":"Descoberta","Read Layer":"Camada de leitura","Execution Layer":"Camada de execução","Trust Layer":"Camada de confiança"},
    answers: {yes:"Sim", partial:"Parcial", no:"Não"},
    grades: {"A+":"Pronto para agentes","A":"Base sólida","B":"Bom progresso","C":"Precisa de trabalho","D":"Fase inicial","F":"Não está pronto"},
    labels: {
      llms_txt:"llms.txt", agent_card:"agent-card.json", robots_ai:"Rastreadores de IA permitidos",
      schema_org:"Dados estruturados Schema.org", answer_first:"Resposta primeiro", faq_schema:"FAQ com esquema FAQPage",
      api_endpoints:"Endpoints de API documentados", action_schema:"Esquema de ações", realtime_data:"Dados em tempo real",
      mcp_server:"Servidor ou protocolo MCP", idempotent:"Transações idempotentes", policies_structured:"Políticas legíveis por máquina",
      error_responses:"Erros estruturados", feedback_endpoint:"Endpoint de feedback"
    },
    descriptions: {
      llms_txt:"Resumo do site legível por máquinas para agentes de IA",
      agent_card:"Manifesto de capacidades para colaboração entre agentes",
      robots_ai:"GPTBot, ClaudeBot e PerplexityBot não estão bloqueados",
      schema_org:"JSON-LD para produtos, serviços ou artigos",
      answer_first:"Resposta direta nas primeiras 60 palavras das páginas-chave",
      faq_schema:"Perguntas e respostas que um agente extrai diretamente",
      api_endpoints:"Ações invocáveis: reserva, preço, disponibilidade",
      action_schema:"PotentialAction, BuyAction ou ReserveAction em JSON-LD",
      realtime_data:"Preço, stock ou disponibilidade em tempo real via API",
      mcp_server:"Model Context Protocol para descobrir ferramentas",
      idempotent:"Repetição segura quando o agente reenvia uma ação",
      policies_structured:"Devolução, cancelamento e envio como dados estruturados",
      error_responses:"Erros JSON com o motivo concreto",
      feedback_endpoint:"Endpoint público para os agentes reportarem dados errados"
    },
    ui: {
      lede:"Avalie se o site é legível, acionável e fiável para agentes de IA autónomos. Responda com franqueza: a pontuação é a que um agente veria.",
      url:"URL do site (opcional)", score:"Pontuação de preparação AEO", missing:"Maior impacto em falta",
      adviceHigh:"A base é forte. O passo seguinte é a camada de execução e a de confiança.",
      adviceMid:"A camada de leitura evolui, a de execução ainda não. Os agentes encontram-no, mas têm dificuldade em agir.",
      adviceLow:"Está no início. Comece por llms.txt e schema (leitura) e avance para endpoints de API (execução).",
      guide:"Guia de implementação", audit:"Pedir auditoria", reset:"Repor",
      prompt:"Responda a pelo menos 5 verificações para ver a pontuação",
      guideHref:"/pt/docs/implement-aeo/", auditHref:"/pt/docs/contact/"
    }
  },
  ja: {
    categories: {"Discovery":"発見","Read Layer":"読み取り層","Execution Layer":"実行層","Trust Layer":"信頼層"},
    answers: {yes:"はい", partial:"一部", no:"いいえ"},
    grades: {"A+":"エージェント対応","A":"土台は強い","B":"進展あり","C":"改善が必要","D":"初期段階","F":"未対応"},
    labels: {llms_txt:"llms.txt", agent_card:"agent-card.json", robots_ai:"AIクローラーを許可", schema_org:"Schema.org", answer_first:"冒頭で回答", faq_schema:"FAQPage", api_endpoints:"文書化されたAPI", action_schema:"Actionスキーマ", realtime_data:"リアルタイムデータ", mcp_server:"MCP", idempotent:"冪等な取引", policies_structured:"機械可読なポリシー", error_responses:"構造化エラー", feedback_endpoint:"フィードバック端点"},
    descriptions: {
      llms_txt:"AIエージェント向けの機械可読なサイト要約", agent_card:"エージェント間連携のための能力記述",
      robots_ai:"GPTBot、ClaudeBot、PerplexityBotをブロックしていない", schema_org:"製品、サービス、記事のJSON-LD",
      answer_first:"重要ページの最初の60語で直接答える", faq_schema:"エージェントが直接取り出せるQ&A",
      api_endpoints:"予約、価格、在庫など呼び出せる操作", action_schema:"JSON-LDのPotentialAction、BuyAction、ReserveAction",
      realtime_data:"API経由の価格、在庫、空き状況", mcp_server:"ツールを動的に見つけるModel Context Protocol",
      idempotent:"エージェントが操作を再送しても安全", policies_structured:"返品、取消、配送を構造化データで示す",
      error_responses:"理由が具体的なJSONエラー", feedback_endpoint:"データの不備をエージェントが報告できる公開端点"
    },
    ui: {lede:"自律型AIエージェントにとってサイトが読めて、操作できて、信頼できるかを確認します。正直に答えてください。", url:"サイトURL（任意）", score:"AEO準備スコア", missing:"影響の大きい不足", adviceHigh:"土台は強いです。次は実行層と信頼層です。", adviceMid:"読み取り層は進んでいますが、実行層が足りません。", adviceLow:"初期段階です。llms.txtとスキーマから始め、次にAPIです。", guide:"実装ガイド", audit:"監査を依頼", reset:"リセット", prompt:"スコアを見るには5項目以上答えてください", guideHref:"/ja/docs/implement-aeo/", auditHref:"/ja/docs/contact/"}
  },
  ru: {
    categories: {"Discovery":"Обнаружение","Read Layer":"Слой чтения","Execution Layer":"Слой исполнения","Trust Layer":"Слой доверия"},
    answers: {yes:"Да", partial:"Частично", no:"Нет"},
    grades: {"A+":"Готово для агентов","A":"Крепкая основа","B":"Хороший прогресс","C":"Нужна работа","D":"Ранняя стадия","F":"Не готово"},
    labels: {llms_txt:"llms.txt", agent_card:"agent-card.json", robots_ai:"ИИ-краулеры разрешены", schema_org:"Данные Schema.org", answer_first:"Ответ в начале", faq_schema:"FAQ со схемой FAQPage", api_endpoints:"Документированные API", action_schema:"Схема действий", realtime_data:"Данные в реальном времени", mcp_server:"Сервер или протокол MCP", idempotent:"Идемпотентные операции", policies_structured:"Машиночитаемые правила", error_responses:"Структурные ошибки", feedback_endpoint:"Точка обратной связи"},
    descriptions: {
      llms_txt:"Машиночитаемое описание сайта для ИИ-агентов", agent_card:"Манифест возможностей для совместной работы агентов",
      robots_ai:"GPTBot, ClaudeBot и PerplexityBot не заблокированы", schema_org:"JSON-LD для товаров, услуг или статей",
      answer_first:"Прямой ответ в первых 60 словах ключевых страниц", faq_schema:"Вопросы и ответы, которые агент забирает напрямую",
      api_endpoints:"Вызываемые действия: бронь, цена, наличие", action_schema:"PotentialAction, BuyAction или ReserveAction в JSON-LD",
      realtime_data:"Живые цены, остатки или наличие через API", mcp_server:"Model Context Protocol для поиска инструментов",
      idempotent:"Безопасный повтор, если агент отправил действие снова", policies_structured:"Возврат, отмена и доставка как структурные данные",
      error_responses:"Ошибки JSON с конкретной причиной", feedback_endpoint:"Публичная точка, куда агенты сообщают о плохих данных"
    },
    ui: {lede:"Проверьте, насколько сайт читаем, исполняем и надёжен для автономных ИИ-агентов. Отвечайте честно.", url:"URL сайта (необязательно)", score:"Оценка готовности AEO", missing:"Самые важные пробелы", adviceHigh:"Основа сильная. Дальше слой исполнения и слой доверия.", adviceMid:"Слой чтения растёт, слой исполнения отстаёт. Агенты находят вас, но им трудно действовать.", adviceLow:"Это ранняя стадия. Начните с llms.txt и schema, затем переходите к API.", guide:"Руководство", audit:"Запросить аудит", reset:"Сбросить", prompt:"Ответьте хотя бы на 5 пунктов, чтобы увидеть оценку", guideHref:"/ru/docs/implement-aeo/", auditHref:"/ru/docs/contact/"}
  },
  zh: {
    categories: {"Discovery":"发现","Read Layer":"阅读层","Execution Layer":"执行层","Trust Layer":"信任层"},
    answers: {yes:"是", partial:"部分", no:"否"},
    grades: {"A+":"可供智能体使用","A":"基础扎实","B":"进展良好","C":"仍需改进","D":"早期阶段","F":"尚未就绪"},
    labels: {llms_txt:"llms.txt", agent_card:"agent-card.json", robots_ai:"允许 AI 爬虫", schema_org:"Schema.org 结构化数据", answer_first:"开篇即回答", faq_schema:"带 FAQPage 的问答", api_endpoints:"有文档的 API", action_schema:"动作标记", realtime_data:"实时数据", mcp_server:"MCP 服务或协议", idempotent:"幂等交易", policies_structured:"机器可读政策", error_responses:"结构化错误", feedback_endpoint:"反馈端点"},
    descriptions: {
      llms_txt:"供 AI 智能体阅读的站点摘要", agent_card:"用于智能体协作的能力说明",
      robots_ai:"未屏蔽 GPTBot、ClaudeBot 和 PerplexityBot", schema_org:"产品、服务或文章的 JSON-LD",
      answer_first:"关键页面前 60 个词给出直接答案", faq_schema:"智能体可以直接抽取的问答",
      api_endpoints:"可调用的动作：预订、价格、库存", action_schema:"JSON-LD 中的 PotentialAction、BuyAction 或 ReserveAction",
      realtime_data:"通过 API 提供实时价格、库存或可订状态", mcp_server:"用于动态发现工具的 Model Context Protocol",
      idempotent:"智能体重复提交动作时可以安全重试", policies_structured:"退货、取消和配送以结构化数据提供",
      error_responses:"带具体原因的 JSON 错误", feedback_endpoint:"智能体可以报告数据问题的公开端点"
    },
    ui: {lede:"评估网站对自主 AI 智能体是否可读、可执行、可信。请如实作答。", url:"网站 URL（可选）", score:"AEO 就绪分数", missing:"影响最大的缺口", adviceHigh:"基础已经扎实。下一步是执行层和信任层。", adviceMid:"阅读层在推进，执行层还不够。智能体能找到你，但难以完成动作。", adviceLow:"仍处早期。先做 llms.txt 和结构化数据，再做 API。", guide:"实施指南", audit:"申请审计", reset:"重置", prompt:"至少回答 5 项才能看到分数", guideHref:"/zh/docs/implement-aeo/", auditHref:"/zh/docs/contact/"}
  },
  pl: {
    categories: {"Discovery":"Odkrywanie","Read Layer":"Warstwa odczytu","Execution Layer":"Warstwa wykonania","Trust Layer":"Warstwa zaufania"},
    answers: {yes:"Tak", partial:"Częściowo", no:"Nie"},
    grades: {"A+":"Gotowe dla agentów","A":"Solidna podstawa","B":"Dobry postęp","C":"Wymaga pracy","D":"Wczesny etap","F":"Niegotowe"},
    labels: {llms_txt:"llms.txt", agent_card:"agent-card.json", robots_ai:"Crawlery AI dozwolone", schema_org:"Dane Schema.org", answer_first:"Odpowiedź na początku", faq_schema:"FAQ ze schematem FAQPage", api_endpoints:"Udokumentowane API", action_schema:"Schemat akcji", realtime_data:"Dane na żywo", mcp_server:"Serwer lub protokół MCP", idempotent:"Idempotentne transakcje", policies_structured:"Zasady czytelne dla maszyn", error_responses:"Strukturalne błędy", feedback_endpoint:"Punkt informacji zwrotnej"},
    descriptions: {
      llms_txt:"Maszynowe podsumowanie witryny dla agentów AI", agent_card:"Opis możliwości do współpracy agentów",
      robots_ai:"GPTBot, ClaudeBot i PerplexityBot nie są blokowane", schema_org:"JSON-LD dla produktów, usług lub artykułów",
      answer_first:"Bezpośrednia odpowiedź w pierwszych 60 słowach kluczowych stron", faq_schema:"Pytania i odpowiedzi, które agent pobiera wprost",
      api_endpoints:"Wywoływalne działania: rezerwacja, cena, dostępność", action_schema:"PotentialAction, BuyAction lub ReserveAction w JSON-LD",
      realtime_data:"Aktualna cena, stan lub dostępność przez API", mcp_server:"Model Context Protocol do wykrywania narzędzi",
      idempotent:"Bezpieczne ponowienie, gdy agent wyśle działanie jeszcze raz", policies_structured:"Zwrot, anulowanie i dostawa jako dane strukturalne",
      error_responses:"Błędy JSON z konkretną przyczyną", feedback_endpoint:"Publiczny punkt, w którym agenci zgłaszają złe dane"
    },
    ui: {lede:"Sprawdź, czy strona jest czytelna, wykonalna i wiarygodna dla autonomicznych agentów AI. Odpowiadaj szczerze.", url:"Adres strony (opcjonalnie)", score:"Wynik gotowości AEO", missing:"Największe braki", adviceHigh:"Podstawa jest mocna. Dalej warstwa wykonania i zaufania.", adviceMid:"Warstwa odczytu rośnie, warstwa wykonania jeszcze nie. Agenci was znajdują, ale trudno im działać.", adviceLow:"To wczesny etap. Zacznij od llms.txt i schema, potem buduj API.", guide:"Przewodnik wdrożenia", audit:"Zamów audyt", reset:"Wyczyść", prompt:"Odpowiedz na co najmniej 5 punktów, aby zobaczyć wynik", guideHref:"/pl/docs/implement-aeo/", auditHref:"/pl/docs/contact/"}
  }
};
