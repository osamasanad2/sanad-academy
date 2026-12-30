import type { CourseLesson } from "@/data/course-types";

export const observabilityUnit2Part1Lessons: CourseLesson[] = [
  {
    slug: "prometheus-architecture-scraping-exporters",
    titleAr:
      "Prometheus: معمارية السحب (Pull) والمصدّرات (Exporters) واكتشاف الخدمات وقاعدة السلاسل الزمنية",
    titleEn:
      "Prometheus: Pull Architecture, Exporters, Service Discovery, and the Time-Series Database",
    summaryAr:
      "Prometheus قلب مقاييس المنظومة الحديثة: يسحب (Scrape) نقاط /metrics دوريًا، ويخزن سلاسل زمنية محليًا، ويكتشف الأهداف تلقائيًا. تتعلم معماريته والمصدّرات (Exporters) ووظائف السحب وفحص صحة الأهداف وحدود الاحتفاظ المحلي ومتى تحتاج تخزينًا بعيدًا.",
    summaryEn:
      "Prometheus is the heart of modern metrics: it scrapes /metrics endpoints periodically, stores time series locally, and discovers targets automatically. Learn its architecture, exporters, scrape jobs, target health, local retention limits, and when you need remote storage.",
    duration: "85 دقيقة",
    source: "https://prometheus.io/docs/introduction/overview/",
    prerequisitesAr: [
      "أنواع المقاييس والوسوم والعددية.",
      "HTTP أساسي: طلب واستجابة ومنفذ.",
    ],
    prerequisitesEn: [
      "Metric types, labels, cardinality.",
      "Basic HTTP: request, response, port.",
    ],
    objectivesAr: [
      "شرح نموذج السحب (Pull) ومزاياه وحدوده مقابل الدفع (Push).",
      "وصف مكوّنات Prometheus: سحب وتخزين TSDB واستعلام وتنبيه.",
      "استخدام المصدّرات (Exporters) لقياس أنظمة لا تتكلم Prometheus أصلًا.",
      "إعداد وظيفة سحب واكتشاف خدمات وقراءة صحة الأهداف up.",
      "الحكم على الاحتفاظ المحلي ومتى يلزم تخزين بعيد طويل الأمد.",
    ],
    objectivesEn: [
      "Explain the pull model, its advantages and limits versus push.",
      "Describe Prometheus components: scraping, TSDB storage, querying, alerting.",
      "Use exporters to measure systems that do not natively speak Prometheus.",
      "Configure a scrape job and service discovery, and read target health via up.",
      "Judge local retention and when long-term remote storage is required.",
    ],
    explanationAr: [
      "Prometheus يسحب لا يستقبل: كل 15 ثانية مثلًا يطلب GET ‎/metrics‎ من كل هدف (Target) فيقرأ نصًا بسيطًا: اسم مقياس ووسوم وقيمة. السحب يعني أن Prometheus يعرف أهدافه ويكتشف موتها فورًا حين يفشل السحب، وأن الخدمة لا تحتاج معرفة عنوان المراقبة. الدفع (Push) يصلح للمهام القصيرة والشبكات المغلقة، وله بوابة دفع (Pushgateway) بحذر لأنها تخفي الموت.",
      "المصدّر (Exporter) مترجم: node_exporter يعرّض مقاييس نظام التشغيل، ومصدّرات قواعد البيانات تترجم إحصاءاتها لصيغة Prometheus. قاعدة التخزين TSDB محلية سريعة بضغط ممتاز واحتفاظ افتراضي قصير نسبيًا؛ هي ليست أرشيف سنوات. للاحتفاظ الطويل والتجميع العالمي: تخزين بعيد (Remote Write) إلى أنظمة مثل Thanos أو Mimir أو Cortex، بكلفة وتعقيد يبررهما الحجم.",
      "اكتشاف الخدمات (Service Discovery) يولّد الأهداف من مصدر حقيقة: Kubernetes أو ملفات أو سحابة، فتظهر النسخ الجديدة وتختفي الميتة دون تحرير إعداد يدوي. كل هدف يحمل وسومًا تلقائية: job وinstance، ومقياس up يساوي 1 إن نجح آخر سحب و0 إن فشل؛ تنبيه up==0 أبسط تنبيه غياب وأهمه.",
    ],
    explanationEn: [
      "Prometheus pulls rather than receives: every 15 seconds, say, it GETs /metrics from each target and reads simple text: metric name, labels, value. Pulling means Prometheus knows its targets and detects death immediately when a scrape fails, and services need not know the monitoring address. Push fits short jobs and closed networks, via Pushgateway used carefully because it hides death.",
      "An exporter is a translator: node_exporter exposes operating-system metrics, database exporters translate their statistics into Prometheus format. The TSDB storage is local, fast, excellently compressed, with relatively short default retention; it is not a years-long archive. For long retention and global aggregation: remote write to systems like Thanos, Mimir, or Cortex, whose cost and complexity scale must justify.",
      "Service discovery generates targets from a source of truth — Kubernetes, files, cloud — so new replicas appear and dead ones vanish without manual config edits. Each target carries automatic job and instance labels, and the up metric is 1 if the last scrape succeeded, 0 if it failed; alerting on up==0 is the simplest and most important absence alert.",
    ],
    sections: [
      {
        title: {
          ar: "مثال سهل أولًا: أول سحب وقراءة /metrics",
          en: "Easy example first: first scrape, reading /metrics",
        },
        paragraphs: {
          ar: [
            "(1) إعداد وظيفة سحب لهدف محلي. (2) تشغيل Prometheus بحاوية. (3) فتح واجهته وقراءة up. غيّر المنفذ لهدف ميت ولاحظ up يصبح 0: هكذا يكتشف السحب الموت بنفسه.",
            "صيغة النص بسيطة عمدًا: سطر لكل عينة، اسم ووسوم بين قوسين وقيمة؛ بساطتها سر انتشارها.",
          ],
          en: [
            "(1) Scrape job config for a local target. (2) Run Prometheus in a container. (3) Open its UI and read up. Change the port to a dead target and watch up become 0: that is how pulling detects death itself.",
            "The text format is deliberately simple: one line per sample, name, labels in braces, value; its simplicity is why it spread.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            '# إعداد Prometheus: وظيفة سحب واحدة للتعلم\nglobal:\n  scrape_interval: 15s\nscrape_configs:\n  - job_name: "prometheus"\n    static_configs:\n      - targets: ["localhost:9090"]\n  - job_name: "node"\n    static_configs:\n      - targets: ["localhost:9100"]',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1-2) سحب كل 15 ثانية. (3-6) وظيفة تراقب Prometheus نفسه على 9090. (7-9) وظيفة node_exporter على 9100. شغّله وافتح localhost:9090 ثم اسأل up لترى هدفين حيين.",
            en: "Line by line: (1-2) scrape every 15s. (3-6) job monitoring Prometheus itself on 9090. (7-9) node_exporter job on 9100. Run it, open localhost:9090, query up to see two live targets.",
          },
          expectedOutput: 'up{job="node"} 1\nup{job="prometheus"} 1',
        },
      },
      {
        title: {
          ar: "المصدّرات: ترجمة لا سحر",
          en: "Exporters: translation, not magic",
        },
        paragraphs: {
          ar: [
            "node_exporter للعقدة، ومصدّر قاعدة بيانات لاتصالاتها واستعلاماتها البطيئة، وblackbox_exporter لفحص خارجي كشهادات TLS وزمن DNS. كل مصدّر عملية إضافية تُراقب وتُحدّث وتُحمى؛ لا تثبّت مصدّرًا بلا سؤال يجيبه.",
            "بعض الأنظمة تعرّض /metrics أصلًا؛ فضّل الأصلي على المصدّر حيث وجد لصيانة أقل وسمات أغنى.",
          ],
          en: [
            "node_exporter for the node, a database exporter for connections and slow queries, blackbox_exporter for external checks like TLS certificates and DNS time. Each exporter is another process to monitor, update, and protect; never install one without a question it answers.",
            "Some systems expose /metrics natively; prefer native over exporter where available for less maintenance and richer labels.",
          ],
        },
        table: {
          title: {
            ar: "قرار: سحب أم دفع أم مصدّر؟",
            en: "Decision: pull, push, or exporter?",
          },
          headers: {
            ar: ["الحالة", "الأسلوب", "السبب"],
            en: ["Situation", "Style", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "خدمة طويلة العمر بمنفذ",
                "سحب مباشر",
                "اكتشاف موت فوري",
              ],
              cellsEn: [
                "Long-lived service with a port",
                "Direct pull",
                "Immediate death detection",
              ],
            },
            {
              cellsAr: [
                "مهمة قصيرة تنتهي بسرعة",
                "دفع بحذر",
                "قد تموت قبل أول سحب",
              ],
              cellsEn: [
                "Short job ending quickly",
                "Push, carefully",
                "May die before first scrape",
              ],
            },
            {
              cellsAr: [
                "قاعدة بيانات لا تتكلم Prometheus",
                "مصدّر",
                "ترجمة إحصاءاتها لصيغته",
              ],
              cellsEn: [
                "Database not speaking Prometheus",
                "Exporter",
                "Translate its statistics to the format",
              ],
            },
            {
              cellsAr: [
                "فحص شهادة TLS خارجي",
                "blackbox_exporter",
                "قياس من منظور خارجي",
              ],
              cellsEn: [
                "External TLS certificate check",
                "blackbox_exporter",
                "Measure from an outside viewpoint",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "حدود المحلي ومتى تتوسع",
          en: "Local limits and when to scale out",
        },
        paragraphs: {
          ar: [
            "Prometheus واحد يكفي فرقًا كثيرة طويلًا: ملايين السلاسل على خادم محترم. علامات التوسع: احتفاظ أطول من أسابيع، عناقيد متعددة تحتاج رؤية عالمية، توفر عالٍ بلا فقد عند موت الخادم. عندها Thanos أو Mimir، لا قبلها بموضة.",
            "زوج Prometheus مكرر يسحب الأهداف نفسها توفر بسيط شائع، مع إلغاء تكرار تنبيهات في Alertmanager.",
          ],
          en: [
            "One Prometheus serves many teams for long: millions of series on a decent server. Scale signals: retention beyond weeks, multiple clusters needing a global view, high availability without loss on server death. Then Thanos or Mimir — not before, by fashion.",
            "A duplicated Prometheus pair scraping the same targets is common simple HA, with alert deduplication in Alertmanager.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            '# صيغة التعريض النصية كما يقرأها السحب\ncat <<\'EOF\'\n# HELP http_requests_total Total HTTP requests\n# TYPE http_requests_total counter\nhttp_requests_total{method="GET",status="200"} 1027\nhttp_requests_total{method="POST",status="500"} 3\nEOF',
          explanation: {
            ar: "اسم ووسوم وقيمة لكل عينة؛ العدّاد يُقرأ معدلًا في الاستعلام لا خامًا.",
            en: "Name, labels, value per sample; the counter is read as a rate in queries, not raw.",
          },
          expectedOutput:
            'http_requests_total{method="GET",status="200"} 1027\nhttp_requests_total{method="POST",status="500"} 3',
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: up==0 أول تنبيه تكتبه",
            en: "Tip: up==0 is the first alert you write",
          },
          body: {
            ar: "قبل أي تنبيه ذكي، نبّه على موت الأهداف وصمتها؛ أذكى الاستعلامات لا قيمة لها على بيانات غائبة.",
            en: "Before any clever alert, alert on target death and silence; the cleverest queries are worthless on absent data.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: Pushgateway لكل شيء",
          en: "Mistake: Pushgateway for everything",
        },
        body: {
          ar: "الدفع يخفي موت الخدمات ويترك قيمًا شبحية؛ السحب أصل والدفع استثناء مهام قصيرة.",
          en: "Push hides service death and leaves ghost values; pull is the default, push the short-job exception.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مصدّرات بلا سؤال ولا مالك",
          en: "Mistake: exporters without question or owner",
        },
        body: {
          ar: "كل مصدّر سطح هجوم وصيانة وعددية؛ ثبّت ما يجيب سؤال حادث فقط.",
          en: "Each exporter is attack surface, maintenance, and cardinality; install only what answers an incident question.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: احتفاظ محلي كأرشيف سنوات",
          en: "Mistake: local retention as a years-long archive",
        },
        body: {
          ar: "TSDB المحلية قصيرة الأفق؛ احتفاظ طويل قرار تخزين بعيد وكلفة صريحة.",
          en: "Local TSDB is short-horizon; long retention is a remote-storage and explicit-cost decision.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: وظيفتا سحب وفحص صحة",
          en: "Exercise: two scrape jobs and health check",
        },
        prompt: {
          ar: "اكتب إعداد سحب لخدمة api على 8080 وnode_exporter على 9100 بفاصل 15s، واذكر استعلام صحة الأهداف ونتيجته المتوقعة.",
          en: "Write scrape config for an api service on 8080 and node_exporter on 9100 at 15s, and give the target-health query with expected result.",
        },
        requirements: {
          ar: ["إعداد YAML صحيح البنية.", "استعلام up ونتيجة متوقعة حرفية."],
          en: [
            "Structurally valid YAML config.",
            "up query with literal expected result.",
          ],
        },
        hint: {
          ar: "قلّد بنية مثال الدرس وبدّل الأسماء والمنافذ.",
          en: "Mirror the lesson structure, change names and ports.",
        },
        solution: {
          language: "yaml",
          code: 'global:\n  scrape_interval: 15s\nscrape_configs:\n  - job_name: "api"\n    static_configs: [{targets: ["localhost:8080"]}]\n  - job_name: "node"\n    static_configs: [{targets: ["localhost:9100"]}]\n# query: up  ->  up{job="api"} 1, up{job="node"} 1',
          explanation: {
            ar: "وظائف مسماة بوسم job تجعل كل استعلام لاحق قابلًا للتقطيع.",
            en: "Named jobs with the job label make every later query sliceable.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: قرار توسع مبرر",
          en: "Exercise: justified scaling decision",
        },
        prompt: {
          ar: "فريق بعنقود واحد واحتفاظ 15 يومًا يكفيه: هل يثبّت Mimir؟ وفريق بثلاثة عناقيد واحتفاظ سنة وتقارير عالمية؟ علل.",
          en: "Team with one cluster, 15-day retention suffices: install Mimir? Team with three clusters, one-year retention, global reports? Justify.",
        },
        requirements: {
          ar: [
            "قرار لكل فريق بعلامات توسع صريحة.",
            "كلفة وتعقيد في التعليل لا موضة.",
          ],
          en: [
            "Decision per team with explicit scale signals.",
            "Cost and complexity in reasoning, not fashion.",
          ],
        },
        hint: {
          ar: "التوسع عند علامة لا عند حماس.",
          en: "Scale on signals, not enthusiasm.",
        },
        solution: {
          language: "bash",
          code: "cat > scale.txt <<'EOF'\nteam1: single Prometheus (+replica pair); no Mimir needed\nteam2: remote storage (Mimir/Thanos) justified by retention+global view\nEOF\ncat scale.txt",
          explanation: {
            ar: "بساطة كافية أرخص وأوثق من منصة موزعة بلا حاجة.",
            en: "Sufficient simplicity is cheaper and more reliable than an unneeded distributed platform.",
          },
        },
      },
    ],
    takeawaysAr: [
      "Prometheus يسحب فيكتشف الموت، والدفع استثناء حذر.",
      "المصدّر مترجم يُثبّت بسؤال ومالك فقط.",
      "اكتشاف الخدمات يولّد الأهداف من مصدر حقيقة.",
      "up==0 أبسط تنبيه غياب وأهمه.",
      "احتفاظ طويل وعالمي قرار تخزين بعيد بكلفة.",
    ],
    takeawaysEn: [
      "Prometheus pulls and detects death; push is a careful exception.",
      "An exporter is a translator installed only with question and owner.",
      "Service discovery generates targets from a source of truth.",
      "up==0 is the simplest and most important absence alert.",
      "Long global retention is a remote-storage decision with cost.",
    ],
    glossary: [
      {
        term: "السحب (Scrape)",
        definition: {
          ar: "طلب Prometheus دوريًا نقطة /metrics من هدف.",
          en: "Prometheus periodically requesting a target's /metrics.",
        },
      },
      {
        term: "المصدّر (Exporter)",
        definition: {
          ar: "مترجم إحصاءات نظام لصيغة Prometheus.",
          en: "Translator of a system's statistics into Prometheus format.",
        },
      },
      {
        term: "اكتشاف الخدمات (Service Discovery)",
        definition: {
          ar: "توليد الأهداف تلقائيًا من مصدر حقيقة.",
          en: "Generating targets automatically from a source of truth.",
        },
      },
      {
        term: "TSDB",
        definition: {
          ar: "قاعدة بيانات سلاسل زمنية محلية في Prometheus.",
          en: "Prometheus local time-series database.",
        },
      },
      {
        term: "التخزين البعيد (Remote Write)",
        definition: {
          ar: "إرسال العينات لنظام احتفاظ طويل عالمي.",
          en: "Sending samples to a long-term global retention system.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "print('up{job=\"api\"} 1  # scrape health first')",
    quiz: [
      {
        questionAr: "ميزة جوهرية لنموذج السحب؟",
        questionEn: "Core advantage of the pull model?",
        optionsAr: [
          "اكتشاف موت الهدف عند فشل السحب فورًا",
          "لا يحتاج شبكة",
          "يخفي الأهداف الميتة",
          "يلغي الوسوم",
        ],
        optionsEn: [
          "Immediate target-death detection on scrape failure",
          "Needs no network",
          "Hides dead targets",
          "Removes labels",
        ],
        answer: 0,
        explanationAr: "الساحب يعرف أهدافه فيلاحظ غيابها.",
        explanationEn: "The puller knows its targets and notices absence.",
      },
      {
        questionAr: "متى يصلح الدفع Pushgateway؟",
        questionEn: "When does Pushgateway fit?",
        optionsAr: [
          "كل الخدمات دائمًا",
          "مهام قصيرة قد تموت قبل أول سحب",
          "بديل اكتشاف الخدمات",
          "إخفاء موت الخدمات",
        ],
        optionsEn: [
          "All services always",
          "Short jobs that may die before first scrape",
          "Replacement for service discovery",
          "Hiding service death",
        ],
        answer: 1,
        explanationAr: "استثناء حذر لا أصل؛ الدفع يخفي الموت.",
        explanationEn:
          "A careful exception, not the default; push hides death.",
      },
      {
        questionAr: 'up{job="api"} يساوي 0 يعني؟',
        questionEn: 'up{job="api"} equals 0 means?',
        optionsAr: [
          "لا طلبات مستخدمين",
          "الخدمة سريعة جدًا",
          "آخر سحب للهدف فشل: ميت أو لا يرد",
          "الوسوم ناقصة فقط",
        ],
        optionsEn: [
          "No user requests",
          "Service is very fast",
          "Last scrape failed: dead or unresponsive",
          "Only labels missing",
        ],
        answer: 2,
        explanationAr: "up صحة سحب لا حركة مستخدمين.",
        explanationEn: "up is scrape health, not user traffic.",
      },
      {
        questionAr: "علامة تبرر تخزينًا بعيدًا كMimir؟",
        questionEn: "Signal justifying remote storage like Mimir?",
        optionsAr: [
          "فريق صغير عنقود واحد",
          "حماس للتقنية",
          "رسم أجمل",
          "احتفاظ سنة ورؤية عالمية لعناقيد متعددة",
        ],
        optionsEn: [
          "Small team, one cluster",
          "Tech enthusiasm",
          "Prettier charts",
          "One-year retention and global view across clusters",
        ],
        answer: 3,
        explanationAr: "التوسع بعلامات حجم واحتفاظ لا بموضة.",
        explanationEn: "Scale on volume/retention signals, not fashion.",
      },
    ],
  },
  {
    slug: "promql-fundamentals-selectors-rate",
    titleAr:
      "PromQL أساسيات (PromQL Fundamentals): محددات ومعدلات وتجميع ونوافذ زمنية",
    titleEn:
      "PromQL Fundamentals: Selectors, Rates, Aggregation, and Time Windows",
    summaryAr:
      "PromQL لغة استعلام Prometheus: محددات فورية ونطاقية، دوال معدل rate وirate، تجميع sum by، وعمليات حسابية بين السلاسل. تبني استعلامات إنتاجية حقيقية: معدل طلبات ونسبة أخطاء، وتقرأ نتائجها حرفيًا وتتجنب فخاخ النوافذ القصيرة.",
    summaryEn:
      "PromQL is Prometheus's query language: instant and range selectors, rate and irate, sum by aggregation, and arithmetic between series. Build real production queries — request rate and error ratio — read their literal results, and avoid short-window traps.",
    duration: "90 دقيقة",
    source: "https://prometheus.io/docs/prometheus/latest/querying/basics/",
    prerequisitesAr: [
      "Prometheus والسحب والعدّادات والوسوم.",
      "نسبة مئوية وقسمة بسيطة.",
    ],
    prerequisitesEn: [
      "Prometheus, scraping, counters, labels.",
      "Percentages and simple division.",
    ],
    objectivesAr: [
      "كتابة محددات بوسوم مطابقة ونفي وتعبير منتظم.",
      "اشتقاق معدل عدّاد بـrate على نافذة مناسبة وتفسيره.",
      "تجميع السلاسل بـsum by وwithout دون فقد أبعاد مهمة.",
      "بناء نسبة أخطاء صحيحة من عدّادين بنفس النوافذ والوسوم.",
      "تجنب فخاخ: نافذة أقصر من السحب، وقسمة على صفر، وعدّاد خام.",
    ],
    objectivesEn: [
      "Write selectors with label matchers, negation, and regex.",
      "Derive counter rate with rate over a suitable window and interpret it.",
      "Aggregate with sum by/without without losing important dimensions.",
      "Build a correct error ratio from two counters with matching windows/labels.",
      "Avoid traps: window shorter than scrape interval, division by zero, raw counters.",
    ],
    explanationAr: [
      'المحدد الفوري http_requests_total{job="api",status=~"5.."} يختار سلاسل مطابقة الآن؛ المحدد النطاقي [5m] يختار عينات آخر خمس دقائق مدخلًا للدوال. المطابقات: = يساوي، != لا يساوي، =~ تعبير منتظم، !~ نفيه. كل استعلام إنتاجي يبدأ بتضييق صحيح: خدمة وبيئة ونطاق، لا مسح العالم كله.',
      "rate(counter[5m]) معدل زيادة العدّاد في الثانية محسوبًا من عينات النافذة ومعالجًا إعادة التشغيل؛ هو الرقم الذي ترسمه وتنبّه عليه. نافذة 5 دقائق بسحب 15 ثانية تعطي نحو 20 عينة: ثابتة ومتأخرة قليلًا. irate يستخدم آخر عينتين: سريع الاستجابة صاخب، للتشخيص لا للتنبيه غالبًا. نافذة أقصر من ضعف فاصل السحب تعطي فراغات وكذبًا.",
      "التجميع sum by (status) (rate(...)) يجمع عبر كل الأبعاد عدا الحالة؛ without عكسها. نسبة الأخطاء قسمة معدل أخطاء على معدل كل: البسط والمقام بنفس النافذة والتجميع وإلا نسبة مشوهة. احذر قسمة على صفر عند غياب الحركة: نسبة بلا حركة ليست صفرًا ولا مئة، هي «لا بيانات» ويجب أن يتعامل التنبيه معها بوعي.",
    ],
    explanationEn: [
      'An instant selector http_requests_total{job="api",status=~"5.."} picks matching series now; a range selector [5m] picks last-five-minutes samples as function input. Matchers: = equals, != not equals, =~ regex, !~ negated regex. Every production query starts with correct narrowing: service, environment, scope — not scanning the world.',
      "rate(counter[5m]) is the counter's per-second increase from window samples, handling restarts; it is the number you chart and alert on. A 5-minute window at 15s scrape gives about 20 samples: stable, slightly lagging. irate uses the last two samples: responsive and noisy, for diagnosis not alerting usually. A window shorter than twice the scrape interval yields gaps and lies.",
      "Aggregation sum by (status) (rate(...)) sums across all dimensions except status; without is the inverse. Error ratio divides error rate by total rate: numerator and denominator with same window and aggregation or the ratio distorts. Beware division by zero with no traffic: a ratio without traffic is neither zero nor a hundred, it is 'no data', and alerts must handle it consciously.",
    ],
    sections: [
      {
        title: {
          ar: "مثال سهل أولًا: معدل طلبات ونسبة أخطاء",
          en: "Easy example first: request rate and error ratio",
        },
        paragraphs: {
          ar: [
            "(1) معدل كل الطلبات. (2) معدل أخطاء 5xx. (3) قسمتهما نسبة. غيّر النافذة من 5m إلى 1m ولاحظ تذبذب النسبة: نافذة قصيرة صاخبة، طويلة ثابتة متأخرة؛ اختر بوعي لا عادة.",
            "اقرأ النتيجة حرفيًا: 0.003 تعني 0.3% من الطلبات أخطاء خادم، لا 3 أخطاء.",
          ],
          en: [
            "(1) Total request rate. (2) 5xx error rate. (3) Their ratio. Change the window from 5m to 1m and watch the ratio jitter: short windows are noisy, long ones stable and lagging; choose consciously, not by habit.",
            "Read the result literally: 0.003 means 0.3% of requests are server errors, not 3 errors.",
          ],
        },
        code: {
          language: "promql",
          snippet:
            '# معدل طلبات api في الثانية (نافذة 5 دقائق)\nsum(rate(http_requests_total{job="api"}[5m]))\n# نسبة أخطاء 5xx\nsum(rate(http_requests_total{job="api",status=~"5.."}[5m]))\n  / sum(rate(http_requests_total{job="api"}[5m]))',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) تعليق. (2) معدل كل طلبات api مجمعًا. (3) تعليق. (4) معدل أخطاء الخادم فقط بتعبير منتظم 5... (5) قسمة على الكل بنفس النافذة: نسبة أخطاء صحيحة البنية.",
            en: "Line by line: (1) comment. (2) total api request rate aggregated. (3) comment. (4) server-error rate only via regex 5... (5) divide by total with same window: a structurally correct error ratio.",
          },
          expectedOutput: "245.6\n0.0031",
        },
      },
      {
        title: {
          ar: "تجميع يحفظ البعد الذي تحتاجه",
          en: "Aggregation preserving the dimension you need",
        },
        paragraphs: {
          ar: [
            "sum(rate(...)) رقم عالمي واحد يخفي أي خدمة تحترق. sum by (service) يبقي الخدمة، وby (service, route) يبقي المسار بعدد سلاسل أكبر. كل بعد تبقيه كلفة رسم وتنبيه؛ أبقِ ما ستتصرف بناء عليه.",
            "topk(5, ...) يرتب الأعلى للتشخيص السريع، لكنه خطر في التنبيه لأن عضوية القمة تتغير.",
          ],
          en: [
            "sum(rate(...)) is one global number hiding which service burns. sum by (service) keeps service; by (service, route) keeps route at more series. Every kept dimension costs chart and alert complexity; keep what you will act on.",
            "topk(5, ...) ranks highest for quick diagnosis, but is dangerous in alerts because top membership changes.",
          ],
        },
        table: {
          title: {
            ar: "قرار: أي نافذة معدل؟",
            en: "Decision: which rate window?",
          },
          headers: {
            ar: ["الهدف", "النافذة", "المقايضة"],
            en: ["Goal", "Window", "Trade-off"],
          },
          rows: [
            {
              cellsAr: [
                "تنبيه إنتاجي ثابت",
                "5m بسحب 15s",
                "تأخر دقائق مقابل ثبات",
              ],
              cellsEn: [
                "Stable production alert",
                "5m at 15s scrape",
                "Minutes of lag for stability",
              ],
            },
            {
              cellsAr: [
                "تشخيص لحظي أثناء حادث",
                "1m أو irate",
                "صخب مقابل سرعة رؤية",
              ],
              cellsEn: [
                "Live diagnosis during incident",
                "1m or irate",
                "Noise for speed of sight",
              ],
            },
            {
              cellsAr: ["تقرير يومي اتجاه", "1h", "نعومة تخفي قممًا قصيرة"],
              cellsEn: [
                "Daily trend report",
                "1h",
                "Smoothness hides short peaks",
              ],
            },
            {
              cellsAr: [
                "نافذة 10s بسحب 15s",
                "ممنوعة عمليًا",
                "فراغات وكذب قياس",
              ],
              cellsEn: [
                "10s window at 15s scrape",
                "Practically forbidden",
                "Gaps and measurement lies",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "عمليات بين السلاسل ومطابقة الوسوم",
          en: "Operations between series and label matching",
        },
        paragraphs: {
          ar: [
            "قسمة سلسلتين تتطلب وسومًا متطابقة بعد التجميع؛ اختلاف بعد واحد يعطي فراغًا صامتًا يبدو «لا مشكلة». عند فراغ غير متوقع، افحص وسوم البسط والمقام أولًا قبل اتهام البيانات.",
            "on وgroup_left أدوات متقدمة لمطابقة جزئية؛ استخدمها بوعي ووثّق سببها في الاستعلام المحفوظ.",
          ],
          en: [
            "Dividing two series requires matching labels after aggregation; one differing dimension yields silent emptiness looking like 'no problem'. On unexpected emptiness, inspect numerator and denominator labels before blaming data.",
            "on and group_left are advanced partial-matching tools; use them consciously and document why in the saved query.",
          ],
        },
        code: {
          language: "promql",
          snippet:
            '# معدل أخطاء لكل خدمة: البعد محفوظ للتصرف\nsum by (service) (\n  rate(http_requests_total{status=~"5.."}[5m])\n)',
          explanation: {
            ar: "تجميع يبقي الخدمة فيرى المناوب أي خدمة تحترق لا رقمًا عالميًا أعمى.",
            en: "Aggregation keeping service so the on-call sees which service burns, not a blind global number.",
          },
          expectedOutput: '{service="checkout"} 4.2\n{service="search"} 0.1',
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: فراغ الاستعلام ليس صفرًا مطمئنًا",
            en: "Warning: an empty query result is not a reassuring zero",
          },
          body: {
            ar: "وسوم غير متطابقة أو هدف ميت يعطيان فراغًا يبدو سلامة؛ تحقق من up ووجود السلاسل قبل الاحتفال.",
            en: "Mismatched labels or a dead target yield emptiness looking like health; verify up and series existence before celebrating.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: تنبيه على عدّاد خام أو irate صاخب",
          en: "Mistake: alerting on raw counters or noisy irate",
        },
        body: {
          ar: "رسم صاعد أو قفزات عينتين توقظ بلا معنى؛ rate بنافذة مناسبة أصل التنبيه.",
          en: "Climbing charts or two-sample jumps wake without meaning; rate with a suitable window is the alerting basis.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: بسط ومقام بنوافذ أو تجميع مختلف",
          en: "Mistake: numerator/denominator with different windows or aggregation",
        },
        body: {
          ar: "نسبة مشوهة تبدو دقيقة؛ وحّد النافذة والتجميع دائمًا.",
          en: "A distorted ratio looking precise; always unify window and aggregation.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تجميع يمحو بعد التصرف",
          en: "Mistake: aggregation erasing the action dimension",
        },
        body: {
          ar: "رقم عالمي لا يقول أي خدمة تحترق؛ أبقِ service في by.",
          en: "A global number does not say which service burns; keep service in by.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: ثلاث استعلامات إنتاجية",
          en: "Exercise: three production queries",
        },
        prompt: {
          ar: "اكتب: معدل طلبات checkout، نسبة أخطائه، ومعدل أخطاء كل مسار فيه. كلها نافذة 5m.",
          en: "Write: checkout request rate, its error ratio, and per-route error rate within it. All 5m windows.",
        },
        requirements: {
          ar: ["محددات مضيقة بالخدمة.", "نسبة بنفس النافذة والتجميع."],
          en: [
            "Selectors narrowed by service.",
            "Ratio with same window and aggregation.",
          ],
        },
        hint: {
          ar: "ابدأ من قالب مثال الدرس وبدّل الوسوم.",
          en: "Start from the lesson template, change labels.",
        },
        solution: {
          language: "promql",
          code: 'sum(rate(http_requests_total{service="checkout"}[5m]))\nsum(rate(http_requests_total{service="checkout",status=~"5.."}[5m]))\n  / sum(rate(http_requests_total{service="checkout"}[5m]))\nsum by (route) (rate(http_requests_total{service="checkout",status=~"5.."}[5m]))',
          explanation: {
            ar: "ثلاثة استعلامات تغطي حجمًا ونسبة ومكانًا: أسئلة الحادث الأولى.",
            en: "Three queries covering volume, ratio, and location: the first incident questions.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: شخّص استعلامًا فارغًا",
          en: "Exercise: diagnose an empty query",
        },
        prompt: {
          ar: "نسبة أخطاء تعيد فراغًا بينما الخدمة تعمل. اذكر 4 أسباب محتملة وفحصًا لكل.",
          en: "An error ratio returns empty while the service works. Give 4 possible causes and a check for each.",
        },
        requirements: {
          ar: ["أسباب وسوم وهدف ونافذة وبيانات.", "فحص عملي محدد لكل سبب."],
          en: [
            "Label, target, window, and data causes.",
            "Concrete practical check per cause.",
          ],
        },
        hint: {
          ar: "الفراغ رسالة لا غياب رسالة.",
          en: "Emptiness is a message, not absence of one.",
        },
        solution: {
          language: "bash",
          code: "cat > empty.txt <<'EOF'\n1 label mismatch num/den -> inspect series labels both sides\n2 target dead -> up{service=\"checkout\"}\n3 window < scrape interval -> widen to 5m\n4 no 5xx series yet -> check status label values present\nEOF\ncat empty.txt",
          explanation: {
            ar: "تشخيص الفراغ مهارة PromQL يومية لا تقل عن كتابة الاستعلام.",
            en: "Diagnosing emptiness is a daily PromQL skill equal to writing queries.",
          },
        },
      },
    ],
    takeawaysAr: [
      "محدد مضيق ثم معدل ثم تجميع: ترتيب الاستعلام الصحيح.",
      "rate بنافذة مناسبة أصل الرسم والتنبيه، لا الخام ولا irate.",
      "نسبة الأخطاء بسط ومقام موحدا النافذة والتجميع.",
      "أبقِ بعد التصرف في التجميع كالخدمة.",
      "الفراغ ليس صفرًا؛ شخّصه ولا تحتفل به.",
    ],
    takeawaysEn: [
      "Narrowing selector, then rate, then aggregation: correct query order.",
      "rate with a suitable window is the chart/alert basis, not raw or irate.",
      "Error ratio: numerator and denominator unified in window and aggregation.",
      "Keep the action dimension in aggregation, like service.",
      "Empty is not zero; diagnose it, do not celebrate it.",
    ],
    glossary: [
      {
        term: "المحدد (Selector)",
        definition: {
          ar: "اختيار سلاسل باسم ووسوم مطابقة.",
          en: "Selecting series by name and label matchers.",
        },
      },
      {
        term: "المحدد النطاقي (Range Selector)",
        definition: {
          ar: "عينات نافذة زمنية مدخلًا للدوال مثل [5m].",
          en: "Time-window samples as function input, e.g. [5m].",
        },
      },
      {
        term: "rate",
        definition: {
          ar: "معدل زيادة عدّاد في الثانية من نافذة.",
          en: "Counter per-second increase rate from a window.",
        },
      },
      {
        term: "التجميع (Aggregation)",
        definition: {
          ar: "دمج سلاسل بـsum by مع حفظ أبعاد مختارة.",
          en: "Combining series with sum by keeping chosen dimensions.",
        },
      },
      {
        term: "نسبة الأخطاء (Error Ratio)",
        definition: {
          ar: "معدل أخطاء مقسومًا على معدل كل الطلبات.",
          en: "Error rate divided by total request rate.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: 'sum(rate(http_requests_total{job="api"}[5m]))  # 245.6 req/s',
    quiz: [
      {
        questionAr: "لماذا rate لا قيمة العدّاد الخام؟",
        questionEn: "Why rate, not the raw counter value?",
        optionsAr: [
          "الخام تراكمي بلا معنى؛ المعدل إشارة الحركة",
          "الخام أبطأ حسابيًا فقط",
          "rate يخفي الأخطاء",
          "العدّاد ممنوع رسمه قانونًا",
        ],
        optionsEn: [
          "Raw is cumulative and meaningless; rate is the traffic signal",
          "Raw is only slower to compute",
          "rate hides errors",
          "Charting counters is legally banned",
        ],
        answer: 0,
        explanationAr: "معنى العدّاد في سرعة زيادته.",
        explanationEn: "A counter's meaning is its increase speed.",
      },
      {
        questionAr: "نافذة rate قدرها 10s وسحب كل 15s. المشكلة؟",
        questionEn: "rate window 10s, scrape every 15s. Problem?",
        optionsAr: [
          "دقة مفرطة",
          "عينات غير كافية: فراغات وقيم كاذبة",
          "كلفة تخزين فقط",
          "لا مشكلة إطلاقًا",
        ],
        optionsEn: [
          "Excessive accuracy",
          "Insufficient samples: gaps and false values",
          "Storage cost only",
          "No problem at all",
        ],
        answer: 1,
        explanationAr:
          "النافذة تحتاج عينات عدة؛ قاعدة عملية أربعة أضعاف السحب على الأقل للتنبيه.",
        explanationEn:
          "Windows need several samples; a practical rule is at least 4x scrape interval for alerting.",
      },
      {
        questionAr: "نسبة أخطاء ببسط 5m ومقام 1h. الحكم؟",
        questionEn:
          "Error ratio with 5m numerator and 1h denominator. Verdict?",
        optionsAr: [
          "أدق لطول المقام",
          "صحيحة دائمًا",
          "نسبة مشوهة؛ وحّد النافذة",
          "أسرع استجابة بلا ثمن",
        ],
        optionsEn: [
          "More accurate via long denominator",
          "Always correct",
          "Distorted ratio; unify the window",
          "Faster response at no cost",
        ],
        answer: 2,
        explanationAr: "اختلاف النوافذ يقارن لحظتين مختلفتين.",
        explanationEn: "Different windows compare different moments.",
      },
      {
        questionAr: "sum(rate(...)) بلا by في تنبيه أخطاء عيبه؟",
        questionEn: "sum(rate(...)) without by in an error alert: flaw?",
        optionsAr: [
          "أبطأ دائمًا",
          "يمنع التنبيه",
          "يمحو البيانات",
          "لا يعرف المناوب أي خدمة تحترق",
        ],
        optionsEn: [
          "Always slower",
          "Prevents alerting",
          "Erases data",
          "On-call cannot tell which service burns",
        ],
        answer: 3,
        explanationAr: "بعد التصرف يجب أن يبقى في التجميع.",
        explanationEn: "The action dimension must survive aggregation.",
      },
    ],
  },
  {
    slug: "promql-advanced-histograms-recording-rules",
    titleAr:
      "PromQL متقدم (Advanced PromQL): مدرّجات ونسب مئوية وقواعد تسجيل وتنبيه ونوافذ مقارنة",
    titleEn:
      "Advanced PromQL: Histograms, Percentiles, Recording and Alerting Rules, Comparison Windows",
    summaryAr:
      "تستخرج p95 من مدرّجات بـhistogram_quantile، وتقارن اليوم بالأمس بـoffset، وتبني قواعد تسجيل (Recording Rules) تحسب مسبقًا ما يُستعلم كثيرًا، وقواعد تنبيه بمدة استمرار for تمنع الرفرفة. هذه أدوات الاستعلام الإنتاجي اليومي.",
    summaryEn:
      "Extract p95 from histograms with histogram_quantile, compare today with yesterday via offset, build recording rules precomputing frequent queries, and alerting rules with for duration preventing flapping. These are daily production query tools.",
    duration: "90 دقيقة",
    source: "https://prometheus.io/docs/prometheus/latest/querying/functions/",
    prerequisitesAr: [
      "PromQL أساسيات: محددات وrate وتجميع.",
      "المدرّج التكراري ودلاؤه والنسب المئوية.",
    ],
    prerequisitesEn: [
      "PromQL basics: selectors, rate, aggregation.",
      "Histograms, buckets, percentiles.",
    ],
    objectivesAr: [
      "حساب p95 زمن من مدرّج بـhistogram_quantile تجميعًا صحيحًا للدلاء.",
      "مقارنة فترات بـoffset وكشف انحراف الحركة عن المعتاد.",
      "بناء قواعد تسجيل لاستعلامات ثقيلة متكررة وتسميتها باتفاقية.",
      "كتابة قاعدة تنبيه بمدة for ووسوم خطورة وتعليقات قابلة للتصرف.",
      "تجنب فخاخ: تجميع دلاء بلا le، ومتوسط نسب مئوية، وقواعد بلا مالك.",
    ],
    objectivesEn: [
      "Compute p95 latency from a histogram with histogram_quantile and correct bucket aggregation.",
      "Compare periods with offset and detect traffic deviation from normal.",
      "Build recording rules for heavy repeated queries with naming convention.",
      "Write an alerting rule with for duration, severity labels, and actionable annotations.",
      "Avoid traps: bucket aggregation without le, averaging percentiles, ownerless rules.",
    ],
    explanationAr: [
      "المدرّج يعرّض سلاسل دلاء _bucket بوسم le حد الدلو، و_sum و_count. حساب p95: histogram_quantile(0.95, sum by (le) (rate(duration_bucket[5m]))) — التجميع يحفظ le حتمًا وإلا دلاء مخلوطة بلا معنى. النتيجة تقدير داخل دلو؛ دقة العتبة من كثافة الدلاء حولها كما تعلمت في درس المقاييس.",
      "offset يقارن بزمن مضى: معدل اليوم مقابل الأسبوع الماضي بنفس الساعة يكشف هبوط حركة صامتًا لا تراه عتبة مطلقة. لكن المقارنة التاريخية تكذب في عطلات وحملات؛ استخدمها إشارة تحقيق لا حكمًا وحيدًا، ووثّق استثناءاتها في التنبيه.",
      "قواعد التسجيل (Recording Rules) تحسب استعلامًا ثقيلًا دوريًا وتحفظه سلسلة جديدة باسم اتفاقي مثل job:http_requests:rate5m؛ لوحات وتنبيهات تقرأ المحسوب الرخيص. قواعد التنبيه (Alerting Rules) تعبير + مدة for استمرار قبل الإطلاق + وسوم خطورة + تعليقات تقول ماذا حدث وأين تنظر. قاعدة بلا مالك ودليل تشغيل (Runbook) دين يوقظ ولا يرشد.",
    ],
    explanationEn: [
      "A histogram exposes _bucket series with le label for bucket bound, plus _sum and _count. p95: histogram_quantile(0.95, sum by (le) (rate(duration_bucket[5m]))) — aggregation must keep le or buckets mix meaninglessly. The result is an in-bucket estimate; threshold accuracy comes from bucket density around it, as in the metrics lesson.",
      "offset compares with past time: today's rate versus last week same hour reveals silent traffic drops absolute thresholds miss. But historical comparison lies on holidays and campaigns; use it as an investigation signal, not sole verdict, and document exceptions in the alert.",
      "Recording rules compute a heavy query periodically and store it as a new series with conventional names like job:http_requests:rate5m; dashboards and alerts read the cheap precomputed result. Alerting rules are expression plus for duration before firing, severity labels, and annotations saying what happened and where to look. A rule without owner and runbook is debt that wakes without guiding.",
    ],
    sections: [
      {
        title: {
          ar: "مثال سهل أولًا: p95 من مدرّج",
          en: "Easy example first: p95 from a histogram",
        },
        paragraphs: {
          ar: [
            "(1) معدل دلاء المدرّج. (2) تجميع يحفظ le والخدمة. (3) histogram_quantile عند 0.95. غيّر 0.95 إلى 0.5 ولاحظ الوسيط أهدأ بكثير: الذيل هو القصة.",
            "اقرأ النتيجة: 0.64 تعني 95% من الطلبات دون 640ms تقريبًا ضمن دقة الدلاء.",
          ],
          en: [
            "(1) Histogram bucket rates. (2) Aggregation keeping le and service. (3) histogram_quantile at 0.95. Change 0.95 to 0.5 and the median is far calmer: the tail is the story.",
            "Read the result: 0.64 means 95% of requests under about 640ms within bucket accuracy.",
          ],
        },
        code: {
          language: "promql",
          snippet:
            '# p95 زمن طلبات checkout بالثواني\n histogram_quantile(0.95,\n  sum by (le) (\n    rate(http_request_duration_seconds_bucket{service="checkout"}[5m])\n  )\n)',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) تعليق. (2) نسبة 0.95. (3) تجميع يحفظ le حد الدلو حتمًا. (4) معدل دلاء خدمة checkout. النتيجة تقدير p95 ضمن دقة الدلاء حول العتبة.",
            en: "Line by line: (1) comment. (2) quantile 0.95. (3) aggregation keeping le bucket bound, mandatory. (4) checkout bucket rates. Result estimates p95 within bucket accuracy around the threshold.",
          },
          expectedOutput: "0.64",
        },
      },
      {
        title: {
          ar: "قواعد تسجيل: احسب مرة واقرأ كثيرًا",
          en: "Recording rules: compute once, read many",
        },
        paragraphs: {
          ar: [
            "استعلام نسبة أخطاء ثقيل على لوحات وتنبيهات كثيرة يُحسب كل مرة من خام ضخم. قاعدة تسجيل تحسبه كل دقيقة سلسلة واحدة رخيصة. التسمية اتفاقية: مستوى:مقياس:عملية مثل service:http_error_ratio:rate5m تخبر القارئ بنطاقه وحسابه.",
            "لا تسجل كل شيء: قاعدة لكل استعلام عابر تضخم سلاسل وكلفة؛ سجّل الثقيل المتكرر فقط وراجع استخدامها.",
          ],
          en: [
            "A heavy error-ratio query on many dashboards and alerts recomputes from huge raw data each time. A recording rule computes it minutely into one cheap series. Naming convention level:metric:operation like service:http_error_ratio:rate5m tells readers scope and computation.",
            "Do not record everything: a rule per passing query inflates series and cost; record only heavy repeated ones and review usage.",
          ],
        },
        table: {
          title: {
            ar: "قرار: قاعدة تسجيل أم استعلام مباشر؟",
            en: "Decision: recording rule or direct query?",
          },
          headers: {
            ar: ["الحالة", "الأسلوب", "السبب"],
            en: ["Situation", "Style", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "نسبة أخطاء على 10 لوحات وتنبيهات",
                "قاعدة تسجيل",
                "حساب مرة وقراءة رخيصة",
              ],
              cellsEn: [
                "Error ratio on 10 dashboards/alerts",
                "Recording rule",
                "Compute once, read cheaply",
              ],
            },
            {
              cellsAr: [
                "استكشاف حادث لمرة واحدة",
                "مباشر",
                "لا قيمة لحفظه سلسلة",
              ],
              cellsEn: [
                "One-off incident exploration",
                "Direct",
                "No value storing as series",
              ],
            },
            {
              cellsAr: [
                "تجميع مدرّج ثقيل متكرر",
                "قاعدة تسجيل",
                "يخفف حمل الاستعلام",
              ],
              cellsEn: [
                "Heavy repeated histogram aggregation",
                "Recording rule",
                "Relieves query load",
              ],
            },
            {
              cellsAr: [
                "قاعدة لا يقرأها أحد منذ سنة",
                "احذفها",
                "كلفة بلا سؤال",
              ],
              cellsEn: [
                "Rule nobody read for a year",
                "Delete it",
                "Cost without a question",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "قاعدة تنبيه لا ترفرف ولا تصمت",
          en: "An alerting rule that neither flaps nor stays silent",
        },
        paragraphs: {
          ar: [
            "for: 10m تعني استمرار الشرط عشر دقائق قبل الإطلاق: قمم عابرة لا توقظ، ومشكلة حقيقية تتأخر عشر دقائق بوعي. وازِن بحدة الهدف: احتراق سريع لميزانية خطأ يحتاج for قصيرة، وانحراف بطيء يحتاج طويلة، ودرس التنبيهات يفصل.",
            "تعليقات التنبيه عقد مع المناوب المرهق: ماذا، كم، منذ متى، رابط لوحة ودليل تشغيل. تنبيه بلا خطوة تالية ضجيج متنكر.",
          ],
          en: [
            "for: 10m means the condition persists ten minutes before firing: transient spikes do not wake, real problems delay ten minutes consciously. Balance with objective urgency: fast error-budget burn needs short for, slow drift long — the alerting lesson details this.",
            "Alert annotations are a contract with the tired on-call: what, how much, since when, dashboard and runbook links. An alert without a next step is disguised noise.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            '# قاعدة تسجيل + قاعدة تنبيه بنسبة أخطاء\ngroups:\n  - name: checkout-slo\n    rules:\n      - record: service:http_error_ratio:rate5m\n        expr: |\n          sum(rate(http_requests_total{service="checkout",status=~"5.."}[5m]))\n          / sum(rate(http_requests_total{service="checkout"}[5m]))\n      - alert: CheckoutErrorRatioHigh\n        expr: service:http_error_ratio:rate5m > 0.02\n        for: 10m\n        labels: {severity: page}\n        annotations:\n          summary: "Checkout error ratio above 2% for 10m"\n          runbook: "https://runbooks.example.com/checkout-errors"',
          explanation: {
            ar: "قاعدة تسجيل تحسب النسبة سلسلة رخيصة، وتنبيه يقرأها بمدة استمرار وخطورة ودليل تشغيل.",
            en: "A recording rule computes the ratio as a cheap series; an alert reads it with duration, severity, and runbook.",
          },
          expectedOutput:
            "rule group loaded; alert pending until condition holds 10m",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: لا تأخذ متوسط النسب المئوية أبدًا",
            en: "Warning: never average percentiles",
          },
          body: {
            ar: "متوسط p95 نسختين ليس p95 الكل؛ اجمع الدلاء أولًا ثم احسب النسبة مرة واحدة.",
            en: "The mean of two replicas' p95 is not the overall p95; aggregate buckets first, then compute the quantile once.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: تجميع دلاء بلا حفظ le",
          en: "Mistake: aggregating buckets without keeping le",
        },
        body: {
          ar: "دلاء مخلوطة تعطي نسبة وهمية؛ sum by (le) دائمًا في histogram_quantile.",
          en: "Mixed buckets give a fictional quantile; always sum by (le) in histogram_quantile.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تنبيه بلا for يرفرف كل دقيقة",
          en: "Mistake: alert without for flapping every minute",
        },
        body: {
          ar: "قمم عابرة توقظ وتدرّب على التجاهل؛ مدة استمرار واعية بحدة الهدف.",
          en: "Transient spikes wake and train ignoring; duration conscious of objective urgency.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: قواعد بلا مالك ودليل تشغيل",
          en: "Mistake: rules without owner and runbook",
        },
        body: {
          ar: "تنبيه يوقظ ولا يرشد دين؛ مالك وخطوة تالية في كل قاعدة.",
          en: "An alert waking without guiding is debt; owner and next step in every rule.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: p95 لكل خدمة وتنبيهه",
          en: "Exercise: p95 per service and its alert",
        },
        prompt: {
          ar: "اكتب استعلام p95 لكل خدمة، ثم قاعدة تنبيه إن تجاوز checkout ثانية واحدة 10 دقائق بخطورة ودليل.",
          en: "Write per-service p95 query, then an alert rule if checkout exceeds one second for 10 minutes with severity and runbook.",
        },
        requirements: {
          ar: [
            "تجميع يحفظ le والخدمة معًا.",
            "تنبيه بـfor وتعليقات قابلة للتصرف.",
          ],
          en: [
            "Aggregation keeping le and service together.",
            "Alert with for and actionable annotations.",
          ],
        },
        hint: {
          ar: "by (le, service) مفتاح الحل.",
          en: "by (le, service) is the key.",
        },
        solution: {
          language: "promql",
          code: "histogram_quantile(0.95,\n  sum by (le, service) (rate(http_request_duration_seconds_bucket[5m])))\n# alert: expr p95 checkout > 1, for: 10m, severity: page, runbook link",
          explanation: {
            ar: "p95 لكل خدمة يكشف الذيل حيث يعيش المستخدم المتضرر.",
            en: "Per-service p95 exposes the tail where harmed users live.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: مقارنة حركة بالأسبوع الماضي",
          en: "Exercise: traffic comparison with last week",
        },
        prompt: {
          ar: "اكتب استعلام نسبة حركة اليوم إلى نفس الوقت قبل أسبوع، واذكر حالتين تكذب فيهما المقارنة وكيف تتعامل.",
          en: "Write a query for today's traffic ratio versus same time last week, and give two cases where comparison lies and how you handle them.",
        },
        requirements: {
          ar: ["offset صحيح البنية بنفس التجميع.", "استثناءات موثقة لا تجاهل."],
          en: [
            "Structurally correct offset with same aggregation.",
            "Documented exceptions, not ignored.",
          ],
        },
        hint: {
          ar: "offset 7d على المقام بنفس النافذة.",
          en: "offset 7d on the denominator, same window.",
        },
        solution: {
          language: "promql",
          code: 'sum(rate(http_requests_total{service="checkout"}[5m]))\n/ sum(rate(http_requests_total{service="checkout"}[5m] offset 7d))\n# lies on: holidays, campaigns -> annotate + human review, not sole page',
          explanation: {
            ar: "المقارنة التاريخية إشارة تحقيق قوية بشرط توثيق كذبها المعروف.",
            en: "Historical comparison is a strong investigation signal if its known lies are documented.",
          },
        },
      },
    ],
    takeawaysAr: [
      "p95 من دلاء مجمعة بـle محفوظ، لا متوسط نسب.",
      "offset يقارن تاريخيًا ويكذب في مواسم موثقة.",
      "قواعد التسجيل تحسب الثقيل المتكرر مرة واحدة.",
      "تنبيه بـfor وخطورة ودليل تشغيل عقد مع المناوب.",
      "قاعدة بلا مالك أو قارئ تُحذف.",
    ],
    takeawaysEn: [
      "p95 from buckets aggregated with le kept, never averaged percentiles.",
      "offset compares historically and lies in documented seasons.",
      "Recording rules compute heavy repeated queries once.",
      "Alert with for, severity, runbook is a contract with on-call.",
      "A rule without owner or reader gets deleted.",
    ],
    glossary: [
      {
        term: "histogram_quantile",
        definition: {
          ar: "دالة تقدير نسبة مئوية من دلاء مدرّج.",
          en: "Function estimating a quantile from histogram buckets.",
        },
      },
      {
        term: "قاعدة التسجيل (Recording Rule)",
        definition: {
          ar: "حساب دوري يحفظ نتيجة استعلام سلسلة جديدة.",
          en: "Periodic computation storing a query result as a new series.",
        },
      },
      {
        term: "قاعدة التنبيه (Alerting Rule)",
        definition: {
          ar: "تعبير ومدة وخطورة تطلق تنبيهًا عند الاستمرار.",
          en: "Expression, duration, severity firing an alert on persistence.",
        },
      },
      {
        term: "offset",
        definition: {
          ar: "إزاحة زمنية لمقارنة فترة ماضية.",
          en: "Time shift to compare a past period.",
        },
      },
      {
        term: "دليل التشغيل (Runbook)",
        definition: {
          ar: "خطوات تصرف موثقة لتنبيه أو حادث.",
          en: "Documented action steps for an alert or incident.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "histogram_quantile(0.95, sum by (le) (rate(http_request_duration_seconds_bucket[5m])))  # 0.64s",
    quiz: [
      {
        questionAr: "تجميع دلاء مدرّج بلا le نتيجته؟",
        questionEn: "Aggregating histogram buckets without le results in?",
        optionsAr: [
          "نسبة وهمية من دلاء مخلوطة",
          "دقة أعلى",
          "سرعة فقط",
          "لا أثر",
        ],
        optionsEn: [
          "Fictional quantile from mixed buckets",
          "Higher accuracy",
          "Only speed",
          "No effect",
        ],
        answer: 0,
        explanationAr: "le هوية الدلو؛ محوها يخلط الحدود.",
        explanationEn: "le is bucket identity; erasing it mixes bounds.",
      },
      {
        questionAr: "متوسط p95 ثلاث نسخ يساوي؟",
        questionEn: "Mean of three replicas' p95 equals?",
        optionsAr: [
          "p95 الكل دائمًا",
          "ليس p95 الكل؛ اجمع الدلاء ثم احسب",
          "الوسيط العالمي",
          "p99 تقريبًا",
        ],
        optionsEn: [
          "Always overall p95",
          "Not overall p95; aggregate buckets then compute",
          "Global median",
          "Approximately p99",
        ],
        answer: 1,
        explanationAr: "النسب المئوية لا تُتوسط؛ الدلاء تُجمع.",
        explanationEn: "Percentiles do not average; buckets aggregate.",
      },
      {
        questionAr: "for: 10m في قاعدة تنبيه تعني؟",
        questionEn: "for: 10m in an alerting rule means?",
        optionsAr: [
          "التنبيه يعمل 10 دقائق فقط",
          "حذف بعد 10 دقائق",
          "استمرار الشرط 10 دقائق قبل الإطلاق",
          "سحب كل 10 دقائق",
        ],
        optionsEn: [
          "Alert runs only 10 minutes",
          "Delete after 10 minutes",
          "Condition persists 10 minutes before firing",
          "Scrape every 10 minutes",
        ],
        answer: 2,
        explanationAr: "مدة استمرار تمنع رفرفة القمم العابرة.",
        explanationEn:
          "Persistence duration prevents transient-spike flapping.",
      },
      {
        questionAr: "متى تُبنى قاعدة تسجيل؟",
        questionEn: "When to build a recording rule?",
        optionsAr: [
          "كل استعلام عابر",
          "استكشاف مرة واحدة",
          "إخفاء استعلام خاطئ",
          "استعلام ثقيل متكرر على لوحات وتنبيهات",
        ],
        optionsEn: [
          "Every passing query",
          "One-off exploration",
          "Hiding a wrong query",
          "Heavy repeated query across dashboards and alerts",
        ],
        answer: 3,
        explanationAr: "حساب مرة وقراءة رخيصة للمتكرر الثقيل فقط.",
        explanationEn: "Compute once, read cheaply — heavy repeated only.",
      },
    ],
  },
  {
    slug: "grafana-dashboards-variables-provisioning",
    titleAr:
      "Grafana: لوحات تجيب أسئلة الحوادث (Dashboards) ومتغيرات وعلامات نشر وتوفير ككود",
    titleEn:
      "Grafana: Dashboards That Answer Incident Questions, Variables, Deploy Annotations, Provisioning as Code",
    summaryAr:
      "Grafana واجهة الرؤية فوق Prometheus والسجلات والتتبع: لوحات مصممة بأسئلة لا رسوم متراكمة، متغيرات (Variables) تقطّع بالخدمة والبيئة، علامات نشر (Annotations) تربط التغير بالسبب، وتوفير (Provisioning) يجعل اللوحات كودًا مراجعًا في Git لا نقرات ضائعة.",
    summaryEn:
      "Grafana is the viewing layer over Prometheus, logs, and traces: dashboards designed by questions not piled charts, variables slicing by service and environment, deploy annotations joining change to cause, and provisioning making dashboards reviewed code in Git, not lost clicks.",
    duration: "80 دقيقة",
    source: "https://grafana.com/docs/grafana/latest/dashboards/",
    prerequisitesAr: [
      "PromQL: معدل ونسبة أخطاء وp95.",
      "الإشارات الذهبية وRED.",
    ],
    prerequisitesEn: [
      "PromQL: rate, error ratio, p95.",
      "Golden signals and RED.",
    ],
    objectivesAr: [
      "تصميم لوحة خدمة بترتيب أسئلة الحادث: صحة مستخدم ثم تفسير موارد.",
      "استخدام متغيرات لوحة للخدمة والبيئة دون نسخ لوحات.",
      "ربط علامات النشر والتغيرات بمنحنيات الأعراض.",
      "اختيار نوع عرض مناسب: سلسلة زمنية وعداد وحالة وخريطة حرارة.",
      "توفير لوحات ومصادر بيانات ككود في Git بمراجعة.",
    ],
    objectivesEn: [
      "Design a service dashboard ordered by incident questions: user health then resource explanation.",
      "Use dashboard variables for service and environment without copying dashboards.",
      "Join deploy/change annotations to symptom curves.",
      "Choose fitting visualization: time series, stat, status, heatmap.",
      "Provision dashboards and data sources as reviewed code in Git.",
    ],
    explanationAr: [
      "لوحة الحادث الجيدة تجيب بترتيب القراءة تحت الضغط: أعلى الصف صحة المستخدم (معدل وأخطاء وp95 مقابل هدف)، ثم أين (خدمات ومسارات)، ثم لماذا (موارد وطوابير وقاعدة بيانات)، ثم روابط سجلات وتتبع للطلبات البطيئة. لوحة تبدأ بحرارة المعالج وتنتهي بالمستخدم مقلوبة الأولويات مهما جمُلت.",
      "المتغيرات (Variables) قوائم منسدلة من قيم وسوم حقيقية: خدمة وبيئة وإصدار؛ لوحة واحدة تخدم كل الخدمات بدل نسخ تنحرف. علامات النشر (Annotations) خطوط عمودية عند كل نشر أو تغيير إعداد؛ قفزة أخطاء تبدأ عند خط نشر تجيب نصف التحقيق قبل أي استعلام.",
      "التوفير (Provisioning) ملفات JSON/YAML في Git تُحمّل تلقائيًا: لوحات ومصادر بيانات وتنبيهات بمراجعة ونسخ وتاريخ، لا نقرات في واجهة تضيع مع أول إعادة بناء. لوحة إنتاجية لا تعيش في Git دين تشغيلي: من غيّرها؟ متى؟ كيف نعيدها؟ أسئلة بلا إجابة وقت الحادث.",
    ],
    explanationEn: [
      "A good incident dashboard answers in reading order under pressure: top row user health (rate, errors, p95 versus objective), then where (services, routes), then why (resources, queues, database), then log/trace links for slow requests. A dashboard starting with CPU temperature and ending with the user has inverted priorities however pretty.",
      "Variables are dropdowns from real label values: service, environment, version; one dashboard serves all services instead of drifting copies. Deploy annotations are vertical lines at each deploy or config change; an error jump starting at a deploy line answers half the investigation before any query.",
      "Provisioning is JSON/YAML files in Git auto-loaded: dashboards, data sources, and alerts with review, versioning, and history, not UI clicks lost on first rebuild. A production dashboard not living in Git is operational debt: who changed it? when? how do we restore it? Unanswerable during incidents.",
    ],
    sections: [
      {
        title: {
          ar: "مثال سهل أولًا: لوحة خدمة في أربعة صفوف أسئلة",
          en: "Easy example first: a service dashboard in four question rows",
        },
        paragraphs: {
          ar: [
            "(1) صف صحة: معدل ونسبة أخطاء وp95 بعدّادات حالة مقابل هدف. (2) صف مكان: أخطاء لكل مسار. (3) صف سبب: طابور وقاعدة وموارد. (4) روابط سجلات وتتبع بمتغير خدمة واحد يقطّع الكل. غيّر المتغير لخدمة أخرى: اللوحة نفسها تجيب عنها.",
            "كل رسم بسؤال مكتوب عنوانه؛ رسم بلا سؤال يُحذف في المراجعة.",
          ],
          en: [
            "(1) Health row: rate, error ratio, p95 as stats versus objective. (2) Where row: errors per route. (3) Why row: queue, database, resources. (4) Log/trace links, one service variable slicing all. Change the variable to another service: same dashboard answers for it.",
            "Every chart titled by its question; a chart without a question gets deleted in review.",
          ],
        },
        code: {
          language: "json",
          snippet:
            '{\n  "title": "Checkout — user health first",\n  "templating": {"list": [{\n    "name": "service", "type": "query",\n    "query": "label_values(http_requests_total, service)"\n  }]},\n  "panels": [{\n    "title": "Error ratio (5m) — are users failing?",\n    "type": "stat",\n    "targets": [{"expr": "service:http_error_ratio:rate5m{service=\\"$service\\"}"}]\n  }]\n}',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1-2) عنوان بسؤال صحة مستخدم. (3-6) متغير خدمة من قيم وسوم حقيقية. (7-12) لوحة حالة بنسبة أخطاء مسجلة مسبقًا مقطعة بالمتغير. البنية نفسها تتسع لصفوف المكان والسبب والروابط.",
            en: "Line by line: (1-2) title as a user-health question. (3-6) service variable from real label values. (7-12) stat panel with precomputed error ratio sliced by variable. Same structure extends to where/why/link rows.",
          },
          expectedOutput:
            "Dashboard loads; service variable lists checkout, search, payments",
        },
      },
      {
        title: {
          ar: "متغيرات وعلامات: تقطيع وسياق تغيير",
          en: "Variables and annotations: slicing and change context",
        },
        paragraphs: {
          ar: [
            "متغير خدمة من label_values، وبيئة تربط مصادر بيانات، وفاصل زمني يتبع اللوحة كلها. علامات من نظام النشر عبر API أو مصدر بيانات: نشر وإعداد وعلم ميزة. سياق التغيير على المنحنى نفسه يختصر أسئلة «ما الذي تغير؟» الأولى.",
            "احذر متغيرًا بقيم آلاف: قائمة لا تُستخدم؛ ضيّق بمجلدات وخدمات فريقك.",
          ],
          en: [
            "Service variable from label_values, environment binding data sources, time range driving the whole dashboard. Annotations from the deploy system via API or data source: deploys, config, feature flags. Change context on the curve itself shortens the first 'what changed?' questions.",
            "Beware variables with thousands of values: an unusable list; narrow by your team's folders and services.",
          ],
        },
        table: {
          title: {
            ar: "قرار: أي عرض لأي سؤال؟",
            en: "Decision: which visualization for which question?",
          },
          headers: {
            ar: ["السؤال", "العرض", "السبب"],
            en: ["Question", "Visualization", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "هل المستخدمون يفشلون الآن؟",
                "عداد حالة مقابل هدف",
                "رقم واحد وحكم فوري",
              ],
              cellsEn: [
                "Are users failing now?",
                "Stat versus objective",
                "One number, instant verdict",
              ],
            },
            {
              cellsAr: [
                "متى بدأت القفزة؟",
                "سلسلة زمنية بعلامات نشر",
                "زمن وسياق تغيير معًا",
              ],
              cellsEn: [
                "When did the spike start?",
                "Time series with deploy annotations",
                "Time plus change context together",
              ],
            },
            {
              cellsAr: [
                "أي مسار أبطأ ذيلًا؟",
                "خريطة حرارة مدرّج",
                "توزيع لا متوسط أعمى",
              ],
              cellsEn: [
                "Which route has the slowest tail?",
                "Histogram heatmap",
                "Distribution, not blind mean",
              ],
            },
            {
              cellsAr: [
                "أي خدمة تحترق؟",
                "جدول مرتب بالأخطاء",
                "ترتيب تصرف فوري",
              ],
              cellsEn: [
                "Which service burns?",
                "Table sorted by errors",
                "Immediate action ordering",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "توفير ككود ومراجعة لوحات",
          en: "Provisioning as code and dashboard review",
        },
        paragraphs: {
          ar: [
            "صدّر لوحة JSON إلى Git، وفّرها بملف إعداد، وراجع تغييراتها ككود: استعلام تغير؟ عتبة تحركت؟ سؤال أضيف؟ نسخ احتياطي تلقائي من Git نفسه.",
            "صلاحيات: مشاهدة واسعة، تحرير بمراجعة؛ لوحة عدّلها مجهول وقت حادث قد تخفي الحقيقة بحسن نية.",
          ],
          en: [
            "Export dashboard JSON to Git, provision via config file, review changes like code: query changed? threshold moved? question added? Backup comes from Git itself.",
            "Permissions: wide viewing, reviewed editing; a dashboard anonymously edited during an incident can hide truth with good intentions.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            "# توفير لوحات من Git تلقائيًا\napiVersion: 1\nproviders:\n  - name: sanad-dashboards\n    type: file\n    options:\n      path: /var/lib/grafana/dashboards\n      foldersFromFilesStructure: true",
          explanation: {
            ar: "ملفات لوحات في Git تُحمّل عند الإقلاع والتغيير؛ مراجعة ونسخ وتاريخ بدل نقرات ضائعة.",
            en: "Dashboard files in Git load on startup and change; review, versioning, history instead of lost clicks.",
          },
          expectedOutput: "provisioned dashboards appear under their folders",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: عنوان اللوحة سؤال لا اسم مقياس",
            en: "Tip: panel title is a question, not a metric name",
          },
          body: {
            ar: "«هل يفشل المستخدمون؟» يرشد المناوب المرهق؛ http_requests_total يتركه يترجم تحت الضغط.",
            en: "'Are users failing?' guides the tired on-call; http_requests_total leaves them translating under pressure.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: لوحة رسوم متراكمة بلا أسئلة",
          en: "Mistake: piled charts without questions",
        },
        body: {
          ar: "حائط رسوم يبهر ولا يجيب؛ كل لوحة بسؤال وعنوانه وقراره.",
          en: "A chart wall impresses without answering; every panel has a question, title, and decision.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نسخ لوحة لكل خدمة تنحرف",
          en: "Mistake: copied dashboard per service drifting apart",
        },
        body: {
          ar: "إصلاح في نسخة لا يصل أخواتها؛ متغير خدمة ولوحة واحدة.",
          en: "A fix in one copy never reaches siblings; service variable, one dashboard.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: لوحات نقرات بلا Git",
          en: "Mistake: click-built dashboards without Git",
        },
        body: {
          ar: "لا تاريخ ولا مراجعة ولا استعادة؛ توفير ككود إلزامي إنتاجيًا.",
          en: "No history, review, or restore; provisioning as code is mandatory in production.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: صمم لوحة خدمة بحث",
          en: "Exercise: design a search service dashboard",
        },
        prompt: {
          ar: "صمم لوحة بحث بأربعة صفوف أسئلة: صحة ومكان وسبب وروابط، بمتغير خدمة وعلامات نشر.",
          en: "Design a search dashboard in four question rows: health, where, why, links, with service variable and deploy annotations.",
        },
        requirements: {
          ar: ["كل لوحة بسؤال عنوانًا واستعلامًا.", "ترتيب صحة مستخدم أولًا."],
          en: [
            "Every panel with question title and query.",
            "User-health-first ordering.",
          ],
        },
        hint: {
          ar: "قلّد صفوف مثال الدرس على سياق بحث.",
          en: "Mirror the lesson rows onto search context.",
        },
        solution: {
          language: "bash",
          code: "cat > dashboard.txt <<'EOF'\nrow1 health: rate, error ratio, p95 vs objective (stat)\nrow2 where: errors by route, slow queries table\nrow3 why: index queue, db connections, cpu saturation\nrow4 links: logs + traces filtered by $service, deploy annotations on\nEOF\ncat dashboard.txt",
          explanation: {
            ar: "لوحة بأسئلة مرتبة تختصر أول دقائق الحادث.",
            en: "A question-ordered dashboard shortens an incident's first minutes.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: انقل لوحة نقرات إلى كود",
          en: "Exercise: move a click dashboard to code",
        },
        prompt: {
          ar: "اكتب خطة نقل لوحات واجهة إلى توفير Git: تصدير ومراجعة وصلاحيات وتحقق بعد إعادة بناء.",
          en: "Write a plan moving UI dashboards to Git provisioning: export, review, permissions, verify after rebuild.",
        },
        requirements: {
          ar: ["خطوات بلا فقد لوحات أثناء النقل.", "تحقق إعادة بناء صريح."],
          en: [
            "Steps with no dashboard loss during migration.",
            "Explicit rebuild verification.",
          ],
        },
        hint: {
          ar: "صدّر أولًا ووفّر بجانب القديم ثم بدّل.",
          en: "Export first, provision beside old, then switch.",
        },
        solution: {
          language: "bash",
          code: "cat > migrate.txt <<'EOF'\n1 export JSON per dashboard to git repo, review queries/thresholds\n2 provision from files in staging, compare side by side\n3 permissions: view wide, edit via PR\n4 rebuild staging from git only, verify all dashboards load\nEOF\ncat migrate.txt",
          explanation: {
            ar: "نقل متحقق بإعادة بناء يثبت أن الكود هو الحقيقة لا الواجهة.",
            en: "Migration verified by rebuild proves code is truth, not the UI.",
          },
        },
      },
    ],
    takeawaysAr: [
      "لوحة الحادث أسئلة مرتبة: صحة ثم مكان ثم سبب ثم روابط.",
      "متغير واحد يخدم كل الخدمات بدل نسخ منحرفة.",
      "علامات النشر على المنحنى تجيب نصف التحقيق.",
      "عرض يناسب السؤال: حالة وسلسلة وحرارة وجدول.",
      "لوحات إنتاجية كود في Git بمراجعة وتوفير.",
    ],
    takeawaysEn: [
      "Incident dashboard is ordered questions: health, where, why, links.",
      "One variable serves all services instead of drifting copies.",
      "Deploy annotations on the curve answer half the investigation.",
      "Visualization fits the question: stat, series, heatmap, table.",
      "Production dashboards are reviewed, provisioned code in Git.",
    ],
    glossary: [
      {
        term: "اللوحة (Dashboard)",
        definition: {
          ar: "مجموعة عروض تجيب أسئلة تشغيلية مرتبة.",
          en: "Set of panels answering ordered operational questions.",
        },
      },
      {
        term: "المتغير (Variable)",
        definition: {
          ar: "قائمة تقطيع من قيم وسوم حقيقية كالخدمة.",
          en: "Slicing dropdown from real label values like service.",
        },
      },
      {
        term: "علامة النشر (Annotation)",
        definition: {
          ar: "خط زمني لحدث تغيير على المنحنى.",
          en: "Timeline marker of a change event on the curve.",
        },
      },
      {
        term: "التوفير (Provisioning)",
        definition: {
          ar: "تحميل لوحات ومصادر من ملفات كود تلقائيًا.",
          en: "Auto-loading dashboards and sources from code files.",
        },
      },
      {
        term: "خريطة الحرارة (Heatmap)",
        definition: {
          ar: "عرض توزيع مدرّج عبر الزمن.",
          en: "Histogram distribution display over time.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "print('health -> where -> why -> links; $service variable; deploy annotations')",
    quiz: [
      {
        questionAr: "أعلى صف في لوحة حادث يجب أن يكون؟",
        questionEn: "Top row of an incident dashboard should be?",
        optionsAr: [
          "صحة المستخدم: معدل وأخطاء وp95 مقابل هدف",
          "حرارة المعالج",
          "عدد السجلات",
          "ألوان العلامة",
        ],
        optionsEn: [
          "User health: rate, errors, p95 versus objective",
          "CPU temperature",
          "Log count",
          "Brand colors",
        ],
        answer: 0,
        explanationAr: "القراءة تحت الضغط تبدأ بضرر المستخدم.",
        explanationEn: "Reading under pressure starts with user harm.",
      },
      {
        questionAr: "قفزة أخطاء تبدأ عند خط نشر. قيمة العلامة؟",
        questionEn: "Error jump starts at a deploy line. Annotation value?",
        optionsAr: [
          "تزخرف الرسم فقط",
          "تربط التغير بالسبب وتختصر التحقيق",
          "تلغي الحاجة لاستعلام نهائيًا",
          "تخفي القفزة",
        ],
        optionsEn: [
          "Only decorates the chart",
          "Joins change to cause and shortens investigation",
          "Removes all need for queries",
          "Hides the spike",
        ],
        answer: 1,
        explanationAr: "سياق تغيير على المنحنى نصف إجابة.",
        explanationEn: "Change context on the curve is half an answer.",
      },
      {
        questionAr: "لماذا متغير خدمة بدل نسخ لوحات؟",
        questionEn: "Why a service variable instead of dashboard copies?",
        optionsAr: [
          "ألوان أكثر",
          "استعلامات أبطأ عمدًا",
          "لوحة واحدة لا تنحرف نسخها عن بعضها",
          "إخفاء خدمات",
        ],
        optionsEn: [
          "More colors",
          "Deliberately slower queries",
          "One dashboard whose copies cannot drift",
          "Hiding services",
        ],
        answer: 2,
        explanationAr: "إصلاح واحد يصل كل الخدمات فورًا.",
        explanationEn: "One fix reaches all services immediately.",
      },
      {
        questionAr: "لوحة إنتاجية في الواجهة فقط خطرها؟",
        questionEn: "Risk of a production dashboard living only in the UI?",
        optionsAr: [
          "أسرع تحميلًا دائمًا",
          "أجمل خطوطًا",
          "لا خطر إطلاقًا",
          "لا تاريخ ولا مراجعة ولا استعادة عند إعادة بناء",
        ],
        optionsEn: [
          "Always faster loading",
          "Prettier fonts",
          "No risk at all",
          "No history, review, or restore on rebuild",
        ],
        answer: 3,
        explanationAr: "الكود في Git هو الحقيقة القابلة للمراجعة والاستعادة.",
        explanationEn: "Code in Git is the reviewable, restorable truth.",
      },
    ],
  },
];
