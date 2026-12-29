import type { CourseLesson } from "@/data/course-types";

export const observabilityUnit1Part2Lessons: CourseLesson[] = [
  {
    slug: "opentelemetry-api-sdk-collector",
    titleAr:
      "OpenTelemetry: معيار واحد لجمع الركائز الثلاث (API وSDK والمجمّع Collector)",
    titleEn:
      "OpenTelemetry: One Standard to Collect All Three Pillars (API, SDK, Collector)",
    summaryAr:
      "OpenTelemetry (OTel) معيار مفتوح محايد للمورّدين: واجهة API تقيس بها، وحزمة SDK تنفذ، ومجمّع (Collector) يستقبل ويعالج ويصدّر إلى أي خلفية. تتعلم خط الأنابيب: مستقبلات ومعالجات ومصدّرات، وبروتوكول OTLP، ولماذا يفصلك المعيار عن حبس المورّد.",
    summaryEn:
      "OpenTelemetry (OTel) is a vendor-neutral open standard: an API you instrument with, an SDK that implements it, and a Collector that receives, processes, and exports to any backend. Learn the pipeline — receivers, processors, exporters — the OTLP protocol, and why the standard frees you from vendor lock-in.",
    duration: "85 دقيقة",
    source: "https://opentelemetry.io/docs/collector/",
    prerequisitesAr: [
      "الركائز الثلاث: مقاييس وسجلات وتتبع.",
      "قراءة YAML أساسية: مفاتيح وقوائم.",
    ],
    prerequisitesEn: [
      "The three pillars: metrics, logs, traces.",
      "Basic YAML reading: keys and lists.",
    ],
    objectivesAr: [
      "شرح أدوار API وSDK والمجمّع (Collector) وحدود كل منها.",
      "رسم خط أنابيب مجمّع: مستقبلات (Receivers) ومعالجات (Processors) ومصدّرات (Exporters).",
      "وصف بروتوكول OTLP وموارد (Resources) وسمات دلالية (Semantic Conventions).",
      "اختيار نشر المجمّع: وكيل جانبي أم بوابة مركزية أم بلا مجمّع.",
      "كتابة إعداد مجمّع صغير صحيح البنية والتحقق منه.",
    ],
    objectivesEn: [
      "Explain the roles of API, SDK, and Collector and each one's boundary.",
      "Draw a Collector pipeline: receivers, processors, exporters.",
      "Describe OTLP, resources, and semantic conventions.",
      "Choose Collector deployment: sidecar agent, central gateway, or none.",
      "Write a small structurally valid Collector config and validate it.",
    ],
    explanationAr: [
      "قبل OpenTelemetry كانت كل أداة مراقبة تفرض مكتبتها وصيغتها؛ تغيير الأداة يعني إعادة قياس كل خدمة. OTel فصل القياس عن الخلفية: تقيس مرة بواجهة API موحدة، وتصدّر ببروتوكول OTLP إلى مجمّع (Collector) يوزع على Prometheus للقياسات وLoki للسجلات وTempo للتتبع، أو أي مورّد، بتغيير إعداد لا كود.",
      "المجمّع خط أنابيب (Pipeline) لكل إشارة: مستقبلات (Receivers) تستقبل OTLP وغيره، معالجات (Processors) تجمّع دفعات وتخفي حساسًا وتعيّن عينات وتضيف سمات، مصدّرات (Exporters) ترسل للخلفيات. ترتيب المعالجات مهم: الإخفاء قبل التصدير، والتجميع قبل الشبكة. إعداد واحد يصف خطوط المقاييس والسجلات والتتبع معًا.",
      "المورد (Resource) يصف مصدر القياس: اسم الخدمة وإصدارها والبيئة؛ بدونه بيانات مجهولة النسب. الاتفاقيات الدلالية (Semantic Conventions) أسماء موحدة للسمات مثل http.request.method وdb.system حتى تتكلم كل الخدمات لغة واحدة في الاستعلام. اخترع اسمك الخاص لكل خدمة وستدفع الثمن في كل استعلام عابر للخدمات.",
    ],
    explanationEn: [
      "Before OpenTelemetry each monitoring tool imposed its library and format; switching tools meant re-instrumenting every service. OTel separates instrumentation from backend: instrument once with a unified API, export via OTLP to a Collector distributing to Prometheus for metrics, Loki for logs, Tempo for traces — or any vendor — by changing config, not code.",
      "The Collector is a pipeline per signal: receivers accept OTLP and more, processors batch, redact, sample, and add attributes, exporters send to backends. Processor order matters: redaction before export, batching before network. One config describes metrics, logs, and traces pipelines together.",
      "The resource describes the telemetry source: service name, version, environment; without it data is anonymous. Semantic conventions are unified attribute names like http.request.method and db.system so all services speak one query language. Invent per-service names and you pay in every cross-service query.",
    ],
    sections: [
      {
        title: {
          ar: "مثال سهل أولًا: إعداد مجمّع صغير يقرأ سطرًا سطرًا",
          en: "Easy example first: a small Collector config read line by line",
        },
        paragraphs: {
          ar: [
            "(1) مستقبل OTLP على المنفذ القياسي. (2) معالج تجميع دفعات. (3) مصدّر تصحيح يطبع محليًا للتعلم. (4) خط تتبع يصل الثلاثة. غيّر المصدر لاحقًا إلى خلفية حقيقية دون لمس كود الخدمات: هذه هي قيمة الفصل.",
            "للتجربة المحلية شغّل المجمّع بحاوية رسمية ومرر ملف الإعداد؛ سجل الإقلاع يخبرك إن كان الإعداد صالحًا قبل أي بيانات.",
          ],
          en: [
            "(1) OTLP receiver on the standard port. (2) Batch processor. (3) Debug exporter printing locally for learning. (4) A traces pipeline wiring the three. Later swap the exporter for a real backend without touching service code: that is the value of separation.",
            "For local trial run the Collector from its official container with your config file; startup logs tell you if the config is valid before any data flows.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            "# مجمّع OpenTelemetry: مستقبل -> معالج -> مصدّر\nreceivers:\n  otlp:\n    protocols:\n      grpc:\n        endpoint: 0.0.0.0:4317\nprocessors:\n  batch: {}\nexporters:\n  debug:\n    verbosity: basic\nservice:\n  pipelines:\n    traces:\n      receivers: [otlp]\n      processors: [batch]\n      exporters: [debug]",
          explanation: {
            ar: "شرح سطرًا سطرًا: (1-5) مستقبل OTLP عبر gRPC على 4317. (6-7) معالج تجميع يرسل دفعات لا فرادى. (8-10) مصدّر تصحيح للتعلم المحلي. (11-16) خط تتبع يصل المستقبل بالمعالج بالمصدّر؛ خطوط المقاييس والسجلات تُضاف بالشكل نفسه.",
            en: "Line by line: (1-5) OTLP receiver over gRPC on 4317. (6-7) batch processor sending groups, not singles. (8-10) debug exporter for local learning. (11-16) traces pipeline wiring receiver to processor to exporter; metrics and logs pipelines follow the same shape.",
          },
          expectedOutput:
            "Collector starts; traces received on :4317 print via debug exporter",
        },
      },
      {
        title: {
          ar: "أنماط نشر المجمّع ومتى تختار كلًا",
          en: "Collector deployment patterns and when to choose each",
        },
        paragraphs: {
          ar: [
            "وكيل (Agent) بجانب كل خدمة أو على كل عقدة: قرب من المصدر، يجمع سجلات العقدة ومقاييسها، لكنه أسطول يُدار. بوابة (Gateway) مركزية: إدارة أبسط وسياسات موحدة كالعينات والإخفاء، لكنها نقطة اختناق تحتاج توسعًا. بلا مجمّع وتصدير مباشر: أبسط بداية، وتخسر المعالجة المركزية والمرونة.",
            "في Kubernetes النمط الشائع وكيل DaemonSet لكل عقدة يرسل لبوابة مركزية، وستراه عمليًا في درس ملاحظة Kubernetes.",
          ],
          en: [
            "An agent beside each service or node: close to source, collects node logs and metrics, but a fleet to manage. A central gateway: simpler management and unified policies like sampling and redaction, but a bottleneck needing scale. No Collector, direct export: simplest start, losing central processing and flexibility.",
            "In Kubernetes the common pattern is a DaemonSet agent per node forwarding to a central gateway; you will see it in the Kubernetes observability lesson.",
          ],
        },
        table: {
          title: {
            ar: "قرار: نمط نشر المجمّع",
            en: "Decision: Collector deployment pattern",
          },
          headers: {
            ar: ["الوضع", "النمط", "السبب"],
            en: ["Situation", "Pattern", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "خدمة واحدة للتعلم",
                "بلا مجمّع أو مجمّع محلي",
                "أبسط بداية ممكنة",
              ],
              cellsEn: [
                "One service for learning",
                "None or local Collector",
                "Simplest possible start",
              ],
            },
            {
              cellsAr: [
                "عنقود Kubernetes",
                "وكيل لكل عقدة + بوابة",
                "سجلات عقدة وسياسات مركزية",
              ],
              cellsEn: [
                "Kubernetes cluster",
                "Agent per node + gateway",
                "Node logs plus central policies",
              ],
            },
            {
              cellsAr: [
                "سياسات إخفاء وعينات موحدة",
                "بوابة مركزية",
                "نقطة تحكم واحدة",
              ],
              cellsEn: [
                "Unified redaction/sampling policies",
                "Central gateway",
                "Single control point",
              ],
            },
            {
              cellsAr: [
                "خلفيات متعددة مورّدين",
                "مجمّع موزع",
                "تغيير مصدّر لا كود",
              ],
              cellsEn: [
                "Multiple vendor backends",
                "Distributing Collector",
                "Change exporter, not code",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "قياس تلقائي ويدوي معًا",
          en: "Automatic and manual instrumentation together",
        },
        paragraphs: {
          ar: [
            "القياس التلقائي (Auto-instrumentation) يلتقط HTTP وقواعد البيانات والرسائل بلا كود تقريبًا، بداية ممتازة. القياس اليدوي يضيف ما يعرفه عملك فقط: امتداد «حساب سعر الشحن»، مقياس «طلبات مرفوضة لسبب تجاري». ابدأ تلقائيًا، وأضف يدويًا حيث الأسئلة التجارية.",
            "احذر قياس كل دالة: امتدادات بلا سؤال ضجيج وكلفة؛ قِس حدود الخدمات والعمليات ذات المعنى.",
          ],
          en: [
            "Auto-instrumentation captures HTTP, databases, and messaging with almost no code — an excellent start. Manual instrumentation adds what only your business knows: a 'shipping price calculation' span, a 'orders rejected for business reason' metric. Start automatic, add manual where business questions live.",
            "Beware instrumenting every function: spans without a question are noise and cost; measure service boundaries and meaningful operations.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# تحقق من بنية YAML قبل تشغيل المجمّع\npython3 - <<'EOF'\nimport sys\ntry:\n    import yaml\n    cfg = yaml.safe_load(open('otel-collector.yaml'))\n    print('pipelines:', list(cfg['service']['pipelines']))\nexcept ModuleNotFoundError:\n    print('install pyyaml or use: otelcol validate --config=otel-collector.yaml')\nEOF",
          explanation: {
            ar: "التحقق من الإعداد قبل النشر يمنع مجمّعًا صامتًا لا يستقبل شيئًا وقت الحادث.",
            en: "Validating config before deploy prevents a silent Collector receiving nothing during an incident.",
          },
          expectedOutput: "pipelines: ['traces']",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: اسم خدمة وإصدار في المورد دائمًا",
            en: "Tip: service name and version in the resource, always",
          },
          body: {
            ar: "بيانات بلا service.name وإصدار لا تُنسب لمالك ولا تُقارن قبل نشر وبعده؛ اجعلهما إلزاميين في قالب خدماتك.",
            en: "Data without service.name and version cannot be attributed to an owner or compared before/after deploys; make them mandatory in your service template.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: حبس المورّد بمكتبات خاصة لكل خدمة",
          en: "Mistake: vendor lock-in via proprietary per-service libraries",
        },
        body: {
          ar: "تغيير الخلفية يصبح مشروع إعادة قياس؛ OTel يجعله تغيير إعداد مجمّع.",
          en: "Switching backends becomes a re-instrumentation project; OTel makes it a Collector config change.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: معالجات بترتيب خاطئ",
          en: "Mistake: processors in the wrong order",
        },
        body: {
          ar: "تصدير قبل الإخفاء يسرّب الحساس؛ رتّب: إخفاء وعينات ثم تجميع ثم تصدير.",
          en: "Exporting before redaction leaks sensitive data; order: redact and sample, then batch, then export.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: أسماء سمات مخترعة لكل خدمة",
          en: "Mistake: invented attribute names per service",
        },
        body: {
          ar: "استعلام عابر للخدمات يصبح ترجمة يدوية؛ التزم الاتفاقيات الدلالية.",
          en: "Cross-service queries become manual translation; follow semantic conventions.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: وسّع الإعداد لثلاث إشارات",
          en: "Exercise: extend the config to three signals",
        },
        prompt: {
          ar: "أضف خطي مقاييس وسجلات إلى إعداد الدرس بمصدّر تصحيح، وتحقق من بنية YAML.",
          en: "Add metrics and logs pipelines to the lesson config with a debug exporter, and validate the YAML structure.",
        },
        requirements: {
          ar: [
            "ثلاثة خطوط كاملة في service.pipelines.",
            "تحقق آلي من البنية لا نظر فقط.",
          ],
          en: [
            "Three complete pipelines under service.pipelines.",
            "Automated structure validation, not eyeballing.",
          ],
        },
        hint: {
          ar: "انسخ شكل خط التتبع وبدّل الاسم.",
          en: "Copy the traces pipeline shape and rename.",
        },
        solution: {
          language: "yaml",
          code: "service:\n  pipelines:\n    traces:  {receivers: [otlp], processors: [batch], exporters: [debug]}\n    metrics: {receivers: [otlp], processors: [batch], exporters: [debug]}\n    logs:    {receivers: [otlp], processors: [batch], exporters: [debug]}",
          explanation: {
            ar: "ثلاث إشارات بخطوط متوازية هي بنية المجمّع القياسية.",
            en: "Three signals in parallel pipelines is the standard Collector structure.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: قرار نشر لسيناريوهين",
          en: "Exercise: deployment decision for two scenarios",
        },
        prompt: {
          ar: "قرر نمط المجمّع: (1) تطبيق صغير على خادم واحد، (2) 40 خدمة على Kubernetes بسياسة إخفاء موحدة. علل.",
          en: "Decide the Collector pattern: (1) small app on one server, (2) 40 services on Kubernetes with unified redaction policy. Justify.",
        },
        requirements: {
          ar: [
            "قرار لكل سيناريو بتعليل كلفة وإدارة.",
            "ذكر نقطة الفشل وكيف تُدار.",
          ],
          en: [
            "Decision per scenario with cost/management reasoning.",
            "Failure point named and how it is handled.",
          ],
        },
        hint: {
          ar: "بساطة حيث تكفي، مركزية حيث السياسات.",
          en: "Simplicity where it suffices, centrality where policies demand.",
        },
        solution: {
          language: "bash",
          code: "cat > decision.txt <<'EOF'\n1 single server: local collector or direct export; no fleet to manage\n2 k8s 40 services: DaemonSet agents -> central gateway (redaction+sampling), gateway replicated\nEOF\ncat decision.txt",
          explanation: {
            ar: "النمط يتبع الحجم والسياسات لا الموضة.",
            en: "Pattern follows scale and policies, not fashion.",
          },
        },
      },
    ],
    takeawaysAr: [
      "OTel يفصل القياس عن الخلفية فيمنع حبس المورّد.",
      "المجمّع خطوط: مستقبلات ومعالجات ومصدّرات لكل إشارة.",
      "OTLP بروتوكول النقل الموحد للركائز الثلاث.",
      "المورد والاتفاقيات الدلالية يجعلان البيانات قابلة للنسب والاستعلام.",
      "ابدأ قياسًا تلقائيًا وأضف اليدوي لأسئلة العمل.",
    ],
    takeawaysEn: [
      "OTel separates instrumentation from backend, preventing vendor lock-in.",
      "The Collector is pipelines: receivers, processors, exporters per signal.",
      "OTLP is the unified transport for all three pillars.",
      "Resource and semantic conventions make data attributable and queryable.",
      "Start auto-instrumented; add manual for business questions.",
    ],
    glossary: [
      {
        term: "OpenTelemetry",
        definition: {
          ar: "معيار مفتوح محايد لقياس الركائز الثلاث وتصديرها.",
          en: "Vendor-neutral open standard for measuring and exporting the three pillars.",
        },
      },
      {
        term: "المجمّع (Collector)",
        definition: {
          ar: "خدمة تستقبل القياس وتعالجه وتصدّره للخلفيات.",
          en: "Service receiving, processing, and exporting telemetry to backends.",
        },
      },
      {
        term: "OTLP",
        definition: {
          ar: "بروتوكول نقل OpenTelemetry للمقاييس والسجلات والتتبع.",
          en: "OpenTelemetry transport protocol for metrics, logs, and traces.",
        },
      },
      {
        term: "المورد (Resource)",
        definition: {
          ar: "وصف مصدر القياس: خدمة وإصدار وبيئة.",
          en: "Description of telemetry source: service, version, environment.",
        },
      },
      {
        term: "الاتفاقيات الدلالية (Semantic Conventions)",
        definition: {
          ar: "أسماء سمات موحدة عبر الخدمات.",
          en: "Unified attribute names across services.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "print('pipelines: traces, metrics, logs -> receivers/processors/exporters')",
    quiz: [
      {
        questionAr: "ما القيمة الجوهرية لـOpenTelemetry؟",
        questionEn: "What is OpenTelemetry's core value?",
        optionsAr: [
          "قياس مرة وتصدير لأي خلفية بتغيير إعداد",
          "رسوم أجمل من غيره",
          "إلغاء الحاجة لسجلات",
          "استبدال قواعد البيانات",
        ],
        optionsEn: [
          "Instrument once, export to any backend by config change",
          "Prettier charts than others",
          "Removing the need for logs",
          "Replacing databases",
        ],
        answer: 0,
        explanationAr: "الفصل بين القياس والخلفية يمنع حبس المورّد.",
        explanationEn:
          "Separating instrumentation from backend prevents vendor lock-in.",
      },
      {
        questionAr: "ترتيب معالجات صحيح في خط سجلات؟",
        questionEn: "Correct processor order in a logs pipeline?",
        optionsAr: [
          "تصدير ثم إخفاء",
          "إخفاء حساس ثم تجميع ثم تصدير",
          "تجميع بعد التصدير",
          "لا ترتيب مهم أبدًا",
        ],
        optionsEn: [
          "Export then redact",
          "Redact sensitive, then batch, then export",
          "Batch after export",
          "Order never matters",
        ],
        answer: 1,
        explanationAr: "ما صُدّر قبل الإخفاء تسرّب وانتهى.",
        explanationEn: "What exported before redaction has already leaked.",
      },
      {
        questionAr: "بيانات بلا service.name في المورد مشكلتها؟",
        questionEn: "Problem with data lacking service.name in the resource?",
        optionsAr: [
          "تصبح أسرع",
          "تُلغى تلقائيًا دائمًا",
          "لا تُنسب لمالك ولا تُقارن عبر الإصدارات",
          "تتحول مقاييس",
        ],
        optionsEn: [
          "It becomes faster",
          "Always auto-deleted",
          "Cannot attribute to an owner or compare across versions",
          "It turns into metrics",
        ],
        answer: 2,
        explanationAr: "النسب شرط المساءلة والمقارنة قبل النشر وبعده.",
        explanationEn:
          "Attribution is required for ownership and before/after comparison.",
      },
      {
        questionAr: "متى يكفي التصدير المباشر بلا مجمّع؟",
        questionEn: "When is direct export without a Collector enough?",
        optionsAr: [
          "عنقود ضخم بسياسات إخفاء",
          "خلفيات مورّدين متعددة",
          "عينات ذيل معقدة",
          "بداية صغيرة بلا سياسات معالجة مركزية",
        ],
        optionsEn: [
          "Huge cluster with redaction policies",
          "Multiple vendor backends",
          "Complex tail sampling",
          "Small start with no central processing policies",
        ],
        answer: 3,
        explanationAr: "البساطة أولًا؛ المجمّع عند الحاجة لمعالجة وسياسات.",
        explanationEn:
          "Simplicity first; Collector when processing and policies are needed.",
      },
    ],
  },
  {
    slug: "instrumentation-code-exemplars-correlation",
    titleAr:
      "القياس داخل الكود (Instrumentation in Code): مقاييس وامتدادات وسجلات مترابطة وأمثلة رابطة Exemplars",
    titleEn:
      "Instrumentation in Code: Correlated Metrics, Spans, Logs, and Exemplars",
    summaryAr:
      "تقيس خدمة حقيقية بالكود: عدّاد طلبات ومدرّج زمن وامتداد عملية وسجل مرتبط، وتربطها بالأمثلة الرابطة (Exemplars) التي تنقلك من نقطة في رسم مقياس إلى تتبع طلب بعينه، مع تمرير السياق والأمتعة (Baggage) بحذر.",
    summaryEn:
      "Instrument a real service in code: request counter, latency histogram, operation span, correlated log, joined by exemplars that jump from a metric chart point to a specific request's trace, with careful context and baggage propagation.",
    duration: "85 دقيقة",
    source: "https://opentelemetry.io/docs/languages/python/instrumentation/",
    prerequisitesAr: [
      "OpenTelemetry: API وSDK ومجمّع.",
      "أنواع المقاييس والوسوم والعددية.",
    ],
    prerequisitesEn: [
      "OpenTelemetry: API, SDK, Collector.",
      "Metric types, labels, cardinality.",
    ],
    objectivesAr: [
      "قياس عملية تجارية بمقياس وامتداد وسجل من نقطة كود واحدة مترابطة.",
      "شرح الأمثلة الرابطة (Exemplars) وانتقالها من المقياس إلى التتبع.",
      "تمرير السياق داخل العملية وبين الخدمات دون كسره.",
      "استخدام الأمتعة (Baggage) لسياق عمل محدود دون تسريب أو تضخم.",
      "تجنب قياس زائد: حدود خدمة وعمليات ذات معنى فقط.",
    ],
    objectivesEn: [
      "Instrument a business operation with metric, span, and log correlated from one code point.",
      "Explain exemplars and the jump from metric to trace.",
      "Propagate context in-process and across services without breaking it.",
      "Use baggage for bounded business context without leakage or bloat.",
      "Avoid over-instrumentation: service boundaries and meaningful operations only.",
    ],
    explanationAr: [
      "القياس الجيد يولد مترابطًا: عند إتمام دفع، عدّاد يزيد بوسم نتيجة، مدرّج يسجل المدة، امتداد يغلق بحالة، وسجل يحمل معرّف التتبع. أربع إشارات من حدث واحد تتيح الانتقال بين الركائز بلا بحث أعمى. المكتبات التلقائية تغطي الحدود التقنية، وكودك يضيف المعنى التجاري الذي لا تعرفه المكتبة.",
      "المثال الرابط (Exemplar) معرّف تتبع ملحق بنقطة قياس مدرّج: ترى في رسم p95 قفزة عند 14:03، تنقر النقطة فتصل تتبع طلب بطيء فعلي من تلك اللحظة. إنه جسر المقاييس إلى التتبع، ويختصر أطول خطوة في الحوادث: العثور على مثال حقيقي للمشكلة.",
      "الأمتعة (Baggage) حقول سياق تنتقل مع الطلب عبر الخدمات: مستوى العميل، تجربة A/B، معرّف مستأجر. قوية وخطرة: كل حقل يسافر في كل نداء ويظهر في سجلات كثيرة؛ بيانات حساسة أو متضخمة فيها تسريب وتكلفة. قاعدة: حقول قليلة محدودة القيم، لا أسرار ولا بيانات شخصية، ووثّق مالك كل حقل.",
    ],
    explanationEn: [
      "Good instrumentation is born correlated: on payment completion, a counter increments with a result label, a histogram records duration, a span closes with status, a log carries the trace ID. Four signals from one event enable jumping between pillars without blind search. Auto libraries cover technical boundaries; your code adds business meaning libraries cannot know.",
      "An exemplar is a trace ID attached to a histogram data point: you see a p95 spike at 14:03, click the point, and land on an actual slow request's trace from that moment. It is the metrics-to-traces bridge, shortening the longest incident step: finding a real example of the problem.",
      "Baggage is context fields traveling with the request across services: customer tier, A/B experiment, tenant ID. Powerful and dangerous: every field rides every call and appears in many logs; sensitive or bloated baggage is leakage and cost. Rule: few bounded-value fields, no secrets or personal data, documented owner per field.",
    ],
    sections: [
      {
        title: {
          ar: "مثال سهل أولًا: قياس عملية دفع بأربع إشارات",
          en: "Easy example first: instrumenting a payment with four signals",
        },
        paragraphs: {
          ar: [
            "(1) بداية امتداد وعدّاد ومدرّج بصورة مبسطة. (2) تنفيذ دفع تجريبي. (3) تسجيل المدة والنتيجة. (4) سجل بمعرّف التتبع. في الإنتاج تستبدل الطباعة بمكتبة OTel، والبنية نفسها.",
            "غيّر النتيجة إلى declined ولاحظ وسم العدّاد يتغير بينما اسم المقياس ثابت: هكذا تقطّع بالوسوم لا بمقاييس جديدة لكل حالة.",
          ],
          en: [
            "(1) Span, counter, histogram in simplified form. (2) Run a trial payment. (3) Record duration and result. (4) Log with trace ID. In production OTel libraries replace prints; the structure is identical.",
            "Change the result to declined and the counter label changes while the metric name stays: slice by labels, not new metrics per case.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# قياس دفع: عدّاد + مدرّج + سجل مترابط (مبسّط تعليميًا)\nimport time, json\nstart = time.time()\nresult = "approved"          # نتيجة عملية تجارية\ntrace_id = "4bf92f3577b34da6"\nduration_ms = round((time.time() - start) * 1000) + 180\nexemplar = {"trace_id": trace_id, "value_ms": duration_ms}\nprint(f"payment_requests_total{{result=\\"{result}\\"}} += 1")\nprint(f"payment_duration_ms observe {duration_ms} exemplar={exemplar[\'trace_id\']}")\nprint(json.dumps({"event": "payment_done", "result": result,\n                  "trace_id": trace_id}))',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1-2) توقيت العملية. (3-4) نتيجة ومعرّف تتبع. (5) مدة تجريبية. (6) مثال رابط يصل نقطة المدرّج بالتتبع. (7) عدّاد بوسم نتيجة. (8) مدرّج بمثال رابط. (9-10) سجل بنفس معرّف التتبع: أربع إشارات مترابطة من حدث واحد.",
            en: "Line by line: (1-2) time the operation. (3-4) result and trace ID. (5) trial duration. (6) exemplar joining histogram point to trace. (7) counter with result label. (8) histogram with exemplar. (9-10) log with same trace ID: four correlated signals from one event.",
          },
          expectedOutput:
            'payment_requests_total{result="approved"} += 1\npayment_duration_ms observe 180 exemplar=4bf92f3577b34da6\n{"event": "payment_done", "result": "approved", "trace_id": "4bf92f3577b34da6"}',
        },
      },
      {
        title: {
          ar: "الأمثلة الرابطة: من قفزة رسم إلى طلب حقيقي",
          en: "Exemplars: from chart spike to a real request",
        },
        paragraphs: {
          ar: [
            "بلا مثال رابط: ترى p95 يقفز فتبحث في التتبعات عن طلب بطيء من تلك الدقيقة تخمينًا. معه: النقطة نفسها تحمل معرّف تتبع بطيء فعلي، نقرة واحدة وتبدأ القراءة. يشترط تفعيله في SDK والمدرّج وخلفية تدعمه كPrometheus مع Grafana.",
            "الأمثلة الرابطة تُختار من التتبعات المعيّنة؛ عيّنة تحذف البطيء والفاشل تقتل قيمة الجسر، فاربط سياسة العينات بها.",
          ],
          en: [
            "Without exemplars: p95 spikes and you guess-search traces for a slow request from that minute. With them: the point itself carries a real slow trace ID; one click and you read. Requires SDK and histogram support and a backend like Prometheus with Grafana.",
            "Exemplars come from sampled traces; sampling that drops slow and failed kills the bridge's value — tie sampling policy to it.",
          ],
        },
        table: {
          title: {
            ar: "قرار: قياس تلقائي أم يدوي؟",
            en: "Decision: automatic or manual instrumentation?",
          },
          headers: {
            ar: ["الهدف", "الأسلوب", "مثال"],
            en: ["Goal", "Style", "Example"],
          },
          rows: [
            {
              cellsAr: [
                "نداءات HTTP وقواعد بيانات",
                "تلقائي",
                "امتدادات حدود تقنية",
              ],
              cellsEn: [
                "HTTP and database calls",
                "Automatic",
                "Technical boundary spans",
              ],
            },
            {
              cellsAr: ["عملية تجارية مسماة", "يدوي", "حساب سعر شحن"],
              cellsEn: [
                "Named business operation",
                "Manual",
                "Shipping price calculation",
              ],
            },
            {
              cellsAr: ["سبب رفض تجاري", "يدوي", "عدّاد بوسم سبب رفض"],
              cellsEn: [
                "Business rejection reason",
                "Manual",
                "Counter with rejection-reason label",
              ],
            },
            {
              cellsAr: ["كل دالة داخلية", "لا قياس", "ضجيج وكلفة بلا سؤال"],
              cellsEn: [
                "Every internal function",
                "None",
                "Noise and cost without a question",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "حدود القياس اليدوي الذكي",
          en: "Boundaries of smart manual instrumentation",
        },
        paragraphs: {
          ar: [
            "قِس: حدود الخدمات، عمليات تجارية مسماة، طوابير وانتظار، نداءات خارجية. لا تقس: كل دالة داخلية، حلقات ساخنة بامتداد لكل تكرار، بيانات مستخدم في السمات. سؤال كل قياس: ما القرار الذي سيتغير بسببه وقت حادث؟",
            "راجع قياسك كما تراجع كودك: أسماء موحدة، وسوم محدودة، ومالك لكل إشارة يحذف ما مات سؤاله.",
          ],
          en: [
            "Instrument: service boundaries, named business operations, queues and waits, external calls. Do not: every internal function, hot loops with a span per iteration, user data in attributes. Each measurement's question: what decision changes because of it during an incident?",
            "Review instrumentation like code: unified names, bounded labels, and an owner per signal deleting what outlived its question.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# أمتعة محدودة: سياق عمل يسافر مع الطلب\nbaggage = {"customer_tier": "gold", "experiment": "checkout_v2"}\nassert all(len(v) < 32 for v in baggage.values())\nprint("baggage fields:", ", ".join(sorted(baggage)))\nprint("never in baggage: password, token, email")',
          explanation: {
            ar: "حقول قليلة محدودة القيم تسافر مع الطلب؛ الأسرار والبيانات الشخصية ممنوعة مطلقًا.",
            en: "Few bounded fields travel with the request; secrets and personal data are absolutely forbidden.",
          },
          expectedOutput:
            "baggage fields: customer_tier, experiment\nnever in baggage: password, token, email",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: الأمتعة تسافر وتُسجَّل في كل مكان",
            en: "Warning: baggage travels and gets logged everywhere",
          },
          body: {
            ar: "كل حقل أمتعة يظهر في نداءات وسجلات خدمات كثيرة؛ عاملها كبيانات منشورة داخليًا لا كمتغير محلي.",
            en: "Every baggage field appears in many services' calls and logs; treat it as internally published data, not a local variable.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: قياس كل دالة وامتداد لكل تكرار",
          en: "Mistake: instrumenting every function and loop iteration",
        },
        body: {
          ar: "شلالات بآلاف الامتدادات لا تُقرأ وتكلف؛ قِس الحدود والعمليات ذات المعنى.",
          en: "Waterfalls with thousands of spans are unreadable and costly; measure boundaries and meaningful operations.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مقياس جديد لكل حالة بدل وسم",
          en: "Mistake: a new metric per case instead of a label",
        },
        body: {
          ar: "تتكاثر الأسماء ويستحيل التجميع؛ اسم واحد ووسم نتيجة محدود.",
          en: "Names proliferate and aggregation dies; one name, bounded result label.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: أسرار في الأمتعة أو السمات",
          en: "Mistake: secrets in baggage or attributes",
        },
        body: {
          ar: "تسافر وتُسجل عبر الخدمات؛ ممنوعة مطلقًا كالسجلات.",
          en: "They travel and get logged across services; absolutely forbidden, like logs.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: قِس عملية تسجيل دخول",
          en: "Exercise: instrument a login operation",
        },
        prompt: {
          ar: "صمم لعملية تسجيل دخول: عدّادًا ومدرّجًا وامتدادًا وسجلًا مترابطة، بوسوم وسمات آمنة ومثال رابط.",
          en: "Design for login: correlated counter, histogram, span, and log, with safe labels/attributes and an exemplar.",
        },
        requirements: {
          ar: ["أربع إشارات من حدث واحد.", "لا بيان شخصي ولا سر في أي إشارة."],
          en: [
            "Four signals from one event.",
            "No personal data or secret in any signal.",
          ],
        },
        hint: {
          ar: "النتيجة وسم، والهوية ليست وسمًا.",
          en: "Result is a label; identity is not.",
        },
        solution: {
          language: "bash",
          code: "cat > login.txt <<'EOF'\ncounter  login_requests_total{result=ok|bad_password|locked}\nhistogram login_duration_seconds + exemplar trace_id\nspan     auth.login {auth.method=password}\nlog      login_done {result, trace_id, account_id}\nEOF\ncat login.txt",
          explanation: {
            ar: "ترابط الإشارات من التصميم أرخص من مطاردتها وقت الحادث.",
            en: "Correlating signals by design is cheaper than chasing them during incidents.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: سياسة أمتعة لفريقك",
          en: "Exercise: a baggage policy for your team",
        },
        prompt: {
          ar: "اكتب سياسة أمتعة: حقول مسموحة بمالك وقيم محدودة، وممنوعات، وحد أقصى للحجم والعدد.",
          en: "Write a baggage policy: allowed fields with owner and bounded values, forbiddens, max size and count.",
        },
        requirements: {
          ar: ["مالك وقيم محدودة لكل حقل مسموح.", "ممنوعات صريحة وحدود رقمية."],
          en: [
            "Owner and bounded values per allowed field.",
            "Explicit forbiddens and numeric limits.",
          ],
        },
        hint: {
          ar: "كل حقل بلا مالك يموت أو يُوثق.",
          en: "Every ownerless field dies or gets documented.",
        },
        solution: {
          language: "bash",
          code: "cat > baggage-policy.txt <<'EOF'\nallowed: customer_tier (billing, free|gold|platinum), experiment (growth, registry)\nforbidden: secrets, tokens, email, free text\nlimits: max 4 fields, 64 bytes each, reviewed quarterly\nEOF\ncat baggage-policy.txt",
          explanation: {
            ar: "سياسة مكتوبة تمنع تضخم السياق وتسريبه تدريجيًا.",
            en: "A written policy prevents gradual context bloat and leakage.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الإشارات تولد مترابطة من حدث واحد لا تُطارد لاحقًا.",
      "المثال الرابط جسر من قفزة مقياس إلى تتبع حقيقي.",
      "تلقائي للحدود التقنية ويدوي لمعنى العمل.",
      "الأمتعة سياق محدود بمالك، لا أسرار أبدًا.",
      "كل قياس بسؤال وقرار ومالك.",
    ],
    takeawaysEn: [
      "Signals are born correlated from one event, not chased later.",
      "The exemplar bridges a metric spike to a real trace.",
      "Automatic for technical boundaries, manual for business meaning.",
      "Baggage is bounded owned context, never secrets.",
      "Every measurement has a question, decision, and owner.",
    ],
    glossary: [
      {
        term: "المثال الرابط (Exemplar)",
        definition: {
          ar: "معرّف تتبع ملحق بنقطة قياس للانتقال لطلب حقيقي.",
          en: "Trace ID attached to a metric point to jump to a real request.",
        },
      },
      {
        term: "الأمتعة (Baggage)",
        definition: {
          ar: "حقول سياق تنتقل مع الطلب عبر الخدمات.",
          en: "Context fields traveling with the request across services.",
        },
      },
      {
        term: "القياس التلقائي (Auto-instrumentation)",
        definition: {
          ar: "التقاط حدود تقنية بمكتبات دون كود يدوي.",
          en: "Capturing technical boundaries via libraries without manual code.",
        },
      },
      {
        term: "القياس اليدوي (Manual Instrumentation)",
        definition: {
          ar: "قياس عمليات تجارية بكود صريح.",
          en: "Measuring business operations with explicit code.",
        },
      },
      {
        term: "السياق (Context)",
        definition: {
          ar: "معرّفات التتبع والأمتعة المرافقة للطلب.",
          en: "Trace identifiers and baggage accompanying the request.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "print('counter + histogram + span + log, one trace_id, exemplar bridge')",
    quiz: [
      {
        questionAr: "ما وظيفة المثال الرابط Exemplar؟",
        questionEn: "What does an exemplar do?",
        optionsAr: [
          "يربط نقطة مقياس بتتبع طلب حقيقي من لحظتها",
          "يضغط المقاييس",
          "يستبدل السجلات",
          "يخفي الأخطاء",
        ],
        optionsEn: [
          "Joins a metric point to a real request trace from that moment",
          "Compresses metrics",
          "Replaces logs",
          "Hides errors",
        ],
        answer: 0,
        explanationAr: "جسر من «متى قفز؟» إلى «أرني طلبًا بطيئًا فعليًا».",
        explanationEn:
          "A bridge from 'when did it spike?' to 'show me an actual slow request'.",
      },
      {
        questionAr: "أي حقل أمتعة مقبول؟",
        questionEn: "Which baggage field is acceptable?",
        optionsAr: [
          "رمز جلسة المستخدم",
          "customer_tier بقيم محدودة موثقة",
          "بريد العميل الكامل",
          "نص حر من المستخدم",
        ],
        optionsEn: [
          "User session token",
          "customer_tier with bounded documented values",
          "Full customer email",
          "Free text from the user",
        ],
        answer: 1,
        explanationAr: "محدود القيم وبلا حساسية وله مالك.",
        explanationEn: "Bounded, non-sensitive, and owned.",
      },
      {
        questionAr: "قياس كل دالة داخلية بامتداد نتيجته؟",
        questionEn:
          "Instrumenting every internal function with a span results in?",
        optionsAr: [
          "ملاحظة مثالية دائمًا",
          "إلغاء الحاجة لمقاييس",
          "شلالات غير مقروءة وكلفة بلا سؤال",
          "أمان أعلى تلقائيًا",
        ],
        optionsEn: [
          "Always perfect observability",
          "No need for metrics",
          "Unreadable waterfalls and cost without a question",
          "Automatically higher security",
        ],
        answer: 2,
        explanationAr: "القياس للحدود والعمليات ذات المعنى فقط.",
        explanationEn: "Measure boundaries and meaningful operations only.",
      },
      {
        questionAr: "حالة رفض دفع جديدة: مقياس جديد أم وسم؟",
        questionEn: "New payment rejection case: new metric or label?",
        optionsAr: [
          "مقياس باسم جديد لكل حالة",
          "سجل فقط بلا مقياس",
          "حذف القياس",
          "قيمة وسم نتيجة جديدة على المقياس نفسه",
        ],
        optionsEn: [
          "New metric name per case",
          "Log only, no metric",
          "Delete the measurement",
          "New result-label value on the same metric",
        ],
        answer: 3,
        explanationAr: "اسم واحد ووسم محدود يبقي التجميع ممكنًا.",
        explanationEn:
          "One name with bounded label keeps aggregation possible.",
      },
    ],
  },
  {
    slug: "telemetry-pipeline-architecture-reliability",
    titleAr:
      "معمارية خط القياس (Telemetry Pipeline Architecture): جمع موثوق لا يطيح بالإنتاج",
    titleEn:
      "Telemetry Pipeline Architecture: Reliable Collection That Never Downs Production",
    summaryAr:
      "منظومة الملاحظة نفسها نظام إنتاجي قد يفشل أو يخنق التطبيق. تتعلم معمارية الجمع: وكلاء وبوابات وطوابير وضغط راجع (Backpressure) وسقوط مدروس (Dropping) ومراقبة المراقبة نفسها (Meta-monitoring) حتى لا تعمى وقت الحادث.",
    summaryEn:
      "The observability system itself is a production system that can fail or choke the app. Learn collection architecture: agents, gateways, queues, backpressure, deliberate dropping, and meta-monitoring so you never go blind during an incident.",
    duration: "80 دقيقة",
    source: "https://opentelemetry.io/docs/collector/architecture/",
    prerequisitesAr: [
      "OpenTelemetry والمجمّع وخطوطه.",
      "الركائز وكلفتها الأولية.",
    ],
    prerequisitesEn: [
      "OpenTelemetry, the Collector, and its pipelines.",
      "The pillars and their initial cost.",
    ],
    objectivesAr: [
      "رسم معمارية جمع من الخدمة إلى الخلفية بمراحل وطوابير.",
      "شرح الضغط الراجع (Backpressure) والسقوط المدروس عند الامتلاء.",
      "حماية التطبيق: قياس لا يحجب طلب مستخدم أبدًا.",
      "مراقبة منظومة الملاحظة نفسها بمقاييس وتنبيهات غياب بيانات.",
      "تقدير حجم قياس خدمة وتخطيط سعة الجمع والاحتفاظ.",
    ],
    objectivesEn: [
      "Draw collection architecture from service to backend with stages and queues.",
      "Explain backpressure and deliberate dropping under saturation.",
      "Protect the app: telemetry never blocks a user request.",
      "Monitor the observability system itself with metrics and absent-data alerts.",
      "Estimate a service's telemetry volume and plan collection/retention capacity.",
    ],
    explanationAr: [
      "أسوأ حادث ملاحظة: تطبيق يبطأ لأن مكتبة القياس تحجب الطلبات بانتظار مجمّع ممتلئ، أو قرص يمتلئ بسجلات فيطيح بالخدمة. القاعدة الأولى: القياس ضيف لا مالك؛ يُسقط عند الضغط ولا يحجب مستخدمًا أبدًا. طوابير محدودة بسياسة سقوط معلنة، ومهلات قصيرة، وقاطع دائرة عند فشل الخلفية.",
      "الضغط الراجع (Backpressure) إشارة الامتلاء تنتقل عكسيًا: خلفية بطيئة تملأ طابور البوابة، فتملأ طوابير الوكلاء، فتُسقط الخدمات الأقل أهمية أولًا بسياسة أولويات: أخطاء وتتبعات بطيئة تُحفظ، سجلات DEBUG تسقط أولًا. سقوط مدروس معلن بمقاييس سقوط، لا فقد صامت تكتشفه وقت الحادث.",
      "من يراقب المراقب؟ مقاييس المجمّع نفسه: مستقبَل ومصدَّر ومُسقَط وحجم طابور، وتنبيه غياب بيانات (Absent Data) حين تصمت خدمة يفترض أن تتكلم. صمت القياس قد يعني خدمة ميتة أو خط جمع مكسورًا، وكلاهما حادث. لوحة صحة منظومة الملاحظة أول ما يفتح وقت الحادث لا آخره.",
    ],
    explanationEn: [
      "The worst observability incident: an app slows because the telemetry library blocks requests waiting on a full Collector, or disk fills with logs and downs the service. First rule: telemetry is a guest, not owner; it drops under pressure and never blocks a user. Bounded queues with declared drop policy, short timeouts, circuit breaking on backend failure.",
      "Backpressure is the fullness signal traveling backwards: a slow backend fills the gateway queue, then agent queues, then services drop least-important first by priority policy: errors and slow traces kept, DEBUG logs dropped first. Deliberate dropping declared by drop metrics, not silent loss discovered during an incident.",
      "Who monitors the monitor? The Collector's own metrics: received, exported, dropped, queue size, plus absent-data alerts when a service that should speak goes silent. Telemetry silence may mean a dead service or a broken collection pipeline — both are incidents. The observability health dashboard is the first thing opened in an incident, not the last.",
    ],
    sections: [
      {
        title: {
          ar: "مثال سهل أولًا: طابور محدود وسقوط معلن",
          en: "Easy example first: bounded queue, declared dropping",
        },
        paragraphs: {
          ar: [
            "(1) طابور بسعة 3. (2) دفع 5 عناصر. (3) المقبول والمُسقط يُعدّان ويُطبعان. غيّر السعة إلى 10 ولاحظ اختفاء السقوط: السعة قرار كلفة وذاكرة لا رقم سحري.",
            "المهم ليس منع السقوط مطلقًا بل أن يكون مدروسًا ومقاسًا ومُعلنًا بتنبيه عند تجاوزه حدًا.",
          ],
          en: [
            "(1) Queue capacity 3. (2) Push 5 items. (3) Accepted and dropped are counted and printed. Change capacity to 10 and dropping vanishes: capacity is a cost/memory decision, not a magic number.",
            "The point is not preventing all dropping but making it deliberate, measured, and alerted beyond a limit.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# طابور قياس محدود: سقوط مدروس ومقاس لا حجب مستخدم\ncapacity, accepted, dropped = 3, 0, 0\nfor item in range(5):\n    if accepted < capacity:\n        accepted += 1\n    else:\n        dropped += 1\nprint(f"accepted={accepted} dropped={dropped}")\nprint("user requests blocked: 0")',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) سعة الطابور وعدادا قبول وسقوط. (2-6) دفع خمسة عناصر: ثلاثة تُقبل واثنان يُسقطان. (7) السقوط مقاس ومعلن. (8) القاعدة: لا طلب مستخدم حُجب بسبب القياس.",
            en: "Line by line: (1) queue capacity and accept/drop counters. (2-6) push five items: three accepted, two dropped. (7) dropping measured and declared. (8) the rule: no user request blocked by telemetry.",
          },
          expectedOutput: "accepted=3 dropped=2\nuser requests blocked: 0",
        },
      },
      {
        title: {
          ar: "أولويات السقوط: ماذا يموت أولًا؟",
          en: "Drop priorities: what dies first?",
        },
        paragraphs: {
          ar: [
            "عند الضغط: سجلات DEBUG أولًا، ثم تتبعات طبيعية سريعة، ثم سجلات INFO الروتينية؛ ويُحفظ أخيرًا: أخطاء، تتبعات بطيئة وفاشلة، مقاييس أهداف الخدمة. سياسة مكتوبة قبل الحادث لا ارتجال أثناءه.",
            "العينات عند المصدر تخفف الحمل مبكرًا لكنها قرار لا رجعة فيه؛ العينات عند البوابة ترى الصورة الكاملة وتقرر بذكاء أكبر.",
          ],
          en: [
            "Under pressure: DEBUG logs first, then fast normal traces, then routine INFO logs; kept last: errors, slow and failed traces, service-objective metrics. Policy written before the incident, not improvised during it.",
            "Source sampling sheds load early but is irreversible; gateway sampling sees the full picture and decides smarter.",
          ],
        },
        table: {
          title: {
            ar: "قرار: عند امتلاء خط الجمع ماذا تسقط؟",
            en: "Decision: when the pipeline fills, what drops?",
          },
          headers: {
            ar: ["الإشارة", "الأولوية", "السبب"],
            en: ["Signal", "Priority", "Why"],
          },
          rows: [
            {
              cellsAr: ["سجلات DEBUG", "تسقط أولًا", "تفصيل تطوير لا حادث"],
              cellsEn: [
                "DEBUG logs",
                "Drop first",
                "Development detail, not incident data",
              ],
            },
            {
              cellsAr: [
                "تتبعات طبيعية سريعة",
                "تسقط ثانيًا",
                "قيمتها في العينة لا الكل",
              ],
              cellsEn: [
                "Fast normal traces",
                "Drop second",
                "Value is in the sample, not all",
              ],
            },
            {
              cellsAr: ["سجلات أخطاء مستخدم", "تُحفظ أخيرًا", "دليل الحادث نفسه"],
              cellsEn: [
                "User error logs",
                "Keep last",
                "The incident evidence itself",
              ],
            },
            {
              cellsAr: [
                "مقاييس أهداف الخدمة",
                "تُحفظ أخيرًا",
                "حكم النجاح والفشل",
              ],
              cellsEn: [
                "Service-objective metrics",
                "Keep last",
                "The success/failure verdict",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "تقدير الحجم وتخطيط السعة",
          en: "Volume estimation and capacity planning",
        },
        paragraphs: {
          ar: [
            "خدمة 1000 طلب/ثانية، سجلان لكل طلب بمتوسط 500 بايت: 1MB/s أي نحو 86GB يوميًا قبل فهرسة وضغط. أرقام كهذه تقرر الاحتفاظ والعينات والميزانية، وتُحسب قبل الإطلاق لا عند أول فاتورة.",
            "نمو الحركة ونمو القياس توأمان؛ راجع الحجم شهريًا كأي كلفة بنية تحتية، واحذف إشارات مات سؤالها.",
          ],
          en: [
            "A service at 1000 req/s, two logs per request averaging 500 bytes: 1MB/s, about 86GB/day before indexing and compression. Such numbers decide retention, sampling, and budget — computed before launch, not at the first bill.",
            "Traffic growth and telemetry growth are twins; review volume monthly like any infrastructure cost, and delete signals whose question died.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# تقدير حجم سجلات يومي\nreq_s, logs_per_req, bytes_per_log = 1000, 2, 500\nmb_s = req_s * logs_per_req * bytes_per_log / 1e6\ngb_day = mb_s * 86400 / 1000\nprint(f"{mb_s:.1f} MB/s -> {gb_day:.0f} GB/day before indexing")',
          explanation: {
            ar: "حساب بسيط قبل الإطلاق يقرر الاحتفاظ والعينات والميزانية.",
            en: "Simple pre-launch arithmetic decides retention, sampling, and budget.",
          },
          expectedOutput: "1.0 MB/s -> 86 GB/day before indexing",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: صمت القياس حادث لا راحة",
            en: "Warning: telemetry silence is an incident, not peace",
          },
          body: {
            ar: "خدمة تصمت فجأة قد تكون ميتة أو خط جمعها مكسورًا؛ تنبيه غياب البيانات يفرق بين هدوء حقيقي وعمى.",
            en: "A suddenly silent service may be dead or its pipeline broken; absent-data alerts separate true calm from blindness.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: قياس يحجب طلبات المستخدمين",
          en: "Mistake: telemetry blocking user requests",
        },
        body: {
          ar: "مجمّع ممتلئ يبطئ التطبيق فيتحول المراقب سببًا للحادث؛ طوابير محدودة ومهلات قصيرة وسقوط.",
          en: "A full Collector slows the app and the monitor causes the incident; bounded queues, short timeouts, dropping.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: فقد صامت بلا مقاييس سقوط",
          en: "Mistake: silent loss without drop metrics",
        },
        body: {
          ar: "تكتشف العمى وقت الحادث؛ كل سقوط يُعدّ ويُنبّه عند حد.",
          en: "You discover blindness during the incident; every drop is counted and alerted at a limit.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: لا مراقبة لمنظومة الملاحظة",
          en: "Mistake: no monitoring of the observability system",
        },
        body: {
          ar: "خط جمع مكسور يبدو هدوءًا؛ مقاييس مجمّع وتنبيه غياب بيانات إلزاميان.",
          en: "A broken pipeline looks like calm; Collector metrics and absent-data alerts are mandatory.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: صمم سياسة سقوط وأولويات",
          en: "Exercise: design drop policy and priorities",
        },
        prompt: {
          ar: "لخدمة دفع: رتّب 6 إشارات من أول ما يسقط إلى آخر ما يُحفظ، مع حد تنبيه للسقوط.",
          en: "For a payment service: order 6 signals from first-dropped to last-kept, with a drop alert limit.",
        },
        requirements: {
          ar: ["ترتيب مبرر بقيمة وقت الحادث.", "حد سقوط رقمي ينبّه الفريق."],
          en: [
            "Order justified by incident-time value.",
            "Numeric drop limit alerting the team.",
          ],
        },
        hint: {
          ar: "ما تحتاجه لإثبات ضرر المستخدم يُحفظ أخيرًا.",
          en: "What proves user harm is kept last.",
        },
        solution: {
          language: "bash",
          code: "cat > drop-policy.txt <<'EOF'\ndrop first: DEBUG logs, fast normal traces, routine INFO\nkeep last: payment error logs, slow/failed traces, SLO metrics\nalert: dropped > 1% of received for 10m\nEOF\ncat drop-policy.txt",
          explanation: {
            ar: "سياسة مكتوبة قبل الضغط تحمي أدلة الحادث أثناءه.",
            en: "Policy written before pressure protects incident evidence during it.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: قدّر حجم قياس خدمتك",
          en: "Exercise: estimate your service telemetry volume",
        },
        prompt: {
          ar: "خدمة 500 طلب/ثانية: سجلان 400 بايت، تتبع 2KB لكل طلب، مقاييس مهملة الحجم. احسب GB يوميًا واقترح عينة تتبع تخفضه للنصف.",
          en: "Service 500 req/s: two 400-byte logs, 2KB trace per request, negligible metrics. Compute GB/day and propose trace sampling halving it.",
        },
        requirements: {
          ar: ["حساب صريح لكل إشارة.", "عينة مبررة تحفظ البطيء والفاشل."],
          en: [
            "Explicit arithmetic per signal.",
            "Sampling justified, keeping slow and failed.",
          ],
        },
        hint: {
          ar: "حوّل للثانية ثم اليوم ثم قارن الإشارات.",
          en: "Convert per-second then per-day, then compare signals.",
        },
        solution: {
          language: "bash",
          code: 'python3 - <<\'EOF\'\nlogs = 500*2*400*86400/1e9\ntraces = 500*2000*86400/1e9\nprint(f"logs={logs:.1f} GB/day traces={traces:.1f} GB/day")\nprint("sample normal traces 10%, keep slow/failed 100%")\nEOF',
          explanation: {
            ar: "التتبع غالبًا أكبر حجمًا؛ عيناته الذكية أكبر وفورات.",
            en: "Traces are usually the biggest volume; smart sampling is the biggest saving.",
          },
        },
      },
    ],
    takeawaysAr: [
      "القياس ضيف: يُسقط عند الضغط ولا يحجب مستخدمًا.",
      "الضغط الراجع وسقوط الأولويات سياسة مكتوبة لا ارتجال.",
      "كل سقوط مقاس ومُعلن بتنبيه عند حد.",
      "راقب المراقب: مقاييس مجمّع وتنبيه غياب بيانات.",
      "قدّر الحجم قبل الإطلاق وراجعه ككلفة بنية.",
    ],
    takeawaysEn: [
      "Telemetry is a guest: drops under pressure, never blocks users.",
      "Backpressure and priority dropping are written policy, not improvisation.",
      "Every drop is measured and alerted at a limit.",
      "Monitor the monitor: Collector metrics and absent-data alerts.",
      "Estimate volume before launch and review it as infrastructure cost.",
    ],
    glossary: [
      {
        term: "الضغط الراجع (Backpressure)",
        definition: {
          ar: "إشارة امتلاء تنتقل عكسيًا لتهدئة أو إسقاط المصدر.",
          en: "Fullness signal traveling backwards to slow or drop at source.",
        },
      },
      {
        term: "السقوط المدروس (Deliberate Dropping)",
        definition: {
          ar: "حذف مخطط منخفض الأولوية عند الامتلاء مع قياسه.",
          en: "Planned low-priority deletion under saturation, measured.",
        },
      },
      {
        term: "مراقبة المراقبة (Meta-monitoring)",
        definition: {
          ar: "قياس صحة منظومة الملاحظة نفسها وتنبيه غيابها.",
          en: "Measuring the observability system's own health and absence.",
        },
      },
      {
        term: "تنبيه غياب البيانات (Absent Data Alert)",
        definition: {
          ar: "تنبيه حين تصمت إشارة يفترض أن تتكلم.",
          en: "Alert when a signal that should speak goes silent.",
        },
      },
      {
        term: "قاطع الدائرة (Circuit Breaker)",
        definition: {
          ar: "إيقاف مؤقت لنداءات فاشلة لحماية المنادي.",
          en: "Temporary halt of failing calls to protect the caller.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "print('bounded queues, priority dropping, meta-monitoring, absent-data alerts')",
    quiz: [
      {
        questionAr: "مجمّع ممتلئ يبطئ طلبات المستخدمين. الخلل التصميمي؟",
        questionEn: "A full Collector slows user requests. Design flaw?",
        optionsAr: [
          "القياس يحجب المستخدم؛ يجب طابور محدود وسقوط",
          "المستخدمون كثيرون فقط",
          "الرسوم بطيئة",
          "السجلات قصيرة",
        ],
        optionsEn: [
          "Telemetry blocks users; need bounded queue and dropping",
          "Too many users only",
          "Charts are slow",
          "Logs are short",
        ],
        answer: 0,
        explanationAr: "القياس ضيف لا مالك؛ لا يحجب طلبًا أبدًا.",
        explanationEn:
          "Telemetry is a guest, not owner; it never blocks a request.",
      },
      {
        questionAr: "عند الضغط، ما أول ما يسقط؟",
        questionEn: "Under pressure, what drops first?",
        optionsAr: [
          "سجلات أخطاء المستخدم",
          "سجلات DEBUG والتتبعات الطبيعية السريعة",
          "مقاييس أهداف الخدمة",
          "تتبعات فاشلة",
        ],
        optionsEn: [
          "User error logs",
          "DEBUG logs and fast normal traces",
          "Service-objective metrics",
          "Failed traces",
        ],
        answer: 1,
        explanationAr: "الأقل قيمة وقت الحادث يموت أولًا بسياسة مكتوبة.",
        explanationEn: "Least incident value dies first, by written policy.",
      },
      {
        questionAr: "خدمة صامتة قياسيًا منذ ساعة. التفسير الصحيح؟",
        questionEn:
          "A service telemetry-silent for an hour. Correct interpretation?",
        optionsAr: [
          "هدوء مثالي مؤكد",
          "توفير كلفة مرحب به",
          "حادث محتمل: خدمة ميتة أو خط جمع مكسور",
          "لا حاجة لتنبيه",
        ],
        optionsEn: [
          "Confirmed perfect calm",
          "Welcome cost saving",
          "Possible incident: dead service or broken pipeline",
          "No alert needed",
        ],
        answer: 2,
        explanationAr: "الصمت عمى محتمل؛ تنبيه غياب البيانات يفرق.",
        explanationEn:
          "Silence is possible blindness; absent-data alerts distinguish.",
      },
      {
        questionAr: "لماذا مقاييس سقوط إلزامية؟",
        questionEn: "Why are drop metrics mandatory?",
        optionsAr: [
          "لزيادة الحجم",
          "لإبطاء الجمع",
          "لاستبدال التنبيهات",
          "ليكون الفقد معلنًا ومقاسًا لا صامتًا",
        ],
        optionsEn: [
          "To increase volume",
          "To slow collection",
          "To replace alerts",
          "So loss is declared and measured, not silent",
        ],
        answer: 3,
        explanationAr: "فقد صامت يُكتشف وقت الحادث حين تحتاج البيانات.",
        explanationEn:
          "Silent loss is discovered during the incident, when you need the data.",
      },
    ],
  },
];
