import type { CourseLesson } from "@/data/course-types";

export const observabilityUnit3Part1Lessons: CourseLesson[] = [
  {
    slug: "jaeger-tempo-trace-backends",
    titleAr:
      "Jaeger وTempo: خلفيات تتبع وبحث ورسم تبعيات خدمات وقياس من التتبع (Span Metrics)",
    titleEn:
      "Jaeger and Tempo: Trace Backends, Search, Service Dependency Graphs, and Span Metrics",
    summaryAr:
      "أين تعيش التتبعات وكيف تبحث فيها؟ Jaeger بحث غني بسمات وخدمات، وTempo تخزين كائني رخيص ببحث TraceQL وربط Grafana. تتعلم البحث عن تتبعات بطيئة وفاشلة، ورسم تبعيات الخدمات، واشتقاق مقاييس من الامتدادات (Span Metrics) تربط الركائز.",
    summaryEn:
      "Where do traces live and how do you search them? Jaeger offers rich attribute/service search; Tempo offers cheap object storage with TraceQL search and Grafana integration. Learn searching slow/failed traces, service dependency graphs, and deriving span metrics joining the pillars.",
    duration: "80 دقيقة",
    source: "https://grafana.com/docs/tempo/latest/",
    prerequisitesAr: [
      "التتبع الموزع والامتدادات والسياق.",
      "OpenTelemetry والمجمّع وOTLP.",
    ],
    prerequisitesEn: [
      "Distributed tracing, spans, context.",
      "OpenTelemetry, Collector, OTLP.",
    ],
    objectivesAr: [
      "مقارنة Jaeger وTempo ببحث وكلفة وتشغيل وربط Grafana.",
      "البحث عن تتبعات بطيئة وفاشلة بسمات ومدة وحالة.",
      "كتابة استعلام TraceQL أساسي بامتدادات وسمات.",
      "قراءة رسم تبعيات خدمات واكتشاف اعتماديات خفية ومخاطر.",
      "اشتقاق مقاييس امتدادات RED من تتبعات وربطها بأمثلة رابطة.",
    ],
    objectivesEn: [
      "Compare Jaeger and Tempo by search, cost, operations, Grafana integration.",
      "Search slow and failed traces by attributes, duration, status.",
      "Write a basic TraceQL query with spans and attributes.",
      "Read a service dependency graph and discover hidden dependencies and risks.",
      "Derive RED span metrics from traces and join them with exemplars.",
    ],
    explanationAr: [
      "Jaeger وُلد في Uber: بحث تتبعات بسمات وخدمة وعملية ومدة، وواجهة شلال ورسم تبعيات، وتخزين Cassandra أو Elasticsearch تقليديًا. Tempo من Grafana: يخزن التتبعات قطعًا في تخزين كائني رخيص بلا فهرسة سمات كاملة، ويبحث بـTraceQL ويرتبط طبيعيًا بلوحات Grafana ومقاييس وسجلات. الاختيار كلفة بحث وتشغيل لا شهرة.",
      "البحث الجيد يبدأ ضيقًا: خدمة وعملية ومدة دنيا وحالة خطأ ونطاق زمني قصير، ثم يوسع. تتبع بطيء واحد مثال لا حكم؛ قارن توزيع مدد العملية عبر زمن ومقاييس امتدادات قبل قرار إصلاح. سمات بحث محدودة متفق عليها تجعل البحث سريعًا؛ سمات عشوائية لكل فريق بحث أعمى.",
      "مقاييس الامتدادات (Span Metrics) تشتق RED لكل خدمة وعملية من التتبعات نفسها في المجمّع أو Tempo: معدل وأخطاء ومدة بلا قياس مقاييس منفصل، وبأمثلة رابطة تعود لتتبع حقيقي. رسم التبعيات يرسم من ينادي من بمعدلات وأخطاء؛ اعتماد خفي على خدمة قديمة أو دائرة نداءات تظهر فجأة بوضوح محرج مفيد.",
    ],
    explanationEn: [
      "Jaeger was born at Uber: trace search by attributes, service, operation, duration, waterfall UI and dependency graph, traditionally Cassandra or Elasticsearch storage. Tempo from Grafana stores traces as chunks in cheap object storage without full attribute indexing, searches with TraceQL, and integrates naturally with Grafana dashboards, metrics, and logs. Choice is search cost and operations, not fame.",
      "Good search starts narrow: service, operation, minimum duration, error status, short time range, then widens. One slow trace is an example, not a verdict; compare operation duration distribution over time and span metrics before fix decisions. Agreed bounded search attributes make search fast; random per-team attributes make blind search.",
      "Span metrics derive RED per service and operation from traces themselves in the Collector or Tempo: rate, errors, duration without separate metrics instrumentation, with exemplars back to real traces. The dependency graph draws who calls whom with rates and errors; a hidden dependency on a legacy service or a call cycle appears with usefully embarrassing clarity.",
    ],
    sections: [
      {
        title: {
          ar: "مثال سهل أولًا: بحث تتبع بطيء بـTraceQL",
          en: "Easy example first: searching a slow trace with TraceQL",
        },
        paragraphs: {
          ar: [
            "(1) نطاق امتدادات خدمة checkout. (2) مدة فوق ثانيتين. (3) حالة خطأ أو بطء فقط. غيّر المدة إلى 500ms ولاحظ نتائج أكثر وأقل حدة: عتبة البحث قرار تركيز.",
            "من نتيجة بحث افتح شلالًا واحدًا واقرأ عنق الزجاجة كما تعلمت، ثم عد للتوزيع قبل الحكم العام.",
          ],
          en: [
            "(1) Span scope service checkout. (2) Duration over two seconds. (3) Error or slow only. Change duration to 500ms and results grow less severe: search threshold is a focus decision.",
            "From a result open one waterfall and read the bottleneck as learned, then return to distribution before general verdicts.",
          ],
        },
        code: {
          language: "traceql",
          snippet:
            '# تتبعات checkout بطيئة فوق ثانيتين\n{ resource.service.name = "checkout" && duration > 2s }\n# أخطاء دفع بعملية محددة\n{ resource.service.name = "payments" && status = error\n  && name = "POST /charge" }',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) تعليق. (2) نطاق خدمة ومدة دنيا. (3) تعليق. (4-5) خدمة وحالة خطأ وعملية محددة. تضييق متعدد الأبعاد يجعل البحث سريعًا ومركزًا.",
            en: "Line by line: (1) comment. (2) service scope and minimum duration. (3) comment. (4-5) service, error status, specific operation. Multi-dimensional narrowing makes search fast and focused.",
          },
          expectedOutput:
            "12 traces; slowest 4.8s, bottleneck span inventory.reserve",
        },
      },
      {
        title: {
          ar: "رسم التبعيات: خريطة حقيقة لا مخطط أمنيات",
          en: "Dependency graph: truth map, not wish diagram",
        },
        paragraphs: {
          ar: [
            "مخططات معمارية مرسومة يدويًا تشيخ؛ رسم تبعيات من تتبعات حية يري نداءات فعلية بمعدلات وأخطاء وزمن. اعتماد دائري أو خدمة وحيدة تخنق الكل أو نداء خارجي غير موثق: اكتشافات تخطيط وموثوقية ثمينة.",
            "قارن الرسم قبل نشر وبعده؛ تبعية جديدة غير مقصودة تظهر فورًا.",
          ],
          en: [
            "Hand-drawn architecture diagrams age; a dependency graph from live traces shows actual calls with rates, errors, latency. Circular dependency, one service choking all, undocumented external call: valuable planning and reliability discoveries.",
            "Compare the graph before and after a deploy; an unintended new dependency appears immediately.",
          ],
        },
        table: {
          title: {
            ar: "قرار: Jaeger أم Tempo؟",
            en: "Decision: Jaeger or Tempo?",
          },
          headers: {
            ar: ["الحاجة", "الاختيار", "السبب"],
            en: ["Need", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "بحث سمات غني مستقل عن Grafana",
                "Jaeger",
                "بحث وواجهة تتبع متخصصة",
              ],
              cellsEn: [
                "Rich attribute search independent of Grafana",
                "Jaeger",
                "Specialized trace search and UI",
              ],
            },
            {
              cellsAr: [
                "كلفة تخزين منخفضة وربط Grafana",
                "Tempo",
                "كائني رخيص وTraceQL ولوحات",
              ],
              cellsEn: [
                "Low storage cost, Grafana integration",
                "Tempo",
                "Cheap object storage, TraceQL, dashboards",
              ],
            },
            {
              cellsAr: [
                "احتفاظ تتبع طويل بميزانية ضيقة",
                "Tempo",
                "قطع كائنية مضغوطة",
              ],
              cellsEn: [
                "Long trace retention, tight budget",
                "Tempo",
                "Compressed object chunks",
              ],
            },
            {
              cellsAr: [
                "فريق خبير Elasticsearch أصلًا",
                "Jaeger عليه",
                "تشغيل معروف لا جديد",
              ],
              cellsEn: [
                "Team already expert in Elasticsearch",
                "Jaeger on it",
                "Known operations, not new",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "مقاييس امتدادات تربط الركائز",
          en: "Span metrics joining the pillars",
        },
        paragraphs: {
          ar: [
            "اشتقاق RED من التتبعات يغطي خدمات قاست تتبعًا فقط، ويعطي لوحات وتنبيهات بأمثلة رابطة لتتبع حقيقي. احذر عينات منحازة: تتبعات معيّنة للبطيء فقط تشوه معدلًا ومدة؛ وثّق سياسة العينة مع المقياس المشتق.",
            "ازدواج مقاييس يدوية ومشتقة بلا مالك يربك؛ اختر مصدر حقيقة لكل إشارة ووثقه.",
          ],
          en: [
            "Deriving RED from traces covers services instrumented only for tracing, giving dashboards and alerts with exemplars to real traces. Beware biased sampling: slow-only sampled traces distort rate and duration; document sampling policy with the derived metric.",
            "Duplicated manual and derived metrics without owner confuse; choose a source of truth per signal and document it.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# من بحث إلى حكم: مثال ثم توزيع\ncat <<'EOF'\n1 slow trace: inventory.reserve 3.9s of 4.8s total\n2 span metrics: checkout p95 640ms -> 2.1s since 14:03\n3 verdict: real regression, inventory owner paged with trace link\nEOF",
          explanation: {
            ar: "مثال واحد يرشد وتوزيع مقاييس يحكم؛ الترتيب يمنع إصلاحًا بناء على شاذة.",
            en: "One example guides, metrics distribution judges; order prevents fixing based on an outlier.",
          },
          expectedOutput:
            "3 verdict: real regression, inventory owner paged with trace link",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: رابط تتبع في كل تنبيه زمن وأخطاء",
            en: "Tip: a trace link in every latency/error alert",
          },
          body: {
            ar: "تنبيه يحمل مثالًا رابطًا أو بحث تتبع جاهزًا يختصر أول عشر دقائق تحقيق.",
            en: "An alert carrying an exemplar or ready trace search shortens the first ten investigation minutes.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: حكم عام من تتبع بطيء واحد",
          en: "Mistake: general verdict from one slow trace",
        },
        body: {
          ar: "شاذة ترشد ولا تحكم؛ قارن توزيعًا ومقاييس امتدادات قبل إصلاح.",
          en: "An outlier guides, not judges; compare distribution and span metrics before fixing.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: بحث واسع بلا تضييق خدمة وزمن",
          en: "Mistake: wide search without service/time narrowing",
        },
        body: {
          ar: "بطء ونتائج غارقة؛ ضيّق خدمة وعملية ومدة ونطاقًا أولًا.",
          en: "Slowness and drowned results; narrow service, operation, duration, range first.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مقاييس مشتقة من عينة منحازة بلا توثيق",
          en: "Mistake: derived metrics from biased sample undocumented",
        },
        body: {
          ar: "بطيء فقط يعيّن فيشوه معدلًا؛ وثّق سياسة العينة مع المقياس.",
          en: "Slow-only sampling distorts rates; document sampling policy with the metric.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: بحثان TraceQL وحكم",
          en: "Exercise: two TraceQL searches and a verdict",
        },
        prompt: {
          ar: "اكتب بحث تتبعات بحث بطيئة فوق ثانية، وأخطاء دفع بعملية شحن، واذكر خطوة توزيع قبل الحكم.",
          en: "Write searches for slow search-service traces over one second and payment charge errors, plus a distribution step before verdict.",
        },
        requirements: {
          ar: [
            "تضييق خدمة ومدة/حالة في كل بحث.",
            "خطوة توزيع صريحة لا مثال وحيد.",
          ],
          en: [
            "Service and duration/status narrowing in each search.",
            "Explicit distribution step, not a lone example.",
          ],
        },
        hint: {
          ar: "قلّد قالب مثال الدرس وبدّل القيم.",
          en: "Mirror the lesson template, change values.",
        },
        solution: {
          language: "traceql",
          code: '{ resource.service.name = "search" && duration > 1s }\n{ resource.service.name = "payments" && status = error && name = "POST /charge" }\n# then compare span-metrics p95/error rate before vs after 14:03',
          explanation: {
            ar: "بحث ضيق ثم توزيع: مثال وحكم بترتيب صحيح.",
            en: "Narrow search then distribution: example and verdict in correct order.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: اقرأ رسم تبعيات وقرر",
          en: "Exercise: read a dependency graph and decide",
        },
        prompt: {
          ar: "رسم يري checkout ينادي مخزونًا قديمًا بمعدل عالٍ وأخطاء 8%، ودائرة نداء بين بحث وتوصيات. اذكر خطرين وقرارين.",
          en: "Graph shows checkout calling a legacy inventory at high rate with 8% errors, and a call cycle between search and recommendations. Give two risks and two decisions.",
        },
        requirements: {
          ar: ["خطر موثوقية وخطر معمارية.", "قرار مالك وزمن لكل."],
          en: [
            "A reliability risk and an architecture risk.",
            "Decision with owner and timeframe each.",
          ],
        },
        hint: {
          ar: "اعتماد خفي ودائرة نداء كلاهما دين يظهر بالبيانات.",
          en: "Hidden dependency and call cycle are both debt revealed by data.",
        },
        solution: {
          language: "bash",
          code: "cat > deps.txt <<'EOF'\nrisk1: legacy inventory 8% errors chokes checkout -> owner inventory, SLO + migration plan\nrisk2: search<->recommendations cycle -> break with async event, owner platform\nEOF\ncat deps.txt",
          explanation: {
            ar: "رسم تبعيات حي يحول معمارية ضمنية إلى قرارات مالكين.",
            en: "A live dependency graph turns implicit architecture into owned decisions.",
          },
        },
      },
    ],
    takeawaysAr: [
      "Jaeger بحث متخصص وTempo كائني رخيص مرتبط بGrafana.",
      "بحث ضيق بخدمة وعملية ومدة وحالة أولًا.",
      "مثال تتبع يرشد وتوزيع مقاييس يحكم.",
      "رسم تبعيات حي يكشف اعتماديات خفية ودوائر.",
      "مقاييس امتدادات تربط تتبعًا بلوحات وتنبيهات.",
    ],
    takeawaysEn: [
      "Jaeger is specialized search; Tempo is cheap object storage tied to Grafana.",
      "Narrow search by service, operation, duration, status first.",
      "Trace example guides; metrics distribution judges.",
      "Live dependency graph reveals hidden dependencies and cycles.",
      "Span metrics join traces to dashboards and alerts.",
    ],
    glossary: [
      {
        term: "Jaeger",
        definition: {
          ar: "خلفية تتبع ببحث سمات وواجهة شلال وتبعيات.",
          en: "Trace backend with attribute search, waterfall UI, dependencies.",
        },
      },
      {
        term: "Tempo",
        definition: {
          ar: "خلفية تتبع Grafana بتخزين كائني وTraceQL.",
          en: "Grafana trace backend with object storage and TraceQL.",
        },
      },
      {
        term: "TraceQL",
        definition: {
          ar: "لغة بحث تتبعات Tempo بامتدادات وسمات.",
          en: "Tempo trace search language with spans and attributes.",
        },
      },
      {
        term: "رسم التبعيات (Dependency Graph)",
        definition: {
          ar: "خريطة نداءات خدمات حية بمعدلات وأخطاء.",
          en: "Live service-call map with rates and errors.",
        },
      },
      {
        term: "مقاييس الامتدادات (Span Metrics)",
        definition: {
          ar: "RED مشتقة من تتبعات لكل خدمة وعملية.",
          en: "RED derived from traces per service and operation.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '{ resource.service.name = "checkout" && duration > 2s }  # 12 traces',
    quiz: [
      {
        questionAr: "ميزة Tempo الجوهرية؟",
        questionEn: "Tempo's core advantage?",
        optionsAr: [
          "تخزين كائني رخيص وربط Grafana وTraceQL",
          "فهرسة كل سمة دائمًا",
          "إلغاء التتبع",
          "استبدال Prometheus",
        ],
        optionsEn: [
          "Cheap object storage, Grafana integration, TraceQL",
          "Always indexing every attribute",
          "Removing tracing",
          "Replacing Prometheus",
        ],
        answer: 0,
        explanationAr: "كلفة منخفضة بلا فهرسة سمات كاملة.",
        explanationEn: "Low cost without full attribute indexing.",
      },
      {
        questionAr: "تتبع بطيء واحد وجدته. الخطوة قبل حكم عام؟",
        questionEn: "You found one slow trace. Step before a general verdict?",
        optionsAr: [
          "إيقاظ كل الفرق فورًا",
          "مقارنة توزيع ومقاييس امتدادات عبر زمن",
          "حذف الخدمة",
          "إعلان حادث مؤكد",
        ],
        optionsEn: [
          "Page all teams immediately",
          "Compare distribution and span metrics over time",
          "Delete the service",
          "Declare confirmed incident",
        ],
        answer: 1,
        explanationAr: "مثال يرشد وتوزيع يحكم.",
        explanationEn: "Example guides, distribution judges.",
      },
      {
        questionAr: "رسم تبعيات حي يكشف ما لا يكشفه مخطط يدوي؟",
        questionEn: "Live dependency graph reveals what hand diagrams miss?",
        optionsAr: [
          "ألوان العلامة",
          "رواتب الفرق",
          "نداءات فعلية واعتماديات خفية ودوائر",
          "نية مستقبلية",
        ],
        optionsEn: [
          "Brand colors",
          "Team salaries",
          "Actual calls, hidden dependencies, cycles",
          "Future intent",
        ],
        answer: 2,
        explanationAr: "بيانات حية بمعدلات وأخطاء لا أمنيات معمارية.",
        explanationEn: "Live data with rates/errors, not architecture wishes.",
      },
      {
        questionAr: "مقاييس امتدادات من عينة بطيء فقط خطرها؟",
        questionEn: "Span metrics from slow-only sampling: risk?",
        optionsAr: [
          "دقة مثالية",
          "كلفة صفر",
          "إلغاء تنبيهات",
          "تشويه معدل ومدة بلا توثيق عينة",
        ],
        optionsEn: [
          "Perfect accuracy",
          "Zero cost",
          "Alert cancellation",
          "Distorted rate/duration without sampling documentation",
        ],
        answer: 3,
        explanationAr: "انحياز عينة ينتقل للمقياس المشتق.",
        explanationEn: "Sample bias transfers to the derived metric.",
      },
    ],
  },
  {
    slug: "sli-slo-error-budget-measurement",
    titleAr:
      "SLI وSLO وميزانية الخطأ قياسًا (SLI/SLO/Error Budget): أهداف مستخدم تُقاس وتحرق وتنبّه",
    titleEn:
      "SLI, SLO, and Error Budget Measured: User Objectives That Are Measured, Burned, and Alerted",
    summaryAr:
      "مؤشر مستوى الخدمة (SLI) قياس تجربة مستخدم، وهدف مستوى الخدمة (SLO) عتبة متفق عليها، وميزانية الخطأ (Error Budget) مساحة الفشل المسموحة. تتعلم صياغة SLI صحيحًا وحساب ميزانية واحتراقها (Burn Rate) وتنبيهات متعددة النوافذ وسياسة ميزانية تقرر سرعة الإطلاق.",
    summaryEn:
      "A service level indicator (SLI) measures user experience, a service level objective (SLO) is the agreed threshold, and the error budget is allowed failure room. Learn formulating a correct SLI, computing budget and burn rate, multi-window alerts, and a budget policy governing release speed.",
    duration: "90 دقيقة",
    source: "https://sre.google/sre-book/service-level-objectives/",
    prerequisitesAr: ["نسبة أخطاء وp95 وPromQL.", "تنبيهات أعراض وخطورة."],
    prerequisitesEn: [
      "Error ratio, p95, PromQL.",
      "Symptom alerts and severity.",
    ],
    objectivesAr: [
      "صياغة SLI من منظور مستخدم: أحداث جيدة على أحداث صالحة.",
      "اختيار SLO واقعي ونافذة قياس وربطه بتجربة وكلفة.",
      "حساب ميزانية خطأ واحتراقها الحالي والمتبقي.",
      "بناء تنبيهات احتراق متعددة النوافذ سريعة وبطيئة.",
      "كتابة سياسة ميزانية: ماذا يتوقف أو يبطأ عند نفادها.",
    ],
    objectivesEn: [
      "Formulate a user-viewpoint SLI: good events over valid events.",
      "Choose a realistic SLO and measurement window tied to experience and cost.",
      "Compute error budget, current burn, and remainder.",
      "Build multi-window burn-rate alerts, fast and slow.",
      "Write a budget policy: what stops or slows when it runs out.",
    ],
    explanationAr: [
      "SLI نسبة أحداث جيدة إلى أحداث صالحة من منظور مستخدم: طلبات ناجحة سريعة بما يكفي على كل طلبات حقيقية، مستبعدًا فحوص صحة وروبوتات وطلبات غير صالحة. SLI خادم داخلي كمعالج هادئ لا يقيس مستخدمًا. لكل رحلة مستخدم مهمة SLI: تسجيل دخول ودفع وبحث، لا SLI عالمي واحد يخفي رحلة محترقة.",
      "SLO عتبة ونافذة: 99.9% طلبات دفع ناجحة خلال 30 يومًا متدحرجة. ميزانية الخطأ هي 0.1% المتبقية: عند 10 ملايين طلب، 10 آلاف فشل مسموح شهريًا. 100% هدف خاطئ دائمًا: مستحيل ومكلف ويمنع أي تغيير؛ موثوقية كافية للمستخدم بكلفة معقولة هي الهدف الهندسي.",
      "معدل الاحتراق (Burn Rate) سرعة استهلاك الميزانية نسبة للطبيعي: احتراق 1 يستهلكها بالضبط في النافذة، 14.4 يحرق 2% منها في ساعة فيوقظ فورًا، واحتراق بطيء 1-3 ينبّه تذكرة قبل النفاد. تنبيهات متعددة النوافذ (ساعة و6 ساعات و3 أيام) توازن سرعة اكتشاف وضجيجًا، وهي أذكى من عتبة نسبة أخطاء خام واحدة.",
    ],
    explanationEn: [
      "An SLI is good events over valid events from the user viewpoint: successful, fast-enough requests over all real requests, excluding health checks, bots, and invalid requests. An internal server SLI like calm CPU measures no user. Each important user journey gets an SLI — login, payment, search — not one global SLI hiding a burning journey.",
      "An SLO is threshold plus window: 99.9% successful payment requests over rolling 30 days. The error budget is the remaining 0.1%: at 10 million requests, 10 thousand allowed failures monthly. 100% is always the wrong target: impossible, costly, blocking all change; sufficient reliability for users at reasonable cost is the engineering goal.",
      "Burn rate is budget consumption speed relative to normal: burn 1 consumes exactly over the window, 14.4 burns 2% in an hour and pages immediately, slow burn 1–3 tickets before exhaustion. Multi-window alerts (1h, 6h, 3d) balance detection speed and noise, smarter than a single raw error-ratio threshold.",
    ],
    sections: [
      {
        title: {
          ar: "مثال سهل أولًا: ميزانية خطأ بالأرقام",
          en: "Easy example first: error budget in numbers",
        },
        paragraphs: {
          ar: [
            "(1) هدف 99.9% وطلبات شهرية. (2) فشل مسموح. (3) فشل واقع ومتبقٍ. غيّر الهدف إلى 99.99% ولاحظ الميزانية تنكمش عشر مرات وكلفتها تقفز: أرقام تسعة إضافية قرار مال لا فخر.",
            "اقرأ المتبقي قرارًا: ميزانية وفيرة تعني إطلاقًا أسرع، نافدة تعني إصلاح موثوقية أولًا.",
          ],
          en: [
            "(1) 99.9% objective and monthly requests. (2) Allowed failures. (3) Actual failures and remainder. Change objective to 99.99% and budget shrinks tenfold, cost jumps: extra nines are a money decision, not pride.",
            "Read the remainder as a decision: ample budget means faster releases, exhausted means reliability fixes first.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# ميزانية خطأ: هدف 99.9% على 10 ملايين طلب شهريًا\nrequests = 10_000_000\nslo = 0.999\nallowed_failures = requests * (1 - slo)\nactual_failures = 6_500\nremaining = allowed_failures - actual_failures\nprint(f"allowed={allowed_failures:.0f} actual={actual_failures}")\nprint(f"remaining={remaining:.0f} ({remaining/allowed_failures:.0%} of budget)")',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) تعليق. (2) طلبات شهرية. (3) هدف نجاح. (4) فشل مسموح 10 آلاف. (5) فشل واقع. (6) متبقٍ. (7-8) طباعة: بقي 35% من الميزانية، إطلاق حذر لا متهور.",
            en: "Line by line: (1) comment. (2) monthly requests. (3) success objective. (4) allowed failures 10k. (5) actual failures. (6) remainder. (7-8) print: 35% budget remains — careful releases, not reckless.",
          },
          expectedOutput:
            "allowed=10000 actual=6500\nremaining=3500 (35% of budget)",
        },
      },
      {
        title: {
          ar: "صياغة SLI لا يكذب",
          en: "Formulating an SLI that does not lie",
        },
        paragraphs: {
          ar: [
            "أحداث صالحة تستبعد فحوص صحة وروبوتات وطلبات عميل خاطئة موثقة؛ جيدة تشترط نجاحًا وزمنًا معًا إن كان البطء ضررًا. قياس عند حافة مستخدم أو أقرب نقطة لرحلته، لا داخل خدمة ترى نفسها سليمة بينما بوابة تحرق المستخدمين.",
            "راجع SLI مع منتج ودعم: هل يشبه ما يشتكي منه المستخدم فعلًا؟ إن لا، فهو مقياس داخلي متنكر.",
          ],
          en: [
            "Valid events exclude health checks, bots, documented client errors; good requires success and latency together if slowness harms. Measure at the user edge or nearest journey point, not inside a service seeing itself healthy while a gateway burns users.",
            "Review the SLI with product and support: does it resemble what users actually complain about? If not, it is an internal metric in disguise.",
          ],
        },
        table: {
          title: {
            ar: "قرار: احتراق ونافذة وقناة تنبيه",
            en: "Decision: burn, window, alert channel",
          },
          headers: {
            ar: ["الاحتراق", "النافذة", "القناة"],
            en: ["Burn", "Window", "Channel"],
          },
          rows: [
            {
              cellsAr: ["14.4 فأعلى", "ساعة + 5 دقائق تأكيد", "إيقاظ فوري"],
              cellsEn: [
                "14.4 or above",
                "1h + 5m confirmation",
                "Immediate page",
              ],
            },
            {
              cellsAr: ["6 فأعلى", "6 ساعات + 30 دقيقة", "إيقاظ"],
              cellsEn: ["6 or above", "6h + 30m", "Page"],
            },
            {
              cellsAr: ["3 فأعلى", "يوم + ساعتان", "تذكرة عاجلة"],
              cellsEn: ["3 or above", "1d + 2h", "Urgent ticket"],
            },
            {
              cellsAr: ["1 فأعلى", "3 أيام + 6 ساعات", "تذكرة تخطيط"],
              cellsEn: ["1 or above", "3d + 6h", "Planning ticket"],
            },
          ],
        },
      },
      {
        title: {
          ar: "سياسة ميزانية تقرر لا تزخرف",
          en: "Budget policy that decides, not decorates",
        },
        paragraphs: {
          ar: [
            "سياسة مكتوبة متفق عليها قبل النفاد: ميزانية فوق 50% إطلاق طبيعي، تحت 25% تجميد ميزات خطرة وتركيز موثوقية، نافدة إيقاف إطلاق غير إصلاحي حتى استرداد. بلا سياسة، SLO لوحة جميلة يتجاهلها ضغط الإطلاق.",
            "استثناءات أمنية وإصلاحية تمر دائمًا؛ السياسة تحكم مخاطر ميزات لا سلامة مستخدم.",
          ],
          en: [
            "Written policy agreed before exhaustion: budget above 50% normal releases, below 25% freeze risky features and focus reliability, exhausted stop non-fix releases until recovery. Without policy, an SLO is a pretty dashboard launch pressure ignores.",
            "Security and fix exceptions always pass; policy governs feature risk, not user safety.",
          ],
        },
        code: {
          language: "promql",
          snippet:
            '# احتراق سريع: نسبة أخطاء ساعة مقابل ميزانية 0.1%\n(\n  sum(rate(http_requests_total{service="checkout",status=~"5.."}[1h]))\n  / sum(rate(http_requests_total{service="checkout"}[1h]))\n) / 0.001\n# نتيجة 14.4 تعني حرق 2% من ميزانية 30 يومًا في ساعة: إيقاظ',
          explanation: {
            ar: "نسبة أخطاء مقسومة على نسبة ميزانية تعطي معدل احتراق؛ عتبات متعددة النوافذ توازن سرعة وضجيجًا.",
            en: "Error ratio divided by budget ratio gives burn rate; multi-window thresholds balance speed and noise.",
          },
          expectedOutput: "14.4",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: 100% هدف خاطئ دائمًا",
            en: "Note: 100% is always the wrong target",
          },
          body: {
            ar: "موثوقية كاملة مستحيلة ومكلفة وتمنع التغيير؛ هدف كافٍ للمستخدم بميزانية خطأ صريحة هو الهندسة.",
            en: "Perfect reliability is impossible, costly, and blocks change; a sufficient user objective with explicit error budget is the engineering.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: SLI داخلي لا يشبه تجربة مستخدم",
          en: "Mistake: internal SLI unlike user experience",
        },
        body: {
          ar: "معالج هادئ بينما دفع يفشل؛ قِس رحلة مستخدم عند حافتها.",
          en: "Calm CPU while payments fail; measure the user journey at its edge.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: هدف 99.99% فخرًا بلا كلفة",
          en: "Mistake: 99.99% objective from pride without cost",
        },
        body: {
          ar: "كل تسعة إضافية ميزانية أصغر عشر مرات وبنية أغلى؛ اختر بكفاية مستخدم ومال.",
          en: "Each extra nine is tenfold smaller budget and pricier infrastructure; choose by user sufficiency and money.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: SLO بلا سياسة ميزانية متفق عليها",
          en: "Mistake: SLO without agreed budget policy",
        },
        body: {
          ar: "لوحة يتجاهلها ضغط إطلاق؛ قرارات نفاد مكتوبة قبل النفاد.",
          en: "A dashboard launch pressure ignores; exhaustion decisions written before exhaustion.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: SLI وSLO لرحلة بحث",
          en: "Exercise: SLI and SLO for a search journey",
        },
        prompt: {
          ar: "صغ SLI بحث: أحداث جيدة وصالحة واستبعادات، وSLO بنافذة، وميزانية عند 50 مليون بحث شهريًا.",
          en: "Formulate a search SLI: good/valid events and exclusions, SLO with window, budget at 50 million searches monthly.",
        },
        requirements: {
          ar: ["نجاح وزمن معًا في الجيد.", "حساب ميزانية صريح."],
          en: [
            "Success and latency together in good.",
            "Explicit budget arithmetic.",
          ],
        },
        hint: {
          ar: "بحث بطيء فوق ثانيتين ضرر كفشل.",
          en: "Search slower than two seconds harms like failure.",
        },
        solution: {
          language: "bash",
          code: "cat > slo.txt <<'EOF'\nSLI: searches returning results <2s / valid user searches (excl bots, health)\nSLO: 99.5% over rolling 30d\nbudget: 50,000,000 * 0.005 = 250,000 bad searches/month\nEOF\ncat slo.txt",
          explanation: {
            ar: "SLI يشبه شكوى مستخدم البحث فعلًا لا صحة خادم داخلية.",
            en: "An SLI resembling actual search-user complaints, not internal server health.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: سياسة ميزانية وتصعيد احتراق",
          en: "Exercise: budget policy and burn escalation",
        },
        prompt: {
          ar: "اكتب سياسة عند متبقٍ 60% و20% و0%، وتنبيهي احتراق سريع وبطيء بقناتيهما.",
          en: "Write policy at 60%, 20%, 0% remaining, plus fast and slow burn alerts with channels.",
        },
        requirements: {
          ar: [
            "قرار إطلاق لكل مستوى ميزانية.",
            "احتراق ونافذة وقناة لكل تنبيه.",
          ],
          en: [
            "Release decision per budget level.",
            "Burn, window, channel per alert.",
          ],
        },
        hint: {
          ar: "سياسة قبل نفاد لا تفاوض أثناءه.",
          en: "Policy before exhaustion, not negotiation during it.",
        },
        solution: {
          language: "bash",
          code: "cat > policy.txt <<'EOF'\n60% left: normal releases\n20% left: freeze risky features, reliability focus\n0% left: stop non-fix releases until recovery; security/fix pass\nburn 14.4/1h: page; burn 3/1d: urgent ticket\nEOF\ncat policy.txt",
          explanation: {
            ar: "ميزانية تقرر سرعة إطلاق بموافقة مسبقة لا صراع لحظي.",
            en: "Budget governs release speed by prior agreement, not momentary conflict.",
          },
        },
      },
    ],
    takeawaysAr: [
      "SLI أحداث جيدة على صالحة من منظور مستخدم.",
      "SLO عتبة ونافذة، وميزانية خطأ مساحة فشل مسموحة.",
      "100% هدف خاطئ؛ كفاية مستخدم بكلفة معقولة.",
      "احتراق متعدد النوافذ تنبيه أذكى من عتبة خام.",
      "سياسة ميزانية مكتوبة تقرر إطلاقًا عند النفاد.",
    ],
    takeawaysEn: [
      "SLI is good over valid events from the user viewpoint.",
      "SLO is threshold plus window; error budget is allowed failure room.",
      "100% is wrong; user sufficiency at reasonable cost.",
      "Multi-window burn is a smarter alert than raw thresholds.",
      "Written budget policy decides releases at exhaustion.",
    ],
    glossary: [
      {
        term: "SLI",
        definition: {
          ar: "مؤشر نسبة أحداث جيدة إلى صالحة لمستخدم.",
          en: "Indicator ratio of good to valid user events.",
        },
      },
      {
        term: "SLO",
        definition: {
          ar: "هدف عتبة SLI خلال نافذة زمنية.",
          en: "SLI threshold objective over a time window.",
        },
      },
      {
        term: "ميزانية الخطأ (Error Budget)",
        definition: {
          ar: "فشل مسموح به قبل كسر الهدف.",
          en: "Allowed failure before breaking the objective.",
        },
      },
      {
        term: "معدل الاحتراق (Burn Rate)",
        definition: {
          ar: "سرعة استهلاك الميزانية نسبة للطبيعي.",
          en: "Budget consumption speed relative to normal.",
        },
      },
      {
        term: "نافذة متدحرجة (Rolling Window)",
        definition: {
          ar: "فترة قياس تتحرك مع الزمن كآخر 30 يومًا.",
          en: "Measurement period moving with time, e.g. last 30 days.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: 'print(f"budget left: {3500/10000:.0%} -> careful releases")',
    quiz: [
      {
        questionAr: "SLI صحيح لرحلة دفع هو؟",
        questionEn: "Correct SLI for a payment journey?",
        optionsAr: [
          "دفعات ناجحة سريعة على دفعات مستخدم صالحة",
          "معالج خادم هادئ",
          "عدد سجلات مخزنة",
          "حرارة مركز بيانات",
        ],
        optionsEn: [
          "Successful fast payments over valid user payments",
          "Calm server CPU",
          "Stored log count",
          "Datacenter temperature",
        ],
        answer: 0,
        explanationAr: "تجربة مستخدم لا صحة داخلية.",
        explanationEn: "User experience, not internal health.",
      },
      {
        questionAr: "هدف 99.9% و10 ملايين طلب: ميزانية فشل؟",
        questionEn: "99.9% objective, 10 million requests: failure budget?",
        optionsAr: ["100 فشل", "10 آلاف فشل مسموح", "مليون فشل", "صفر دائمًا"],
        optionsEn: [
          "100 failures",
          "10 thousand allowed failures",
          "One million failures",
          "Always zero",
        ],
        answer: 1,
        explanationAr: "0.1% من 10 ملايين تساوي 10 آلاف.",
        explanationEn: "0.1% of 10 million equals 10 thousand.",
      },
      {
        questionAr: "احتراق 14.4 خلال ساعة يعني؟",
        questionEn: "Burn 14.4 over an hour means?",
        optionsAr: [
          "هدوء مثالي",
          "ميزانية ممتلئة",
          "حرق نحو 2% من ميزانية 30 يومًا في ساعة: إيقاظ",
          "خطأ قياس حتمًا",
        ],
        optionsEn: [
          "Perfect calm",
          "Full budget",
          "Burning about 2% of 30-day budget in an hour: page",
          "Certain measurement error",
        ],
        answer: 2,
        explanationAr: "احتراق سريع يستنزف الميزانية قبل تدخل مجدول.",
        explanationEn:
          "Fast burn exhausts budget before scheduled intervention.",
      },
      {
        questionAr: "ميزانية نافدة وسياسة متفق عليها تقرر؟",
        questionEn: "Exhausted budget with agreed policy decides?",
        optionsAr: [
          "إطلاق أسرع تعويضًا",
          "حذف SLO",
          "تجاهل القياس",
          "إيقاف إطلاق غير إصلاحي حتى استرداد",
        ],
        optionsEn: [
          "Release faster to compensate",
          "Delete the SLO",
          "Ignore measurement",
          "Stop non-fix releases until recovery",
        ],
        answer: 3,
        explanationAr: "سياسة قبل نفاد تحكم مخاطر ميزات لا إصلاحات.",
        explanationEn: "Pre-agreed policy governs feature risk, not fixes.",
      },
    ],
  },
  {
    slug: "cost-retention-sampling-cardinality-control",
    titleAr:
      "كلفة واحتفاظ وعينات (Cost, Retention, Sampling): ملاحظة مستدامة بلا فاتورة منفلتة",
    titleEn:
      "Cost, Retention, and Sampling: Sustainable Observability Without a Runaway Bill",
    summaryAr:
      "بيانات القياس تنمو مع الحركة والخدمات والوسوم؛ بلا حوكمة تصبح الفاتورة حادثًا. تتعلم محركات الكلفة، وعينات رأس وذيل (Head/Tail Sampling)، وخفض تجميع (Downsampling) واحتفاظًا متدرجًا، وضبط عددية وميزانيات إشارات لكل فريق.",
    summaryEn:
      "Telemetry grows with traffic, services, and labels; without governance the bill becomes an incident. Learn cost drivers, head and tail sampling, downsampling and tiered retention, cardinality control, and per-team signal budgets.",
    duration: "85 دقيقة",
    source: "https://opentelemetry.io/docs/concepts/sampling/",
    prerequisitesAr: [
      "عددية وسوم وتيارات وحجم قياس.",
      "تتبع وعينات أولية وSLI/SLO.",
    ],
    prerequisitesEn: [
      "Label/stream cardinality and telemetry volume.",
      "Tracing, initial sampling, SLI/SLO.",
    ],
    objectivesAr: [
      "تحديد محركات كلفة كل ركيزة وقياسها لكل خدمة وفريق.",
      "اختيار عينات رأس أو ذيل بسياسات تحفظ البطيء والفاشل.",
      "تصميم احتفاظ متدرج وخفض تجميع بلا فقد قرارات طويلة.",
      "ضبط عددية بميزانيات وسوم وتيارات وتنبيه انفجار.",
      "بناء مراجعة كلفة دورية تحذف إشارات مات سؤالها.",
    ],
    objectivesEn: [
      "Identify each pillar's cost drivers and measure them per service/team.",
      "Choose head or tail sampling with policies keeping slow and failed.",
      "Design tiered retention and downsampling without losing long-term decisions.",
      "Control cardinality with label/stream budgets and explosion alerts.",
      "Build periodic cost review deleting signals whose question died.",
    ],
    explanationAr: [
      "محركات الكلفة تختلف: مقاييس بعدد سلاسل × احتفاظ، سجلات بحجم وفهرسة واحتفاظ، تتبعات بعدد طلبات × امتدادات × عينة. قياس الكلفة لكل خدمة وفريق (Showback) يحول فاتورة غامضة إلى قرارات مالكين: خدمة تضاعف سجلاتها بعد نشر تُسأل، لا يدفع الجميع صامتًا.",
      "عينة الرأس (Head Sampling) تقرر عند بدء التتبع بنسبة ثابتة: بسيطة ورخيصة لكنها قد ترمي البطيء والفاشل النادر الذي تحتاجه. عينة الذيل (Tail Sampling) تنتظر اكتمال التتبع في المجمّع وتقرر بسياسات: احفظ كل خطأ وبطء فوق عتبة، وعيّن الطبيعي بنسبة صغيرة. أذكى وأغلى تشغيلًا لأنها تخزن مؤقتًا وتنسق قرارًا.",
      "الاحتفاظ المتدرج: خام قصير للتحقيق الفوري، مجمعات أطول للاتجاهات والسعة، أرشيف كائني رخيص للامتثال. خفض التجميع (Downsampling) يحول عينات 15 ثانية إلى دقيقة ثم ساعة مع العمر؛ قرارات طويلة تحتاج اتجاهًا لا تفصيل ثانية. كل إشارة بمالك وسؤال ومراجعة حذف؛ قياس بلا قارئ منذ ربع سنة مرشح حذف أو تخفيض.",
    ],
    explanationEn: [
      "Cost drivers differ: metrics by series count × retention, logs by volume/indexing/retention, traces by requests × spans × sampling. Measuring cost per service/team (showback) turns a mysterious bill into owner decisions: a service doubling its logs after a deploy gets asked, not silently paid by all.",
      "Head sampling decides at trace start by fixed ratio: simple and cheap but may drop the rare slow/failed you need. Tail sampling waits for trace completion in the Collector and decides by policies: keep all errors and above-threshold latency, sample normal at a small ratio. Smarter and costlier to operate because it buffers and coordinates decisions.",
      "Tiered retention: short raw for immediate investigation, longer aggregates for trends and capacity, cheap object archive for compliance. Downsampling converts 15s samples to minute then hour with age; long decisions need trend, not second detail. Every signal has owner, question, deletion review; telemetry unread for a quarter is a deletion/reduction candidate.",
    ],
    sections: [
      {
        title: {
          ar: "مثال سهل أولًا: عينة ذيل تحفظ المهم",
          en: "Easy example first: tail sampling keeps what matters",
        },
        paragraphs: {
          ar: [
            "(1) تتبعات بمدة وحالة. (2) سياسة: خطأ أو فوق ثانيتين يُحفظ دائمًا. (3) طبيعي يعيّن 10%. غيّر العتبة إلى 500ms ولاحظ المحفوظ يتضخم: عتبة ذيل قرار كلفة وقيمة معًا.",
            "نتيجة: حجم صغير غني بالحالات التي تحتاجها وقت الحادث.",
          ],
          en: [
            "(1) Traces with duration and status. (2) Policy: error or over two seconds always kept. (3) Normal sampled at 10%. Change threshold to 500ms and kept volume swells: tail threshold is cost and value together.",
            "Result: small volume rich in cases you need during incidents.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# عينة ذيل: احفظ خطأ وبطيئًا، عيّن طبيعيًا 10%\ntraces = [("ok", 120), ("error", 300), ("ok", 2500),\n          ("ok", 90), ("ok", 150), ("error", 80)]\nkept = [t for i, t in enumerate(traces)\n        if t[0] == "error" or t[1] > 2000 or i % 10 == 0]\nprint(f"total={len(traces)} kept={len(kept)}")\nprint("kept:", kept)',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) تعليق سياسة. (2-3) تتبعات بحالة ومدة. (4-5) حفظ خطأ وبطيء دائمًا وعينة طبيعي. (6-7) من 6 حُفظ 4 لأن المهم كثير في المثال؛ إنتاجيًا الطبيعي أغلبية فينخفض الحجم جذريًا.",
            en: "Line by line: (1) policy comment. (2-3) traces with status/duration. (4-5) always keep error/slow, sample normal. (6-7) of 6 kept 4 because important cases dominate the example; in production normal is the majority so volume drops drastically.",
          },
          expectedOutput:
            "total=6 kept=4\nkept: [('ok', 120), ('error', 300), ('ok', 2500), ('error', 80)]",
        },
      },
      {
        title: {
          ar: "ميزانيات عددية وتيارات لكل فريق",
          en: "Cardinality and stream budgets per team",
        },
        paragraphs: {
          ar: [
            "حد سلاسل وتيارات لكل خدمة بتنبيه عند 80% ورفض أو إسقاط عند انفجار، مع لوحة أكبر المساهمين. وسم جديد يراجع كتغيير كلفة في طلب دمج: كم سلسلة يضيف؟ ما سؤاله؟ من مالكه؟",
            "انفجار عددية حادث تشغيلي بمناوبة ومالك، لا مفاجأة فاتورة شهرية.",
          ],
          en: [
            "Series/stream limits per service with alert at 80% and rejection/dropping on explosion, plus top-contributors dashboard. A new label is reviewed as a cost change in a pull request: how many series does it add? what question? who owns it?",
            "Cardinality explosion is an operational incident with on-call and owner, not a monthly bill surprise.",
          ],
        },
        table: {
          title: {
            ar: "قرار: عينة رأس أم ذيل؟",
            en: "Decision: head or tail sampling?",
          },
          headers: {
            ar: ["الحاجة", "العينة", "المقايضة"],
            en: ["Need", "Sampling", "Trade-off"],
          },
          rows: [
            {
              cellsAr: [
                "بداية بسيطة رخيصة",
                "رأس بنسبة ثابتة",
                "قد ترمي نادرًا مهمًا",
              ],
              cellsEn: [
                "Simple cheap start",
                "Head fixed ratio",
                "May drop rare important",
              ],
            },
            {
              cellsAr: ["حفظ كل خطأ وبطيء", "ذيل بسياسات", "تشغيل مجمّع أعقد"],
              cellsEn: [
                "Keep all error/slow",
                "Tail with policies",
                "More complex Collector operation",
              ],
            },
            {
              cellsAr: [
                "حجم ضخم وطبيعي أغلبية",
                "ذيل + طبيعي 1-10%",
                "حجم صغير غني بالمهم",
              ],
              cellsEn: [
                "Huge volume, mostly normal",
                "Tail + normal 1-10%",
                "Small volume rich in important",
              ],
            },
            {
              cellsAr: [
                "فريق بلا تشغيل مجمّع متقدم",
                "رأس مدروسة",
                "بساطة مقابل فقد نادر",
              ],
              cellsEn: [
                "Team without advanced Collector ops",
                "Considered head",
                "Simplicity versus rare loss",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "مراجعة كلفة تحذف بلا خوف",
          en: "Cost review that deletes without fear",
        },
        paragraphs: {
          ar: [
            "ربع سنويًا: أكبر إشارات كلفة، آخر قراءة واستعلام، تنبيهات تعتمدها، قرار إبقاء أو تخفيض أو حذف بمالك. حذف إشارة ميتة يوفر مالًا وضجيجًا وعددية معًا؛ إبقاء كل شيء خوفًا سياسة فاتورة لا موثوقية.",
            "وثّق حذفًا وسببًا حتى لا يعاد اختراع الإشارة بعد شهر بلا سؤال.",
          ],
          en: [
            "Quarterly: top cost signals, last read/query, dependent alerts, keep/reduce/delete decision with owner. Deleting a dead signal saves money, noise, and cardinality together; keeping everything from fear is a bill policy, not reliability.",
            "Document deletions and reasons so the signal is not reinvented a month later without a question.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# خفض تجميع: عينات خام إلى مجمعات أرخص مع العمر\ntiers = [("raw 15s", "15d"), ("1m avg", "90d"), ("1h avg", "2y")]\nfor resolution, retention in tiers:\n    print(f"{resolution:8s} keep {retention}")',
          explanation: {
            ar: "تفصيل قصير للتحقيق واتجاه طويل للسعة؛ كل عمر بدقة تناسب قراره.",
            en: "Short detail for investigation, long trend for capacity; each age at decision-fitting resolution.",
          },
          expectedOutput:
            "raw 15s  keep 15d\n1m avg   keep 90d\n1h avg   keep 2y",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: عينة ترمي الفاشل تقتل أمثلة رابطة وتحقيقًا",
            en: "Warning: sampling dropping failures kills exemplars and investigation",
          },
          body: {
            ar: "سياسة عينة بلا حفظ خطأ وبطء توفر مالًا وتعمّي حادثًا؛ المهم يُحفظ دائمًا بقاعدة صريحة.",
            en: "Sampling without keeping error/slow saves money and blinds incidents; the important is always kept by explicit rule.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: جمع كل شيء بلا ميزانية إشارة",
          en: "Mistake: collecting everything without signal budget",
        },
        body: {
          ar: "فاتورة منفلتة وضجيج؛ مالك وسؤال وحد عددية لكل إشارة.",
          en: "Runaway bill and noise; owner, question, cardinality limit per signal.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: عينة رأس بنسبة ضئيلة ترمي النادر المهم",
          en: "Mistake: tiny head sampling dropping rare important",
        },
        body: {
          ar: "خطأ نادر هو حادثك القادم؛ ذيل يحفظ خطأ وبطيئًا أو رأس بوعي فقد.",
          en: "Rare error is your next incident; tail keeps error/slow or head with conscious loss.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: احتفاظ خام طويل لكل شيء",
          en: "Mistake: long raw retention for everything",
        },
        body: {
          ar: "تفصيل ثانية بعد سنة بلا قرار؛ تدرج وخفض تجميع وحذف معلن.",
          en: "Second detail after a year without a decision; tier, downsample, declared deletion.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: سياسة عينة ذيل لخدمة دفع",
          en: "Exercise: tail-sampling policy for payments",
        },
        prompt: {
          ar: "اكتب سياسات ذيل: خطأ وبطء وخدمة حساسة وطبيعي، بنسب وعتبات وحجم متوقع تقريبي.",
          en: "Write tail policies: error, slow, sensitive service, normal, with ratios, thresholds, approximate expected volume.",
        },
        requirements: {
          ar: ["حفظ مهم دائمًا بقاعدة صريحة.", "تقدير حجم لا نسب عمياء."],
          en: [
            "Important always kept by explicit rule.",
            "Volume estimate, not blind ratios.",
          ],
        },
        hint: {
          ar: "طبيعي أغلبية فعيّنه صغيرًا ووثق فقدًا مقبولًا.",
          en: "Normal is majority; sample it small and document acceptable loss.",
        },
        solution: {
          language: "yaml",
          code: "tail_sampling:\n  policies:\n    - {name: errors, type: status_code, status_codes: [ERROR]}\n    - {name: slow, type: latency, threshold_ms: 2000}\n    - {name: normal, type: probabilistic, sampling_percentage: 5}",
          explanation: {
            ar: "سياسات ذيل صريحة تحفظ دليل حادث وتخفض حجمًا معًا.",
            en: "Explicit tail policies keep incident evidence and cut volume together.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: مراجعة كلفة ربع سنوية",
          en: "Exercise: quarterly cost review",
        },
        prompt: {
          ar: "صمم مراجعة: بيانات لكل إشارة، قرارات إبقاء/تخفيض/حذف، ومالك وموعد، ومقياس نجاح وفورات بلا فقد تنبيه.",
          en: "Design a review: data per signal, keep/reduce/delete decisions, owner and date, success metric of savings without alert loss.",
        },
        requirements: {
          ar: [
            "آخر قراءة واعتماد تنبيه في البيانات.",
            "نجاح وفورات ودقة تنبيه معًا.",
          ],
          en: [
            "Last read and alert dependency in data.",
            "Success is savings plus alert precision together.",
          ],
        },
        hint: {
          ar: "حذف بلا فحص اعتماد تنبيه مخاطرة.",
          en: "Deleting without checking alert dependency is risk.",
        },
        solution: {
          language: "bash",
          code: "cat > review.txt <<'EOF'\nper signal: cost, owner, question, last queried, alerts depending\ndecisions: keep / reduce retention or sample / delete with reason\nsuccess: cost down, alert precision/recall not down\nEOF\ncat review.txt",
          explanation: {
            ar: "مراجعة بمالكين وقرارات تحول فاتورة إلى حوكمة.",
            en: "Review with owners and decisions turns a bill into governance.",
          },
        },
      },
    ],
    takeawaysAr: [
      "كلفة كل ركيزة بمحرك مختلف تُقاس لكل مالك.",
      "ذيل يحفظ خطأ وبطيئًا ويعيّن طبيعيًا صغيرًا.",
      "احتفاظ متدرج وخفض تجميع بدقة تناسب القرار.",
      "ميزانيات عددية وتيارات بتنبيه انفجار.",
      "مراجعة دورية تحذف إشارات مات سؤالها.",
    ],
    takeawaysEn: [
      "Each pillar's cost has a different driver, measured per owner.",
      "Tail keeps error/slow and samples normal small.",
      "Tiered retention and downsampling at decision-fitting resolution.",
      "Cardinality/stream budgets with explosion alerts.",
      "Periodic review deletes signals whose question died.",
    ],
    glossary: [
      {
        term: "عينة الرأس (Head Sampling)",
        definition: {
          ar: "قرار حفظ عند بدء التتبع بنسبة ثابتة.",
          en: "Keep decision at trace start by fixed ratio.",
        },
      },
      {
        term: "عينة الذيل (Tail Sampling)",
        definition: {
          ar: "قرار بعد اكتمال التتبع بسياسات خطأ وبطء.",
          en: "Decision after trace completion by error/latency policies.",
        },
      },
      {
        term: "خفض التجميع (Downsampling)",
        definition: {
          ar: "تحويل عينات دقيقة لمجمعات أخشن مع العمر.",
          en: "Converting fine samples to coarser aggregates with age.",
        },
      },
      {
        term: "الاحتفاظ المتدرج (Tiered Retention)",
        definition: {
          ar: "مراحل خام ومجمع وأرشيف بكلف متناقصة.",
          en: "Raw, aggregate, archive stages at decreasing cost.",
        },
      },
      {
        term: "ميزانية إشارة (Signal Budget)",
        definition: {
          ar: "حد كلفة وعددية لخدمة أو فريق بمالك.",
          en: "Cost/cardinality limit per service/team with owner.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "print('tail: keep error+slow always, sample normal 5%')",
    quiz: [
      {
        questionAr: "عينة رأس 1% خطرها الجوهري؟",
        questionEn: "Core risk of 1% head sampling?",
        optionsAr: [
          "ترمي خطأ وبطيئًا نادرًا تحتاجه وقت الحادث",
          "كلفة أعلى دائمًا",
          "بطء تطبيق حتمًا",
          "إلغاء مقاييس",
        ],
        optionsEn: [
          "Drops rare error/slow needed during incidents",
          "Always higher cost",
          "Certain app slowness",
          "Metric cancellation",
        ],
        answer: 0,
        explanationAr: "قرار قبل معرفة أهمية التتبع.",
        explanationEn: "Decision before knowing the trace's importance.",
      },
      {
        questionAr: "عينة ذيل تحفظ ماذا دائمًا بسياسة سليمة؟",
        questionEn: "Sound tail policy always keeps what?",
        optionsAr: [
          "طبيعيًا سريعًا فقط",
          "خطأ وبطيئًا فوق عتبة",
          "أول طلب يوميًا",
          "لا شيء",
        ],
        optionsEn: [
          "Only fast normal",
          "Error and above-threshold slow",
          "First daily request",
          "Nothing",
        ],
        answer: 1,
        explanationAr: "المهم دليل حادث لا عينة عشوائية.",
        explanationEn: "The important is incident evidence, not random sample.",
      },
      {
        questionAr: "خفض تجميع مع العمر يبرره؟",
        questionEn: "Downsampling with age is justified by?",
        optionsAr: [
          "حذف تاريخ كامل",
          "إخفاء حوادث",
          "قرارات طويلة تحتاج اتجاهًا لا تفصيل ثانية",
          "زيادة كلفة",
        ],
        optionsEn: [
          "Deleting all history",
          "Hiding incidents",
          "Long decisions need trend, not second detail",
          "Increasing cost",
        ],
        answer: 2,
        explanationAr: "دقة تناسب قرار كل عمر.",
        explanationEn: "Resolution fitting each age's decision.",
      },
      {
        questionAr: "وسم جديد في طلب دمج يُراجع ك؟",
        questionEn: "A new label in a pull request is reviewed as?",
        optionsAr: [
          "زخرفة مجانية",
          "سر لا يُناقش",
          "حذف تلقائي",
          "تغيير كلفة وعددية بسؤال ومالك",
        ],
        optionsEn: [
          "Free decoration",
          "Undiscussable secret",
          "Auto-deletion",
          "Cost/cardinality change with question and owner",
        ],
        answer: 3,
        explanationAr: "كل سلسلة إضافية فاتورة وتشغيل.",
        explanationEn: "Every extra series is bill and operations.",
      },
    ],
  },
  {
    slug: "kubernetes-observability",
    titleAr:
      "ملاحظة Kubernetes (Kubernetes Observability): مقاييس عقد وحاويات وأحداث ومستوى تحكم وeBPF",
    titleEn:
      "Kubernetes Observability: Node and Container Metrics, Events, Control Plane, and eBPF",
    summaryAr:
      "عنقود Kubernetes طبقات: عقد وحاويات وPods وخدمات ومستوى تحكم. تتعلم kube-state-metrics وnode-exporter وcAdvisor وأحداث Kubernetes وسجلات حاويات ومقاييس مستوى تحكم، ونشر مجمّع OTel وكيلًا وبوابة، ومدخل eBPF لملاحظة بلا قياس كود.",
    summaryEn:
      "A Kubernetes cluster is layers: nodes, containers, Pods, services, control plane. Learn kube-state-metrics, node-exporter, cAdvisor, Kubernetes events, container logs, control-plane metrics, OTel Collector agent/gateway deployment, and an eBPF intro for code-free observability.",
    duration: "90 دقيقة",
    source:
      "https://kubernetes.io/docs/tasks/debug/debug-cluster/resource-usage-monitoring/",
    prerequisitesAr: [
      "Kubernetes أساسي: Pod وعقدة ونشر وخدمة.",
      "Prometheus ومصدّرات ووسوم.",
    ],
    prerequisitesEn: [
      "Basic Kubernetes: Pod, node, deployment, service.",
      "Prometheus, exporters, labels.",
    ],
    objectivesAr: [
      "رسم طبقات ملاحظة عنقود: عقدة وحاوية وحالة كائنات ومستوى تحكم.",
      "التمييز بين kube-state-metrics وnode-exporter وcAdvisor وأسئلة كل.",
      "استخدام أحداث Kubernetes وسجلات حاويات في تشخيص Pod فاشل.",
      "نشر جمع قياس وكيل DaemonSet وبوابة بسياسات مركزية.",
      "شرح eBPF مدخلًا: ملاحظة نواة بلا قياس كود وحدودها.",
    ],
    objectivesEn: [
      "Map cluster observability layers: node, container, object state, control plane.",
      "Distinguish kube-state-metrics, node-exporter, cAdvisor and each one's questions.",
      "Use Kubernetes events and container logs diagnosing a failing Pod.",
      "Deploy telemetry collection as DaemonSet agent plus gateway with central policies.",
      "Explain eBPF as intro: kernel observability without code instrumentation and its limits.",
    ],
    explanationAr: [
      "ثلاثة مصادر مقاييس تخلط كثيرًا: node-exporter يقيس عقدة نظام تشغيل (معالج وقرص وشبكة)، cAdvisor يقيس حاويات (استخدام وحدود وخنق معالج وقتل ذاكرة OOM)، kube-state-metrics يترجم حالة كائنات Kubernetes (نسخ مرغوبة مقابل جاهزة، Pod معلق، نشر متوقف). سؤال «لماذا لا تعمل نسخي؟» يبدأ حالة كائنات وأحداثًا، لا حرارة عقدة.",
      "أحداث Kubernetes (Events) سجل قرارات المنسّق: جدولة وفشل سحب صورة وقتل OOM وفحص صحة فاشل؛ قصيرة العمر افتراضيًا فاجمعها مركزيًا قبل اختفائها. سجلات حاويات من stdout/stderr يجمعها وكيل عقدة بوسوم مساحة اسم وPod وحاوية؛ سجل بلا هذه الوسوم يتيم لا يُنسب. مستوى التحكم نفسه يُقاس: API server زمن وأخطاء، etcd صحة، مجدول قرارات معلقة.",
      "نشر الجمع النمطي: وكيل OTel أو Alloy على كل عقدة DaemonSet يجمع سجلات ومقاييس عقدة وحاويات ويرسل لبوابة مركزية تعيّن عينات وتخفي وتصدّر. eBPF تقنية نواة تراقب نداءات نظام وشبكة وملفات بلا تعديل كود، بأدوات مثل Cilium وPixie وTetragon؛ قوية لاكتشاف أعمى وشبكة وأمن، ولا تستبدل قياس عمل تجاري داخل تطبيقك.",
    ],
    explanationEn: [
      "Three metric sources are often confused: node-exporter measures the OS node (CPU, disk, network), cAdvisor measures containers (usage, limits, CPU throttling, OOM kills), kube-state-metrics translates Kubernetes object state (desired vs ready replicas, pending Pod, stalled deployment). 'Why are my replicas not running?' starts with object state and events, not node temperature.",
      "Kubernetes events record orchestrator decisions: scheduling, image-pull failure, OOM kill, failed probes; short-lived by default, so collect them centrally before they vanish. Container logs from stdout/stderr are collected by a node agent with namespace/Pod/container labels; a log without those labels is an unattributable orphan. The control plane itself is measured: API server latency/errors, etcd health, scheduler pending decisions.",
      "Typical collection deployment: OTel or Alloy agent on each node as DaemonSet collecting logs and node/container metrics, forwarding to a central gateway sampling, redacting, exporting. eBPF is kernel technology observing system calls, network, and files without code changes, via tools like Cilium, Pixie, Tetragon; powerful for blind discovery, network, and security, and no replacement for business instrumentation inside your app.",
    ],
    sections: [
      {
        title: {
          ar: "مثال سهل أولًا: Pod معلق يتشخص بالأحداث والحالة",
          en: "Easy example first: a pending Pod diagnosed by events and state",
        },
        paragraphs: {
          ar: [
            "(1) حالة نسخ مرغوبة وجاهزة. (2) حدث جدولة فاشل بسبب موارد. (3) مقياس عقدة يؤكد تشبعًا. غيّر السبب لصورة مفقودة ولاحظ الحدث يتغير والقرار ينتقل من سعة إلى سجل صور.",
            "ترتيب تشخيص: حالة كائن ثم حدث ثم سجل حاوية ثم موارد عقدة.",
          ],
          en: [
            "(1) Desired versus ready replica state. (2) Scheduling-failure event due to resources. (3) Node metric confirming saturation. Change cause to missing image and the event changes, decision moves from capacity to image registry.",
            "Diagnosis order: object state, then event, then container log, then node resources.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# تشخيص Pod: حالة ثم أحداث ثم سجلات\nkubectl get pods -n checkout\nkubectl describe pod checkout-7d9f -n checkout | tail -n 20\nkubectl logs checkout-7d9f -n checkout --previous --tail=50",
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) تعليق ترتيب. (2) حالة Pods مساحة checkout. (3) أحداث Pod في ذيل الوصف: جدولة وصورة وقتل. (4) سجلات النسخة السابقة بعد إعادة تشغيل. ترتيب يضيّق سببًا قبل غرق موارد.",
            en: "Line by line: (1) order comment. (2) Pod state in checkout namespace. (3) Pod events in describe tail: scheduling, image, kills. (4) Previous instance logs after restart. Order narrowing cause before resource drowning.",
          },
          expectedOutput:
            "checkout-7d9f  0/1  CrashLoopBackOff  restarts=6\nWarning  BackOff  restarting failed container\nERROR db connection refused host=postgres:5432",
        },
      },
      {
        title: {
          ar: "وسوم Kubernetes غنية وخطرة عددية",
          en: "Kubernetes labels are rich and cardinality-dangerous",
        },
        paragraphs: {
          ar: [
            "مساحة اسم ونشر وخدمة وسوم تقطيع ممتازة محدودة؛ اسم Pod الفريد المتغير مع كل نشر وسمًا ينفجر سلاسل وتيارات عبر الزمن. أبقِ Pod في سجلات وتتبع للتحقيق الدقيق، وجمّع مقاييس بمستوى نشر وخدمة للتنبيه.",
            "راجع أكبر سلاسل عنقود شهريًا؛ تسمية Pod خام أشهر متهم.",
          ],
          en: [
            "Namespace, deployment, service are excellent bounded slicing labels; unique Pod name changing each deploy as a label explodes series/streams over time. Keep Pod in logs/traces for precise investigation; aggregate metrics at deployment/service level for alerting.",
            "Review top cluster series monthly; raw Pod naming is the most famous suspect.",
          ],
        },
        table: {
          title: {
            ar: "قرار: أي مصدر لأي سؤال عنقود؟",
            en: "Decision: which source for which cluster question?",
          },
          headers: {
            ar: ["السؤال", "المصدر", "لماذا"],
            en: ["Question", "Source", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "نسخ مرغوبة لا تصبح جاهزة؟",
                "kube-state-metrics + أحداث",
                "حالة كائنات وقرارات منسّق",
              ],
              cellsEn: [
                "Desired replicas never ready?",
                "kube-state-metrics + events",
                "Object state and orchestrator decisions",
              ],
            },
            {
              cellsAr: [
                "حاوية تُخنق أو تُقتل ذاكرة؟",
                "cAdvisor",
                "استخدام وحدود حاوية",
              ],
              cellsEn: [
                "Container throttled or OOM-killed?",
                "cAdvisor",
                "Container usage and limits",
              ],
            },
            {
              cellsAr: ["قرص عقدة يمتلئ؟", "node-exporter", "نظام تشغيل عقدة"],
              cellsEn: [
                "Node disk filling?",
                "node-exporter",
                "Node operating system",
              ],
            },
            {
              cellsAr: [
                "API server بطيء؟",
                "مقاييس مستوى تحكم",
                "قلب تنسيق العنقود",
              ],
              cellsEn: [
                "API server slow?",
                "Control-plane metrics",
                "Cluster coordination heart",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "مستوى تحكم يُقاس لا يُفترض",
          en: "Control plane measured, not assumed",
        },
        paragraphs: {
          ar: [
            "API server بطيء يجعل كل شيء يبدو مريضًا؛ etcd غير صحي يهدد حالة العنقود؛ مجدول معلق يجمّد نسخًا. مقاييس وتنبيهات مستوى تحكم جزء منظومة لا رفاهية مدارة، حتى في عنقود مُدار تراقب ما تعرّضه المنصة وتوثق عماك عن الباقي.",
            "اختبار فوضى مجدول: اقتل Pod وعقدة في بيئة آمنة وراقب تنبيهات ولوحات تروي القصة صحيحة.",
          ],
          en: [
            "A slow API server makes everything look sick; unhealthy etcd threatens cluster state; a stuck scheduler freezes replicas. Control-plane metrics/alerts are part of the system, not managed luxury; even on managed clusters monitor what the platform exposes and document blindness to the rest.",
            "Scheduled chaos test: kill a Pod and node in a safe environment and watch alerts/dashboards tell the story correctly.",
          ],
        },
        code: {
          language: "promql",
          snippet:
            '# نسخ مرغوبة مقابل جاهزة: حالة كائنات لا موارد\nkube_deployment_status_replicas_ready{namespace="checkout"}\n  / kube_deployment_spec_replicas{namespace="checkout"}\n# خنق معالج حاوية: حد منخفض يبطئ بلا موت\nrate(container_cpu_cfs_throttled_seconds_total{namespace="checkout"}[5m])',
          explanation: {
            ar: "نسبة جاهزية نشر من kube-state-metrics، وخنق معالج من cAdvisor: سؤالان بطبقتين مختلفتين.",
            en: "Deployment readiness ratio from kube-state-metrics, CPU throttling from cAdvisor: two questions, two layers.",
          },
          expectedOutput: "0.67\n0.42",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: أحداث Kubernetes قصيرة العمر",
            en: "Warning: Kubernetes events are short-lived",
          },
          body: {
            ar: "اجمع الأحداث مركزيًا فورًا؛ حدث اختفى بعد ساعة قد يكون دليل حادث الأمس الوحيد.",
            en: "Collect events centrally immediately; an event vanished after an hour may be yesterday's incident's only evidence.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: بدء تشخيص Pod من حرارة عقدة",
          en: "Mistake: starting Pod diagnosis from node temperature",
        },
        body: {
          ar: "حالة كائن وحدث وسجل أولًا؛ موارد عقدة تفسير لاحق لا بداية.",
          en: "Object state, event, log first; node resources are later explanation, not the start.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: اسم Pod وسم مقياس دائم",
          en: "Mistake: Pod name as permanent metric label",
        },
        body: {
          ar: "انفجار سلاسل مع كل نشر؛ جمّع بنشر وخدمة وأبقِ Pod سجلًا وتتبعًا.",
          en: "Series explosion each deploy; aggregate by deployment/service, keep Pod in logs/traces.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: لا جمع أحداث مركزية",
          en: "Mistake: no central event collection",
        },
        body: {
          ar: "أدلة منسّق تختفي قصيرة العمر؛ اجمعها قبل حاجتها.",
          en: "Orchestrator evidence vanishes short-lived; collect before you need it.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: شخّص ثلاث حالات Pod",
          en: "Exercise: diagnose three Pod states",
        },
        prompt: {
          ar: "شخّص: Pending بحدث موارد، ImagePullBackOff، CrashLoopBackOff بسجل رفض قاعدة. مصدر وقرار لكل.",
          en: "Diagnose: Pending with resource event, ImagePullBackOff, CrashLoopBackOff with database-refusal log. Source and decision each.",
        },
        requirements: {
          ar: ["مصدر طبقة صحيح لكل حالة.", "قرار مالك محدد لا عام."],
          en: [
            "Correct layer source per case.",
            "Specific owner decision, not generic.",
          ],
        },
        hint: {
          ar: "حالة وحدث وسجل بترتيب الدرس.",
          en: "State, event, log in lesson order.",
        },
        solution: {
          language: "bash",
          code: "cat > pods.txt <<'EOF'\nPending/resources -> kube-state+events -> capacity or requests fix\nImagePullBackOff -> events -> registry/tag/secret fix\nCrashLoop/db refused -> previous logs -> database/service fix\nEOF\ncat pods.txt",
          explanation: {
            ar: "طبقة صحيحة أولًا تختصر تشخيص عنقود كاملًا.",
            en: "Correct layer first shortens whole-cluster diagnosis.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: صمم جمع قياس عنقود",
          en: "Exercise: design cluster telemetry collection",
        },
        prompt: {
          ar: "صمم جمعًا لعنقود 10 عقد: وكيل وبوابة ومصادر مقاييس وسجلات وأحداث وسياسات عينة وإخفاء ووسوم آمنة.",
          en: "Design collection for a 10-node cluster: agent, gateway, metric/log/event sources, sampling/redaction policies, safe labels.",
        },
        requirements: {
          ar: [
            "طبقات عقدة وحاوية وكائنات وتحكم.",
            "وسوم محدودة بلا اسم Pod مقياسًا.",
          ],
          en: [
            "Node, container, object, control layers.",
            "Bounded labels without Pod-name metrics.",
          ],
        },
        hint: {
          ar: "DaemonSet يجمع وبوابة تقرر وتصدّر.",
          en: "DaemonSet collects, gateway decides and exports.",
        },
        solution: {
          language: "bash",
          code: "cat > collect.txt <<'EOF'\nagent DaemonSet: node-exporter, cAdvisor, container logs, events\nkube-state-metrics + control-plane metrics scraped centrally\ngateway: tail sample, redact, export metrics/logs/traces\nlabels: namespace, deployment, service (pod only in logs/traces)\nEOF\ncat collect.txt",
          explanation: {
            ar: "معمارية طبقات بوسوم آمنة أساس ملاحظة عنقود مستدامة.",
            en: "Layered architecture with safe labels is sustainable cluster observability.",
          },
        },
      },
    ],
    takeawaysAr: [
      "عقدة وحاوية وكائنات وتحكم طبقات أسئلة مختلفة.",
      "حالة وحدث وسجل ترتيب تشخيص Pod.",
      "أحداث قصيرة العمر تُجمع مركزيًا فورًا.",
      "وسوم نشر وخدمة للمقاييس وPod للسجلات والتتبع.",
      "eBPF يكشف أعمى نواة ولا يستبدل قياس عمل.",
    ],
    takeawaysEn: [
      "Node, container, objects, control are different question layers.",
      "State, event, log is Pod diagnosis order.",
      "Short-lived events are collected centrally immediately.",
      "Deployment/service labels for metrics; Pod for logs/traces.",
      "eBPF reveals kernel blind spots, never replaces business instrumentation.",
    ],
    glossary: [
      {
        term: "kube-state-metrics",
        definition: {
          ar: "مترجم حالة كائنات Kubernetes مقاييس.",
          en: "Translator of Kubernetes object state into metrics.",
        },
      },
      {
        term: "cAdvisor",
        definition: {
          ar: "مقاييس استخدام وحدود حاويات وخنق وقتل.",
          en: "Container usage/limits, throttling, kill metrics.",
        },
      },
      {
        term: "node-exporter",
        definition: {
          ar: "مقاييس نظام تشغيل عقدة.",
          en: "Node operating-system metrics.",
        },
      },
      {
        term: "أحداث Kubernetes (Events)",
        definition: {
          ar: "قرارات منسّق قصيرة العمر تجمع مركزيًا.",
          en: "Short-lived orchestrator decisions collected centrally.",
        },
      },
      {
        term: "eBPF",
        definition: {
          ar: "ملاحظة نواة لنداءات وشبكة بلا تعديل كود.",
          en: "Kernel observation of calls/network without code changes.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "kubectl get pods -n checkout  # state -> events -> logs",
    quiz: [
      {
        questionAr: "نسخ مرغوبة لا تصبح جاهزة: تبدأ من؟",
        questionEn: "Desired replicas never ready: start from?",
        optionsAr: [
          "kube-state-metrics وأحداث Kubernetes",
          "حرارة عقدة فقط",
          "ألوان لوحة",
          "سجلات تطبيق فقط دائمًا",
        ],
        optionsEn: [
          "kube-state-metrics and Kubernetes events",
          "Node temperature only",
          "Dashboard colors",
          "App logs only always",
        ],
        answer: 0,
        explanationAr: "حالة كائنات وقرارات منسّق أولًا.",
        explanationEn: "Object state and orchestrator decisions first.",
      },
      {
        questionAr: "خنق معالج حاوية مصدره؟",
        questionEn: "Container CPU throttling source?",
        optionsAr: [
          "kube-state-metrics",
          "cAdvisor",
          "أحداث فقط",
          "سجلات نصية",
        ],
        optionsEn: [
          "kube-state-metrics",
          "cAdvisor",
          "Events only",
          "Text logs",
        ],
        answer: 1,
        explanationAr: "حدود واستخدام حاوية طبقة cAdvisor.",
        explanationEn: "Container limits/usage are cAdvisor's layer.",
      },
      {
        questionAr: "اسم Pod وسم مقياس دائم خطره؟",
        questionEn: "Pod name as permanent metric label: risk?",
        optionsAr: [
          "دقة مجانية",
          "إخفاء أخطاء",
          "انفجار سلاسل مع كل نشر",
          "تسريع جدولة",
        ],
        optionsEn: [
          "Free accuracy",
          "Hiding errors",
          "Series explosion with every deploy",
          "Faster scheduling",
        ],
        answer: 2,
        explanationAr: "جمّع بنشر وخدمة وأبقِ Pod تحقيقًا دقيقًا.",
        explanationEn:
          "Aggregate by deployment/service; keep Pod for precise investigation.",
      },
      {
        questionAr: "eBPF يستبدل قياس عمل تجاري داخل تطبيق؟",
        questionEn: "Does eBPF replace business instrumentation in the app?",
        optionsAr: [
          "نعم كليًا دائمًا",
          "يلغي سجلات",
          "يمنع تنبيهات",
          "لا؛ يكشف نواة وشبكة لا معنى تجاريًا",
        ],
        optionsEn: [
          "Yes, fully always",
          "Removes logs",
          "Prevents alerts",
          "No; it reveals kernel/network, not business meaning",
        ],
        answer: 3,
        explanationAr: "طبقتان متكاملتان لا بديلان.",
        explanationEn: "Complementary layers, not substitutes.",
      },
    ],
  },
];
