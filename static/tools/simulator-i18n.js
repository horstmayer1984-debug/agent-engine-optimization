window.SIM_I18N = {
  de: {
    ui: {
      note: "Heuristische Simulation auf Basis Ihrer Angaben – kein Live-Crawl und kein LLM. Sie zeigt die Schritte eines Agenten und wo Ihre Website ihn blockiert.",
      url: "Website-URL (optional)",
      verdict: "Urteil des Agenten",
      verdictOk: "Aufgabe machbar",
      verdictStuck: "Agent bleibt evtl. hängen",
      verdictSub: "Pflichtschritte, die ein Agent abschließen kann",
      export: "Bericht exportieren",
      stepPass: "Der Agent kann diesen Schritt abschließen.",
      stepFail: "Blockiert: fehlt",
      optional: "optional",
      fixes: "Was zu beheben ist",
      openFix: "Fix-Generator öffnen →",
      prompt: "Beantworten Sie mindestens 4 Fähigkeiten, um die Simulation zu starten"
    },
    answers: {yes: "Ja", partial: "Teilweise", no: "Nein"},
    caps: {
      agent_access: "KI-Crawler erlaubt", llms_txt: "llms.txt", schema: "Schema.org JSON-LD",
      price_data: "Maschinenlesbare Preise", availability: "Verfügbarkeitsdaten",
      action_endpoint: "Aktions-Endpunkt", faq_schema: "FAQ mit FAQPage-Schema",
      contact_data: "Maschinenlesbare Kontaktdaten", realtime_feed: "Echtzeit-Datenfeed",
      error_responses: "Strukturierte Fehlerantworten"
    },
    capDesc: {
      agent_access: "robots.txt blockiert GPTBot, ClaudeBot oder PerplexityBot nicht",
      llms_txt: "Maschinenlesbare Zusammenfassung der Website für Agenten",
      schema: "Strukturierte Daten für Produkte, Leistungen und Organisation",
      price_data: "Preis und Währung in strukturierten Daten",
      availability: "Lagerstatus und Lieferzeit in strukturierten Daten",
      action_endpoint: "Dokumentierte API oder Formular-Endpunkt für Buchung oder Kontakt",
      faq_schema: "Fragen und Antworten, die Agenten direkt entnehmen können",
      contact_data: "E-Mail, Telefon und Adresse in strukturierten Daten",
      realtime_feed: "Live-Preise oder Verfügbarkeit über API oder Feed",
      error_responses: "JSON-Fehler mit konkretem Grund"
    },
    tasks: {price: "Produkt und Preis finden", booking: "Termin buchen", contact: "Unternehmen kontaktieren", compare: "Produkte vergleichen"},
    steps: {
      discover: "Seite entdecken", readPage: "Seite lesen", extractPrice: "Preis extrahieren",
      checkStock: "Bestand prüfen", compare: "Optionen vergleichen", serviceInfo: "Leistung verstehen",
      findAction: "Buchungsaktion finden", submit: "Anfrage senden", handleError: "Fehler behandeln",
      contactInfo: "Kontaktdaten finden", confirm: "Bestätigung prüfen", productList: "Produktliste lesen",
      prices: "Preise vergleichen", stock: "Bestand vergleichen", liveCompare: "Live vergleichen"
    }
  },
  es: {
    ui: {
      note: "Simulación heurística basada en tus respuestas: no es un rastreo real ni un LLM. Muestra los pasos de un agente y dónde tu sitio lo bloquea.",
      url: "URL del sitio (opcional)",
      verdict: "Veredicto del agente",
      verdictOk: "Tarea completable",
      verdictStuck: "El agente puede atascarse",
      verdictSub: "pasos obligatorios que un agente puede completar",
      export: "Exportar informe",
      stepPass: "El agente puede completar este paso.",
      stepFail: "Bloqueado: falta",
      optional: "opcional",
      fixes: "Qué corregir",
      openFix: "Abrir generador de correcciones →",
      prompt: "Responde al menos 4 capacidades para iniciar la simulación"
    },
    answers: {yes: "Sí", partial: "Parcial", no: "No"},
    caps: {
      agent_access: "Rastreadores de IA permitidos", llms_txt: "llms.txt", schema: "Schema.org JSON-LD",
      price_data: "Precios legibles por máquina", availability: "Datos de disponibilidad",
      action_endpoint: "Endpoint de acción", faq_schema: "FAQ con esquema FAQPage",
      contact_data: "Datos de contacto legibles", realtime_feed: "Feed de datos en tiempo real",
      error_responses: "Respuestas de error estructuradas"
    },
    capDesc: {
      agent_access: "robots.txt no bloquea GPTBot, ClaudeBot ni PerplexityBot",
      llms_txt: "Resumen del sitio legible por máquinas para agentes",
      schema: "Datos estructurados para productos, servicios y organización",
      price_data: "Precio y moneda en datos estructurados",
      availability: "Stock y plazo de entrega en datos estructurados",
      action_endpoint: "API documentada o endpoint de formulario para reservas o contacto",
      faq_schema: "Pares de pregunta y respuesta extraíbles por agentes",
      contact_data: "Correo, teléfono y dirección en datos estructurados",
      realtime_feed: "Precios o disponibilidad en vivo vía API o feed",
      error_responses: "Errores JSON con motivo concreto"
    },
    tasks: {price: "Encontrar producto y precio", booking: "Reservar una cita", contact: "Contactar con la empresa", compare: "Comparar productos"},
    steps: {
      discover: "Descubrir la página", readPage: "Leer la página", extractPrice: "Extraer el precio",
      checkStock: "Comprobar stock", compare: "Comparar opciones", serviceInfo: "Entender el servicio",
      findAction: "Encontrar la acción de reserva", submit: "Enviar la solicitud", handleError: "Gestionar errores",
      contactInfo: "Encontrar datos de contacto", confirm: "Comprobar confirmación", productList: "Leer la lista de productos",
      prices: "Comparar precios", stock: "Comparar stock", liveCompare: "Comparar en vivo"
    }
  },
  pt: {
    ui: {
      note: "Simulação heurística com base nas suas respostas – sem rastreamento ao vivo e sem LLM. Mostra os passos de um agente e onde o seu site o bloqueia.",
      url: "URL do site (opcional)",
      verdict: "Veredito do agente",
      verdictOk: "Tarefa concluível",
      verdictStuck: "O agente pode travar",
      verdictSub: "passos obrigatórios que um agente consegue concluir",
      export: "Exportar relatório",
      stepPass: "O agente consegue concluir este passo.",
      stepFail: "Bloqueado: falta",
      optional: "opcional",
      fixes: "O que corrigir",
      openFix: "Abrir gerador de correções →",
      prompt: "Responda ao menos 4 capacidades para iniciar a simulação"
    },
    answers: {yes: "Sim", partial: "Parcial", no: "Não"},
    caps: {
      agent_access: "Rastreadores de IA permitidos", llms_txt: "llms.txt", schema: "Schema.org JSON-LD",
      price_data: "Preços legíveis por máquina", availability: "Dados de disponibilidade",
      action_endpoint: "Endpoint de ação", faq_schema: "FAQ com esquema FAQPage",
      contact_data: "Dados de contato legíveis", realtime_feed: "Feed de dados em tempo real",
      error_responses: "Respostas de erro estruturadas"
    },
    capDesc: {
      agent_access: "robots.txt não bloqueia GPTBot, ClaudeBot ou PerplexityBot",
      llms_txt: "Resumo do site legível por máquinas para agentes",
      schema: "Dados estruturados para produtos, serviços e organização",
      price_data: "Preço e moeda em dados estruturados",
      availability: "Estoque e prazo de entrega em dados estruturados",
      action_endpoint: "API documentada ou endpoint de formulário para agendamento ou contato",
      faq_schema: "Pares de pergunta e resposta extraíveis por agentes",
      contact_data: "E-mail, telefone e endereço em dados estruturados",
      realtime_feed: "Preços ou disponibilidade ao vivo via API ou feed",
      error_responses: "Erros JSON com motivo concreto"
    },
    tasks: {price: "Encontrar produto e preço", booking: "Agendar um horário", contact: "Contatar a empresa", compare: "Comparar produtos"},
    steps: {
      discover: "Descobrir a página", readPage: "Ler a página", extractPrice: "Extrair o preço",
      checkStock: "Verificar estoque", compare: "Comparar opções", serviceInfo: "Entender o serviço",
      findAction: "Encontrar a ação de agendamento", submit: "Enviar a solicitação", handleError: "Tratar erros",
      contactInfo: "Encontrar dados de contato", confirm: "Verificar confirmação", productList: "Ler a lista de produtos",
      prices: "Comparar preços", stock: "Comparar estoque", liveCompare: "Comparar ao vivo"
    }
  },
  ja: {
    ui: {
      note: "回答に基づく決定的なヒューリスティックです。実際のクロールでも LLM でもありません。エージェントの手順と、サイトがどこで妨げるかを示します。",
      url: "サイト URL（任意）",
      verdict: "エージェントの判定",
      verdictOk: "タスク実行可能",
      verdictStuck: "エージェントが止まる可能性",
      verdictSub: "エージェントが完了できる必須ステップ",
      export: "レポートを書き出す",
      stepPass: "エージェントはこのステップを完了できます。",
      stepFail: "ブロック：不足",
      optional: "任意",
      fixes: "修正すべき点",
      openFix: "修正ジェネレーターを開く →",
      prompt: "4 つ以上の項目に回答するとシミュレーションが始まります"
    },
    answers: {yes: "はい", partial: "一部", no: "いいえ"},
    caps: {
      agent_access: "AI クローラー許可", llms_txt: "llms.txt", schema: "Schema.org JSON-LD",
      price_data: "機械可読の価格", availability: "在庫データ",
      action_endpoint: "アクションエンドポイント", faq_schema: "FAQPage スキーマ付き FAQ",
      contact_data: "機械可読の連絡先", realtime_feed: "リアルタイムデータフィード",
      error_responses: "構造化エラー応答"
    },
    capDesc: {
      agent_access: "robots.txt が GPTBot、ClaudeBot、PerplexityBot をブロックしていない",
      llms_txt: "エージェント向けの機械可読なサイト概要",
      schema: "製品・サービス・組織の構造化データ",
      price_data: "構造化データ内の価格と通貨",
      availability: "構造化データ内の在庫状況と納期",
      action_endpoint: "予約や問い合わせ用の API またはフォームエンドポイント",
      faq_schema: "エージェントが抽出できる質問と回答",
      contact_data: "構造化データ内のメール・電話・住所",
      realtime_feed: "API またはフィードによるライブ価格・在庫",
      error_responses: "具体的な理由を含む JSON エラー"
    },
    tasks: {price: "製品と価格を探す", booking: "予約する", contact: "企業に問い合わせる", compare: "製品を比較する"},
    steps: {
      discover: "ページを発見", readPage: "ページを読む", extractPrice: "価格を抽出",
      checkStock: "在庫を確認", compare: "選択肢を比較", serviceInfo: "サービスを理解",
      findAction: "予約アクションを発見", submit: "リクエストを送信", handleError: "エラーを処理",
      contactInfo: "連絡先を発見", confirm: "確認を検証", productList: "製品一覧を読む",
      prices: "価格を比較", stock: "在庫を比較", liveCompare: "ライブ比較"
    }
  },
  ru: {
    ui: {
      note: "Эвристическая симуляция по вашим ответам — не реальный обход и не LLM. Показывает шаги агента и где сайт его блокирует.",
      url: "URL сайта (необязательно)",
      verdict: "Вердикт агента",
      verdictOk: "Задача выполнима",
      verdictStuck: "Агент может застрять",
      verdictSub: "обязательных шагов, которые агент может выполнить",
      export: "Экспорт отчёта",
      stepPass: "Агент может выполнить этот шаг.",
      stepFail: "Заблокировано: нет",
      optional: "необязательно",
      fixes: "Что исправить",
      openFix: "Открыть генератор исправлений →",
      prompt: "Ответьте минимум на 4 пункта, чтобы запустить симуляцию"
    },
    answers: {yes: "Да", partial: "Частично", no: "Нет"},
    caps: {
      agent_access: "ИИ-краулеры разрешены", llms_txt: "llms.txt", schema: "Schema.org JSON-LD",
      price_data: "Машиночитаемые цены", availability: "Данные о наличии",
      action_endpoint: "Эндпоинт действия", faq_schema: "FAQ со схемой FAQPage",
      contact_data: "Машиночитаемые контакты", realtime_feed: "Поток данных в реальном времени",
      error_responses: "Структурированные ответы об ошибках"
    },
    capDesc: {
      agent_access: "robots.txt не блокирует GPTBot, ClaudeBot и PerplexityBot",
      llms_txt: "Машиночитаемое описание сайта для агентов",
      schema: "Структурированные данные для товаров, услуг и организации",
      price_data: "Цена и валюта в структурированных данных",
      availability: "Наличие и срок доставки в структурированных данных",
      action_endpoint: "Документированный API или эндпоинт формы для записи или контакта",
      faq_schema: "Пары вопрос-ответ, извлекаемые агентами",
      contact_data: "E-mail, телефон и адрес в структурированных данных",
      realtime_feed: "Живые цены или наличие через API или поток",
      error_responses: "JSON-ошибки с конкретной причиной"
    },
    tasks: {price: "Найти товар и цену", booking: "Записаться на приём", contact: "Связаться с компанией", compare: "Сравнить товары"},
    steps: {
      discover: "Обнаружить страницу", readPage: "Прочитать страницу", extractPrice: "Извлечь цену",
      checkStock: "Проверить наличие", compare: "Сравнить варианты", serviceInfo: "Понять услугу",
      findAction: "Найти действие записи", submit: "Отправить запрос", handleError: "Обработать ошибку",
      contactInfo: "Найти контакты", confirm: "Проверить подтверждение", productList: "Прочитать список товаров",
      prices: "Сравнить цены", stock: "Сравнить наличие", liveCompare: "Сравнить в реальном времени"
    }
  },
  zh: {
    ui: {
      note: "基于您回答的确定性启发式模拟——不是实时抓取，也不是 LLM。它展示智能体的步骤以及网站在哪里阻碍它。",
      url: "网站 URL（可选）",
      verdict: "智能体判定",
      verdictOk: "任务可完成",
      verdictStuck: "智能体可能卡住",
      verdictSub: "智能体可完成的必需步骤",
      export: "导出报告",
      stepPass: "智能体可以完成此步骤。",
      stepFail: "受阻：缺少",
      optional: "可选",
      fixes: "需要修复",
      openFix: "打开修复生成器 →",
      prompt: "至少回答 4 项能力即可开始模拟"
    },
    answers: {yes: "是", partial: "部分", no: "否"},
    caps: {
      agent_access: "允许 AI 爬虫", llms_txt: "llms.txt", schema: "Schema.org JSON-LD",
      price_data: "机器可读价格", availability: "库存数据",
      action_endpoint: "操作端点", faq_schema: "带 FAQPage 架构的 FAQ",
      contact_data: "机器可读联系方式", realtime_feed: "实时数据源",
      error_responses: "结构化错误响应"
    },
    capDesc: {
      agent_access: "robots.txt 未阻止 GPTBot、ClaudeBot 或 PerplexityBot",
      llms_txt: "面向智能体的机器可读网站摘要",
      schema: "产品、服务和组织结构化数据",
      price_data: "结构化数据中的价格和货币",
      availability: "结构化数据中的库存和交货时间",
      action_endpoint: "用于预约或联系的有文档 API 或表单端点",
      faq_schema: "智能体可直接提取的问答对",
      contact_data: "结构化数据中的邮箱、电话和地址",
      realtime_feed: "通过 API 或数据源的实时价格或库存",
      error_responses: "带具体原因的 JSON 错误"
    },
    tasks: {price: "查找产品和价格", booking: "预约", contact: "联系企业", compare: "比较产品"},
    steps: {
      discover: "发现页面", readPage: "读取页面", extractPrice: "提取价格",
      checkStock: "检查库存", compare: "比较选项", serviceInfo: "理解服务",
      findAction: "找到预约操作", submit: "提交请求", handleError: "处理错误",
      contactInfo: "找到联系方式", confirm: "验证确认", productList: "读取产品列表",
      prices: "比较价格", stock: "比较库存", liveCompare: "实时比较"
    }
  },
  pl: {
    ui: {
      note: "Heurystyczna symulacja na podstawie Twoich odpowiedzi – nie prawdziwy crawl i nie LLM. Pokazuje kroki agenta i gdzie strona go blokuje.",
      url: "URL strony (opcjonalnie)",
      verdict: "Werdykt agenta",
      verdictOk: "Zadanie wykonalne",
      verdictStuck: "Agent może utknąć",
      verdictSub: "wymaganych kroków, które agent może wykonać",
      export: "Eksportuj raport",
      stepPass: "Agent może wykonać ten krok.",
      stepFail: "Zablokowane: brak",
      optional: "opcjonalnie",
      fixes: "Co naprawić",
      openFix: "Otwórz generator poprawek →",
      prompt: "Odpowiedz na co najmniej 4 pozycje, aby uruchomić symulację"
    },
    answers: {yes: "Tak", partial: "Częściowo", no: "Nie"},
    caps: {
      agent_access: "Crawlery AI dozwolone", llms_txt: "llms.txt", schema: "Schema.org JSON-LD",
      price_data: "Ceny czytelne dla maszyn", availability: "Dane o dostępności",
      action_endpoint: "Endpoint akcji", faq_schema: "FAQ ze schematem FAQPage",
      contact_data: "Kontakt czytelny dla maszyn", realtime_feed: "Strumień danych w czasie rzeczywistym",
      error_responses: "Ustrukturyzowane odpowiedzi błędów"
    },
    capDesc: {
      agent_access: "robots.txt nie blokuje GPTBot, ClaudeBot ani PerplexityBot",
      llms_txt: "Czytelne dla maszyn podsumowanie strony dla agentów",
      schema: "Dane strukturalne dla produktów, usług i organizacji",
      price_data: "Cena i waluta w danych strukturalnych",
      availability: "Stan magazynowy i czas dostawy w danych strukturalnych",
      action_endpoint: "Udokumentowane API lub endpoint formularza do rezerwacji lub kontaktu",
      faq_schema: "Pary pytanie-odpowiedź możliwe do wyodrębnienia przez agentów",
      contact_data: "E-mail, telefon i adres w danych strukturalnych",
      realtime_feed: "Ceny lub dostępność na żywo przez API lub feed",
      error_responses: "Błędy JSON z konkretnym powodem"
    },
    tasks: {price: "Znajdź produkt i cenę", booking: "Zarezerwuj termin", contact: "Skontaktuj się z firmą", compare: "Porównaj produkty"},
    steps: {
      discover: "Odkryj stronę", readPage: "Odczytaj stronę", extractPrice: "Wyodrębnij cenę",
      checkStock: "Sprawdź stan", compare: "Porównaj opcje", serviceInfo: "Zrozum usługę",
      findAction: "Znajdź akcję rezerwacji", submit: "Wyślij zapytanie", handleError: "Obsłuż błąd",
      contactInfo: "Znajdź dane kontaktowe", confirm: "Sprawdź potwierdzenie", productList: "Odczytaj listę produktów",
      prices: "Porównaj ceny", stock: "Porównaj stan", liveCompare: "Porównaj na żywo"
    }
  }
};
