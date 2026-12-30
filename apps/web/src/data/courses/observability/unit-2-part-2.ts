import type { CourseLesson } from "@/data/course-types";

export const observabilityUnit2Part2Lessons: CourseLesson[] = [
  {
    slug: "alertmanager-production-alerting-design",
    titleAr:
      "Alertmanager وتنبيهات إنتاجية (Production Alerting): توجيه وتجميع وكتم وتصميم يوقظ لسبب",
    titleEn:
      "Alertmanager and Production Alerting: Routing, Grouping, Silences, and Design That Wakes for a Reason",
    summaryAr:
      "التنبيه الجيد يوقظ إنسانًا لضرر مستخدم قابل للتصرف الآن، لا لكل اهتزاز مورد. تتعلم Alertmanager: توجيه (Routing) وتجميع (Grouping) وتثبيط (Inhibition) وكتم (Silences)، وتصميم تنبيهات أعراض لا أسباب، وميزانية إيقاظ تحمي ثقة الفريق.",
    summaryEn:
      "A good alert wakes a human for actionable user harm now, not every resource wiggle. Learn Alertmanager routing, grouping, inhibition, and silences, symptom-based alert design, and a wake-up budget protecting team trust.",
    duration: "85 دقيقة",
    source: "https://prometheus.io/docs/alerting/latest/alertmanager/",
    prerequisitesAr: [
      "قواعد تنبيه Prometheus ومدة for.",
      "نسبة أخطاء وp95 وهدف خدمة أولي.",
    ],
    prerequisitesEn: [
      "Prometheus alerting rules and for duration.",
      "Error ratio, p95, initial service objective.",
    ],
    objectivesAr: [
      "التمييز بين تنبيه عرض مستخدم وتنبيه سبب مورد ومتى يوقظ كل.",
      "إعداد توجيه Alertmanager بحسب خطورة وفريق وخدمة.",
      "استخدام التجميع والتثبيط والكتم دون إخفاء حادث حقيقي.",
      "كتابة تنبيه قابل للتصرف: ماذا وكم وأين تنظر وخطوة أولى.",
      "قياس جودة التنبيهات: دقة واستدعاء وضجيج إيقاظ ومراجعتها دوريًا.",
    ],
    objectivesEn: [
      "Distinguish user-symptom alerts from resource-cause alerts and when each wakes.",
      "Configure Alertmanager routing by severity, team, and service.",
      "Use grouping, inhibition, and silences without hiding a real incident.",
      "Write an actionable alert: what, how much, where to look, first step.",
      "Measure alert quality: precision, recall, wake noise, and review periodically.",
    ],
    explanationAr: [
      "تنبيهات الأسباب توقظ على معالج 90% وذاكرة 85% وقرص يقترب، فيغرق المناوب بلا ضرر مستخدم ويتعلم التجاهل. تنبيهات الأعراض توقظ على نسبة أخطاء واحتراق ميزانية وزمن p95 يتجاوز هدفًا: ضرر حقيقي قابل للتصرف. أسباب الموارد لوحات وتذاكر عمل، أعراض المستخدم إيقاظ. استثناء: تشبع يتنبأ بضرر وشيك كقرص سيمتلئ خلال ساعات بلا تدخل.",
      "Alertmanager يستقبل تنبيهات Prometheus المُطلقة ويدير توصيلها: توجيه (Routing) شجرة بحسب وسوم خطورة وفريق إلى مستقبلات (Receivers) كمناوبة وبريد ومحادثة؛ تجميع (Grouping) يدمج تنبيهات حادث واحد رسالة واحدة؛ تثبيط (Inhibition) يكتم أبناء سبب معروف كعقدة ميتة تخفي تنبيهات حاوياتها؛ كتم (Silence) إسكات مؤقت مجدول لصيانة بمالك وانتهاء.",
      "جودة منظومة التنبيه تُقاس: كم إيقاظًا كان ضررًا حقيقيًا (دقة)، وكم حادثًا اكتُشف بتنبيه لا بشكوى مستخدم (استدعاء)، وكم إيقاظًا ليليًا لكل مناوبة. مراجعة شهرية تحذف أو تعيد ضبط أسوأ التنبيهات ضجيجًا؛ تنبيه لا يتصرف عليه أحد أبدًا يُحذف أو يتحول لوحة، لا يبقى يوقظ.",
    ],
    explanationEn: [
      "Cause alerts wake on CPU 90%, memory 85%, disk approaching, drowning on-call without user harm and teaching ignoring. Symptom alerts wake on error ratio, budget burn, p95 beyond objective: real actionable harm. Resource causes are dashboards and work tickets; user symptoms wake. Exception: saturation predicting imminent harm, like disk filling within hours without intervention.",
      "Alertmanager receives fired Prometheus alerts and manages delivery: routing is a tree by severity/team labels to receivers like on-call, email, chat; grouping merges one incident's alerts into one message; inhibition suppresses children of a known cause, like a dead node hiding its containers' alerts; silences are scheduled temporary mutes for maintenance with owner and expiry.",
      "Alerting quality is measured: how many wakes were real harm (precision), how many incidents were caught by alert not user complaint (recall), wakes per on-call night. Monthly review deletes or retunes the noisiest alerts; an alert nobody ever acts on is deleted or becomes a dashboard, never kept waking.",
    ],
    sections: [
      {
        title: {
          ar: "مثال سهل أولًا: توجيه خطورة إلى مستقبلين",
          en: "Easy example first: routing severity to two receivers",
        },
        paragraphs: {
          ar: [
            "(1) مستقبل مناوبة للإيقاظ. (2) مستقبل محادثة للإشعار. (3) شجرة توجيه: page للمناوبة، ticket للمحادثة. غيّر وسم خطورة تنبيه ولاحظ وجهته تتغير دون لمس قاعدة التنبيه.",
            "التجميع بـalertname وservice يدمج عاصفة تنبيهات حادث واحد رسالة مقروءة.",
          ],
          en: [
            "(1) On-call receiver for waking. (2) Chat receiver for notification. (3) Routing tree: page to on-call, ticket to chat. Change an alert's severity label and its destination changes without touching the rule.",
            "Grouping by alertname and service merges one incident's alert storm into a readable message.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            '# Alertmanager: توجيه بحسب الخطورة وتجميع بالخدمة\nroute:\n  receiver: chat-notify\n  group_by: [alertname, service]\n  group_wait: 30s\n  routes:\n    - matchers: [severity="page"]\n      receiver: oncall-page\nreceivers:\n  - name: oncall-page\n    webhook_configs:\n      - url: https://oncall.example.com/hook\n  - name: chat-notify\n    webhook_configs:\n      - url: https://chat.example.com/hook',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1-5) توجيه افتراضي للمحادثة وتجميع باسم التنبيه والخدمة وانتظار تجميع 30 ثانية. (6-8) خطورة page تذهب للمناوبة. (9-15) مستقبلان بعناوين ويب هوك. الوسم يقرر الوجهة لا قاعدة التنبيه.",
            en: "Line by line: (1-5) default route to chat, grouping by alertname and service, 30s group wait. (6-8) severity page goes to on-call. (9-15) two webhook receivers. The label decides destination, not the alert rule.",
          },
          expectedOutput:
            "page alerts -> oncall-page; ticket alerts -> chat-notify",
        },
      },
      {
        title: {
          ar: "تثبيط وكتم بلا إخفاء حادث",
          en: "Inhibition and silences without hiding incidents",
        },
        paragraphs: {
          ar: [
            "عقدة ميتة تطلق تنبيهها وتثبط تنبيهات حاوياتها: رسالة سبب واحد لا مئة عرض. كتم صيانة مجدول بمالك وسبب وانتهاء تلقائي؛ كتم بلا انتهاء عمى دائم متنكر راحة.",
            "راجع الكتمات النشطة في بداية كل مناوبة؛ كتم منسي من صيانة أمس يخفي حادث اليوم.",
          ],
          en: [
            "A dead node fires its alert and inhibits its containers' alerts: one cause message, not a hundred symptoms. Maintenance silences are scheduled with owner, reason, auto-expiry; a silence without expiry is permanent blindness disguised as comfort.",
            "Review active silences at each on-call start; a forgotten silence from yesterday's maintenance hides today's incident.",
          ],
        },
        table: {
          title: {
            ar: "قرار: إيقاظ أم تذكرة أم لوحة؟",
            en: "Decision: page, ticket, or dashboard?",
          },
          headers: {
            ar: ["الحالة", "القناة", "السبب"],
            en: ["Situation", "Channel", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "أخطاء مستخدم 6% الآن",
                "إيقاظ مناوبة",
                "ضرر حاضر قابل للتصرف",
              ],
              cellsEn: [
                "User errors 6% now",
                "Page on-call",
                "Present actionable harm",
              ],
            },
            {
              cellsAr: [
                "قرص سيمتلئ خلال 3 أيام",
                "تذكرة عمل",
                "تدخل مجدول لا ليلي",
              ],
              cellsEn: [
                "Disk fills in 3 days",
                "Work ticket",
                "Scheduled intervention, not nightly",
              ],
            },
            {
              cellsAr: [
                "معالج 85% والمستخدم سليم",
                "لوحة فقط",
                "سبب بلا عرض مستخدم",
              ],
              cellsEn: [
                "CPU 85%, users fine",
                "Dashboard only",
                "Cause without user symptom",
              ],
            },
            {
              cellsAr: [
                "شهادة TLS تنتهي غدًا",
                "إيقاظ أو تذكرة عاجلة",
                "ضرر وشيك مؤكد بلا تدخل",
              ],
              cellsEn: [
                "TLS certificate expires tomorrow",
                "Page or urgent ticket",
                "Certain imminent harm without intervention",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "تنبيه قابل للتصرف في أول سطرين",
          en: "Actionable alert in its first two lines",
        },
        paragraphs: {
          ar: [
            "مناوب مرهق يقرأ سطرين: «Checkout أخطاء 6.2% منذ 14:03، هدف 2%» ثم روابط لوحة ودليل وخطوة أولى. بلا أرقام وروابط يبدأ التحقيق من الصفر كل مرة.",
            "اختبر تنبيهاتك بحادث محاكى: هل تصل؟ لمن؟ بمعلومات كافية؟ تنبيه لم يُختبر أمنية لا منظومة.",
          ],
          en: [
            "A tired on-call reads two lines: 'Checkout errors 6.2% since 14:03, objective 2%' then dashboard/runbook links and first step. Without numbers and links, investigation starts from zero every time.",
            "Test alerts with a simulated incident: do they arrive? to whom? with enough information? An untested alert is a wish, not a system.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            '# تثبيط: عقدة ميتة تكتم تنبيهات حاوياتها\ninhibit_rules:\n  - source_matchers: [alertname="NodeDown"]\n    target_matchers: [alertname=~"Container.*"]\n    equal: [node]',
          explanation: {
            ar: "رسالة سبب واحد بدل عاصفة أعراض؛ المساواة على العقدة تمنع كتم عقد أخرى سليمة.",
            en: "One cause message instead of a symptom storm; equality on node prevents muting healthy nodes.",
          },
          expectedOutput:
            "NodeDown firing inhibits Container* on same node only",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: كل إيقاظ كاذب يسحب من ثقة الحقيقي",
            en: "Warning: every false wake withdraws from true-wake trust",
          },
          body: {
            ar: "مناوب تعلم أن التنبيه يكذب يتأخر على الحقيقي؛ دقة التنبيه أصل سلامة لا رفاهية.",
            en: "An on-call who learned alerts lie responds late to the true one; alert precision is a safety asset, not luxury.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: إيقاظ على أسباب موارد بلا ضرر مستخدم",
          en: "Mistake: waking on resource causes without user harm",
        },
        body: {
          ar: "معالج عالٍ قد يكون نظامًا يعمل بكفاءة؛ أيقظ على الأعراض واجعل الأسباب لوحات وتذاكر.",
          en: "High CPU may be a system working efficiently; wake on symptoms, make causes dashboards and tickets.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: كتم بلا مالك وانتهاء",
          en: "Mistake: silences without owner and expiry",
        },
        body: {
          ar: "عمى دائم يخفي حادثًا لاحقًا؛ كل كتم مجدول موثق منتهٍ تلقائيًا.",
          en: "Permanent blindness hiding a later incident; every silence scheduled, documented, auto-expiring.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تنبيه بلا أرقام وروابط وخطوة أولى",
          en: "Mistake: alert without numbers, links, first step",
        },
        body: {
          ar: "تحقيق من الصفر كل إيقاظ؛ سطرا عقد كاملان في كل تنبيه.",
          en: "Investigation from zero every wake; two complete contract lines in every alert.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: أعد تصميم ثلاثة تنبيهات صاخبة",
          en: "Exercise: redesign three noisy alerts",
        },
        prompt: {
          ar: "حوّل: «معالج >90%»، «ذاكرة >85%»، «أخطاء سجل كثيرة» إلى تنبيهات أعراض أو تذاكر أو لوحات مبررة.",
          en: "Convert: 'CPU >90%', 'memory >85%', 'many log errors' into symptom alerts, tickets, or dashboards with justification.",
        },
        requirements: {
          ar: ["قناة مبررة لكل تنبيه.", "عتبة عرض مستخدم حيث إيقاظ."],
          en: [
            "Justified channel per alert.",
            "User-symptom threshold where paging.",
          ],
        },
        hint: {
          ar: "اسأل: مستخدم يتضرر الآن؟ يتصرف المناوب الآن؟",
          en: "Ask: user harmed now? on-call acts now?",
        },
        solution: {
          language: "bash",
          code: "cat > redesign.txt <<'EOF'\ncpu>90%        -> dashboard + saturation ticket if trend grows\nmemory>85%     -> ticket; page only if OOM kills user requests\nlog errors     -> page on error ratio >2% for 10m with runbook\nEOF\ncat redesign.txt",
          explanation: {
            ar: "إعادة تصميم بالأعراض تخفض الإيقاظ وترفع الثقة معًا.",
            en: "Symptom redesign lowers wakes and raises trust together.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: توجيه فريقين وخطورتين",
          en: "Exercise: routing for two teams and severities",
        },
        prompt: {
          ar: "اكتب توجيه Alertmanager: page لفريق المنصة أو المنتج بحسب وسم team، وticket لمحادثة كل فريق، مع تجميع بالخدمة.",
          en: "Write Alertmanager routing: page to platform or product team by team label, ticket to each team's chat, grouped by service.",
        },
        requirements: {
          ar: ["شجرة توجيه صحيحة البنية.", "تجميع يمنع عاصفة رسائل."],
          en: [
            "Structurally correct routing tree.",
            "Grouping preventing message storms.",
          ],
        },
        hint: {
          ar: "خطورة أولًا ثم فريق داخلها أو العكس بوعي.",
          en: "Severity first then team, or consciously reverse.",
        },
        solution: {
          language: "yaml",
          code: 'route:\n  receiver: chat-default\n  group_by: [alertname, service]\n  routes:\n    - matchers: [severity="page", team="platform"]\n      receiver: platform-oncall\n    - matchers: [severity="page", team="product"]\n      receiver: product-oncall\n    - matchers: [severity="ticket"]\n      receiver: chat-default',
          explanation: {
            ar: "توجيه بالوسوم يصل الإيقاظ لمالكه لا لغرفة عامة.",
            en: "Label routing delivers the wake to its owner, not a general room.",
          },
        },
      },
    ],
    takeawaysAr: [
      "أيقظ على أعراض مستخدم، واجعل الأسباب لوحات وتذاكر.",
      "توجيه وتجميع وتثبيط وكتم أدوات توصيل لا إخفاء.",
      "كل كتم بمالك وسبب وانتهاء تلقائي.",
      "تنبيه قابل للتصرف أرقام وروابط وخطوة أولى.",
      "دقة التنبيه واستدعاؤه يُقاسان ويراجعان شهريًا.",
    ],
    takeawaysEn: [
      "Wake on user symptoms; make causes dashboards and tickets.",
      "Routing, grouping, inhibition, silences are delivery tools, not hiding.",
      "Every silence has owner, reason, auto-expiry.",
      "Actionable alert: numbers, links, first step.",
      "Alert precision and recall are measured and reviewed monthly.",
    ],
    glossary: [
      {
        term: "التوجيه (Routing)",
        definition: {
          ar: "شجرة وسوم توجه التنبيه لمستقبل مناسب.",
          en: "Label tree directing alerts to fitting receivers.",
        },
      },
      {
        term: "التجميع (Grouping)",
        definition: {
          ar: "دمج تنبيهات حادث واحد رسالة واحدة.",
          en: "Merging one incident's alerts into one message.",
        },
      },
      {
        term: "التثبيط (Inhibition)",
        definition: {
          ar: "كتم أعراض سبب معروف بتنبيهه الأب.",
          en: "Suppressing symptoms of a known cause via its parent alert.",
        },
      },
      {
        term: "الكتم (Silence)",
        definition: {
          ar: "إسكات مؤقت مجدول بمالك وانتهاء.",
          en: "Scheduled temporary mute with owner and expiry.",
        },
      },
      {
        term: "تنبيه عرض (Symptom Alert)",
        definition: {
          ar: "إيقاظ على ضرر مستخدم لا سبب مورد.",
          en: "Waking on user harm, not resource cause.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "print('page on symptoms, ticket on predicted harm, dashboard on causes')",
    quiz: [
      {
        questionAr: "أي تنبيه يستحق إيقاظًا ليليًا؟",
        questionEn: "Which alert deserves a night wake?",
        optionsAr: [
          "نسبة أخطاء دفع 6% مستمرة",
          "معالج 88% ومستخدم سليم",
          "ذاكرة 80% ثابتة",
          "سجلات INFO كثيرة",
        ],
        optionsEn: [
          "Sustained payment error ratio 6%",
          "CPU 88%, users fine",
          "Memory steady 80%",
          "Many INFO logs",
        ],
        answer: 0,
        explanationAr: "ضرر مستخدم حاضر قابل للتصرف هو معيار الإيقاظ.",
        explanationEn: "Present actionable user harm is the waking criterion.",
      },
      {
        questionAr: "وظيفة التثبيط Inhibition؟",
        questionEn: "Function of inhibition?",
        optionsAr: [
          "حذف تنبيهات نهائيًا",
          "كتم أعراض سبب معروف كحاويات عقدة ميتة",
          "تسريع السحب",
          "إخفاء حادث مجهول",
        ],
        optionsEn: [
          "Permanently delete alerts",
          "Suppress symptoms of known cause, like dead node's containers",
          "Speed up scraping",
          "Hide unknown incidents",
        ],
        answer: 1,
        explanationAr: "رسالة سبب واحد بدل عاصفة أعراض.",
        explanationEn: "One cause message instead of a symptom storm.",
      },
      {
        questionAr: "كتم صيانة صحيح يشترط؟",
        questionEn: "A correct maintenance silence requires?",
        optionsAr: [
          "بلا انتهاء لراحة دائمة",
          "إخفاء عن الفريق",
          "مالك وسبب وانتهاء تلقائي",
          "تجديد صامت للأبد",
        ],
        optionsEn: [
          "No expiry for permanent comfort",
          "Hiding from the team",
          "Owner, reason, auto-expiry",
          "Silent renewal forever",
        ],
        answer: 2,
        explanationAr: "كتم بلا انتهاء عمى دائم.",
        explanationEn: "Silence without expiry is permanent blindness.",
      },
      {
        questionAr: "تنبيه لا يتصرف عليه أحد أبدًا مصيره؟",
        questionEn: "Fate of an alert nobody ever acts on?",
        optionsAr: [
          "يبقى يوقظ احتياطًا",
          "يُرفع خطورته",
          "يُكرر كل دقيقة",
          "يُحذف أو يتحول لوحة/تذكرة",
        ],
        optionsEn: [
          "Keep waking just in case",
          "Raise its severity",
          "Repeat every minute",
          "Delete it or convert to dashboard/ticket",
        ],
        answer: 3,
        explanationAr: "إيقاظ بلا تصرف يدمر ثقة المنظومة كلها.",
        explanationEn:
          "Waking without action destroys trust in the whole system.",
      },
    ],
  },
  {
    slug: "elk-opensearch-log-pipelines",
    titleAr:
      "ELK وOpenSearch: خط سجلات مركزي وفهرسة واستعلام وإدارة دورة حياة (ILM)",
    titleEn:
      "ELK and OpenSearch: Central Log Pipeline, Indexing, Querying, and Lifecycle Management (ILM)",
    summaryAr:
      "حين تحتاج بحثًا نصيًا غنيًا في سجلات ضخمة: Elasticsearch أو OpenSearch يفهرس كل حقل، وLogstash أو Fluent Bit أو Vector يجمع ويحوّل، وKibana أو Dashboards يعرض. تتعلم خط الأنابيب والفهارس والتجزئة (Shards) وسياسات دورة الحياة (ILM) وكلفة الفهرسة الكاملة.",
    summaryEn:
      "When you need rich text search over huge logs: Elasticsearch or OpenSearch indexes every field, Logstash/Fluent Bit/Vector collects and transforms, Kibana/Dashboards displays. Learn the pipeline, indices, shards, ILM policies, and the cost of full indexing.",
    duration: "85 دقيقة",
    source: "https://opensearch.org/docs/latest/",
    prerequisitesAr: [
      "السجلات المنظمة JSON وحقولها.",
      "خط قياس ومجمّع ومعالجات.",
    ],
    prerequisitesEn: [
      "Structured JSON logs and their fields.",
      "Telemetry pipeline, Collector, processors.",
    ],
    objectivesAr: [
      "رسم خط سجلات: جمع وتحويل وفهرسة وعرض بأدوات كل مرحلة.",
      "شرح الفهرس والتجزئة والنسخ وأثرها في البحث والتوفر.",
      "كتابة استعلام حقلي ونصي على سجلات منظمة.",
      "تصميم سياسة ILM: ساخن ودافئ وبارد وحذف باحتفاظ مبرر.",
      "تقدير كلفة فهرسة كاملة ومتى لا تبررها الحاجة.",
    ],
    objectivesEn: [
      "Draw a log pipeline: collect, transform, index, display, with tools per stage.",
      "Explain indices, shards, replicas and their effect on search and availability.",
      "Write field and text queries over structured logs.",
      "Design ILM policy: hot, warm, cold, delete with justified retention.",
      "Estimate full-indexing cost and when need does not justify it.",
    ],
    explanationAr: [
      "ELK ثلاثية تاريخية: Elasticsearch للفهرسة والبحث، Logstash للجمع والتحويل، Kibana للعرض؛ وOpenSearch فرع مفتوح بDashboards. اليوم يجمع Fluent Bit أو Vector أو مجمّع OTel خفيفًا من العقد، ويحوّل ويخفي حساسًا، ويرسل لفهرس يومي أو بسياسة تدوير حجم. قوة المنظومة بحث نصي وحقلي فوري في مليارات الأسطر؛ ثمنها فهرسة كل حقل تخزينًا ومعالجًا وذاكرة.",
      "الفهرس (Index) مجموعة مستندات سجل مقسمة تجزئات (Shards) توزع على عقد، ونسخ (Replicas) تحمي من موت عقدة وتسرّع القراءة. تجزئات كثيرة صغيرة عبء إدارة وذاكرة؛ قليلة ضخمة بطء استرداد وتوازن. قوالب فهرس (Index Templates) تفرض أنواع حقول صحيحة: وقت كوقت ورقم كرقم لا نص، وإلا استعلامات مدى وتجميع تكذب أو تفشل.",
      "دورة الحياة ILM تنقل الفهرس ساخنًا (Hot: كتابة وبحث سريع على قرص سريع) إلى دافئ وبارد أرخص ثم حذف باحتفاظ مبرر بحاجة تحقيق وامتثال لا خوف. سجلات أخطاء قد تعيش أطول من DEBUG؛ احتفاظ موحد للأبد فاتورة بلا قرار. راقب خط السجلات نفسه: تأخر فهرسة ورفض كتابة وضغط قرص تنبيهات إلزامية.",
    ],
    explanationEn: [
      "ELK is the historic trio: Elasticsearch for indexing/search, Logstash for collection/transform, Kibana for display; OpenSearch is the open fork with Dashboards. Today Fluent Bit, Vector, or the OTel Collector collects lightly from nodes, transforms and redacts, and sends to daily or size-rollover indices. The system's power is instant text/field search over billions of lines; its price is indexing every field in storage, CPU, and memory.",
      "An index is a set of log documents split into shards distributed across nodes, with replicas protecting against node death and speeding reads. Many small shards burden management and memory; few huge ones slow recovery and balancing. Index templates enforce correct field types — time as time, number as number, not text — or range and aggregation queries lie or fail.",
      "ILM moves indices from hot (write and fast search on fast disk) to warm and cold cheaper tiers, then delete with retention justified by investigation and compliance need, not fear. Error logs may outlive DEBUG; uniform forever retention is a bill without a decision. Monitor the log pipeline itself: indexing lag, write rejections, disk pressure are mandatory alerts.",
    ],
    sections: [
      {
        title: {
          ar: "مثال سهل أولًا: استعلام حقلي على فهرس سجلات",
          en: "Easy example first: field query over a log index",
        },
        paragraphs: {
          ar: [
            "(1) فهرس سجلات دفع. (2) مرشح حدث وسبب ومدى زمني. (3) تجميع بعدّ لكل سبب. غيّر المدى من ساعة إلى يوم ولاحظ كلفة الاستعلام وعدد النتائج: نطاق زمني ضيق أول عادة بحث محترفة.",
            "الاستعلام الحقلي الدقيق أرخص وأصدق من بحث نصي حر في كل شيء.",
          ],
          en: [
            "(1) Payments log index. (2) Event, reason, and time-range filters. (3) Count aggregation per reason. Widen range from hour to day and watch query cost and result count: narrow time range is the first professional search habit.",
            "Precise field queries are cheaper and truer than free-text search over everything.",
          ],
        },
        code: {
          language: "json",
          snippet:
            '{\n  "query": {"bool": {"filter": [\n    {"term": {"event": "payment_declined"}},\n    {"range": {"@timestamp": {"gte": "now-1h"}}}\n  ]}},\n  "aggs": {"by_reason": {"terms": {"field": "reason"}}}\n}',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1-5) مرشحا حدث دفع مرفوض وآخر ساعة. (6) تجميع عدّ لكل سبب رفض. نتيجة نموذجية: card_expired الأعلى فيوجه التحقيق لانتهاء بطاقات لا عطل خادم.",
            en: "Line by line: (1-5) filters for declined-payment event, last hour. (6) count aggregation per decline reason. Typical result: card_expired highest, directing investigation to card expiry, not server failure.",
          },
          expectedOutput:
            "buckets: card_expired 182, insufficient_funds 97, bank_timeout 12",
        },
      },
      {
        title: {
          ar: "قوالب فهرس وأنواع حقول صحيحة",
          en: "Index templates and correct field types",
        },
        paragraphs: {
          ar: [
            "حقل duration_ms كنص يمنع متوسطًا ومدى رقميًا؛ كرقم يتيحهما. قالب فهرس يثبت الأنواع قبل أول مستند، لأن تغيير نوع حقل مفهرس لاحقًا إعادة فهرسة مؤلمة. اتفق على مخطط سجلات مع فرق الخدمات كعقد API.",
            "حقول منفجرة العددية في الفهرس عبء ذاكرة؛ معرّفات فريدة للبحث الدقيق فقط بوعي كلفة.",
          ],
          en: [
            "duration_ms as text prevents numeric average and range; as number enables both. An index template fixes types before the first document, because changing an indexed field type later is painful reindexing. Agree a log schema with service teams like an API contract.",
            "Cardinality-exploded fields burden index memory; unique IDs for exact search only with cost awareness.",
          ],
        },
        table: {
          title: {
            ar: "قرار: مرحلة ILM واحتفاظها",
            en: "Decision: ILM stage and its retention",
          },
          headers: {
            ar: ["المرحلة", "الوسيط", "الغرض"],
            en: ["Stage", "Medium", "Purpose"],
          },
          rows: [
            {
              cellsAr: ["ساخن Hot", "قرص سريع", "كتابة وبحث حادث فوري"],
              cellsEn: [
                "Hot",
                "Fast disk",
                "Writing and immediate incident search",
              ],
            },
            {
              cellsAr: ["دافئ Warm", "قرص أرخص", "تحقيقات أسبوعية أبطأ مقبولة"],
              cellsEn: [
                "Warm",
                "Cheaper disk",
                "Weekly investigations, slower acceptable",
              ],
            },
            {
              cellsAr: ["بارد Cold", "تخزين كائني", "امتثال وأرشيف نادر البحث"],
              cellsEn: [
                "Cold",
                "Object storage",
                "Compliance and rarely searched archive",
              ],
            },
            {
              cellsAr: ["حذف Delete", "لا شيء", "انتهت حاجة مبررة معلنة"],
              cellsEn: ["Delete", "Nothing", "Declared justified need ended"],
            },
          ],
        },
      },
      {
        title: {
          ar: "كلفة الفهرسة الكاملة وقرار البديل",
          en: "Full-indexing cost and the alternative decision",
        },
        paragraphs: {
          ar: [
            "فهرسة كل حقل في كل سجل أغلى نموذج سجلات؛ تبررها حاجة بحث نصي غني وتحقيقات معقدة متكررة. إن كانت أسئلتك حقولًا معروفة ووسومًا محدودة، نموذج Loki في الدرس التالي أرخص بكثير. القرار بحسب أسئلة البحث لا شهرة الأداة.",
            "عينات سجلات عند المصدر وخفض DEBUG إنتاجيًا أكبر وفورات قبل أي تفاوض تخزين.",
          ],
          en: [
            "Indexing every field in every log is the most expensive log model; rich text search and repeated complex investigations justify it. If your questions are known fields and bounded labels, next lesson's Loki model is far cheaper. Decide by search questions, not tool fame.",
            "Source log sampling and cutting production DEBUG are the biggest savings before any storage negotiation.",
          ],
        },
        code: {
          language: "json",
          snippet:
            '{\n  "policy": {"states": [\n    {"name": "hot", "actions": [{"rollover": {"min_size": "30gb"}}]},\n    {"name": "warm", "transitions": [{"state_name": "delete",\n      "conditions": {"min_index_age": "30d"}}]},\n    {"name": "delete", "actions": [{"delete": {}}]}\n  ]}\n}',
          explanation: {
            ar: "سياسة دورة حياة مبسطة: تدوير عند حجم، ثم حذف بعد 30 يومًا باحتفاظ مبرر معلن.",
            en: "Simplified lifecycle policy: rollover by size, then delete after 30 days with declared justified retention.",
          },
          expectedOutput: "indices roll over at 30gb; deleted after 30d",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: قرص فهرس ممتلئ يرفض الكتابة صامتًا نسبيًا",
            en: "Warning: a full index disk rejects writes semi-silently",
          },
          body: {
            ar: "حماية قرص ومراقبة رفض كتابة وتأخر فهرسة تنبيهات إلزامية؛ سجلات لا تصل وقت الحادث عمى كامل.",
            en: "Disk protection and monitoring write rejections and indexing lag are mandatory alerts; logs not arriving during an incident is total blindness.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: أنواع حقول عشوائية بلا قالب فهرس",
          en: "Mistake: random field types without an index template",
        },
        body: {
          ar: "أرقام كنصوص تكسر تجميعًا ومدى؛ قالب يثبت المخطط قبل أول مستند.",
          en: "Numbers as text break aggregation and ranges; a template fixes schema before the first document.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تجزئات كثيرة صغيرة بلا حساب",
          en: "Mistake: many small shards without arithmetic",
        },
        body: {
          ar: "عبء ذاكرة وإدارة يخنق العنقود؛ حجم تجزئة مستهدف ومراجعة نمو.",
          en: "Memory and management burden chokes the cluster; target shard size and growth review.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: احتفاظ للأبد خوفًا لا حاجة",
          en: "Mistake: forever retention from fear, not need",
        },
        body: {
          ar: "فاتورة متنامية وبيانات حساسة متراكمة؛ احتفاظ مبرر بتحقيق وامتثال وحذف معلن.",
          en: "Growing bill and accumulated sensitive data; retention justified by investigation/compliance with declared deletion.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: استعلام تحقيق رفض دفع",
          en: "Exercise: payment-decline investigation query",
        },
        prompt: {
          ar: "اكتب استعلامًا: رفض دفع آخر 6 ساعات مجمعًا بالسبب والخدمة، مرتبًا تنازليًا، مع مدى زمني صريح.",
          en: "Write a query: payment declines last 6 hours aggregated by reason and service, descending, explicit time range.",
        },
        requirements: {
          ar: ["مرشحات حقول ومدى زمني.", "تجميعان متداخلان أو مبرران."],
          en: [
            "Field filters and time range.",
            "Nested or justified aggregations.",
          ],
        },
        hint: {
          ar: "وسّع مثال الدرس ببعد خدمة ومدى أطول.",
          en: "Extend the lesson example with service dimension and longer range.",
        },
        solution: {
          language: "json",
          code: '{"query":{"bool":{"filter":[\n {"term":{"event":"payment_declined"}},\n {"range":{"@timestamp":{"gte":"now-6h"}}}]}},\n "aggs":{"by_reason":{"terms":{"field":"reason"},\n  "aggs":{"by_service":{"terms":{"field":"service"}}}}}}',
          explanation: {
            ar: "تجميع سبب وخدمة يوجه التحقيق لمالك المشكلة فورًا.",
            en: "Reason-and-service aggregation directs investigation to the problem owner immediately.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: سياسة ILM لثلاثة أنواع سجلات",
          en: "Exercise: ILM policy for three log types",
        },
        prompt: {
          ar: "صمم احتفاظًا ومراحل لأخطاء مستخدم وINFO روتيني وDEBUG، مبررًا بحاجة تحقيق وامتثال وكلفة.",
          en: "Design retention and stages for user errors, routine INFO, and DEBUG, justified by investigation, compliance, and cost.",
        },
        requirements: {
          ar: ["احتفاظ مختلف مبرر لكل نوع.", "حذف معلن لا أبدية."],
          en: [
            "Different justified retention per type.",
            "Declared deletion, not eternity.",
          ],
        },
        hint: {
          ar: "قيمة السجل تنحدر مع العمر بسرعات مختلفة.",
          en: "Log value decays with age at different speeds.",
        },
        solution: {
          language: "bash",
          code: "cat > ilm.txt <<'EOF'\nuser errors: hot 7d, warm 30d, cold 1y (compliance), delete\nroutine INFO: hot 3d, warm 14d, delete\nDEBUG: not in production; lab only 24h delete\nEOF\ncat ilm.txt",
          explanation: {
            ar: "احتفاظ بقيمة متناقصة يوفر كلفة ويقلل سطح بيانات حساسة.",
            en: "Retention by decaying value saves cost and shrinks sensitive-data surface.",
          },
        },
      },
    ],
    takeawaysAr: [
      "ELK/OpenSearch بحث غني بثمن فهرسة كاملة.",
      "قالب فهرس بأنواع صحيحة قبل أول مستند.",
      "تجزئات ونسخ قرار توفر وأداء محسوب.",
      "ILM مراحل واحتفاظ مبرر وحذف معلن.",
      "راقب خط السجلات نفسه: تأخر ورفض وقرص.",
    ],
    takeawaysEn: [
      "ELK/OpenSearch is rich search at full-indexing price.",
      "Index template with correct types before the first document.",
      "Shards and replicas are computed availability/performance decisions.",
      "ILM stages, justified retention, declared deletion.",
      "Monitor the log pipeline itself: lag, rejections, disk.",
    ],
    glossary: [
      {
        term: "الفهرس (Index)",
        definition: {
          ar: "مجموعة مستندات سجل قابلة للبحث مقسمة تجزئات.",
          en: "Searchable set of log documents split into shards.",
        },
      },
      {
        term: "التجزئة (Shard)",
        definition: {
          ar: "جزء فهرس يوزع على عقدة للتوازي والتوسع.",
          en: "Index part distributed to a node for parallelism and scale.",
        },
      },
      {
        term: "النسخة (Replica)",
        definition: {
          ar: "نسخة تجزئة للتوفر وسرعة القراءة.",
          en: "Shard copy for availability and read speed.",
        },
      },
      {
        term: "ILM",
        definition: {
          ar: "إدارة دورة حياة الفهرس مراحل وحذفًا.",
          en: "Index lifecycle management: stages and deletion.",
        },
      },
      {
        term: "قالب الفهرس (Index Template)",
        definition: {
          ar: "مخطط أنواع حقول يطبق على فهارس جديدة.",
          en: "Field-type schema applied to new indices.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "print('filter event+time, aggregate by reason: card_expired leads')",
    quiz: [
      {
        questionAr: "قوة ELK/OpenSearch الجوهرية وثمنها؟",
        questionEn: "Core power of ELK/OpenSearch and its price?",
        optionsAr: [
          "بحث نصي وحقلي غني بثمن فهرسة كل حقل",
          "مجاني بلا كلفة",
          "لا يحتاج تخزينًا",
          "يستبدل المقاييس",
        ],
        optionsEn: [
          "Rich text/field search at indexing-every-field price",
          "Free with no cost",
          "Needs no storage",
          "Replaces metrics",
        ],
        answer: 0,
        explanationAr: "الفهرسة الكاملة قوة وفاتورة معًا.",
        explanationEn: "Full indexing is power and bill together.",
      },
      {
        questionAr: "حقل مدة كنص في الفهرس مشكلته؟",
        questionEn: "Duration field as text in the index: problem?",
        optionsAr: [
          "أسرع بحثًا دائمًا",
          "يمنع تجميعًا رقميًا ومدى صحيحًا",
          "لا مشكلة",
          "يخفي أخطاء",
        ],
        optionsEn: [
          "Always faster search",
          "Prevents numeric aggregation and correct ranges",
          "No problem",
          "Hides errors",
        ],
        answer: 1,
        explanationAr: "أنواع الحقول عقد استعلام يثبت بقالب.",
        explanationEn: "Field types are a query contract fixed by template.",
      },
      {
        questionAr: "غرض مرحلة ILM الباردة؟",
        questionEn: "Purpose of ILM cold stage?",
        optionsAr: [
          "كتابة فورية سريعة",
          "حذف فوري",
          "أرشيف امتثال رخيص نادر البحث",
          "بحث حادث أول",
        ],
        optionsEn: [
          "Fast immediate writing",
          "Immediate deletion",
          "Cheap compliance archive rarely searched",
          "First incident search",
        ],
        answer: 2,
        explanationAr: "قيمة متناقصة تنتقل لوسيط أرخص.",
        explanationEn: "Decaying value moves to cheaper medium.",
      },
      {
        questionAr: "تجزئات كثيرة صغيرة جدًا أثرها؟",
        questionEn: "Effect of far too many small shards?",
        optionsAr: [
          "توفر مثالي بلا ثمن",
          "بحث أسرع دائمًا",
          "حذف تلقائي آمن",
          "عبء ذاكرة وإدارة يخنق العنقود",
        ],
        optionsEn: [
          "Perfect availability free",
          "Always faster search",
          "Safe auto-deletion",
          "Memory/management burden choking the cluster",
        ],
        answer: 3,
        explanationAr: "حجم تجزئة مستهدف قرار محسوب لا افتراضي أعمى.",
        explanationEn:
          "Target shard size is a computed decision, not blind default.",
      },
    ],
  },
  {
    slug: "loki-logql-label-based-logs",
    titleAr:
      "Loki وLogQL: سجلات بوسوم لا فهرسة كاملة، واختيار نموذج السجلات المناسب",
    titleEn:
      "Loki and LogQL: Label-Indexed Logs Without Full Indexing, and Choosing the Right Log Model",
    summaryAr:
      "Loki من Grafana يفهرس وسوم السجل فقط ويخزن النص مضغوطًا في تخزين كائني، فتنخفض الكلفة جذريًا مقابل بحث حقلي أضيق. تتعلم LogQL: محددات وسوم ومرشحات نص وحقول واستخراج مقاييس من سجلات، وتقارن بصدق مع ELK لاختيار نموذجك.",
    summaryEn:
      "Grafana Loki indexes only log labels and stores text compressed in object storage, drastically cutting cost for narrower field search. Learn LogQL: label selectors, text and field filters, metric extraction from logs, and honestly compare with ELK to choose your model.",
    duration: "80 دقيقة",
    source: "https://grafana.com/docs/loki/latest/",
    prerequisitesAr: ["سجلات منظمة ووسوم وعددية.", "ELK وفهرسة كاملة وكلفتها."],
    prerequisitesEn: [
      "Structured logs, labels, cardinality.",
      "ELK, full indexing, and its cost.",
    ],
    objectivesAr: [
      "شرح نموذج Loki: فهرسة وسوم وتخزين نص مضغوط كائني.",
      "كتابة LogQL: محدد وسوم ومرشح نص وحقل JSON واستخراج مقياس.",
      "تصميم وسوم سجل محدودة وتجنب انفجار التيارات (Streams).",
      "مقارنة Loki وELK بأسئلة بحث وكلفة وتشغيل لاختيار مبرر.",
      "ربط سجلات Loki بلوحات Grafana وتتبع بمعرّف مشترك.",
    ],
    objectivesEn: [
      "Explain Loki's model: label indexing, compressed object-stored text.",
      "Write LogQL: label selector, text filter, JSON field, metric extraction.",
      "Design bounded log labels and avoid stream explosion.",
      "Compare Loki and ELK by search questions, cost, operations for a justified choice.",
      "Join Loki logs to Grafana dashboards and traces by shared ID.",
    ],
    explanationAr: [
      "Loki يقلب نموذج ELK: لا يفهرس نص السجل، بل وسومًا محدودة كخدمة وبيئة ومستوى، ويضغط النص نفسه قطعًا (Chunks) في تخزين كائني رخيص. الاستعلام يضيّق بالوسوم أولًا إلى تيارات (Streams) قليلة ثم يمسح نصها مرشحًا. كلفة أقل بكثير وتشغيل أبسط، مقابل بحث نصي عالمي أبطأ وأضيق من فهرسة كاملة.",
      'LogQL يشبه PromQL عمدًا: محدد {service="checkout", level="error"} ثم مرشح نص |= "declined" أو نفي !=، واستخراج حقول JSON بـ| json ثم مرشح حقل، ودوال مقاييس rate وcount_over_time تحول سجلات إلى سلاسل ترسم وتنبّه. محدد وسوم واسع بلا تضييق يمسح عالمًا ويبطئ؛ ضيّق أولًا دائمًا.',
      "وسوم Loki تيارات: كل تركيبة وسوم تيار مستقل؛ معرّف مستخدم وسمًا يعني ملايين التيارات وانهيارًا كعددية المقاييس تمامًا. وسوم قليلة محدودة: خدمة وبيئة ومستوى وربما مسار مُقالب. الحقول الغنية تبقى في نص JSON تستخرج عند الاستعلام لا في الوسوم.",
    ],
    explanationEn: [
      "Loki inverts the ELK model: it does not index log text, only bounded labels like service, environment, level, and compresses the text itself as chunks in cheap object storage. Queries narrow by labels first to few streams, then scan their text with filters. Far lower cost and simpler operations, for slower narrower global text search than full indexing.",
      'LogQL deliberately resembles PromQL: selector {service="checkout", level="error"}, then text filter |= "declined" or negation !=, JSON field extraction with | json then field filters, and metric functions rate and count_over_time turning logs into chartable, alertable series. A wide label selector without narrowing scans a world and slows; always narrow first.',
      "Loki labels are streams: each label combination is an independent stream; a user-ID label means millions of streams and collapse exactly like metric cardinality. Few bounded labels: service, environment, level, maybe templated route. Rich fields stay in JSON text extracted at query time, not in labels.",
    ],
    sections: [
      {
        title: {
          ar: "مثال سهل أولًا: LogQL من تضييق إلى مرشح إلى مقياس",
          en: "Easy example first: LogQL from narrowing to filter to metric",
        },
        paragraphs: {
          ar: [
            "(1) محدد وسوم خدمة ومستوى. (2) مرشح نص رفض. (3) استخراج حقل سبب. (4) عدّ عبر خمس دقائق مقياسًا يرسم. غيّر الخدمة ولاحظ الاستعلام نفسه يعمل: وسوم موحدة قوة النموذج.",
            "ابدأ دائمًا بمحدد ضيق؛ مرشح نص وحده على كل التيارات بحث بطيء مكلف.",
          ],
          en: [
            "(1) Service and level label selector. (2) Decline text filter. (3) Reason field extraction. (4) Count over five minutes as a chartable metric. Change the service and the same query works: unified labels are the model's power.",
            "Always start with a narrow selector; text filter alone across all streams is slow costly search.",
          ],
        },
        code: {
          language: "logql",
          snippet:
            '# رفض دفع checkout: تضييق وسوم ثم مرشح ثم حقل\n{service="checkout", level="warn"}\n  |= "payment_declined"\n  | json\n  | reason="card_expired"\n# كمقياس يرسم وينبّه:\ncount_over_time({service="checkout"} |= "payment_declined" [5m])',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) تعليق. (2) محدد وسوم يضيّق التيارات. (3) مرشح نص حدث الرفض. (4) استخراج حقول JSON. (5) مرشح سبب دقيق. (6-7) عدّ عبر نافذة يحول سجلات لمقياس لوحة وتنبيه.",
            en: "Line by line: (1) comment. (2) label selector narrowing streams. (3) decline-event text filter. (4) JSON field extraction. (5) precise reason filter. (6-7) windowed count turning logs into dashboard/alert metric.",
          },
          expectedOutput: "matching lines shown; count_over_time result: 182",
        },
      },
      {
        title: {
          ar: "وسوم تيارات محدودة أو انهيار",
          en: "Bounded stream labels or collapse",
        },
        paragraphs: {
          ar: [
            "احسب التيارات: 20 خدمة × 3 بيئات × 4 مستويات = 240 تيارًا صحيًا. أضف معرّف طلب يصبح بلا حد. وكيل الجمع (Promtail/Alloy) يوسم من مصدر معروف لا من نص حر متغير.",
            "راجع عدد التيارات النشطة مقياسًا لصحة Loki نفسه وتنبيه انفجارها.",
          ],
          en: [
            "Compute streams: 20 services × 3 environments × 4 levels = 240 healthy streams. Add request ID and it is unbounded. The collection agent (Promtail/Alloy) labels from known source, not varying free text.",
            "Review active stream count as Loki's own health metric and alert on explosion.",
          ],
        },
        table: {
          title: {
            ar: "قرار: Loki أم ELK/OpenSearch؟",
            en: "Decision: Loki or ELK/OpenSearch?",
          },
          headers: {
            ar: ["الحاجة", "النموذج", "السبب"],
            en: ["Need", "Model", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "أسئلة خدمة ووسوم وحقول معروفة",
                "Loki",
                "كلفة أقل وتشغيل أبسط",
              ],
              cellsEn: [
                "Service/label/known-field questions",
                "Loki",
                "Lower cost, simpler operations",
              ],
            },
            {
              cellsAr: [
                "بحث نصي حر معقد واسع",
                "ELK/OpenSearch",
                "فهرسة كاملة قوة بحث",
              ],
              cellsEn: [
                "Wide complex free-text search",
                "ELK/OpenSearch",
                "Full indexing search power",
              ],
            },
            {
              cellsAr: [
                "احتفاظ طويل بميزانية ضيقة",
                "Loki كائني",
                "نص مضغوط رخيص",
              ],
              cellsEn: [
                "Long retention, tight budget",
                "Loki object storage",
                "Cheap compressed text",
              ],
            },
            {
              cellsAr: [
                "تحقيقات جنائية متكررة معقدة",
                "ELK/OpenSearch",
                "تجميع حقلي غني سريع",
              ],
              cellsEn: [
                "Repeated complex forensic investigations",
                "ELK/OpenSearch",
                "Fast rich field aggregation",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "اختيار النموذج بأسئلة البحث",
          en: "Choosing the model by search questions",
        },
        paragraphs: {
          ar: [
            "أسئلة حقول معروفة وخدمات ووسوم وكلفة حساسة: Loki. بحث نصي حر معقد وتحقيقات جنائية واسعة وميزانية فهرسة: ELK/OpenSearch. كثير من الفرق تبدأ Loki وتضيف فهرسة غنية لنطاق ضيق عند حاجة مثبتة، لا العكس بموضة.",
            "احتفاظ Loki في تخزين كائني رخيص يطول بكلفة أقل؛ احتفاظ مبرر وحذف معلن يبقيان واجبين.",
          ],
          en: [
            "Known-field questions, services, labels, cost sensitivity: Loki. Complex free-text search, wide forensic investigations, indexing budget: ELK/OpenSearch. Many teams start Loki and add rich indexing for a narrow scope on proven need, not the reverse by fashion.",
            "Loki retention in cheap object storage extends at lower cost; justified retention and declared deletion remain duties.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            '# حساب تيارات وسوم قبل الإطلاق\npython3 - <<\'EOF\'\nstreams = 20 * 3 * 4\nprint(f"bounded labels streams = {streams}")\nprint("with request_id label: unbounded -> collapse")\nEOF',
          explanation: {
            ar: "تركيبة وسوم محدودة تيارات صحية؛ معرّف فريد وسمًا انهيار مؤكد.",
            en: "Bounded label combination, healthy streams; unique-ID label, certain collapse.",
          },
          expectedOutput:
            "bounded labels streams = 240\nwith request_id label: unbounded -> collapse",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: ضيّق بالوسوم قبل أي مرشح نص",
            en: "Tip: narrow by labels before any text filter",
          },
          body: {
            ar: "محدد خدمة ومستوى وبيئة يجعل مسح النص صغيرًا سريعًا؛ بحث نصي عالمي عادة مكلفة بطيئة.",
            en: "Service, level, environment selector makes text scan small and fast; global text search is a costly slow habit.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: معرّفات فريدة وسومًا في Loki",
          en: "Mistake: unique IDs as Loki labels",
        },
        body: {
          ar: "انفجار تيارات يطيح بالأداء كعددية المقاييس؛ وسوم محدودة وحقول في النص.",
          en: "Stream explosion downs performance like metric cardinality; bounded labels, fields in text.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مرشح نص بلا محدد وسوم ضيق",
          en: "Mistake: text filter without narrow label selector",
        },
        body: {
          ar: "مسح عالم بطيء مكلف؛ ضيّق خدمة ومستوى وبيئة أولًا.",
          en: "Slow costly world scan; narrow service, level, environment first.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: اختيار ELK شهرة لا أسئلة بحث",
          en: "Mistake: choosing ELK by fame, not search questions",
        },
        body: {
          ar: "فهرسة كاملة فاتورة بلا حاجة مثبتة؛ ابدأ بالأرخص الكافي ورقِّ عند دليل.",
          en: "Full indexing is a bill without proven need; start cheapest sufficient, upgrade on evidence.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: ثلاث استعلامات LogQL",
          en: "Exercise: three LogQL queries",
        },
        prompt: {
          ar: "اكتب: أخطاء بحث آخر ساعة، رفض دفع بسبب بنك، ومعدل أخطاء خدمة api من سجلاتها مقياسًا.",
          en: "Write: search errors last hour, payment declines by bank reason, and api error rate from its logs as a metric.",
        },
        requirements: {
          ar: ["محدد ضيق في كل استعلام.", "استخراج حقل حيث يلزم دقة."],
          en: [
            "Narrow selector in every query.",
            "Field extraction where precision needed.",
          ],
        },
        hint: {
          ar: "قلّد قالب مثال الدرس وبدّل الوسوم والمرشحات.",
          en: "Mirror the lesson template, change labels and filters.",
        },
        solution: {
          language: "logql",
          code: '{service="search", level="error"}\n{service="checkout"} |= "payment_declined" | json | reason="bank_timeout"\nrate({service="api", level="error"}[5m])',
          explanation: {
            ar: "تضييق ومرشح وحقل ومقياس: أدوات LogQL اليومية كاملة.",
            en: "Narrowing, filter, field, metric: complete daily LogQL tools.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: قرار نموذج سجلات لفريقين",
          en: "Exercise: log-model decision for two teams",
        },
        prompt: {
          ar: "قرر Loki أم ELK: (1) فريق صغير أسئلة خدمة وكلفة حساسة، (2) منصة تحقيقات نصية معقدة وميزانية فهرسة. علل بأسئلة بحث.",
          en: "Decide Loki or ELK: (1) small team, service questions, cost-sensitive; (2) platform with complex text investigations and indexing budget. Justify by search questions.",
        },
        requirements: {
          ar: ["قرار لكل فريق بأسئلة بحث صريحة.", "كلفة وتشغيل في التعليل."],
          en: [
            "Decision per team with explicit search questions.",
            "Cost and operations in reasoning.",
          ],
        },
        hint: {
          ar: "النموذج يتبع الأسئلة لا الشهرة.",
          en: "Model follows questions, not fame.",
        },
        solution: {
          language: "bash",
          code: "cat > decision.txt <<'EOF'\nteam1: Loki - bounded labels, cheap object retention, Grafana native\nteam2: OpenSearch - full indexing for complex forensic text search\nEOF\ncat decision.txt",
          explanation: {
            ar: "قرار مبرر بالأسئلة يحمي من فاتورة أو قصور لاحقين.",
            en: "Question-justified decision protects from later bill or shortfall.",
          },
        },
      },
    ],
    takeawaysAr: [
      "Loki يفهرس وسومًا ويضغط نصًا كائنيًا بكلفة أقل.",
      "LogQL تضييق وسوم ثم مرشح ثم حقل ثم مقياس.",
      "وسوم محدودة أو انفجار تيارات وانهيار.",
      "اختيار النموذج بأسئلة البحث والكلفة لا الشهرة.",
      "ابدأ بالأرخص الكافي ورقِّ عند حاجة مثبتة.",
    ],
    takeawaysEn: [
      "Loki indexes labels and compresses text in object storage, cheaper.",
      "LogQL: label narrowing, filter, field, metric.",
      "Bounded labels or stream explosion and collapse.",
      "Choose the model by search questions and cost, not fame.",
      "Start cheapest sufficient; upgrade on proven need.",
    ],
    glossary: [
      {
        term: "Loki",
        definition: {
          ar: "نظام سجلات Grafana بفهرسة وسوم وتخزين كائني.",
          en: "Grafana log system with label indexing and object storage.",
        },
      },
      {
        term: "LogQL",
        definition: {
          ar: "لغة استعلام Loki بمحددات ومرشحات ومقاييس.",
          en: "Loki query language with selectors, filters, metrics.",
        },
      },
      {
        term: "التيار (Stream)",
        definition: {
          ar: "سلسلة سجلات بتركيبة وسوم واحدة.",
          en: "Log series with one label combination.",
        },
      },
      {
        term: "القطعة (Chunk)",
        definition: {
          ar: "نص سجلات مضغوط مخزن كائنيًا.",
          en: "Compressed log text stored in object storage.",
        },
      },
      {
        term: "count_over_time",
        definition: {
          ar: "عدّ أسطر سجل عبر نافذة مقياسًا.",
          en: "Counting log lines over a window as a metric.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '{service="checkout"} |= "payment_declined" | json | reason="card_expired"',
    quiz: [
      {
        questionAr: "ماذا يفهرس Loki؟",
        questionEn: "What does Loki index?",
        optionsAr: [
          "الوسوم فقط، والنص مضغوط كائنيًا",
          "كل كلمة في النص",
          "الصور والمرفقات",
          "المقاييس فقط",
        ],
        optionsEn: [
          "Labels only; text compressed in object storage",
          "Every word in text",
          "Images and attachments",
          "Metrics only",
        ],
        answer: 0,
        explanationAr: "فهرسة وسوم سر كلفته المنخفضة وحد بحثه.",
        explanationEn:
          "Label indexing is the secret of its low cost and search limit.",
      },
      {
        questionAr: "معرّف طلب وسمًا في Loki نتيجته؟",
        questionEn: "Request ID as a Loki label results in?",
        optionsAr: [
          "بحث أسرع دائمًا",
          "انفجار تيارات وانهيار أداء",
          "توفير تخزين",
          "لا أثر",
        ],
        optionsEn: [
          "Always faster search",
          "Stream explosion and performance collapse",
          "Storage saving",
          "No effect",
        ],
        answer: 1,
        explanationAr: "كل تركيبة وسوم تيار؛ الفريد بلا حد.",
        explanationEn:
          "Each label combination is a stream; unique is unbounded.",
      },
      {
        questionAr: "أول خطوة استعلام LogQL صحيحة؟",
        questionEn: "First step of a correct LogQL query?",
        optionsAr: [
          "مرشح نص على كل التيارات",
          "حذف الوسوم",
          "محدد وسوم ضيق بخدمة ومستوى",
          "توسيع الزمن لسنة",
        ],
        optionsEn: [
          "Text filter over all streams",
          "Deleting labels",
          "Narrow label selector by service and level",
          "Widening time to a year",
        ],
        answer: 2,
        explanationAr: "التضييق يجعل مسح النص صغيرًا سريعًا.",
        explanationEn: "Narrowing makes the text scan small and fast.",
      },
      {
        questionAr: "متى يبرر ELK كلفته على Loki؟",
        questionEn: "When does ELK justify its cost over Loki?",
        optionsAr: [
          "أسئلة خدمة بسيطة",
          "ميزانية ضيقة جدًا",
          "شهرة الأداة",
          "بحث نصي حر معقد وتحقيقات واسعة متكررة",
        ],
        optionsEn: [
          "Simple service questions",
          "Very tight budget",
          "Tool fame",
          "Complex free-text search and repeated wide investigations",
        ],
        answer: 3,
        explanationAr: "فهرسة كاملة تُشترى بحاجة بحث مثبتة.",
        explanationEn: "Full indexing is bought with proven search need.",
      },
    ],
  },
];
