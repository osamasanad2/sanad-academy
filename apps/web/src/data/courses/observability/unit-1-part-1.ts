import type { CourseLesson } from "@/data/course-types";

export const observabilityUnit1Part1Lessons: CourseLesson[] = [
  {
    slug: "observability-vs-monitoring-first-signals",
    titleAr:
      "قابلية الملاحظة مقابل المراقبة (Observability vs Monitoring): من الصفر إلى أول إشارة",
    titleEn: "Observability vs Monitoring: From Zero to Your First Signal",
    summaryAr:
      "المراقبة (Monitoring) تجيب: هل النظام يعمل؟ وقابلية الملاحظة (Observability) تجيب: لماذا يتصرف هكذا؟ في هذا الدرس من الصفر المطلق تبني أول إشارة قياس بيدك، وتتعلم الإشارات الذهبية الأربع (Golden Signals) وطريقتي RED وUSE، وترسم خريطة الركائز الثلاث: مقاييس وسجلات وتتبع موزع.",
    summaryEn:
      "Monitoring answers: is the system up? Observability answers: why is it behaving this way? From absolute zero you build your first signal by hand, learn the four golden signals and the RED and USE methods, and map the three pillars: metrics, logs, and distributed traces.",
    duration: "75 دقيقة",
    source: "https://opentelemetry.io/docs/concepts/observability-primer/",
    prerequisitesAr: [
      "لا خلفية سابقة: كل مصطلح يُشرح عند أول ظهوره عربيًا وإنجليزيًا.",
      "محرر نصوص وطرفية (Terminal) لتشغيل مثال Python قصير.",
    ],
    prerequisitesEn: [
      "No prior background: every term is explained in Arabic and English at first use.",
      "A text editor and terminal to run a short Python example.",
    ],
    objectivesAr: [
      "التمييز بدقة بين المراقبة (Monitoring) وقابلية الملاحظة (Observability) وسؤال كل منهما.",
      "تسمية الركائز الثلاث: مقاييس (Metrics) وسجلات (Logs) وتتبع موزع (Traces) ومتى تصلح كل ركيزة.",
      "تطبيق الإشارات الذهبية الأربع: زمن الاستجابة والحركة والأخطاء والتشبع.",
      "استخدام طريقتي RED للخدمات وUSE للموارد لاختيار ما تقيسه أولًا.",
      "بناء أول إشارة قياس وتفسير مخرجاتها حرفيًا وتغيير قيمة وملاحظة الفرق.",
    ],
    objectivesEn: [
      "Distinguish monitoring from observability and the question each answers.",
      "Name the three pillars — metrics, logs, traces — and when each fits.",
      "Apply the four golden signals: latency, traffic, errors, saturation.",
      "Use RED for services and USE for resources to choose what to measure first.",
      "Build a first measurement signal, read its literal output, change a value, and observe the difference.",
    ],
    explanationAr: [
      "تخيل متجرًا إلكترونيًا: المراقبة (Monitoring) مثل لوحة عدادات السيارة: لمبة حمراء تقول «يوجد عطل». قابلية الملاحظة (Observability) مثل أن تستطيع فتح المحرك وتتبع أي قطعة سببت اللمبة ولماذا، حتى لأعطال لم تتوقعها من قبل. نظام مراقب جيدًا يخبرك أن الدفع يفشل؛ نظام قابل للملاحظة يتيح لك أن تسأل: هل الفشل لمستخدمي دولة واحدة؟ منذ إصدار أمس؟ في خطوة البنك أم المخزون؟ وتجيب من البيانات نفسها دون نشر كود جديد.",
      "البيانات التي تجعل هذا ممكنًا تسمى بيانات القياس عن بُعد (Telemetry)، ولها ثلاث ركائز مشهورة. المقاييس (Metrics) أرقام مجمعة عبر الزمن: عدد الطلبات في الثانية، نسبة الأخطاء. السجلات (Logs) أحداث نصية مختومة بالوقت: «فشل الدفع للطلب 42 لانتهاء البطاقة». التتبع الموزع (Distributed Tracing) خيط يربط رحلة طلب واحد عبر خدمات كثيرة. لا ركيزة تكفي وحدها: المقاييس تكشف أن المشكلة موجودة وحجمها، والتتبع يحدد أين، والسجلات تشرح لماذا.",
      "من أين تبدأ القياس دون غرق؟ الإشارات الذهبية الأربع (Four Golden Signals) من هندسة موثوقية Google: زمن الاستجابة (Latency)، الحركة (Traffic)، الأخطاء (Errors)، التشبع (Saturation: كم اقترب مورد من امتلائه). وللخدمات طريقة RED: المعدل والأخطاء والمدة (Rate, Errors, Duration). وللموارد كالمعالج والقرص طريقة USE: الاستخدام والتشبع والأخطاء (Utilization, Saturation, Errors). هذه قوائم بداية ذكية، لا بديل عن فهم مستخدميك.",
    ],
    explanationEn: [
      "Imagine an online store: monitoring is a car dashboard — a red light says 'something is wrong'. Observability is being able to open the engine and trace which part lit the lamp and why, even for failures you never predicted. A well-monitored system tells you payments fail; an observable system lets you ask: only for one country? Since yesterday's release? In the bank step or inventory? — and answer from the data itself without shipping new code.",
      "The data making this possible is telemetry, with three famous pillars. Metrics are numbers aggregated over time: requests per second, error ratio. Logs are timestamped text events: 'payment failed for order 42, card expired'. Distributed tracing is a thread linking one request's journey across many services. No pillar suffices alone: metrics reveal that a problem exists and its size, traces locate where, logs explain why.",
      "Where to start measuring without drowning? The four golden signals from Google SRE: latency, traffic, errors, and saturation (how full a resource is). For services, the RED method: rate, errors, duration. For resources like CPU and disk, USE: utilization, saturation, errors. These are smart starting checklists, not a substitute for understanding your users.",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر بلا خلفية: أول نجاح عملي — إشارة ذهبية بيدك",
          en: "From zero: first practical success — a golden signal by hand",
        },
        paragraphs: {
          ar: [
            "قبل أي أداة، افهم الفكرة بمثال صغير يعمل. (1) قائمة مدد طلبات بالمللي ثانية. (2) نحسب متوسط زمن الاستجابة. (3) نحسب نسبة الأخطاء من عدد الفاشل. (4) نطبع النتيجتين. غيّر قيمة واحدة، مثلًا اجعل مدة طلب 900، وشغّل مجددًا ولاحظ كيف يقفز المتوسط بينما لا يتغير عدد الطلبات: هذا هو الفرق بين إشارة حركة وإشارة زمن.",
            "تجهيز الأدوات: ثبّت Python من python.org ومحرر VS Code، وافتح الطرفية (Terminal) واكتب python3 --version؛ ظهور رقم إصدار يعني أنك جاهز. لا خوادم ولا حسابات سحابية في هذا الدرس.",
          ],
          en: [
            "Before any tool, grasp the idea with a small working example. (1) A list of request durations in milliseconds. (2) Compute mean latency. (3) Compute error ratio from failures. (4) Print both. Change one value — make a duration 900 — rerun, and watch the mean jump while request count stays: that is the difference between a traffic signal and a latency signal.",
            "Tooling: install Python from python.org and VS Code, open a terminal, run python3 --version; a version number means you are ready. No servers or cloud accounts in this lesson.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# أول إشارة ذهبية: زمن استجابة ونسبة أخطاء (بيانات تجريبية)\ndurations_ms = [120, 95, 210, 130, 480]\nfailed = 1\navg = sum(durations_ms) / len(durations_ms)\nerror_ratio = failed / len(durations_ms)\nprint(f"requests={len(durations_ms)} avg_latency_ms={avg:.0f}")\nprint(f"error_ratio={error_ratio:.0%}")',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) مدد خمسة طلبات. (2) طلب فاشل واحد. (3) المتوسط مجموع مقسوم على العدد. (4) نسبة الأخطاء الفاشل مقسوم على الكل. (5-6) طباعة النتيجتين؛ المتوسط 207 لأن طلبًا بطيئًا واحدًا (480) سحبه لأعلى، وسنتعلم لاحقًا لماذا النسب المئوية p95 أصدق من المتوسط.",
            en: "Line by line: (1) five request durations. (2) one failure. (3) mean is sum over count. (4) error ratio is failures over total. (5-6) print both; the mean is 207 because one slow request (480) dragged it up — later we learn why p95 percentiles are more honest than means.",
          },
          expectedOutput: "requests=5 avg_latency_ms=207\nerror_ratio=20%",
        },
      },
      {
        title: {
          ar: "الركائز الثلاث تعمل معًا لا متنافسة",
          en: "The three pillars work together, not in competition",
        },
        paragraphs: {
          ar: [
            "سيناريو واقعي: الساعة 14:03 ارتفعت نسبة أخطاء الدفع من 0.2% إلى 6% (مقياس). فتحت تتبع طلب فاشل فوجدت 2.8 ثانية ضائعة في خدمة المخزون (تتبع). قرأت سجل تلك الخدمة فوجدت «انتهت مهلة قاعدة البيانات بعد 3 محاولات» (سجل). كل خطوة ضيّقت السؤال: ماذا؟ أين؟ لماذا؟",
            "الربط بين الركائز يحتاج معرّفات مشتركة: معرّف التتبع (Trace ID) داخل السجلات، ووسوم (Labels) موحدة على المقاييس كاسم الخدمة والإصدار. دون هذا الربط تملك ثلاث جزر بيانات لا منظومة ملاحظة.",
          ],
          en: [
            "A real scenario: at 14:03 payment error ratio rose from 0.2% to 6% (metric). You open a failed request's trace and find 2.8s lost in the inventory service (trace). Its log says 'database timeout after 3 retries' (log). Each step narrowed the question: what? where? why?",
            "Joining pillars needs shared identifiers: the trace ID inside logs, and consistent labels on metrics such as service name and version. Without that join you own three data islands, not an observability system.",
          ],
        },
        table: {
          title: {
            ar: "قرار: أي ركيزة تجيب سؤالك؟",
            en: "Decision: which pillar answers your question?",
          },
          headers: {
            ar: ["السؤال", "الركيزة الأولى", "لماذا"],
            en: ["Question", "First pillar", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "هل المشكلة موجودة وكم حجمها الآن؟",
                "مقاييس (Metrics)",
                "أرقام مجمعة رخيصة وسريعة عبر الزمن",
              ],
              cellsEn: [
                "Does the problem exist and how big is it now?",
                "Metrics",
                "Cheap aggregated numbers over time",
              ],
            },
            {
              cellsAr: [
                "أي خدمة أبطأت هذا الطلب بالذات؟",
                "تتبع موزع (Traces)",
                "خيط واحد عبر كل الخدمات",
              ],
              cellsEn: [
                "Which service slowed this specific request?",
                "Traces",
                "One thread across all services",
              ],
            },
            {
              cellsAr: [
                "ما رسالة الخطأ الدقيقة وسياقها؟",
                "سجلات (Logs)",
                "نص حدث مفصل بمعرّفاته",
              ],
              cellsEn: [
                "What is the exact error message and context?",
                "Logs",
                "Detailed event text with identifiers",
              ],
            },
            {
              cellsAr: [
                "هل اقترب القرص من الامتلاء؟",
                "مقاييس موارد USE",
                "تشبع مورد يُقاس رقميًا باستمرار",
              ],
              cellsEn: [
                "Is the disk nearly full?",
                "USE resource metrics",
                "Resource saturation measured continuously",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "خريطة الكورس: من إشارة إلى منظومة إنتاج",
          en: "Course map: from one signal to a production system",
        },
        paragraphs: {
          ar: [
            "الترتيب الذي سنتبعه: الركائز بعمق ثم OpenTelemetry لجمعها بمعيار واحد، ثم Prometheus وPromQL وGrafana والتنبيهات، ثم السجلات بـELK وLoki والتتبع بـJaeger وTempo، ثم SLI وSLO والكلفة والاحتفاظ وملاحظة Kubernetes واستكشاف الأعطال بالبيانات، ومشروع ختامي منظومة كاملة. الأساسي قبل المتقدم دائمًا.",
            "قاعدة ذهبية ترافقك: قِس ما يهم المستخدم أولًا (هل نجح طلبه وبسرعة؟) ثم ما يفسره من موارد داخلية. لوحة مليئة برسوم المعالج بينما المستخدمون يفشلون هي مراقبة مسرحية.",
          ],
          en: [
            "Our order: pillars in depth, then OpenTelemetry to collect them under one standard; Prometheus, PromQL, Grafana, and alerting; logs with ELK and Loki; traces with Jaeger and Tempo; then SLI/SLO, cost and retention, Kubernetes observability, data-driven troubleshooting, and a full-system capstone. Basics before advanced, always.",
            "A golden rule to carry: measure what matters to the user first (did their request succeed, fast?) then the internal resources that explain it. A dashboard full of CPU charts while users fail is theatrical monitoring.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# RED لخدمة: معدل وأخطاء ومدة من نافذة دقيقة واحدة\nrequests, errors, p95_ms = 12_000, 36, 640\nprint(f"rate={requests/60:.0f} req/s")\nprint(f"errors={errors/requests:.2%}")\nprint(f"duration_p95={p95_ms}ms")',
          explanation: {
            ar: "ثلاثة أرقام تلخص صحة خدمة من منظور مستخدميها: 200 طلب/ثانية، أخطاء 0.30%، و95% من الطلبات أسرع من 640ms.",
            en: "Three numbers summarize a service's health from its users' viewpoint: 200 req/s, 0.30% errors, 95% of requests faster than 640ms.",
          },
          expectedOutput: "rate=200 req/s\nerrors=0.30%\nduration_p95=640ms",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: ابدأ بسؤال المستخدم لا بالأداة",
            en: "Tip: start from the user's question, not the tool",
          },
          body: {
            ar: "قبل تثبيت أي أداة اكتب ثلاثة أسئلة تريد الإجابة عنها وقت الحادث؛ الأدوات تخدم الأسئلة لا العكس.",
            en: "Before installing any tool, write three questions you want answered during an incident; tools serve questions, not the reverse.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: اعتبار لوحة رسوم ملونة قابلية ملاحظة",
          en: "Mistake: calling a colorful dashboard observability",
        },
        body: {
          ar: "الرسوم تعرض ما توقعتَه سلفًا؛ قابلية الملاحظة أن تستطيع سؤال أسئلة جديدة لم تتوقعها والإجابة من البيانات.",
          en: "Charts show what you predicted in advance; observability is asking new, unpredicted questions and answering from data.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: قياس الموارد فقط ونسيان المستخدم",
          en: "Mistake: measuring only resources, forgetting the user",
        },
        body: {
          ar: "معالج هادئ لا يعني مستخدمين سعداء؛ قد يكون النظام يرفض الطلبات بسرعة وكفاءة. قِس نجاح الطلب أولًا.",
          en: "A calm CPU does not mean happy users; the system may be rejecting requests quickly and efficiently. Measure request success first.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: جمع كل شيء بلا سؤال ولا حدود",
          en: "Mistake: collecting everything with no question or limits",
        },
        body: {
          ar: "بيانات بلا سؤال تتحول فاتورة تخزين وضجيجًا يخفي الإشارة؛ كل إشارة لها مالك وسؤال وكلفة.",
          en: "Data without a question becomes a storage bill and noise hiding the signal; every signal needs an owner, a question, and a cost.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: صنّف الأسئلة على الركائز",
          en: "Exercise: classify questions by pillar",
        },
        prompt: {
          ar: "صنّف: (1) كم طلبًا في الثانية الآن؟ (2) لماذا رُفض طلب العميلة سارة؟ (3) أين ضاع الوقت في طلب تأكيد الحجز؟ (4) هل ذاكرة الخادم مشبعة؟",
          en: "Classify: (1) How many requests per second now? (2) Why was Sara's order rejected? (3) Where was time lost in the booking-confirmation request? (4) Is server memory saturated?",
        },
        requirements: {
          ar: [
            "ركيزة أولى لكل سؤال مع تعليل بسطر.",
            "سؤال واحد إضافي من عندك لكل ركيزة.",
          ],
          en: [
            "A first pillar per question with one-line reasoning.",
            "One extra question of your own per pillar.",
          ],
        },
        hint: {
          ar: "اسأل: رقم مجمع؟ حدث مفصل؟ رحلة طلب واحد؟",
          en: "Ask: aggregated number? detailed event? one request's journey?",
        },
        solution: {
          language: "bash",
          code: "cat > pillars.txt <<'EOF'\n1 metrics  -> aggregated rate over time\n2 logs     -> exact rejection reason for one order\n3 traces   -> time breakdown across services\n4 metrics  -> USE saturation of memory\nEOF\ncat pillars.txt",
          explanation: {
            ar: "التصنيف الصحيح يختصر زمن الحادث: تبدأ من الركيزة التي تجيب سؤالك مباشرة.",
            en: "Correct classification shortens incidents: start from the pillar that answers your question directly.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: إشارات ذهبية لخدمة حقيقية",
          en: "Exercise: golden signals for a real service",
        },
        prompt: {
          ar: "اختر خدمة تعرفها (دفع، بحث، تسجيل دخول) واكتب إشاراتها الذهبية الأربع بمقياس محدد ووحدة وعتبة تنبيه مقترحة لكل.",
          en: "Pick a service you know (payments, search, login) and write its four golden signals with a concrete metric, unit, and proposed alert threshold each.",
        },
        requirements: {
          ar: [
            "أربع إشارات كاملة لا أسماء عامة.",
            "عتبة مبررة من تجربة المستخدم لا رقم عشوائي.",
          ],
          en: [
            "Four complete signals, not generic names.",
            "Thresholds justified by user experience, not random numbers.",
          ],
        },
        hint: {
          ar: "زمن الدفع الذي يبدأ عنده المستخدمون بالهجر هو عتبتك الطبيعية.",
          en: "The payment latency where users start abandoning is your natural threshold.",
        },
        solution: {
          language: "bash",
          code: "cat > golden.txt <<'EOF'\nlatency    p95 checkout duration ms        alert > 2000ms for 10m\ntraffic    checkout requests per second    alert drop 50% vs last week\nerrors     failed checkouts ratio          alert > 2% for 5m\nsaturation payment worker queue depth      alert > 80% capacity\nEOF\ncat golden.txt",
          explanation: {
            ar: "إشارات محددة بعتبات مبررة هي بذرة تنبيهات إنتاجية مفيدة لا ضجيج.",
            en: "Concrete signals with justified thresholds are the seed of useful production alerts, not noise.",
          },
        },
      },
    ],
    takeawaysAr: [
      "المراقبة تقول «يوجد عطل»، وقابلية الملاحظة تشرح «لماذا وأين ولمن».",
      "المقاييس والسجلات والتتبع ركائز متكاملة تربطها معرّفات مشتركة.",
      "الإشارات الذهبية الأربع بداية ذكية لأي خدمة.",
      "RED للخدمات وUSE للموارد يرتبان أولويات القياس.",
      "قِس نجاح المستخدم أولًا ثم الموارد المفسرة.",
    ],
    takeawaysEn: [
      "Monitoring says 'something is wrong'; observability explains why, where, and for whom.",
      "Metrics, logs, and traces are complementary pillars joined by shared identifiers.",
      "The four golden signals are a smart start for any service.",
      "RED for services and USE for resources prioritize measurement.",
      "Measure user success first, then the explaining resources.",
    ],
    glossary: [
      {
        term: "قابلية الملاحظة (Observability)",
        definition: {
          ar: "قدرة فهم حالة النظام الداخلية من مخرجاته والإجابة عن أسئلة جديدة.",
          en: "Understanding a system's internal state from its outputs and answering new questions.",
        },
      },
      {
        term: "المراقبة (Monitoring)",
        definition: {
          ar: "متابعة مؤشرات متوقعة والتنبيه عند تجاوز عتبات معروفة.",
          en: "Watching expected indicators and alerting on known thresholds.",
        },
      },
      {
        term: "بيانات القياس عن بُعد (Telemetry)",
        definition: {
          ar: "المقاييس والسجلات والتتبعات التي يصدرها النظام عن نفسه.",
          en: "The metrics, logs, and traces a system emits about itself.",
        },
      },
      {
        term: "التشبع (Saturation)",
        definition: {
          ar: "مدى امتلاء مورد أو اقترابه من حدّه الأقصى.",
          en: "How full a resource is, or how close to its limit.",
        },
      },
      {
        term: "الإشارات الذهبية (Golden Signals)",
        definition: {
          ar: "زمن الاستجابة والحركة والأخطاء والتشبع.",
          en: "Latency, traffic, errors, and saturation.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# إشارات ذهبية من نافذة دقيقة\nreq, err, p95, queue = 12000, 36, 640, 82\nprint(f"rate={req/60:.0f}/s errors={err/req:.2%} p95={p95}ms queue={queue}%")',
    quiz: [
      {
        questionAr:
          "التنبيه يقول «أخطاء الدفع 6%» لكن لا تعرف الدولة ولا الإصدار ولا الخطوة. ما النقص؟",
        questionEn:
          "The alert says 'payment errors 6%' but you cannot tell country, version, or step. What is missing?",
        optionsAr: [
          "قابلية ملاحظة: بيانات بأبعاد تتيح أسئلة جديدة",
          "خادم أسرع للوحة الرسوم",
          "تنبيهات أكثر عددًا",
          "سجلات أطول بلا معرّفات",
        ],
        optionsEn: [
          "Observability: dimensional data enabling new questions",
          "A faster dashboard server",
          "More alerts",
          "Longer logs without identifiers",
        ],
        answer: 0,
        explanationAr:
          "المراقبة كشفت المشكلة؛ غياب الأبعاد والمعرّفات يمنع تفسيرها.",
        explanationEn:
          "Monitoring detected the problem; missing dimensions and identifiers prevent explaining it.",
      },
      {
        questionAr:
          "أي ركيزة تبدأ بها لمعرفة حجم مشكلة الآن عبر كل المستخدمين؟",
        questionEn:
          "Which pillar do you start with to size a problem across all users now?",
        optionsAr: [
          "السجلات (Logs)",
          "المقاييس (Metrics)",
          "التتبع (Traces)",
          "لقطات الشاشة",
        ],
        optionsEn: ["Logs", "Metrics", "Traces", "Screenshots"],
        answer: 1,
        explanationAr: "المقاييس أرقام مجمعة رخيصة تجيب «كم وكم نسبة» فورًا.",
        explanationEn:
          "Metrics are cheap aggregates answering 'how many, what ratio' instantly.",
      },
      {
        questionAr: "خدمة بحث: أي مجموعة RED صحيحة؟",
        questionEn: "Search service: which RED set is correct?",
        optionsAr: [
          "حرارة المعالج، لون اللوحة، عدد الموظفين",
          "حجم القرص فقط",
          "طلبات/ثانية، نسبة أخطاء، مدة p95",
          "عدد السجلات المخزنة",
        ],
        optionsEn: [
          "CPU temperature, dashboard color, headcount",
          "Disk size only",
          "Requests/sec, error ratio, p95 duration",
          "Stored log count",
        ],
        answer: 2,
        explanationAr: "RED هي المعدل والأخطاء والمدة من منظور مستخدم الخدمة.",
        explanationEn:
          "RED is rate, errors, and duration from the service user's viewpoint.",
      },
      {
        questionAr: "معالج 20% لكن المستخدمون يفشلون في تسجيل الدخول. الدرس؟",
        questionEn: "CPU at 20% but users fail to log in. The lesson?",
        optionsAr: [
          "المعالج يحتاج ترقية فورًا",
          "المستخدمون مخطئون دائمًا",
          "أوقف المراقبة",
          "قياس الموارد وحده لا يكفي؛ قِس نجاح الطلب أولًا",
        ],
        optionsEn: [
          "Upgrade the CPU immediately",
          "Users are always wrong",
          "Turn off monitoring",
          "Resource metrics alone are insufficient; measure request success first",
        ],
        answer: 3,
        explanationAr: "نظام قد يرفض بكفاءة؛ إشارة المستخدم هي الحقيقة الأولى.",
        explanationEn:
          "A system can reject efficiently; the user signal is the first truth.",
      },
    ],
  },
  {
    slug: "metrics-types-labels-cardinality",
    titleAr:
      "المقاييس بعمق (Metrics in Depth): عدّادات ومقاييس لحظية ومدرّجات ووسوم وعددية",
    titleEn:
      "Metrics in Depth: Counters, Gauges, Histograms, Labels, and Cardinality",
    summaryAr:
      "المقياس (Metric) رقم مختوم بالوقت ووسوم تصفه. تتعلم الأنواع الأربعة: العدّاد (Counter) والمقياس اللحظي (Gauge) والمدرّج التكراري (Histogram) والملخص (Summary)، وتصميم الوسوم (Labels) دون انفجار العددية (Cardinality) الذي يقتل أنظمة القياس.",
    summaryEn:
      "A metric is a timestamped number described by labels. Learn the four types — counter, gauge, histogram, summary — and design labels without the cardinality explosion that kills metrics systems.",
    duration: "80 دقيقة",
    source: "https://prometheus.io/docs/concepts/metric_types/",
    prerequisitesAr: [
      "الدرس السابق: الركائز والإشارات الذهبية.",
      "فكرة النسب المئوية: p95 تعني 95% من القيم دونها.",
    ],
    prerequisitesEn: [
      "Previous lesson: pillars and golden signals.",
      "Percentiles: p95 means 95% of values fall below it.",
    ],
    objectivesAr: [
      "اختيار نوع المقياس الصحيح: عدّاد أم لحظي أم مدرّج أم ملخص.",
      "شرح لماذا يُشتق المعدل من العدّاد ولا يُقرأ خامًا.",
      "تصميم وسوم محدودة القيم تتيح التقطيع دون انفجار عددية.",
      "قراءة مدرّج تكراري واستخراج p95 منه وتفسير دلالته للمستخدم.",
      "تقدير عدد السلاسل الزمنية من تركيبة وسوم قبل إطلاقها في الإنتاج.",
    ],
    objectivesEn: [
      "Choose the right metric type: counter, gauge, histogram, or summary.",
      "Explain why rates are derived from counters, never read raw.",
      "Design bounded-value labels enabling slicing without cardinality explosion.",
      "Read a histogram, extract p95, and interpret it for users.",
      "Estimate time-series count from a label combination before production.",
    ],
    explanationAr: [
      "العدّاد (Counter) رقم لا ينقص إلا بإعادة تشغيل العملية: مجموع الطلبات، مجموع الأخطاء. قيمته الخام لا تعني شيئًا؛ معناه في معدله: كم زاد في الثانية. المقياس اللحظي (Gauge) يصعد وينزل: حرارة، عمق طابور، اتصالات مفتوحة. الخلط بينهما خطأ كلاسيكي: معدل عدّاد يقرأ كقيمة لحظية يعطي رسمًا صاعدًا للأبد يخيف ولا يفيد.",
      "لقياس التوزيعات كزمن الاستجابة نستخدم المدرّج التكراري (Histogram): دلاء (Buckets) بحدود مثل 0.1 و0.25 و0.5 و1 ثانية، يعدّ كم طلبًا وقع دون كل حد. منه نحسب النسب المئوية p50 وp95 وp99 عبر خدمات كثيرة مجمعة. الملخص (Summary) يحسب النسب داخل العملية نفسها فلا يمكن تجميعه عبر النسخ؛ لذلك المدرّج هو الخيار الإنتاجي غالبًا.",
      "الوسوم (Labels) أبعاد تصف المقياس: الخدمة، الطريقة، رمز الحالة. كل تركيبة وسوم فريدة سلسلة زمنية (Time Series) مستقلة تستهلك ذاكرة وتخزينًا. وسم بمعرّف مستخدم أو طلب يعني ملايين السلاسل: انفجار العددية (Cardinality Explosion) أشهر سبب لانهيار أنظمة المقاييس. القاعدة: الوسوم لقيم محدودة معروفة سلفًا، والمعرّفات الفريدة مكانها السجلات والتتبع.",
    ],
    explanationEn: [
      "A counter only increases (resetting on process restart): total requests, total errors. Its raw value means nothing; its meaning is its rate — how much it grew per second. A gauge goes up and down: temperature, queue depth, open connections. Confusing them is classic: a counter read as a gauge draws an ever-climbing chart that frightens without informing.",
      "For distributions like latency we use histograms: buckets with bounds such as 0.1, 0.25, 0.5, 1 second, counting requests under each bound. From them we compute p50, p95, p99 aggregated across many services. Summaries compute quantiles inside the process and cannot be aggregated across replicas; histograms are usually the production choice.",
      "Labels are dimensions describing a metric: service, method, status code. Each unique label combination is an independent time series consuming memory and storage. A user-ID or request-ID label means millions of series: cardinality explosion, the most famous cause of metrics-system collapse. Rule: labels for bounded, known-in-advance values; unique identifiers belong in logs and traces.",
    ],
    sections: [
      {
        title: {
          ar: "مثال سهل أولًا: عدّاد يتحول معدلًا",
          en: "Easy example first: a counter becomes a rate",
        },
        paragraphs: {
          ar: [
            "(1) عدّاد طلبات عند زمنين. (2) الفرق بين القراءتين. (3) القسمة على الثواني تعطي المعدل. غيّر القراءة الثانية إلى 1900 ولاحظ المعدل يقفز إلى 100/ثانية: العدّاد نفسه لم «يخبرك» بالمعدل، حسابك فعل.",
            "انتبه لإعادة التشغيل: إن نقص العدّاد فالعملية أُعيدت، وأنظمة مثل Prometheus تعالج ذلك تلقائيًا في دالة المعدل.",
          ],
          en: [
            "(1) A request counter at two times. (2) The difference. (3) Dividing by seconds gives the rate. Change the second reading to 1900 and the rate jumps to 100/s: the counter never 'told' you the rate — your arithmetic did.",
            "Mind restarts: if the counter drops, the process restarted; systems like Prometheus handle that automatically in the rate function.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# عدّاد -> معدل: قراءتان بفارق 10 ثوانٍ\ncounter_t0, counter_t1 = 1000, 1450\nrate = (counter_t1 - counter_t0) / 10\nprint(f"requests_total {counter_t0} -> {counter_t1}")\nprint(f"rate = {rate:.0f} req/s")',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) قراءتا العدّاد. (2) الفرق 450 طلبًا على 10 ثوانٍ. (3-4) المعدل 45 طلبًا/ثانية، وهو الرقم الذي ترسمه وتنبّه عليه، لا 1450 الخام.",
            en: "Line by line: (1) two counter readings. (2) difference 450 requests over 10s. (3-4) rate 45 req/s — the number you chart and alert on, not raw 1450.",
          },
          expectedOutput: "requests_total 1000 -> 1450\nrate = 45 req/s",
        },
      },
      {
        title: {
          ar: "تصميم الوسوم: تقطيع مفيد بلا انفجار",
          en: "Label design: useful slicing without explosion",
        },
        paragraphs: {
          ar: [
            "وسوم جيدة لطلبات HTTP: الطريقة (GET/POST...)، المسار المُقالب (‎/users/:id‎ لا ‎/users/12345‎)، رمز الحالة أو فئته، الخدمة والإصدار. كلها قيم محدودة. وسوم قاتلة: معرّف المستخدم، البريد، عنوان IP، معرّف الطلب؛ قيمها بلا حد.",
            "احسب قبل الإطلاق: 5 طرق × 40 مسارًا × 6 رموز × 3 خدمات = 3600 سلسلة، معقول. أضف معرّف مستخدم بمليون قيمة فيصبح 3.6 مليار: انهيار مضمون.",
          ],
          en: [
            "Good HTTP labels: method (GET/POST...), templated route (/users/:id, not /users/12345), status code or class, service, version — all bounded. Deadly labels: user ID, email, IP address, request ID — unbounded values.",
            "Compute before launch: 5 methods × 40 routes × 6 codes × 3 services = 3,600 series, reasonable. Add a user ID with a million values and it becomes 3.6 billion: guaranteed collapse.",
          ],
        },
        table: {
          title: {
            ar: "قرار: أي نوع مقياس لأي سؤال؟",
            en: "Decision: which metric type for which question?",
          },
          headers: {
            ar: ["السؤال", "النوع", "مثال"],
            en: ["Question", "Type", "Example"],
          },
          rows: [
            {
              cellsAr: [
                "كم طلبًا حدث بالمجمل؟",
                "عدّاد (Counter)",
                "http_requests_total",
              ],
              cellsEn: [
                "How many requests happened in total?",
                "Counter",
                "http_requests_total",
              ],
            },
            {
              cellsAr: [
                "كم اتصالًا مفتوحًا الآن؟",
                "لحظي (Gauge)",
                "db_open_connections",
              ],
              cellsEn: [
                "How many connections are open now?",
                "Gauge",
                "db_open_connections",
              ],
            },
            {
              cellsAr: [
                "ما p95 زمن الاستجابة؟",
                "مدرّج (Histogram)",
                "http_request_duration_seconds",
              ],
              cellsEn: [
                "What is p95 latency?",
                "Histogram",
                "http_request_duration_seconds",
              ],
            },
            {
              cellsAr: [
                "كم بايت أُرسل منذ الإقلاع؟",
                "عدّاد (Counter)",
                "network_transmit_bytes_total",
              ],
              cellsEn: [
                "Bytes sent since boot?",
                "Counter",
                "network_transmit_bytes_total",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "المتوسط يكذب، النسب المئوية تفضح",
          en: "Averages lie, percentiles expose",
        },
        paragraphs: {
          ar: [
            "متوسط زمن 200ms قد يخفي أن 5% من المستخدمين ينتظرون 4 ثوانٍ. p95=4s تعني واحدًا من كل عشرين طلبًا بهذا البطء، وهم غالبًا أثمن المستخدمين: سلة ممتلئة، تقرير كبير. لذلك تُبنى أهداف الخدمة على النسب المئوية لا المتوسطات.",
            "اختر دلاء المدرّج حول عتبات تهمك: إن كان هدفك p95 دون 500ms فاجعل دلاء كثيفة حول 250 و500 و1000ms لقراءة دقيقة عند العتبة.",
          ],
          en: [
            "A 200ms mean can hide 5% of users waiting 4 seconds. p95=4s means one in twenty requests is that slow — often your most valuable users: full carts, big reports. Hence service objectives are built on percentiles, not averages.",
            "Choose histogram buckets around thresholds you care about: if your goal is p95 under 500ms, densify buckets near 250, 500, 1000ms for accuracy at the threshold.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# عددية: حاصل ضرب قيم الوسوم\nseries = 5 * 40 * 6 * 3\nprint(f"bounded labels series = {series}")\nprint(f"with user_id label    = {series * 1_000_000:,}")',
          explanation: {
            ar: "تركيبة وسوم محدودة تعطي 3600 سلسلة؛ وسم معرّف مستخدم واحد يضربها في مليون.",
            en: "Bounded labels give 3,600 series; one user-ID label multiplies by a million.",
          },
          expectedOutput:
            "bounded labels series = 3600\nwith user_id label    = 3,600,000,000",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: المسار الخام في الوسم انفجار مقنّع",
            en: "Warning: raw paths in labels are disguised explosions",
          },
          body: {
            ar: "‎/users/12345‎ و‎/users/67890‎ سلسلتان مختلفتان؛ قالب المسار ‎/users/:id‎ قبل القياس دائمًا.",
            en: "/users/12345 and /users/67890 are different series; always template routes to /users/:id before measuring.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: رسم العدّاد الخام والتنبيه عليه",
          en: "Mistake: charting and alerting on raw counters",
        },
        body: {
          ar: "خط صاعد للأبد لا يخبرك إن كان المعدل طبيعيًا؛ اشتق المعدل أولًا ثم احكم.",
          en: "An ever-climbing line never says whether the rate is normal; derive the rate, then judge.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: وسم بمعرّف فريد «لأنه مفيد للتحقيق»",
          en: "Mistake: unique-ID labels 'because they help investigation'",
        },
        body: {
          ar: "التحقيق بالمعرّف مكان السجلات والتتبع؛ في المقاييس هو انفجار عددية يطيح بالنظام وقت الحادث بالذات.",
          en: "ID-based investigation belongs in logs and traces; in metrics it is a cardinality explosion that downs the system exactly during incidents.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: هدف زمن على المتوسط",
          en: "Mistake: latency objectives on the mean",
        },
        body: {
          ar: "المتوسط يخفي ذيل البطء الذي يعيشه أثمن المستخدمين؛ استخدم p95 أو p99.",
          en: "The mean hides the slow tail your most valuable users live in; use p95 or p99.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: صمم مقاييس خدمة دفع",
          en: "Exercise: design payment-service metrics",
        },
        prompt: {
          ar: "صمم 4 مقاييس لخدمة دفع: الاسم والنوع والوسوم، مع حساب عدد السلاسل المتوقع لكل.",
          en: "Design 4 payment-service metrics: name, type, labels, with expected series count each.",
        },
        requirements: {
          ar: ["نوع صحيح لكل سؤال.", "حساب عددية صريح لا تخمين."],
          en: [
            "Correct type per question.",
            "Explicit cardinality arithmetic, not guesses.",
          ],
        },
        hint: {
          ar: "ابدأ من أسئلة الحادث: معدل؟ أخطاء؟ زمن؟ طابور؟",
          en: "Start from incident questions: rate? errors? latency? queue?",
        },
        solution: {
          language: "bash",
          code: "cat > metrics.txt <<'EOF'\npayment_requests_total      counter   method,route,status  2*6*5=60\npayment_duration_seconds    histogram route,status         6*5*12 buckets=360\npayment_queue_depth         gauge     worker               4\npayment_errors_total        counter   route,error_class    6*8=48\nEOF\ncat metrics.txt",
          explanation: {
            ar: "تصميم محسوب العددية قبل الإطلاق يمنع أشهر حوادث أنظمة القياس.",
            en: "Cardinality computed before launch prevents the most famous metrics-system incidents.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: اقرأ مدرّجًا واحكم",
          en: "Exercise: read a histogram and judge",
        },
        prompt: {
          ar: "دلاء تراكمية: ≤0.1s: 800، ≤0.25s: 920، ≤0.5s: 970، ≤1s: 995، الكل 1000. قدّر p50 وp95 واحكم على هدف «p95 دون 500ms».",
          en: "Cumulative buckets: ≤0.1s: 800, ≤0.25s: 920, ≤0.5s: 970, ≤1s: 995, total 1000. Estimate p50 and p95 and judge goal 'p95 under 500ms'.",
        },
        requirements: {
          ar: [
            "تقدير مبرر من الدلاء لا رقم مخترع.",
            "حكم صريح: الهدف محقق أم لا ولماذا.",
          ],
          en: [
            "Estimates justified from buckets, not invented.",
            "Explicit verdict: goal met or not, and why.",
          ],
        },
        hint: {
          ar: "p95 هي القيمة التي دونها 950 طلبًا من 1000.",
          en: "p95 is the value below which 950 of 1000 requests fall.",
        },
        solution: {
          language: "bash",
          code: "cat > hist.txt <<'EOF'\np50 <= 0.1s   (800/1000 already below 0.1s)\np95 between 0.25s and 0.5s (920 < 950 <= 970)\ngoal p95 < 500ms: MET, but margin is thin (970/1000)\nEOF\ncat hist.txt",
          explanation: {
            ar: "قراءة الدلاء التراكمية مهارة يومية عند الحكم على أهداف الزمن.",
            en: "Reading cumulative buckets is a daily skill when judging latency goals.",
          },
        },
      },
    ],
    takeawaysAr: [
      "العدّاد يُقرأ معدلًا، واللحظي قيمة آنية، والمدرّج توزيعًا.",
      "كل تركيبة وسوم سلسلة زمنية تكلف ذاكرة وتخزينًا.",
      "الوسوم لقيم محدودة؛ المعرّفات الفريدة للسجلات والتتبع.",
      "النسب المئوية تفضح ذيل البطء الذي يخفيه المتوسط.",
      "احسب العددية قبل الإطلاق لا بعد الانهيار.",
    ],
    takeawaysEn: [
      "Counters are read as rates, gauges as instant values, histograms as distributions.",
      "Every label combination is a time series costing memory and storage.",
      "Labels for bounded values; unique IDs for logs and traces.",
      "Percentiles expose the slow tail the mean hides.",
      "Compute cardinality before launch, not after collapse.",
    ],
    glossary: [
      {
        term: "العدّاد (Counter)",
        definition: {
          ar: "مقياس تراكمي لا ينقص إلا بإعادة التشغيل، يُقرأ معدلًا.",
          en: "Cumulative metric resetting only on restart, read as a rate.",
        },
      },
      {
        term: "المقياس اللحظي (Gauge)",
        definition: {
          ar: "قيمة آنية تصعد وتنزل كعمق طابور.",
          en: "Instant value going up and down, like queue depth.",
        },
      },
      {
        term: "المدرّج التكراري (Histogram)",
        definition: {
          ar: "دلاء حدود تعدّ المشاهدات لحساب النسب المئوية.",
          en: "Bounded buckets counting observations to compute percentiles.",
        },
      },
      {
        term: "الوسم (Label)",
        definition: {
          ar: "بعد وصفي محدود القيم يقطّع المقياس.",
          en: "Bounded descriptive dimension slicing a metric.",
        },
      },
      {
        term: "العددية (Cardinality)",
        definition: {
          ar: "عدد السلاسل الزمنية الفريدة من تركيبات الوسوم.",
          en: "Number of unique time series from label combinations.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# معدل من عدّاد وعددية من وسوم\nprint(f"rate={(1450-1000)/10:.0f} req/s")\nprint(f"series={5*40*6*3}")',
    quiz: [
      {
        questionAr:
          "مقياس «مجموع الأخطاء منذ الإقلاع» يصعد دائمًا. كيف تستخدمه؟",
        questionEn:
          "'Total errors since boot' always climbs. How do you use it?",
        optionsAr: [
          "عدّاد: احسب معدل زيادته في الثانية",
          "لحظي: قارنه بعتبة ثابتة",
          "احذفه لأنه يصعد",
          "ارسِمه خامًا ونبّه عند 10000",
        ],
        optionsEn: [
          "Counter: compute its per-second increase rate",
          "Gauge: compare to a fixed threshold",
          "Delete it because it climbs",
          "Chart it raw, alert at 10000",
        ],
        answer: 0,
        explanationAr: "قيمة العدّاد الخام بلا معنى؛ المعدل هو الإشارة.",
        explanationEn:
          "A counter's raw value is meaningless; the rate is the signal.",
      },
      {
        questionAr: "أي وسم آمن على مقياس طلبات HTTP؟",
        questionEn: "Which label is safe on an HTTP request metric?",
        optionsAr: [
          "معرّف المستخدم",
          "المسار المُقالب /users/:id",
          "البريد الإلكتروني",
          "معرّف الطلب",
        ],
        optionsEn: [
          "User ID",
          "Templated route /users/:id",
          "Email address",
          "Request ID",
        ],
        answer: 1,
        explanationAr: "القيم المحدودة المعروفة سلفًا فقط؛ الباقي انفجار عددية.",
        explanationEn:
          "Only bounded known values; the rest is cardinality explosion.",
      },
      {
        questionAr: "متوسط زمن 200ms وp95 يساوي 4s. ماذا يعني؟",
        questionEn: "Mean latency 200ms, p95 is 4s. Meaning?",
        optionsAr: [
          "النظام سريع للجميع",
          "p95 خطأ قياس دائمًا",
          "5% من الطلبات أبطأ من 4 ثوانٍ رغم متوسط جميل",
          "المتوسط أهم من p95",
        ],
        optionsEn: [
          "The system is fast for everyone",
          "p95 is always a measurement error",
          "5% of requests exceed 4s despite a pretty mean",
          "The mean matters more than p95",
        ],
        answer: 2,
        explanationAr: "الذيل البطيء حقيقي ويعيشه واحد من كل عشرين طلبًا.",
        explanationEn: "The slow tail is real and hits one in twenty requests.",
      },
      {
        questionAr: "لماذا يُفضَّل المدرّج على الملخص إنتاجيًا؟",
        questionEn:
          "Why are histograms preferred over summaries in production?",
        optionsAr: [
          "أرخص دائمًا بلا استثناء",
          "لا يحتاج وسومًا",
          "يعمل بلا ساعة نظام",
          "يمكن تجميع دلائه عبر النسخ لحساب نسب عالمية",
        ],
        optionsEn: [
          "Always cheaper, no exceptions",
          "Needs no labels",
          "Works without a system clock",
          "Its buckets aggregate across replicas for global quantiles",
        ],
        answer: 3,
        explanationAr: "نسب الملخص محسوبة داخل العملية فلا تُجمع عبر النسخ.",
        explanationEn:
          "Summary quantiles are computed in-process and cannot aggregate across replicas.",
      },
    ],
  },
  {
    slug: "structured-logging-correlation",
    titleAr:
      "السجلات المنظمة (Structured Logging): من نص حر إلى أحداث قابلة للاستعلام والربط",
    titleEn:
      "Structured Logging: From Free Text to Queryable, Correlatable Events",
    summaryAr:
      "السجل (Log) حدث مختوم بالوقت يشرح لماذا حدث ما حدث. تتعلم السجلات المنظمة بصيغة JSON، ومستويات الخطورة، وحقول الربط كمعرّف التتبع، وقواعد الخصوصية التي تمنع تسريب الأسرار والبيانات الشخصية إلى السجلات.",
    summaryEn:
      "A log is a timestamped event explaining why something happened. Learn structured JSON logging, severity levels, correlation fields like trace ID, and privacy rules preventing secrets and personal data leaking into logs.",
    duration: "75 دقيقة",
    source: "https://opentelemetry.io/docs/concepts/signals/logs/",
    prerequisitesAr: [
      "الركائز الثلاث ودور السجلات في سؤال «لماذا».",
      "قراءة JSON: مفاتيح وقيم.",
    ],
    prerequisitesEn: [
      "The three pillars and logs answering 'why'.",
      "Reading JSON: keys and values.",
    ],
    objectivesAr: [
      "كتابة سجل منظم JSON بحقول ثابتة بدل جملة نصية حرة.",
      "اختيار مستوى خطورة صحيح: DEBUG وINFO وWARN وERROR ومتى يوقظ كلٌّ منها أحدًا.",
      "ربط السجلات بالتتبع والطلب عبر معرّفات مشتركة.",
      "تطبيق قواعد خصوصية: لا أسرار ولا بيانات شخصية ولا رموز في السجلات.",
      "الاستعلام في سجلات منظمة بحقول لا بتخمين نصي.",
    ],
    objectivesEn: [
      "Write a structured JSON log with stable fields instead of a free-text sentence.",
      "Choose correct severity: DEBUG, INFO, WARN, ERROR, and when each wakes someone.",
      "Correlate logs with traces and requests via shared identifiers.",
      "Apply privacy rules: no secrets, personal data, or tokens in logs.",
      "Query structured logs by fields, not text guessing.",
    ],
    explanationAr: [
      "سجل نصي حر مثل «فشل دفع سارة» يقرأه الإنسان ويعجز عنه الاستعلام: هل تبحث عن «فشل» أم «رفض» أم «declined»؟ السجل المنظم (Structured Log) حدث JSON بحقول ثابتة: الوقت، المستوى، الخدمة، الحدث، معرّف الطلب، سبب الرفض. الحقول الثابتة تعني استعلامًا دقيقًا: كل أحداث payment_declined بسبب card_expired في آخر ساعة، دون تخمين صياغات.",
      "مستويات الخطورة (Severity Levels) عقد مع قارئ المستقبل: DEBUG تفاصيل تطوير لا تصل الإنتاج غالبًا، INFO أحداث طبيعية مهمة كإقلاع ونشر، WARN أمر غير طبيعي تعافى منه النظام كإعادة محاولة ناجحة، ERROR فشل أثر في مستخدم أو يحتاج تدخلًا. سجل ERROR لكل إعادة محاولة ناجحة يدرّب الفريق على تجاهل ERROR، وهو أخطر من غيابه.",
      "قيمة السجل تتضاعف بالربط: معرّف التتبع (Trace ID) ومعرّف الطلب (Request ID) واسم الخدمة والإصدار في كل سطر. عندها تنتقل من مقياس يقول «أخطاء ترتفع» إلى سجلات تلك الدقيقة بالذات ثم تتبع طلب بعينه. وفي المقابل: كلمات المرور والرموز وأرقام البطاقات والبيانات الشخصية لا تدخل السجلات أبدًا؛ السجلات تُنسخ وتُحفظ وتُشارك، فما دخلها خرج عن سيطرتك.",
    ],
    explanationEn: [
      "A free-text log like 'Sara payment failed' reads well for humans and defeats queries: search 'failed', 'declined', or 'rejected'? A structured log is a JSON event with stable fields: time, level, service, event, order ID, decline reason. Stable fields mean precise queries: all payment_declined events with reason card_expired in the last hour, no wording guesses.",
      "Severity levels are a contract with the future reader: DEBUG is development detail rarely reaching production, INFO is important normal events like startup and deploys, WARN is abnormality the system recovered from like a successful retry, ERROR is failure affecting a user or needing intervention. Logging ERROR for every successful retry trains the team to ignore ERROR — more dangerous than its absence.",
      "A log's value multiplies with correlation: trace ID, request ID, service name, and version in every line. Then you move from a metric saying 'errors rising' to that exact minute's logs to one request's trace. Conversely, passwords, tokens, card numbers, and personal data never enter logs; logs are copied, retained, and shared — what enters them leaves your control.",
    ],
    sections: [
      {
        title: {
          ar: "مثال سهل أولًا: سجل منظم واحد يُقرأ ويُستعلم",
          en: "Easy example first: one structured log, read and queried",
        },
        paragraphs: {
          ar: [
            "(1) قاموس حدث بحقول ثابتة. (2) طباعته JSON. (3) استخراج حقل السبب برمجيًا. غيّر reason إلى insufficient_funds ولاحظ أن الاستعلام بالحقل لا يتأثر بصياغة أي جملة.",
            "قارن بسجل نصي «declined!! card expired maybe»: الإنسان يفهم، والاستعلام يخمن. المنظم يخدم الاثنين.",
          ],
          en: [
            "(1) An event dict with stable fields. (2) Print as JSON. (3) Extract the reason field programmatically. Change reason to insufficient_funds and notice field queries ignore sentence wording.",
            "Compare free text 'declined!! card expired maybe': humans understand, queries guess. Structured serves both.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'import json\nlog = {"ts": "2026-12-28T14:03:11Z", "level": "WARN",\n       "service": "payments", "event": "payment_declined",\n       "order_id": "ord_42", "reason": "card_expired",\n       "trace_id": "4bf92f3577b34da6"}\nprint(json.dumps(log))\nprint("reason =", log["reason"])',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) استيراد JSON. (2-5) حدث بحقول ثابتة: وقت ومستوى وخدمة وحدث ومعرّفات وسبب. (6) سطر JSON واحد كما يُكتب في الإنتاج. (7) استخراج الحقل برمجيًا، وهو ما يفعله الاستعلام على نطاق واسع.",
            en: "Line by line: (1) import JSON. (2-5) event with stable fields: time, level, service, event, IDs, reason. (6) one JSON line as written in production. (7) extract the field programmatically — what queries do at scale.",
          },
          expectedOutput:
            '{"ts": "2026-12-28T14:03:11Z", "level": "WARN", "service": "payments", "event": "payment_declined", "order_id": "ord_42", "reason": "card_expired", "trace_id": "4bf92f3577b34da6"}\nreason = card_expired',
        },
      },
      {
        title: {
          ar: "مستويات الخطورة عقد لا زخرفة",
          en: "Severity levels are a contract, not decoration",
        },
        paragraphs: {
          ar: [
            "قاعدة عملية: ERROR يعني مستخدمًا تضرر أو تدخلًا مطلوبًا، WARN يعني تعافيًا يستحق النظر لاحقًا، INFO يعني حدثًا طبيعيًا مهمًا، DEBUG يعني تفصيل تشخيص مؤقت. إن أوقظك ERROR ووجدت كل شيء سليمًا مرات، فالمستوى كاذب ويجب إصلاحه كأي خلل.",
            "حجم السجلات كلفة أيضًا: DEBUG في الإنتاج على خدمة مزدحمة قد يغرق القرص ويبطئ الخدمة نفسها؛ فعّله مؤقتًا وبنطاق ضيق عند الحاجة.",
          ],
          en: [
            "Practical rule: ERROR means a user was harmed or intervention is needed, WARN means recovery worth later review, INFO an important normal event, DEBUG temporary diagnostic detail. If ERROR wakes you to find all is well repeatedly, the level lies and must be fixed like any defect.",
            "Log volume is cost too: DEBUG in production on a busy service can flood disk and slow the service itself; enable it temporarily and narrowly when needed.",
          ],
        },
        table: {
          title: {
            ar: "قرار: أي مستوى خطورة؟",
            en: "Decision: which severity level?",
          },
          headers: {
            ar: ["الحالة", "المستوى", "لماذا"],
            en: ["Situation", "Level", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "إعادة محاولة نجحت في الثانية",
                "WARN",
                "غير طبيعي لكن تعافى النظام",
              ],
              cellsEn: [
                "Retry succeeded on second attempt",
                "WARN",
                "Abnormal but the system recovered",
              ],
            },
            {
              cellsAr: ["فشل دفع مستخدم نهائيًا", "ERROR", "مستخدم تضرر فعلًا"],
              cellsEn: [
                "User payment failed finally",
                "ERROR",
                "A user was actually harmed",
              ],
            },
            {
              cellsAr: ["نشر إصدار جديد بنجاح", "INFO", "حدث طبيعي مهم للسياق"],
              cellsEn: [
                "New version deployed successfully",
                "INFO",
                "Important normal context event",
              ],
            },
            {
              cellsAr: [
                "قيم متغيرات أثناء تطوير محلي",
                "DEBUG",
                "تفصيل تشخيص لا إنتاج",
              ],
              cellsEn: [
                "Variable values during local development",
                "DEBUG",
                "Diagnostic detail, not production",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "الخصوصية والأمن في السجلات",
          en: "Privacy and security in logs",
        },
        paragraphs: {
          ar: [
            "احذف أو اخفِ (Redact) الحقول الحساسة قبل الكتابة: كلمات مرور، رموز جلسات، مفاتيح API، أرقام بطاقات، وبيانات شخصية لا حاجة تشغيلية لها. سجّل «حدث تسجيل دخول فاشل لحساب» بمعرّف داخلي، لا البريد وكلمة المرور المحاولة.",
            "السجلات نفسها أصل حساس: صلاحيات قراءة محدودة، تشفير أثناء النقل والتخزين، واحتفاظ محدد بسياسة لا للأبد.",
          ],
          en: [
            "Redact sensitive fields before writing: passwords, session tokens, API keys, card numbers, and personal data with no operational need. Log 'failed login for account' with an internal ID, not the email and attempted password.",
            "Logs themselves are a sensitive asset: limited read permissions, encryption in transit and at rest, and policy-defined retention, not forever.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            '# استعلام حقلي في ملف سجلات JSON بأداة jq\ncat > app.log <<\'EOF\'\n{"level":"WARN","event":"payment_declined","reason":"card_expired"}\n{"level":"INFO","event":"payment_ok","reason":null}\n{"level":"WARN","event":"payment_declined","reason":"insufficient_funds"}\nEOF\njq -r \'select(.event=="payment_declined") | .reason\' app.log',
          explanation: {
            ar: "الاستعلام بالحقول يستخرج أسباب الرفض بدقة دون تخمين صياغات نصية.",
            en: "Field queries extract decline reasons precisely without guessing text phrasings.",
          },
          expectedOutput: "card_expired\ninsufficient_funds",
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: ما يدخل السجل يخرج عن سيطرتك",
            en: "Security: what enters the log leaves your control",
          },
          body: {
            ar: "رموز وكلمات مرور في السجلات تُنسخ إلى أنظمة تجميع ونسخ احتياطية وتذاكر دعم؛ اخفِها قبل الكتابة لا بعد التسريب.",
            en: "Tokens and passwords in logs get copied to aggregators, backups, and support tickets; redact before writing, not after leaking.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: سجلات نصية حرة بصياغات متغيرة",
          en: "Mistake: free-text logs with varying phrasings",
        },
        body: {
          ar: "كل مطور يصيغ بطريقته فيستحيل الاستعلام الموثوق؛ حقول ثابتة وأحداث مسماة تحل المشكلة.",
          en: "Every developer phrases differently, making reliable queries impossible; stable fields and named events fix it.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: ERROR لكل شيء غير معتاد",
          en: "Mistake: ERROR for everything unusual",
        },
        body: {
          ar: "تضخم المستوى يدرّب الفريق على التجاهل؛ ERROR للمستخدم المتضرر أو التدخل المطلوب فقط.",
          en: "Level inflation trains ignoring; ERROR only for harmed users or needed intervention.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تسجيل أجسام طلبات كاملة",
          en: "Mistake: logging full request bodies",
        },
        body: {
          ar: "أجسام الطلبات تحمل كلمات مرور وبطاقات وبيانات شخصية؛ سجّل حقولًا منتقاة مخفية الحساسية.",
          en: "Request bodies carry passwords, cards, and personal data; log selected, redacted fields.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: حوّل سجلات نصية إلى منظمة",
          en: "Exercise: convert text logs to structured",
        },
        prompt: {
          ar: "حوّل: «user login failed!!»، «order 7 shipped ok»، «db slow 3s retrying» إلى أحداث JSON بحقول ومستويات صحيحة.",
          en: "Convert: 'user login failed!!', 'order 7 shipped ok', 'db slow 3s retrying' into JSON events with fields and correct levels.",
        },
        requirements: {
          ar: ["حقول ثابتة: ts وlevel وservice وevent.", "مستوى مبرر لكل حدث."],
          en: [
            "Stable fields: ts, level, service, event.",
            "Justified level per event.",
          ],
        },
        hint: {
          ar: "اسأل عن كل: تضرر مستخدم؟ تعافى النظام؟ حدث طبيعي؟",
          en: "Ask each: user harmed? system recovered? normal event?",
        },
        solution: {
          language: "bash",
          code: 'cat > logs.jsonl <<\'EOF\'\n{"level":"WARN","service":"auth","event":"login_failed","account_id":"acc_9"}\n{"level":"INFO","service":"orders","event":"order_shipped","order_id":"ord_7"}\n{"level":"WARN","service":"api","event":"db_slow_retry","duration_ms":3000}\nEOF\ncat logs.jsonl',
          explanation: {
            ar: "أحداث مسماة بحقول ثابتة قابلة للاستعلام والتنبيه والربط.",
            en: "Named events with stable fields are queryable, alertable, and correlatable.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: صمم سياسة إخفاء",
          en: "Exercise: design a redaction policy",
        },
        prompt: {
          ar: "لخدمة تسجيل دخول: اذكر 5 حقول تُسجل و5 تُخفى أو تُحذف، مع تعليل كل قرار.",
          en: "For a login service: list 5 fields to log and 5 to redact or drop, justifying each decision.",
        },
        requirements: {
          ar: [
            "قرارات مرتبطة بحاجة تشغيلية حقيقية.",
            "لا سر ولا بيان شخصي بلا حاجة.",
          ],
          en: [
            "Decisions tied to real operational need.",
            "No secret or personal data without need.",
          ],
        },
        hint: {
          ar: "ما تحتاجه وقت الحادث فقط هو ما يُسجل.",
          en: "Log only what you need during an incident.",
        },
        solution: {
          language: "bash",
          code: "cat > policy.txt <<'EOF'\nLOG: ts level service event account_id result trace_id\nREDACT: password token authorization cookie card_number\nDROP: full email body, free-text user input\nEOF\ncat policy.txt",
          explanation: {
            ar: "سياسة إخفاء مكتوبة قبل الإطلاق أرخص من تنظيف تسريب بعده.",
            en: "A written redaction policy before launch is cheaper than cleaning a leak after.",
          },
        },
      },
    ],
    takeawaysAr: [
      "السجل المنظم حدث JSON بحقول ثابتة قابلة للاستعلام.",
      "مستوى الخطورة عقد: ERROR لمستخدم متضرر أو تدخل مطلوب.",
      "معرّفات الربط تحول السجلات من جزر إلى منظومة.",
      "الأسرار والبيانات الشخصية لا تدخل السجلات أبدًا.",
      "حجم السجلات كلفة وأداء، لا مجرد تخزين.",
    ],
    takeawaysEn: [
      "A structured log is a JSON event with stable, queryable fields.",
      "Severity is a contract: ERROR for harmed users or needed intervention.",
      "Correlation IDs turn logs from islands into a system.",
      "Secrets and personal data never enter logs.",
      "Log volume is cost and performance, not just storage.",
    ],
    glossary: [
      {
        term: "السجل المنظم (Structured Log)",
        definition: {
          ar: "حدث JSON بحقول ثابتة قابلة للاستعلام.",
          en: "JSON event with stable queryable fields.",
        },
      },
      {
        term: "مستوى الخطورة (Severity Level)",
        definition: {
          ar: "تصنيف أهمية الحدث من DEBUG إلى ERROR.",
          en: "Event importance class from DEBUG to ERROR.",
        },
      },
      {
        term: "معرّف التتبع (Trace ID)",
        definition: {
          ar: "معرّف يربط سجلات طلب واحد وتتبعه.",
          en: "ID joining one request's logs and trace.",
        },
      },
      {
        term: "الإخفاء (Redaction)",
        definition: {
          ar: "حذف أو تقنيع الحقول الحساسة قبل الكتابة.",
          en: "Removing or masking sensitive fields before writing.",
        },
      },
      {
        term: "الحدث المسمى (Named Event)",
        definition: {
          ar: "اسم ثابت لنوع الحدث مثل payment_declined.",
          en: "Stable name for an event type, e.g. payment_declined.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: 'import json\nprint(json.dumps({"level":"INFO","event":"deploy_ok","version":"1.4.2"}))',
    quiz: [
      {
        questionAr: "لماذا تفشل السجلات النصية الحرة في الاستعلام؟",
        questionEn: "Why do free-text logs fail at querying?",
        optionsAr: [
          "الصياغات تتغير فلا حقل ثابتًا تبحث فيه",
          "النص أبطأ من JSON دائمًا",
          "الإنسان لا يقرأ النص",
          "الملفات النصية ممنوعة",
        ],
        optionsEn: [
          "Phrasings vary, so no stable field to search",
          "Text is always slower than JSON",
          "Humans cannot read text",
          "Text files are forbidden",
        ],
        answer: 0,
        explanationAr: "الاستعلام يحتاج حقولًا ثابتة لا تخمين كلمات.",
        explanationEn: "Queries need stable fields, not word guessing.",
      },
      {
        questionAr: "إعادة محاولة قاعدة بيانات نجحت ولم يتضرر مستخدم. المستوى؟",
        questionEn: "Database retry succeeded, no user harmed. Level?",
        optionsAr: ["ERROR", "WARN", "DEBUG دائمًا", "لا سجل إطلاقًا بأي حال"],
        optionsEn: ["ERROR", "WARN", "Always DEBUG", "Never log anything"],
        answer: 1,
        explanationAr: "غير طبيعي مع تعافٍ: WARN يوثق دون إيقاظ.",
        explanationEn: "Abnormal with recovery: WARN documents without waking.",
      },
      {
        questionAr: "أي حقل يجب ألا يظهر في سجل تسجيل دخول؟",
        questionEn: "Which field must never appear in a login log?",
        optionsAr: [
          "معرّف الحساب الداخلي",
          "نتيجة المحاولة",
          "كلمة المرور المحاولة",
          "معرّف التتبع",
        ],
        optionsEn: [
          "Internal account ID",
          "Attempt result",
          "The attempted password",
          "Trace ID",
        ],
        answer: 2,
        explanationAr: "الأسرار في السجلات تسريب مؤجل الانتشار.",
        explanationEn: "Secrets in logs are leaks waiting to spread.",
      },
      {
        questionAr: "ما فائدة trace_id في كل سطر سجل؟",
        questionEn: "What is trace_id in every log line for?",
        optionsAr: [
          "تشفير السجلات",
          "تقليل حجم السجل",
          "استبدال المستوى",
          "ربط سجلات طلب واحد بتتبعه عبر الخدمات",
        ],
        optionsEn: [
          "Encrypting logs",
          "Shrinking log size",
          "Replacing the level",
          "Joining one request's logs to its trace across services",
        ],
        answer: 3,
        explanationAr: "الربط ينقلك من عرض عام إلى طلب بعينه بسرعة.",
        explanationEn:
          "Correlation moves you from a general symptom to a specific request fast.",
      },
    ],
  },
  {
    slug: "distributed-tracing-spans-context",
    titleAr:
      "التتبع الموزع (Distributed Tracing): امتدادات وسياق ورحلة طلب عبر الخدمات",
    titleEn: "Distributed Tracing: Spans, Context, and One Request's Journey",
    summaryAr:
      "طلب واحد يعبر خدمات كثيرة، والتتبع (Trace) خيطه الزمني: امتدادات (Spans) لكل خطوة، وسياق (Context) ينتقل مع الطلب، وقراءة شلال (Waterfall) يكشف أين ضاع الوقت فعلًا لا أين تظن.",
    summaryEn:
      "One request crosses many services; a trace is its timeline: spans for each step, context propagated with the request, and a waterfall reading that reveals where time truly went, not where you guess.",
    duration: "80 دقيقة",
    source: "https://opentelemetry.io/docs/concepts/signals/traces/",
    prerequisitesAr: [
      "السجلات المنظمة ومعرّف التتبع.",
      "فكرة أن طلب ويب يمر بخدمات متعددة.",
    ],
    prerequisitesEn: [
      "Structured logs and trace ID.",
      "A web request passing through multiple services.",
    ],
    objectivesAr: [
      "شرح بنية التتبع: تتبع وامتداد وأب وابن وسمات وأحداث.",
      "تتبع انتشار السياق (Context Propagation) بترويسة traceparent عبر الخدمات.",
      "قراءة شلال زمني وتحديد الامتداد الحرج الذي يبطئ الطلب.",
      "التمييز بين زمن الامتداد الكلي وزمنه الذاتي.",
      "اختيار سمات امتداد مفيدة دون تسريب بيانات حساسة أو انفجار عددية.",
    ],
    objectivesEn: [
      "Explain trace structure: trace, span, parent/child, attributes, events.",
      "Trace context propagation via the traceparent header across services.",
      "Read a waterfall and identify the critical span slowing the request.",
      "Distinguish a span's total time from its self time.",
      "Choose useful span attributes without leaking sensitive data or exploding cardinality.",
    ],
    explanationAr: [
      "التتبع (Trace) شجرة امتدادات (Spans): امتداد جذري لطلب HTTP، وأبناء لاستعلام قاعدة ونداء خدمة دفع وانتظار طابور. كل امتداد له اسم وبداية ونهاية وسمات (Attributes) وحالة. الشلال (Waterfall) رسم هذه الشجرة زمنيًا: أشرطة متداخلة ترى فيها فورًا أن 2.8 ثانية من طلب 3 ثوانٍ ضاعت في امتداد واحد.",
      "لكي تنضم امتدادات خدمات مختلفة إلى تتبع واحد، ينتقل السياق (Context) مع الطلب: ترويسة traceparent بمعيار W3C تحمل معرّف التتبع ومعرّف الامتداد الأب وعلم العينة. خدمة تنسى تمرير الترويسة تكسر الخيط: تتبعان منفصلان وقصة ناقصة. لذلك مكتبات القياس التلقائي تمرر السياق عنك في HTTP والرسائل وقواعد البيانات الشائعة.",
      "زمن الامتداد الكلي يشمل أبناءه؛ زمنه الذاتي (Self Time) ما قضاه في كوده هو. امتداد خدمة مدته 3 ثوانٍ زمنه الذاتي 50ms يعني أنه ينتظر أبناءه، فإصلاحه يبدأ من الابن الأبطأ لا منه. وسمات الامتداد تصف العملية: طريقة HTTP، مسار مُقالب، نظام قاعدة البيانات؛ لا معرّفات مستخدمين ولا نصوص استعلام تحمل بيانات شخصية.",
    ],
    explanationEn: [
      "A trace is a tree of spans: a root span for the HTTP request, children for a database query, a payment-service call, a queue wait. Each span has a name, start, end, attributes, and status. The waterfall draws this tree over time: nested bars where you instantly see 2.8s of a 3s request lost in one span.",
      "For spans from different services to join one trace, context travels with the request: the W3C traceparent header carries trace ID, parent span ID, and sampling flag. A service forgetting to forward it breaks the thread: two separate traces, an incomplete story. Hence auto-instrumentation libraries propagate context for you across HTTP, messaging, and common databases.",
      "A span's total time includes children; its self time is what its own code spent. A 3s service span with 50ms self time is waiting on children — fixing starts from the slowest child, not it. Span attributes describe the operation: HTTP method, templated route, database system; not user IDs or query text carrying personal data.",
    ],
    sections: [
      {
        title: {
          ar: "مثال سهل أولًا: شلال طلب في أرقام",
          en: "Easy example first: a request waterfall in numbers",
        },
        paragraphs: {
          ar: [
            "(1) امتدادات طلب تأكيد: بوابة، مخزون، دفع، قاعدة. (2) نحسب حصة كل من الزمن الكلي. (3) نطبع الأبطأ. غيّر مدة المخزون إلى 300 ولاحظ انتقال عنق الزجاجة إلى الدفع: الشلال يريك الحقيقة لا انطباعك.",
            "لاحظ أن مجموع الأبناء قد يقل عن الكلي: الباقي زمن ذاتي وتنسيق وانتظار شبكة.",
          ],
          en: [
            "(1) Confirmation-request spans: gateway, inventory, payment, database. (2) Compute each share of total time. (3) Print the slowest. Change inventory to 300 and the bottleneck moves to payment: the waterfall shows truth, not impression.",
            "Children may sum below the total: the remainder is self time, coordination, and network wait.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# شلال طلب: أين ضاع الوقت؟ (مللي ثانية)\nspans = {"gateway": 120, "inventory": 2800,\n         "payment": 450, "database": 90}\ntotal = 3460\nslowest = max(spans, key=spans.get)\nfor name, ms in spans.items():\n    print(f"{name:10s} {ms:5d}ms  {ms/total:.0%}")\nprint(f"bottleneck: {slowest}")',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1-2) مدد امتدادات الطلب. (3) الزمن الكلي. (4) أبطأ امتداد. (5-6) حصة كل امتداد. (7) عنق الزجاجة: المخزون 81% من الزمن، فالإصلاح يبدأ هناك لا في البوابة.",
            en: "Line by line: (1-2) span durations. (3) total time. (4) slowest span. (5-6) each share. (7) bottleneck: inventory at 81% — fixing starts there, not at the gateway.",
          },
          expectedOutput:
            "gateway      120ms  3%\ninventory   2800ms  81%\npayment      450ms  13%\ndatabase      90ms  3%\nbottleneck: inventory",
        },
      },
      {
        title: {
          ar: "انتشار السياق: الخيط الذي يربط الخدمات",
          en: "Context propagation: the thread joining services",
        },
        paragraphs: {
          ar: [
            "ترويسة traceparent بصيغة: إصدار-معرّف تتبع-معرّف أب-أعلام، مثل 00-4bf92f...-00f067aa...-01 حيث 01 تعني «مُعيَّن: احفظ هذا التتبع». كل خدمة تقرأها، تنشئ امتدادًا ابنًا، وتمرر ترويسة جديدة بمعرّفها هي لما بعدها.",
            "الأنظمة غير المتزامنة تحتاج تمرير السياق داخل الرسالة نفسها (طابور، حدث) وإلا انقطع التتبع عند حدود الطابور، وهو موضع اختباء بطء كثير.",
          ],
          en: [
            "The traceparent header format: version-traceid-parentid-flags, e.g. 00-4bf92f...-00f067aa...-01 where 01 means 'sampled: keep this trace'. Each service reads it, creates a child span, and forwards a new header with its own ID downstream.",
            "Asynchronous systems must pass context inside the message itself (queue, event) or the trace breaks at the queue boundary — where much slowness hides.",
          ],
        },
        table: {
          title: {
            ar: "قرار: ماذا تفعل بنتيجة الشلال؟",
            en: "Decision: what to do with the waterfall result?",
          },
          headers: {
            ar: ["الملاحظة", "التفسير", "الخطوة التالية"],
            en: ["Observation", "Interpretation", "Next step"],
          },
          rows: [
            {
              cellsAr: [
                "امتداد ابن يهيمن على الزمن",
                "عنق زجاجة محدد",
                "افحص سجلات تلك الخدمة ومقاييسها",
              ],
              cellsEn: [
                "One child span dominates time",
                "Located bottleneck",
                "Inspect that service's logs and metrics",
              ],
            },
            {
              cellsAr: [
                "زمن كلي كبير وزمن ذاتي صغير",
                "انتظار أبناء لا بطء كود",
                "انزل مستوى في الشجرة",
              ],
              cellsEn: [
                "Large total, small self time",
                "Waiting on children, not slow code",
                "Descend one tree level",
              ],
            },
            {
              cellsAr: [
                "فجوة زمنية بلا امتدادات",
                "عمل غير مُقاس أو طابور",
                "أضف قياسًا أو مرر سياق الرسالة",
              ],
              cellsEn: [
                "Time gap with no spans",
                "Uninstrumented work or queue",
                "Add instrumentation or propagate message context",
              ],
            },
            {
              cellsAr: [
                "تتبع ينقطع عند خدمة",
                "سياق لم يُمرر",
                "أصلح تمرير traceparent هناك",
              ],
              cellsEn: [
                "Trace breaks at a service",
                "Context not propagated",
                "Fix traceparent forwarding there",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "من الشلال إلى قرار إصلاح",
          en: "From waterfall to a fix decision",
        },
        paragraphs: {
          ar: [
            "اقرأ الشلال بثلاثة أسئلة: أين الزمن الأكبر؟ هل هو زمن ذاتي أم انتظار ابن؟ هل يتكرر النمط في تتبعات كثيرة أم حالة شاذة؟ تتبع واحد يرشد، وتجميع امتدادات كثيرة (تبعيات خدمات، زمن لكل عملية) يقرر.",
            "أخطاء داخل الامتداد تُسجل حدثًا وحالة خطأ مع نوع الاستثناء، لا رسالة تحمل بيانات مستخدم.",
          ],
          en: [
            "Read the waterfall with three questions: where is the biggest time? Self time or child wait? Does the pattern repeat across traces or is it an outlier? One trace guides; aggregated spans (service dependencies, per-operation latency) decide.",
            "Errors inside a span are recorded as an event and error status with exception type, not a message carrying user data.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# ترويسة سياق W3C تنتقل مع الطلب بين الخدمات\ncurl -s -o /dev/null -w '%{http_code}\\n' \\\n  -H 'traceparent: 00-4bf92f3577b34da6a3ce929d0e0e4736-00f067aa0ba902b7-01' \\\n  https://example.com/health || echo 'example only: header shape matters'",
          explanation: {
            ar: "شكل الترويسة هو الدرس: إصدار ومعرّف تتبع ومعرّف أب وعلم عينة، تمررها كل خدمة لما بعدها.",
            en: "The header shape is the lesson: version, trace ID, parent ID, sampling flag, forwarded by each service downstream.",
          },
          expectedOutput: "200",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: التتبع عينة لا أرشيف كامل",
            en: "Note: traces are samples, not a full archive",
          },
          body: {
            ar: "حفظ كل تتبع لكل طلب مكلف؛ العينات الذكية تحفظ البطيء والفاشل دائمًا وتخفف الطبيعي، ودرس الكلفة يفصل ذلك.",
            en: "Keeping every trace for every request is costly; smart sampling always keeps slow and failed, thins the normal — the cost lesson details this.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: كسر السياق عند خدمة أو طابور",
          en: "Mistake: breaking context at a service or queue",
        },
        body: {
          ar: "تتبع مقطوع يخفي نصف القصة؛ مرر traceparent في HTTP والرسائل معًا واختبره.",
          en: "A broken trace hides half the story; propagate traceparent in HTTP and messages, and test it.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: إصلاح الامتداد الأكبر ظاهريًا لا الأبطأ ذاتيًا",
          en: "Mistake: fixing the biggest-looking span, not the slowest self time",
        },
        body: {
          ar: "أب ينتظر ابنًا بطيئًا ليس هو المشكلة؛ انزل إلى الابن المهيمن.",
          en: "A parent waiting on a slow child is not the problem; descend to the dominating child.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: سمات تحمل بيانات شخصية",
          en: "Mistake: attributes carrying personal data",
        },
        body: {
          ar: "بريد ومعرّفات ونصوص استعلام في السمات تسريب وعددية؛ سمات عملية محدودة فقط.",
          en: "Emails, IDs, and query text in attributes are leakage and cardinality; bounded operational attributes only.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: اقرأ شلالًا وقرر",
          en: "Exercise: read a waterfall and decide",
        },
        prompt: {
          ar: "طلب 5s: بوابة 100ms، بحث 600ms، توصيات 3900ms (زمنها الذاتي 200ms، ابنها قاعدة متجهات 3700ms)، دفع 300ms. أين تبدأ ولماذا؟",
          en: "5s request: gateway 100ms, search 600ms, recommendations 3900ms (self 200ms, child vector DB 3700ms), payment 300ms. Where do you start and why?",
        },
        requirements: {
          ar: [
            "عنق زجاجة محدد برقم وحصة.",
            "تمييز زمن كلي من ذاتي في التعليل.",
          ],
          en: [
            "Bottleneck named with number and share.",
            "Total vs self time distinguished in reasoning.",
          ],
        },
        hint: {
          ar: "انزل دائمًا إلى الابن المهيمن.",
          en: "Always descend to the dominating child.",
        },
        solution: {
          language: "bash",
          code: "cat > waterfall.txt <<'EOF'\nstart: vector DB span 3700ms = 74% of 5s request\nrecommendations self time only 200ms -> it waits, not slow\nnext: vector DB logs + metrics + query shape\nEOF\ncat waterfall.txt",
          explanation: {
            ar: "القرار من الشلال لا من التخمين: الابن المهيمن أولًا.",
            en: "Decide from the waterfall, not guessing: dominating child first.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: صمم سمات امتداد آمنة",
          en: "Exercise: design safe span attributes",
        },
        prompt: {
          ar: "لامتداد استعلام قاعدة بيانات ونداء HTTP خارجي: اذكر 4 سمات لكل، وسمتين ممنوعتين مع السبب.",
          en: "For a database-query span and an external HTTP call span: give 4 attributes each and 2 forbidden ones with reasons.",
        },
        requirements: {
          ar: ["سمات عملية محدودة القيم.", "منع مبرر بخصوصية أو عددية."],
          en: [
            "Bounded operational attributes.",
            "Forbiddens justified by privacy or cardinality.",
          ],
        },
        hint: {
          ar: "فكر بما تحتاجه وقت الحادث دون هوية مستخدم.",
          en: "Think what you need in an incident without user identity.",
        },
        solution: {
          language: "bash",
          code: "cat > attrs.txt <<'EOF'\ndb: db.system, db.operation, db.namespace, server.address\nhttp: http.request.method, url.template, http.response.status_code, server.address\nforbidden: user.email (privacy), full SQL with literals (privacy+cardinality)\nEOF\ncat attrs.txt",
          explanation: {
            ar: "سمات آمنة محدودة تجعل التتبع قابلًا للتجميع والاحتفاظ.",
            en: "Safe bounded attributes make traces aggregable and retainable.",
          },
        },
      },
    ],
    takeawaysAr: [
      "التتبع شجرة امتدادات ترسم رحلة طلب واحد زمنيًا.",
      "السياق بترويسة traceparent هو خيط الربط بين الخدمات.",
      "الزمن الذاتي يفرق البطء الحقيقي من الانتظار.",
      "الشلال يحدد عنق الزجاجة بالأرقام لا الانطباع.",
      "سمات محدودة آمنة، لا بيانات شخصية.",
    ],
    takeawaysEn: [
      "A trace is a span tree drawing one request's journey over time.",
      "Context via traceparent is the joining thread between services.",
      "Self time separates true slowness from waiting.",
      "The waterfall locates bottlenecks by numbers, not impression.",
      "Bounded safe attributes, no personal data.",
    ],
    glossary: [
      {
        term: "التتبع (Trace)",
        definition: {
          ar: "شجرة امتدادات رحلة طلب واحد عبر الخدمات.",
          en: "Span tree of one request's journey across services.",
        },
      },
      {
        term: "الامتداد (Span)",
        definition: {
          ar: "خطوة واحدة باسم وبداية ونهاية وسمات.",
          en: "One step with name, start, end, attributes.",
        },
      },
      {
        term: "انتشار السياق (Context Propagation)",
        definition: {
          ar: "تمرير معرّفات التتبع مع الطلب بين الخدمات.",
          en: "Passing trace identifiers with the request between services.",
        },
      },
      {
        term: "الزمن الذاتي (Self Time)",
        definition: {
          ar: "زمن الامتداد في كوده دون أبنائه.",
          en: "Span time in its own code excluding children.",
        },
      },
      {
        term: "الشلال (Waterfall)",
        definition: {
          ar: "رسم الامتدادات أشرطة زمنية متداخلة.",
          en: "Spans drawn as nested time bars.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "spans={'inventory':2800,'payment':450,'db':90}\nprint('slowest:',max(spans,key=spans.get))",
    quiz: [
      {
        questionAr: "خدمة لا تمرر traceparent. النتيجة؟",
        questionEn: "A service does not forward traceparent. Result?",
        optionsAr: [
          "ينقطع التتبع إلى قصتين منفصلتين",
          "يزداد الزمن تلقائيًا",
          "تتوقف الخدمة",
          "تُلغى المقاييس",
        ],
        optionsEn: [
          "The trace breaks into two separate stories",
          "Latency rises automatically",
          "The service stops",
          "Metrics are cancelled",
        ],
        answer: 0,
        explanationAr: "بلا سياق لا يعرف المستقبِل أنه ابن في التتبع نفسه.",
        explanationEn:
          "Without context the receiver cannot know it is a child in the same trace.",
      },
      {
        questionAr: "امتداد 3s زمنه الذاتي 50ms وابنه 2.9s. أين المشكلة؟",
        questionEn:
          "Span 3s, self time 50ms, child 2.9s. Where is the problem?",
        optionsAr: [
          "في كود الأب",
          "في الابن؛ الأب ينتظر",
          "في الشلال نفسه",
          "لا مشكلة إطلاقًا",
        ],
        optionsEn: [
          "In the parent's code",
          "In the child; the parent waits",
          "In the waterfall itself",
          "No problem at all",
        ],
        answer: 1,
        explanationAr: "الزمن الذاتي الصغير يعني انتظارًا لا بطء تنفيذ.",
        explanationEn: "Small self time means waiting, not slow execution.",
      },
      {
        questionAr: "أي سمة امتداد آمنة ومفيدة؟",
        questionEn: "Which span attribute is safe and useful?",
        optionsAr: [
          "بريد المستخدم",
          "نص SQL بقيم حرفية",
          "url.template بقيمة /users/:id",
          "رمز الجلسة",
        ],
        optionsEn: [
          "User email",
          "SQL text with literal values",
          "url.template with /users/:id",
          "Session token",
        ],
        answer: 2,
        explanationAr: "سمات عملية محدودة لا هوية ولا أسرار.",
        explanationEn:
          "Bounded operational attributes, no identity or secrets.",
      },
      {
        questionAr: "فجوة 2s في الشلال بلا أي امتداد تعني غالبًا؟",
        questionEn: "A 2s gap in the waterfall with no span usually means?",
        optionsAr: [
          "طلب أسرع من الضوء",
          "خطأ في ساعتك فقط دائمًا",
          "امتداد مخفي عمدًا",
          "عمل غير مُقاس أو انتظار طابور بلا سياق",
        ],
        optionsEn: [
          "Faster-than-light request",
          "Always only your clock error",
          "A deliberately hidden span",
          "Uninstrumented work or queue wait without context",
        ],
        answer: 3,
        explanationAr: "الفجوات خريطة أماكن غياب القياس أو انقطاع السياق.",
        explanationEn:
          "Gaps map where instrumentation is missing or context broke.",
      },
    ],
  },
];
