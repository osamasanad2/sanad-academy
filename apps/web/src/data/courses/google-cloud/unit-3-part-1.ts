import type { CourseLesson } from "@/data/course-types";

export const googleCloudUnit3Part1Lessons: CourseLesson[] = [
  {
    slug: "observability-logging-monitoring",
    titleAr:
      "المراقبة (Observability): سجلات ومقاييس وتتبع وتنبيهات وSLO بلا إزعاج مُنهك",
    titleEn:
      "Observability: logging, metrics, tracing, alerting, and SLOs without fatiguing noise",
    summaryAr:
      "تراقب منصة متجر سند في Google Cloud: سجلات منظمة ومقاييس ذهبية وتتبع طلبات ولوحات وتنبيهات قابلة فعل وأهداف SLO وميزانية خطأ، لاكتشاف كسر قبل عملاء.",
    summaryEn:
      "You monitor the Sanad Store platform on Google Cloud: structured logs, golden metrics, request tracing, dashboards, actionable alerts, SLOs, and error budgets—detecting breakage before customers.",
    duration: "90 دقيقة",
    source: "https://cloud.google.com/observability/docs",
    prerequisitesAr: [
      "الدرس السابق: البنية ككود (Infrastructure as Code): Terraform وحالة وخطط ومراجعة وتدمير واعٍ.",
      "Cloud Run وGKE وحافة وقاعدة مدارة.",
    ],
    prerequisitesEn: [
      "Previous lesson: Infrastructure as code: Terraform, state, plans, review, and conscious destroy.",
      "Cloud Run, GKE, edge, managed database.",
    ],
    objectivesAr: [
      "سجلات منظمة بسياق طلب بلا أسرار.",
      "مقاييس ذهبية: زمن وحركة وأخطاء وتشبع.",
      "تتبع طلب عبر خدمات بمعرف ارتباط.",
      "تنبيهات قابلة فعل بعتبات معايرة ومالك.",
      "SLO وميزانية خطأ وقرار إصدار بوعي.",
    ],
    objectivesEn: [
      "Structured logs with request context, no secrets.",
      "Golden metrics: latency, traffic, errors, saturation.",
      "Trace a request across services by correlation ID.",
      "Actionable alerts with calibrated thresholds and owner.",
      "SLO, error budget, conscious release decisions.",
    ],
    explanationAr: [
      "مراقبة تجيب عند حادث: ماذا انكسر، لمن، منذ متى، أين سببه؟ سجلات (Logs) أحداث بسياق، مقاييس (Metrics) أرقام زمنية، تتبع (Traces) رحلة طلب عبر خدمات. ثلاثتها معًا تشخيص، واحدة وحدها تخمين.",
      "مقاييس ذهبية أربع: زمن استجابة، حركة طلب، أخطاء، تشبع موارد. لوحة تبدأ بها قبل مئات مقاييس زينة؛ تنبيه على أعراض عملاء (أخطاء وزمن) لا كل سبب داخلي محتمل.",
      "سجل منظم JSON بمعرف طلب وخدمة وإصدار وخطأ مصنف، بلا كلمة سر أو بطاقة أو بيانات شخصية زائدة. سجل نص حر بلا سياق بحثه تحقيق أثري وقت حادث.",
      "SLO هدف مستوى خدمة مقاس ك99.9% طلبات ناجحة سريعة شهريًا، وميزانية خطأ المسموح كسره. استنفاد ميزانية يوقف ميزات ويركز موثوقية؛ كمال 100% هدف مكلف وهمي غالبًا.",
    ],
    explanationEn: [
      "Observability answers during incident: what broke, for whom, since when, where is cause? Logs are contextual events, metrics time-series numbers, traces a request journey across services. Together diagnosis; alone guessing.",
      "Four golden metrics: latency, traffic, errors, resource saturation. Dashboards start there before hundreds of decorative metrics; alert on customer symptoms (errors, latency), not every possible internal cause.",
      "Structured JSON logs with request ID, service, version, classified error—no passwords, cards, excess personal data. Free-text logs without context make incident search archaeology.",
      "An SLO is a measured service-level objective like 99.9% successful fast requests monthly; error budget is allowed breakage. Exhausted budget pauses features and focuses reliability; 100% perfection is usually a costly illusion.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — سجل منظم ومقياس خطأ",
          en: "Start here: an easy example first—structured log and error metric",
        },
        paragraphs: {
          ar: [
            "سجل طلب دفع بمعرف وسياق ونتيجة بلا بيانات حساسة، واستعلم أخطاء ساعة. مراقبة تبدأ بسطر مفيد.",
            "لاحظ غياب رقم بطاقة وكلمة سر؛ سياق تشخيص لا تسريب.",
          ],
          en: [
            "Log a payment request with ID, context, outcome, no sensitive data; query an hour's errors. Observability starts with a useful line.",
            "Notice no card number or password; diagnostic context, not leakage.",
          ],
        },
        code: {
          language: "json",
          snippet:
            '{"severity":"INFO","service":"checkout","version":"v2","request_id":"req_9f31","order_id":1042,"event":"payment_succeeded","latency_ms":184}',
          explanation: {
            ar: "(1) خطورة وخدمة وإصدار نشر. (2) معرف طلب يربط سجلات وتتبعًا وطلب عمل. (3) حدث مصنف وزمن استجابة رقمًا يقاس. بلا سر أو بطاقة أو بريد زائد.",
            en: "(1) Severity, service, deploy version. (2) Request ID linking logs, trace, business order. (3) Classified event and latency as measurable number. No secret, card, excess email.",
          },
          expectedOutput:
            "structured log ingested; searchable by request_id and event",
        },
        table: {
          title: {
            ar: "قرار: تنبيه أم لوحة أم سجل؟",
            en: "Decision: alert, dashboard, or log?",
          },
          headers: {
            ar: ["الحاجة", "الاختيار", "لماذا"],
            en: ["Need", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "أخطاء عملاء ترتفع الآن",
                "تنبيه مناوب فوري",
                "عرض يهدد قرارًا ومالًا",
              ],
              cellsEn: [
                "Customer errors rising now",
                "Immediate on-call alert",
                "Symptom threatening decision and money",
              ],
            },
            {
              cellsAr: [
                "اتجاه زمن أسبوعي يتدهور ببطء",
                "لوحة وتنبيه اتجاه مبكر",
                "إصلاح قبل خرق SLO",
              ],
              cellsEn: [
                "Weekly latency slowly degrading",
                "Dashboard and early trend alert",
                "Fix before SLO breach",
              ],
            },
            {
              cellsAr: [
                "سبب خطأ طلب بعينه",
                "سجل منظم وتتبع بمعرف",
                "سياق تشخيص دقيق",
              ],
              cellsEn: [
                "Cause of a specific request error",
                "Structured log and trace by ID",
                "Precise diagnostic context",
              ],
            },
            {
              cellsAr: [
                "مقياس داخلي بلا أثر عميل",
                "لوحة بلا إيقاظ",
                "معلومة لا إنذار",
              ],
              cellsEn: [
                "Internal metric, no customer impact",
                "Dashboard, no waking",
                "Information, not alarm",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "تنبيه أعراض معاير بمالك",
          en: "Calibrated symptom alert with owner",
        },
        paragraphs: {
          ar: [
            "تنبيه نسبة أخطاء 5xx وزمن p95 بعتبات تاريخ شرعي ومدة استمرار ومالك مناوب ورابط لوحة ودليل تشغيل. تنبيه بلا خطوة تالية إزعاج.",
            "معاينة تنبيه على تاريخ قبل تفعيل حظر أو إيقاظ ليلي.",
          ],
          en: [
            "Alert on 5xx error ratio and p95 latency with legitimate-history thresholds, duration, on-call owner, dashboard and runbook links. An alert without next step is noise.",
            "Preview alerts on history before enabling blocking or night waking.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "gcloud logging read 'resource.type=\"cloud_run_revision\" AND severity>=ERROR' \\\n  --limit=20 --format='table(timestamp,jsonPayload.event,jsonPayload.request_id)'",
          explanation: {
            ar: "(1-2) قراءة أخطاء مراجعات Cloud Run حديثة بزمن وحدث ومعرف طلب. تحقيق يبدأ بسياق مصنف لا بحث نص عشوائي في كل سجلات مشروع.",
            en: "(1-2) Read recent Cloud Run revision errors with time, event, request ID. Investigation starts with classified context, not random text search across all project logs.",
          },
          expectedOutput:
            "20 recent errors listed with request IDs for tracing",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: سجل بلا أسرار وبيانات زائدة",
            en: "Warning: logs without secrets or excess data",
          },
          body: {
            ar: "كلمة سر وبطاقة وبريد كامل بسجل تسريب واسع الصلاحية؛ سياق تشخيص مصنف بمعرفات ونتائج فقط واحتفاظ معلن.",
            en: "Passwords, cards, full emails in logs are wide-permission leaks; classified diagnostic context with IDs and outcomes only, declared retention.",
          },
        },
      },
      {
        title: {
          ar: "SLO وميزانية خطأ وقرار إصدار",
          en: "SLO, error budget, release decision",
        },
        paragraphs: {
          ar: [
            "لوحة SLO تعرض نجاحًا وزمنًا وميزانية خطأ متبقية شهرًا؛ قرب استنفاد يجمّد ميزات خطرة ويركز إصلاح موثوقية بقرار معلن.",
            "SLO بلا عواقب قرار رقم زينة؛ اربطه بإصدار ومناوبة ومراجعة حادث.",
          ],
          en: [
            "SLO dashboard shows success, latency, remaining monthly error budget; near exhaustion freezes risky features and focuses reliability fixes by declared decision.",
            "An SLO without decision consequences is a decorative number; tie it to releases, on-call, incident review.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "SLO: 99.9% checkout requests succeed <800ms over 30 days\nError budget remaining: 42% (day 18)\nPolicy: <20% budget -> freeze risky releases, reliability focus",
          explanation: {
            ar: "(1) هدف نجاح وزمن ونافذة قياس واضحة. (2) ميزانية متبقية برقم وتاريخ شهر. (3) سياسة قرار عند انخفاض: تجميد خطر وتركيز موثوقية. مقياس يحكم سلوكًا لا يزين لوحة.",
            en: "(1) Success, latency, measurement window clear. (2) Remaining budget by number and month day. (3) Decision policy on low budget: freeze risk, focus reliability. A metric governing behavior, not decorating a dashboard.",
          },
          expectedOutput:
            "SLO dashboard: budget 42% remaining, releases allowed",
        },
      },
      {
        title: {
          ar: "سجل ومقياس وتنبيه SLO بلا إزعاج منهك",
          en: "Log, metric, and SLO alerting without exhausting noise",
        },
        paragraphs: {
          ar: [
            "مراقبة Google Cloud سجلات مركزية بمستويات وسياق، ومقاييس خدمات وتطبيق، وتتبع طلبات عبر خدمات، ولوحات وتنبيهات. تنبيه على أعراض مستخدم ومعدل احتراق SLO لا كل خطأ عابر. في الكود استعلام سجلات أخطاء خدمة بزمن؛ سجل منظم بمعرّف طلب يربط طبقات. واحتفاظ سجلات بطبقات كلفة وتصدير أرشيف لامتثال. وبيانات حساسة لا تسجل أسرارًا أو شخصية بلا حاجة.",
            "ولوحة لكل خدمة بصحة وزمن وأخطاء وموارد واعتماديات، ومراجعة تنبيهات صامتة أو مزعجة دوريًا. ودليل تشغيل مرتبط بتنبيه يختصر استجابة ليلية. وهدف SLO بميزانية خطأ توجه إطلاقًا وموثوقية. مراقبة ناضجة تجيب هل مستخدم يتألم وأين ولماذا، بلا إغراق مناوب بإنذارات لا فعل لها.",
          ],
          en: [
            "Google Cloud observability is centralized logs with levels and context, service and application metrics, request tracing across services, dashboards, and alerts. Alerting on user symptoms and SLO burn rate, not every passing error. In the code, querying service error logs by time; a structured log with request id links tiers. Log retention in cost tiers and archive export for compliance. Sensitive data does not log secrets or personal data without need.",
            "A dashboard per service with health, latency, errors, resources, and dependencies, and periodic review of silent or noisy alerts. A runbook linked to an alert shortens night response. An SLO objective with error budget directs release and reliability. Mature observability answers whether the user is hurting, where, and why, without drowning on-call in actionless alarms.",
          ],
        },
        code: {
          language: "bash",
          snippet: "gcloud logging read \\\n  'resource.type=\"cloud_run_revision\" AND severity>=ERROR' \\\n  --limit=20 --freshness=1h \\\n  --format='table(timestamp,severity,textPayload)'\n# recent service errors with timestamps for diagnosis",
          explanation: {
            ar: "استعلام سجلات أخطاء خدمة بزمن وحد يبدأ تشخيصًا من دليل حديث لا تخمين طبقة.",
            en: "Querying service error logs by time with a limit starts diagnosis from recent evidence, not layer guessing.",
          },
          expectedOutput: "recent ERROR logs listed with timestamps",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: تنبيه كل مقياس داخلي",
          en: "Mistake: alerting every internal metric",
        },
        body: {
          ar: "إزعاج يعلم تجاهلًا؛ أعراض عملاء بعتبات معايرة ومالك وخطوة.",
          en: "Noise teaches ignoring; customer symptoms with calibrated thresholds, owner, next step.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: سجل نص حر بلا معرف طلب",
          en: "Mistake: free-text logs without request ID",
        },
        body: {
          ar: "تحقيق أثري عبر خدمات؛ منظم بسياق وارتباط وإصدار.",
          en: "Archaeological investigation across services; structured with context, correlation, version.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: SLO بلا عواقب قرار",
          en: "Mistake: SLO without decision consequences",
        },
        body: {
          ar: "رقم زينة وميزانية تستنفد بلا تجميد خطر؛ سياسة إصدار معلنة.",
          en: "Decorative number, budget exhausts without risk freeze; declared release policy.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: سجل ومقياس وتنبيه",
          en: "Exercise: log, metric, alert",
        },
        prompt: {
          ar: "أضف سجلًا منظمًا لخدمة ولوحة مقاييس ذهبية وتنبيه أخطاء معايرًا بمالك ودليل تشغيل.",
          en: "Add structured logging to a service, golden-metrics dashboard, calibrated error alert with owner and runbook.",
        },
        requirements: {
          ar: ["لا سر أو بيانات زائدة بسجل.", "تنبيه بقيمة ومتوقع وخطوة."],
          en: [
            "No secret or excess data in logs.",
            "Alert with actual, expected, next step.",
          ],
        },
        hint: {
          ar: "ابدأ بأخطاء وزمن p95 أعراض عملاء.",
          en: "Start with errors and p95 latency customer symptoms.",
        },
        solution: {
          language: "bash",
          code: "gcloud logging read 'severity>=ERROR' --limit=20 --freshness=1h",
          explanation: {
            ar: "أخطاء ساعة بسياق مصنف بداية تحقيق سريع.",
            en: "An hour's errors with classified context start fast investigation.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: SLO وميزانية خطأ",
          en: "Exercise: SLO and error budget",
        },
        prompt: {
          ar: "عرّف SLO دفع بقياس ونافذة وميزانية وسياسة تجميد عند انخفاض ومالك قرار.",
          en: "Define checkout SLO with measurement, window, budget, low-budget freeze policy, decision owner.",
        },
        requirements: {
          ar: ["هدف قابل قياس من مقاييس حقيقية.", "عاقبة قرار معلنة."],
          en: [
            "Measurable objective from real metrics.",
            "Declared decision consequence.",
          ],
        },
        hint: {
          ar: "99.9% بداية نقاش لا قانون طبيعة.",
          en: "99.9% is a discussion start, not a law of nature.",
        },
        solution: {
          language: "text",
          code: "SLO 99.9% checkout success <800ms/30d. Budget <20%: freeze risky releases. Owner: platform lead.",
          explanation: {
            ar: "SLO يحكم إصدارًا لا يزين لوحة.",
            en: "SLO governing releases, not decorating a dashboard.",
          },
        },
      },
    ],
    takeawaysAr: [
      "سجلات ومقاييس وتتبع معًا تشخيص حادث.",
      "مقاييس ذهبية أعراض عملاء قبل زينة داخلية.",
      "سجل منظم بمعرف وبلا أسرار وبيانات زائدة.",
      "تنبيه معاير بمالك وخطوة ودليل تشغيل.",
      "SLO وميزانية خطأ يحكمان قرار إصدار.",
    ],
    takeawaysEn: [
      "Logs, metrics, traces together diagnose incidents.",
      "Golden metrics: customer symptoms before internal decoration.",
      "Structured logs with IDs, no secrets or excess data.",
      "Calibrated alerts with owner, next step, runbook.",
      "SLO and error budget govern release decisions.",
    ],
    glossary: [
      {
        term: "Observability",
        termAr: "قابلية مراقبة",
        definition: {
          ar: "سجلات ومقاييس وتتبع تجيب سبب كسر وأثره.",
          en: "Logs, metrics, traces answering breakage cause and impact.",
        },
      },
      {
        term: "Golden metrics",
        termAr: "مقاييس ذهبية",
        definition: {
          ar: "زمن وحركة وأخطاء وتشبع أعراض صحة.",
          en: "Latency, traffic, errors, saturation health symptoms.",
        },
      },
      {
        term: "Trace",
        termAr: "تتبع طلب",
        definition: {
          ar: "رحلة طلب عبر خدمات بمعرف ارتباط.",
          en: "Request journey across services by correlation ID.",
        },
      },
      {
        term: "SLO",
        termAr: "هدف مستوى خدمة",
        definition: {
          ar: "هدف نجاح وزمن مقاس بنافذة معلنة.",
          en: "Measured success/latency objective with declared window.",
        },
      },
      {
        term: "Error budget",
        termAr: "ميزانية خطأ",
        definition: {
          ar: "كسر مسموح قبل تجميد خطر وتركيز موثوقية.",
          en: "Allowed breakage before freezing risk and focusing reliability.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# Sanad Academy — Google Cloud demo: structured log\n{"severity":"INFO","service":"checkout","request_id":"req_9f31","event":"payment_succeeded","latency_ms":184}',
    quiz: [
      {
        questionAr: "تنبيهات ليلية كاذبة والفريق يتجاهلها. الإصلاح؟",
        questionEn: "False night alerts; team ignores them. Fix?",
        optionsAr: [
          "أعراض عملاء بعتبات معايرة ومالك وخطوة تالية",
          "تنبيهات أكثر حساسية",
          "إلغاء مراقبة",
          "لوحات أجمل فقط",
        ],
        optionsEn: [
          "Customer symptoms, calibrated thresholds, owner, next step",
          "More sensitive alerts",
          "Abolish monitoring",
          "Only prettier dashboards",
        ],
        answer: 0,
        explanationAr: "تنبيه قابل فعل يعاير ويحمل قرارًا.",
        explanationEn: "Actionable alerts are calibrated and carry decisions.",
      },
      {
        questionAr: "خطأ طلب عبر ثلاث خدمات بلا معرف ارتباط. التحقيق؟",
        questionEn:
          "Request error across three services without correlation ID. Investigation?",
        optionsAr: [
          "فوري حتمًا",
          "أثري بطيء؛ سجل منظم وتتبع بمعرف طلب",
          "بلا حاجة سجلات",
          "مقياس واحد يكفي دائمًا",
        ],
        optionsEn: [
          "Certainly instant",
          "Slow archaeology; structured logs and trace by request ID",
          "No logs needed",
          "One metric always enough",
        ],
        answer: 1,
        explanationAr: "ارتباط سياق يربط رحلة طلب كاملة.",
        explanationEn: "Context correlation links the whole request journey.",
      },
      {
        questionAr: "ميزانية خطأ SLO قاربت نفادًا وميزة خطرة جاهزة. قرار سياسة؟",
        questionEn:
          "SLO error budget near exhausted, risky feature ready. Policy decision?",
        optionsAr: [
          "إصدار رغمًا بلا مراجعة",
          "رفع SLO هدفًا فجأة",
          "تجميد خطر وتركيز موثوقية حتى تسترد ميزانية",
          "حذف مقاييس",
        ],
        optionsEn: [
          "Release anyway unreviewed",
          "Suddenly raise SLO target",
          "Freeze risk, focus reliability until budget recovers",
          "Delete metrics",
        ],
        answer: 2,
        explanationAr: "ميزانية خطأ تحكم إصدارًا لا تزين لوحة.",
        explanationEn:
          "Error budget governs releases, not dashboard decoration.",
      },
      {
        questionAr: "سجل يحوي بطاقة وكلمة سر لتشخيص. الحكم؟",
        questionEn: "Log containing card and password for diagnosis. Verdict?",
        optionsAr: [
          "تشخيص أفضل",
          "مقبول داخليًا",
          "احتفاظ أطول يحمي",
          "تسريب واسع؛ سياق مصنف بمعرفات ونتائج فقط",
        ],
        optionsEn: [
          "Better diagnosis",
          "Acceptable internally",
          "Longer retention protects",
          "Wide leak; classified context with IDs and outcomes only",
        ],
        answer: 3,
        explanationAr: "سياق مفيد لا يتطلب سرًا أو هوية زائدة.",
        explanationEn: "Useful context requires no secret or excess identity.",
      },
    ],
  },
  {
    slug: "security-kms-secret-manager",
    titleAr:
      "أمن سحابي متقدم: KMS وتشفير وSecret Manager وسياسات منظمة وVPC-SC ومراجعة وصول",
    titleEn:
      "Advanced cloud security: KMS encryption, Secret Manager, organization policies, VPC-SC, and access review",
    summaryAr:
      "تحصّن منصة متجر سند: تشفير KMS بمفاتيح مدارة وتدوير، أسرار Secret Manager بإصدارات وصلاحية ضيقة، سياسات منظمة تمنع كشفًا، محيط VPC-SC لبيانات حساسة، وتدقيق وصول دوري.",
    summaryEn:
      "You harden the Sanad Store platform: KMS encryption with managed keys and rotation, Secret Manager secrets with versions and narrow permission, organization policies preventing exposure, VPC-SC perimeter for sensitive data, and periodic access audit.",
    duration: "95 دقيقة",
    source: "https://cloud.google.com/kms/docs",
    prerequisitesAr: [
      "الدرس السابق: المراقبة (Observability): سجلات ومقاييس وتتبع وتنبيهات وSLO بلا إزعاج مُنهك.",
      "IAM وVPC وقاعدة ودلو وCloud Run.",
    ],
    prerequisitesEn: [
      "Previous lesson: Observability: logging, metrics, tracing, alerting, and SLOs without fatiguing noise.",
      "IAM, VPC, database, bucket, Cloud Run.",
    ],
    objectivesAr: [
      "تشفير مغلف KMS وتدوير مفتاح وفصل واجبات.",
      "أسرار Secret Manager بإصدار وصلاحية سر واحد.",
      "سياسات منظمة تمنع عامًا ومفاتيح طويلة.",
      "محيط VPC-SC حول بيانات حساسة.",
      "تدقيق وصول وصلاحيات ومفاتيح دوري موثق.",
    ],
    objectivesEn: [
      "KMS envelope encryption, key rotation, separation of duties.",
      "Secret Manager secrets with versions and per-secret permission.",
      "Organization policies preventing public access and long-lived keys.",
      "VPC-SC perimeter around sensitive data.",
      "Documented periodic access, permission, key audit.",
    ],
    explanationAr: [
      "تشفير مغلف (Envelope Encryption): مفتاح بيانات يشفر محتوى ومفتاح KMS رئيسي يشفر مفتاح بيانات، فتدوير رئيسي لا يعيد تشفير كل بيانات. مفاتيح بمنطقة وصلاحية استخدام منفصلة عن إدارة، وتدوير مجدول وإلغاء عند اشتباه.",
      "Secret Manager يخزن أسرارًا بإصدارات وصلاحية لكل سر وتدقيق وصول وتدوير؛ تطبيق يقرأ سر قاعدته فقط وقت تشغيل. سر بمتغير عادي أو صورة أو مستودع تسريب بنيوي مهما بدا مخفيًا.",
      "سياسات منظمة (Organization Policies) حواجز وقائية: منع دلاء عامة، منع مفاتيح حساب خدمة طويلة، تقييد مناطق، اشتراط وصول خاص. سياسة تمنع خطأ قبل وقوعه خير تدقيق يكشفه بعد تسريب.",
      "VPC Service Controls محيط حول خدمات وبيانات حساسة يمنع تسريبًا لمشروع خارجي حتى بصلاحية مسروقة جزئيًا، بتصميم دقيق حتى لا يكسر عملًا شرعيًا. طبقة دفاع لبيانات عالية حساسية لا كل مشروع بسيط.",
    ],
    explanationEn: [
      "Envelope encryption: a data key encrypts content, a KMS master key encrypts the data key, so master rotation doesn't re-encrypt all data. Keys by region, use permission separate from administration, scheduled rotation, revocation on suspicion.",
      "Secret Manager stores secrets with versions, per-secret permission, access audit, rotation; an app reads only its database secret at runtime. A secret in plain variable, image, or repository is structural leakage however hidden it looks.",
      "Organization policies are preventive guardrails: block public buckets, block long-lived service-account keys, restrict regions, require private access. A policy preventing error before occurrence beats audit discovering it after leakage.",
      "VPC Service Controls form a perimeter around sensitive services and data preventing exfiltration to outside projects even with partially stolen permission, carefully designed not to break legitimate work. A defense layer for highly sensitive data, not every simple project.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — سر واحد لحساب واحد",
          en: "Start here: an easy example first—one secret, one account",
        },
        paragraphs: {
          ar: [
            "أنشئ سر قاعدة وامنح حساب تطبيق قراءته فقط. أقل امتياز سر عمليًا قبل نظريات تشفير.",
            "لاحظ: لا قيمة سر في أمر تاريخي إن أدخلتها من ملف أو توليد آمن.",
          ],
          en: [
            "Create a database secret and grant the app account read on it only. Least-privilege secret in practice before encryption theory.",
            "Notice: no secret value in shell history if entered from file or secure generation.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "gcloud secrets create sanad-db-password --replication-policy=automatic\ngcloud secrets add-iam-policy-binding sanad-db-password \\\n  --member='serviceAccount:sanad-store-app@sanad-store-demo.iam.gserviceaccount.com' \\\n  --role='roles/secretmanager.secretAccessor'",
          explanation: {
            ar: "(1) إنشاء سر بلا قيمة في أمر معروض؛ إصدار يضاف بقناة آمنة. (2-4) منح قراءة سر واحد لحساب تطبيق واحد فقط. لا مشروع كامل ولا أسرار أخرى.",
            en: "(1) Create secret with no value in shown command; version added via secure channel. (2-4) Grant read on one secret to one app account only. Not whole project, no other secrets.",
          },
          expectedOutput:
            "secret sanad-db-password created; accessor granted to app account only",
        },
        table: {
          title: {
            ar: "قرار: حماية بحسب حساسية",
            en: "Decision: protection by sensitivity",
          },
          headers: {
            ar: ["الحاجة", "الاختيار", "لماذا"],
            en: ["Need", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "سر قاعدة تطبيق",
                "Secret Manager سر واحد لحساب واحد",
                "أقل امتياز وتدوير وتدقيق",
              ],
              cellsEn: [
                "App database secret",
                "Secret Manager, one secret one account",
                "Least privilege, rotation, audit",
              ],
            },
            {
              cellsAr: [
                "بيانات حساسة مشفرة",
                "KMS مغلف وتدوير وفصل واجبات",
                "مفتاح رئيسي محمي مدار",
              ],
              cellsEn: [
                "Sensitive encrypted data",
                "KMS envelope, rotation, separated duties",
                "Protected managed master key",
              ],
            },
            {
              cellsAr: [
                "منع دلو عام مستقبلًا",
                "سياسة منظمة وقائية",
                "خطأ يمنع قبل تسريب",
              ],
              cellsEn: [
                "Prevent future public bucket",
                "Preventive organization policy",
                "Error blocked before leakage",
              ],
            },
            {
              cellsAr: [
                "بيانات عالية حساسية تسريب خارجي",
                "محيط VPC-SC مصمم بعناية",
                "حاجز مشروع خارجي إضافي",
              ],
              cellsEn: [
                "Highly sensitive data, external exfiltration",
                "Carefully designed VPC-SC perimeter",
                "Extra outside-project barrier",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "مفتاح KMS وتدوير وفصل واجبات",
          en: "KMS key, rotation, separation of duties",
        },
        paragraphs: {
          ar: [
            "حلقة مفاتيح ومفتاح تشفير بتدوير سنوي أو أقصر بسياسة، وصلاحية استخدام لتطبيق وإدارة لأمن منفصلين. من يدير مفتاحًا لا يقرأ بيانات به وحده.",
            "إلغاء أو تعطيل مفتاح عند اشتباه خطة استجابة مجربة بأثر بيانات مشفرة به.",
          ],
          en: [
            "Key ring and encryption key with yearly or shorter policy rotation; use permission for app, administration for security, separate. Who manages a key doesn't alone read data with it.",
            "Key revocation or disablement on suspicion is a drilled response plan with encrypted-data impact understood.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "gcloud kms keyrings create sanad-keys --location=europe-west1\ngcloud kms keys create sanad-data-key --location=europe-west1 \\\n  --keyring=sanad-keys --purpose=encryption --rotation-period=90d",
          explanation: {
            ar: "(1) حلقة مفاتيح بمنطقة بيانات. (2-3) مفتاح تشفير بتدوير تسعين يومًا سياسة معلنة. استخدام وإدارة صلاحيتان منفصلتان لاحقًا بأقل امتياز.",
            en: "(1) Key ring in data region. (2-3) Encryption key with ninety-day rotation declared policy. Use and administration as separate permissions later, least-privilege.",
          },
          expectedOutput: "KMS key sanad-data-key created with 90-day rotation",
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: وقاية بسياسة وتدقيق بإزالة",
            en: "Security: prevention by policy, audit by removal",
          },
          body: {
            ar: "سياسة تمنع كشفًا قبل وقوعه وتدقيق دوري يزيل زائدًا موثقًا؛ أحدهما وحده يترك بابًا إما مستقبليًا أو قائمًا.",
            en: "Policy prevents exposure before occurrence; periodic audit removes documented excess. Either alone leaves a future or existing door.",
          },
        },
      },
      {
        title: {
          ar: "سياسات منظمة وتدقيق وصول",
          en: "Organization policies and access audit",
        },
        paragraphs: {
          ar: [
            "سياسات تمنع عامًا ومفاتيح طويلة ومناطق غير معتمدة على مجلد إنتاج، وتدقيق دوري Owner ومفاتيح وأسرار بمالك وإزالة موثقة.",
            "استثناء سياسة بموافقة ومدة وانتهاء، لا ثقب دائم منسي.",
          ],
          en: [
            "Policies blocking public access, long-lived keys, unapproved regions on production folder; periodic audit of Owners, keys, secrets with owner and documented removal.",
            "Policy exception with approval, duration, expiry—not a permanent forgotten hole.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "gcloud resource-manager org-policies list --project=sanad-store-demo\ngcloud projects get-iam-policy sanad-store-demo",
          explanation: {
            ar: "(1) سياسات منظمة سارية على مشروع لمراجعة حواجز وقائية. (2) سياسة IAM مشروع لتدقيق أدوار واسعة. وقاية وتدقيق معًا لا أحدهما وحده.",
            en: "(1) Organization policies effective on project reviewing preventive guardrails. (2) Project IAM policy auditing broad roles. Prevention and audit together, neither alone.",
          },
          expectedOutput: "org policies and IAM bindings listed for review",
        },
      },
      {
        title: {
          ar: "أسرار مدارة بمفاتيح تدور ووصول يراجع",
          en: "Managed secrets with rotating keys and reviewed access",
        },
        paragraphs: {
          ar: [
            "أمن سحابي متقدم أسرار في Secret Manager بإصدارات وصلاحية وصول لكل خدمة وتدوير مجدول، لا متغيرات مكشوفة أو ملفات مستودع. تشفير KMS بمفاتيح مدارة وسياسة تدوير وصلاحية استخدام منفصلة عن إدارة مفاتيح. في الكود إنشاء سر ومنح خدمة وصولًا ضيقًا؛ تسريب سر يعني تدويرًا وإلغاء إصدار قديم وفحص سجل وصول. وسياسات منظمة تمنع خدمات ومناطق ومفاتيح خارجية غير معتمدة.",
            "ومحيط خدمة VPC-SC يعزل بيانات حساسة من تسريب لخارج مشاريع معتمدة، بتعقيد يبرره تنظيم صارم. ومراجعة وصول دورية بحسابات خاملة وأدوار واسعة ومفاتيح قديمة. وفحص وضع أمني واكتشاف بيانات حساسة في تخزين. أمن طبقات هوية وشبكة وتشفير وتدقيق، لا منتج واحد سحري. كل ضابط بمالك ومراجعة ودليل عمل عند حادثة.",
          ],
          en: [
            "Advanced cloud security keeps secrets in Secret Manager with versions, access permission per service, and scheduled rotation, not exposed variables or repository files. KMS encryption with managed keys, rotation policy, and key-use permission separate from key management. In the code, creating a secret and granting a service narrow access; a leaked secret means rotation, disabling the old version, and checking the access log. Organization policies prevent unapproved services, regions, and external keys.",
            "A VPC-SC service perimeter isolates sensitive data from exfiltration outside approved projects, with complexity justified by strict regulation. Periodic access review for dormant accounts, broad roles, and old keys. Security posture scanning and sensitive-data discovery in storage. Security is identity, network, encryption, and audit layers, not one magic product. Every control with an owner, review, and incident runbook.",
          ],
        },
        code: {
          language: "bash",
          snippet: "printf 'db-password-value' | gcloud secrets create db-password --data-file=-\ngcloud secrets add-iam-policy-binding db-password \\\n  --member='serviceAccount:store-api@my-store-prod.iam.gserviceaccount.com' \\\n  --role='roles/secretmanager.secretAccessor'\n# only this service can read this secret; rotate by adding a new version",
          explanation: {
            ar: "إنشاء سر ومنح حساب خدمة واحد دور وصول ضيق يجعل تدويرًا وإلغاء إصدار ممكنين بلا كشف عام.",
            en: "Creating a secret and granting one service account a narrow accessor role makes rotation and version disabling possible without public exposure.",
          },
          expectedOutput: "secret db-password created; accessor granted to store-api only",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: سر بمتغير عادي أو صورة",
          en: "Mistake: secret in plain variable or image",
        },
        body: {
          ar: "يقرأ بوصف أو سحب صورة؛ Secret Manager حقنًا وصلاحية سر واحد.",
          en: "Read via description or image pull; Secret Manager injection, per-secret permission.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مفتاح KMS بلا تدوير وفصل واجبات",
          en: "Mistake: KMS key without rotation or separated duties",
        },
        body: {
          ar: "اختراق أو موظف واحد يفتح بيانات؛ تدوير واستخدام وإدارة منفصلان.",
          en: "Compromise or one employee opens data; rotation and separate use/administration.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: اعتماد تدقيق بعد تسريب فقط",
          en: "Mistake: relying only on post-leak audit",
        },
        body: {
          ar: "عام يكشف قبل مراجعة؛ سياسات منظمة وقائية تمنع خطأ أصلًا.",
          en: "Public exposure leaks before review; preventive org policies block error originally.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: سر ومفتاح ضيقان",
          en: "Exercise: narrow secret and key",
        },
        prompt: {
          ar: "أنشئ سرًا ومفتاح KMS بتدوير وامنح تطبيقًا قراءة سر واستخدام مفتاح فقط واختبر ممنوعًا.",
          en: "Create a secret and rotating KMS key; grant app only secret read and key use; test a denied action.",
        },
        requirements: {
          ar: ["لا قيمة سر بأمر أو شيفرة.", "ممنوع مثبت بفشل صلاحية."],
          en: [
            "No secret value in command or code.",
            "Denied proven by permission failure.",
          ],
        },
        hint: {
          ar: "صلاحية سر واحد ومفتاح واحد لا مشروع.",
          en: "One-secret and one-key permission, not project.",
        },
        solution: {
          language: "bash",
          code: "gcloud secrets describe sanad-db-password\ngcloud kms keys describe sanad-data-key --location=europe-west1 --keyring=sanad-keys",
          explanation: {
            ar: "وصف سر ومفتاح بتدوير وصلاحيات أساس تدقيق أمن.",
            en: "Secret and key description with rotation and permissions grounds security audit.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: سياسة وقائية وتدقيق",
          en: "Exercise: preventive policy and audit",
        },
        prompt: {
          ar: "وثق سياسات منع عام ومفاتيح طويلة ومناطق لمجلد إنتاج وراجع Owner ومفاتيح وأزل زائدًا.",
          en: "Document public-access, long-key, region policies for production folder; review Owners and keys, remove excess.",
        },
        requirements: {
          ar: ["استثناء بمدة وانتهاء إن وجد.", "إزالة زائد موثقة قبل وبعد."],
          en: [
            "Exception with duration and expiry if any.",
            "Documented excess removal before/after.",
          ],
        },
        hint: {
          ar: "ابدأ بمن يملك Owner ومفتاحًا طويلًا أين.",
          en: "Start with who holds Owner and long keys where.",
        },
        solution: {
          language: "bash",
          code: "gcloud projects get-iam-policy sanad-store-demo --format='table(bindings.role,bindings.members)'",
          explanation: {
            ar: "وقاية مستقبلية وتدقيق قائم معًا تحصين كامل.",
            en: "Future prevention plus existing audit: complete hardening.",
          },
        },
      },
    ],
    takeawaysAr: [
      "KMS مغلف وتدوير وفصل استخدام عن إدارة.",
      "سر واحد لحساب واحد بSecret Manager وتدقيق.",
      "سياسات منظمة تمنع كشفًا قبل وقوعه.",
      "VPC-SC محيط بيانات عالية حساسية مصمم بعناية.",
      "تدقيق دوري ينتهي بإزالة موثقة لا قائمة.",
    ],
    takeawaysEn: [
      "KMS envelope, rotation, use separated from administration.",
      "One secret to one account via Secret Manager with audit.",
      "Organization policies prevent exposure before occurrence.",
      "VPC-SC perimeter for highly sensitive data, carefully designed.",
      "Periodic audit ending in documented removal, not a list.",
    ],
    glossary: [
      {
        term: "KMS",
        termAr: "إدارة مفاتيح",
        definition: {
          ar: "مفاتيح تشفير مدارة وتدوير وصلاحيات منفصلة.",
          en: "Managed encryption keys, rotation, separated permissions.",
        },
      },
      {
        term: "Envelope encryption",
        termAr: "تشفير مغلف",
        definition: {
          ar: "مفتاح بيانات يشفر محتوى ورئيسي يشفره.",
          en: "Data key encrypts content; master encrypts data key.",
        },
      },
      {
        term: "Secret Manager",
        termAr: "مدير أسرار",
        definition: {
          ar: "أسرار بإصدارات وصلاحية لكل سر وتدقيق.",
          en: "Secrets with versions, per-secret permission, audit.",
        },
      },
      {
        term: "Organization policy",
        termAr: "سياسة منظمة",
        definition: {
          ar: "حاجز وقائي يمنع إعدادًا خطرًا مستقبلًا.",
          en: "Preventive guardrail blocking dangerous future configuration.",
        },
      },
      {
        term: "VPC-SC",
        termAr: "محيط خدمة VPC",
        definition: {
          ar: "حاجز تسريب بيانات حساسة لمشروع خارجي.",
          en: "Barrier against sensitive-data exfiltration to outside projects.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — Google Cloud demo: secret + KMS\ngcloud secrets create sanad-db-password --replication-policy=automatic\ngcloud kms keys create sanad-data-key --location=europe-west1 --keyring=sanad-keys --purpose=encryption --rotation-period=90d",
    quiz: [
      {
        questionAr: "سر قاعدة بمتغير بيئة عادي يظهر بوصف خدمة. الإصلاح؟",
        questionEn:
          "Database secret in plain env var visible in service description. Fix?",
        optionsAr: [
          "Secret Manager حقنًا وصلاحية سر واحد وتدوير مسرب",
          "إخفاء وصف فقط",
          "متغير أطول",
          "صورة خاصة فقط",
        ],
        optionsEn: [
          "Secret Manager injection, per-secret permission, rotate leaked",
          "Only hide description",
          "Longer variable",
          "Only private image",
        ],
        answer: 0,
        explanationAr: "سر مكشوف بتهيئة مسرب بنيويًا يحتاج تدويرًا.",
        explanationEn:
          "Config-exposed secret is structurally leaked, needs rotation.",
      },
      {
        questionAr: "دلو عام أنشئ بالخطأ وسرب قبل تدقيق شهري. وقاية بنيوية؟",
        questionEn:
          "Public bucket created by mistake, leaked before monthly audit. Structural prevention?",
        optionsAr: [
          "تدقيق أسرع فقط",
          "سياسة منظمة تمنع وصولًا عامًا قبل إنشاء",
          "دلو أكبر",
          "تنبيه بعد تسريب",
        ],
        optionsEn: [
          "Only faster audit",
          "Organization policy preventing public access before creation",
          "Bigger bucket",
          "Alert after leakage",
        ],
        answer: 1,
        explanationAr: "وقاية تمنع خطأ وتدقيق يكشف قائمًا؛ كلاهما لازم.",
        explanationEn:
          "Prevention blocks error, audit reveals existing; both required.",
      },
      {
        questionAr: "موظف يدير مفتاح KMS ويقرأ بيانات مشفرة وحده. خلل؟",
        questionEn:
          "Employee administers KMS key and alone reads encrypted data. Flaw?",
        optionsAr: [
          "تدوير سريع",
          "منطقة مفتاح",
          "لا فصل واجبات استخدام وإدارة بأقل امتياز",
          "حلقة مفاتيح",
        ],
        optionsEn: [
          "Fast rotation",
          "Key region",
          "No separation of use and administration duties least-privilege",
          "Key ring",
        ],
        answer: 2,
        explanationAr: "فصل واجبات يمنع فردًا واحدًا يملك باب وبيانات.",
        explanationEn:
          "Separated duties prevent one person owning door and data.",
      },
      {
        questionAr:
          "بيانات عالية حساسية وصلاحية مسروقة تنسخ لمشروع خارجي. طبقة إضافية؟",
        questionEn:
          "Highly sensitive data, stolen permission copies to outside project. Extra layer?",
        optionsAr: [
          "دلو عام أسرع",
          "مفتاح أطول فقط",
          "تنبيه ميزانية",
          "محيط VPC-SC مصمم بعناية حول خدمات حساسة",
        ],
        optionsEn: [
          "Faster public bucket",
          "Only longer key",
          "Budget alert",
          "Carefully designed VPC-SC perimeter around sensitive services",
        ],
        answer: 3,
        explanationAr: "محيط يحد تسريبًا حتى مع صلاحية جزئية مسروقة.",
        explanationEn:
          "Perimeter limits exfiltration even with partially stolen permission.",
      },
    ],
  },
  {
    slug: "cicd-cloud-build-artifact-registry",
    titleAr:
      "نشر مستمر (CI/CD): Cloud Build وArtifact Registry واختبار وبوابة وتراجع آمن",
    titleEn:
      "CI/CD: Cloud Build, Artifact Registry, testing, gates, and safe rollback",
    summaryAr:
      "تبني خط نشر متجر سند: بناء واختبار عند دمج، صورة بوسم إصدار في Artifact Registry وفحص ثغرات، نشر Cloud Run تدريجي بموافقة إنتاج وتراجع، بلا نشر يدوي من لابتوب.",
    summaryEn:
      "You build the Sanad Store delivery pipeline: build and test on merge, version-tagged image in Artifact Registry with vulnerability scanning, gradual Cloud Run deployment with production approval and rollback—no manual laptop deploys.",
    duration: "90 دقيقة",
    source: "https://cloud.google.com/build/docs",
    prerequisitesAr: [
      "الدرس السابق: أمن سحابي متقدم: KMS وتشفير وSecret Manager وسياسات منظمة وVPC-SC ومراجعة وصول.",
      "Cloud Run وحاويات وGit واختبارات.",
    ],
    prerequisitesEn: [
      "Previous lesson: Advanced cloud security: KMS encryption, Secret Manager, organization policies, VPC-SC, and access review.",
      "Cloud Run, containers, Git, tests.",
    ],
    objectivesAr: [
      "مشغل بناء عند دمج باختبارات بوابة.",
      "صورة بإصدار ثابت في Artifact Registry وفحص ثغرات.",
      "نشر تدريجي Cloud Run بموافقة إنتاج.",
      "هوية بناء بأقل امتياز وأسرار مدارة.",
      "تراجع لمراجعة سابقة وصورة معروفة.",
    ],
    objectivesEn: [
      "Build trigger on merge with test gates.",
      "Immutable versioned image in Artifact Registry with vulnerability scan.",
      "Gradual Cloud Run deployment with production approval.",
      "Least-privilege build identity and managed secrets.",
      "Rollback to prior revision and known image.",
    ],
    explanationAr: [
      "CI تكامل مستمر: كل دمج يبني ويختبر آليًا فيفشل كاسر قبل إنتاج. CD نشر مستمر: ناجح ينشر تدريجيًا ببوابات وموافقات. خط بلا اختبار أتمتة كسر أسرع لا جودة.",
      "Artifact Registry مستودع صور وحزم خاص بصلاحيات وفحص ثغرات ووسوم إصدار ثابتة كgit SHA لا latest متغير غامض. صورة منشورة تعرف مصدرها واختبارها وثغراتها وتتراجع بدقة.",
      "هوية بناء حساب خدمة ضيق يبني ويدفع صورة وينشر خدمة محددة فقط، وأسرار بمدير أسرار لا ملف بناء. نشر إنتاج بموافقة بشرية أو بوابة مقاييس بحسب خطر، وحركة تدريجية وتراجع مراجعة.",
      "نشر من لابتوب مطور بيئة غير قابلة تكرار وصلاحية واسعة وبلا سجل اختبار. خط سحابي موثق ببناء ومشغل وسجل يجعل نشرًا حدثًا قابل تدقيق وإعادة.",
    ],
    explanationEn: [
      "CI is continuous integration: every merge builds and tests automatically, failing breakage before production. CD is continuous delivery: success deploys gradually with gates and approvals. A pipeline without tests automates breakage faster, not quality.",
      "Artifact Registry is a private image/package repository with permissions, vulnerability scanning, immutable version tags like git SHA—not ambiguous mutable latest. A deployed image knows its source, tests, vulnerabilities, and rolls back precisely.",
      "Build identity is a narrow service account building, pushing image, deploying only a specific service; secrets via secret manager, not build file. Production deployment with human approval or metrics gate by risk, gradual traffic, revision rollback.",
      "Deploying from a developer laptop is irreproducible environment, broad permission, no test record. A documented cloud pipeline with build, trigger, and log makes deployment an auditable, repeatable event.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — بناء واختبار صورة",
          en: "Start here: an easy example first—build and test an image",
        },
        paragraphs: {
          ar: [
            "ملف بناء يختبر ثم يبني صورة بوسم إصدار. فشل اختبار يوقف صورة قبل سجل ونشر.",
            "غيّر اختبارًا ليفشل ولاحظ خطًا أحمر بلا نشر؛ بوابة تعمل.",
          ],
          en: [
            "Build file tests then builds a version-tagged image. Test failure stops the image before registry and deployment.",
            "Break a test and watch a red pipeline with no deployment; the gate works.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            "steps:\n- name: 'python:3.12'\n  entrypoint: 'bash'\n  args: ['-c', 'pip install -r requirements.txt && pytest -q']\n- name: 'gcr.io/cloud-builders/docker'\n  args: ['build', '-t', 'europe-west1-docker.pkg.dev/$PROJECT_ID/sanad/web:$SHORT_SHA', '.']\nimages:\n- 'europe-west1-docker.pkg.dev/$PROJECT_ID/sanad/web:$SHORT_SHA'",
          explanation: {
            ar: "(1-4) خطوة اختبار Python قبل بناء؛ فشلها يوقف خطًا. (5-6) بناء صورة بوسم SHA قصير ثابت المصدر. (7-8) دفع صورة Artifact Registry إقليمي. لا latest غامض ولا نشر قبل اختبار.",
            en: "(1-4) Python test step before build; failure stops pipeline. (5-6) Build image tagged with short SHA, immutable source. (7-8) Push to regional Artifact Registry. No ambiguous latest, no deploy before tests.",
          },
          expectedOutput:
            "build succeeded: tests passed, image pushed with SHA tag",
        },
        table: {
          title: {
            ar: "قرار: بوابة نشر بحسب خطر",
            en: "Decision: deployment gate by risk",
          },
          headers: {
            ar: ["الحاجة", "الاختيار", "لماذا"],
            en: ["Need", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "إصلاح صغير مختبر آليًا",
                "نشر تدريجي آلي ومراقبة",
                "سرعة بأمان مقاس",
              ],
              cellsEn: [
                "Small automatically tested fix",
                "Automated gradual deploy and monitoring",
                "Speed with measured safety",
              ],
            },
            {
              cellsAr: [
                "تغيير دفع أو مخطط قاعدة",
                "موافقة إنتاج وحركة بطيئة وتراجع مجرب",
                "انفجار محدود ومساءلة",
              ],
              cellsEn: [
                "Payment or schema change",
                "Production approval, slow traffic, tested rollback",
                "Limited blast and accountability",
              ],
            },
            {
              cellsAr: [
                "ثغرة صورة خطرة معروفة",
                "منع نشر أو استثناء منتهٍ موثق",
                "خطر معروف لا يمر صامتًا",
              ],
              cellsEn: [
                "Known critical image vulnerability",
                "Block deploy or documented expiring exception",
                "Known danger never passes silently",
              ],
            },
            {
              cellsAr: [
                "اختبار فاشل بدمج",
                "لا صورة ولا نشر",
                "بوابة CI حقيقية",
              ],
              cellsEn: [
                "Failing test on merge",
                "No image, no deployment",
                "Real CI gate",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "مشغل دمج وفحص ثغرات",
          en: "Merge trigger and vulnerability scanning",
        },
        paragraphs: {
          ar: [
            "مشغل على فرع رئيسي أو طلب دمج بحسب بوابة، وفحص ثغرات صورة بعتبة خطورة تمنع نشرًا معروف خطر بلا استثناء موثق منتهٍ.",
            "ثغرة بلا إصلاح متاح قرار خطر موثق بتعويض ومدة لا تجاهل أحمر.",
          ],
          en: [
            "Trigger on main branch or merge request by gate; image vulnerability scan with severity threshold blocking known-dangerous deployment without documented expiring exception.",
            "A vulnerability with no available fix is a documented risk decision with compensation and duration, not ignored red.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "gcloud builds triggers create github --name=sanad-web-main \\\n  --repo-owner=YOUR_ORG --repo-name=sanad-store \\\n  --branch-pattern='^main$' --build-config=cloudbuild.yaml",
          explanation: {
            ar: "(1-3) مشغل بناء GitHub على فرع رئيسي بملف بناء مستودع؛ استبدل منظمة ومستودعًا بقيمك. دمج ناجح اختبار يبني صورة موثقة آليًا بلا لابتوب.",
            en: "(1-3) GitHub build trigger on main branch with repo build config; replace org and repo with yours. Successful tested merge builds a documented image automatically, no laptop.",
          },
          expectedOutput: "trigger sanad-web-main created for main branch",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: latest وسم غامض يهدم تراجعًا",
            en: "Warning: latest tag ambiguity destroys rollback",
          },
          body: {
            ar: "صورة latest تتغير بلا مصدر معروف؛ وسم SHA ثابت يربط نشرًا بدمج واختبار وثغرات وتراجع دقيق.",
            en: "A latest image changes without known source; immutable SHA tag links deployment to merge, tests, vulnerabilities, precise rollback.",
          },
        },
      },
      {
        title: {
          ar: "نشر تدريجي وموافقة وتراجع",
          en: "Gradual deployment, approval, rollback",
        },
        paragraphs: {
          ar: [
            "خط نشر يوجه حركة تدريجية ويراقب أخطاء وزمنًا ويتراجع مراجعة عند خرق، وموافقة إنتاج بشرية لتغيير خطر. سرعة بأمان مقاس.",
            "سجل بناء ونشر يربط صورة ودمجًا ومراجعة وموافقًا لتدقيق حادث.",
          ],
          en: [
            "Deploy pipeline routes gradual traffic, monitors errors and latency, rolls back revision on breach; human production approval for risky change. Speed with measured safety.",
            "Build and deploy log links image, merge, revision, approver for incident audit.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "gcloud run deploy sanad-store-web --region=europe-west1 \\\n  --image=europe-west1-docker.pkg.dev/PROJECT/sanad/web:SHORT_SHA \\\n  --no-traffic --tag=candidate\ngcloud run services update-traffic sanad-store-web --region=europe-west1 --to-tags=candidate=10",
          explanation: {
            ar: "(1-3) نشر صورة إصدار ثابت مراجعة مرشحة بلا حركة. (4) عشرة بالمئة حركة اختبار حقيقي مراقب قبل كامل أو تراجع. صورة ومراجعة وحركة موثقة.",
            en: "(1-3) Deploy immutable version image as candidate revision, no traffic. (4) Ten percent monitored real test traffic before full or rollback. Image, revision, traffic documented.",
          },
          expectedOutput:
            "candidate revision at 10% traffic, monitoring errors and latency",
        },
      },
      {
        title: {
          ar: "خط بناء يختبر ويفحص ويدفع صورة موسومة",
          en: "Build pipeline testing, scanning, and pushing a tagged image",
        },
        paragraphs: {
          ar: [
            "نشر مستمر Cloud Build خطوات بناء واختبار وفحص ودفع صورة لمستودع Artifact Registry بوسم إصدار، ثم نشر ببوابة موافقة إنتاج وتراجع مراجعة سابقة. في الكود ملف خط مختصر؛ فشل اختبار يوقف دفع صورة فاسدة. وحساب خدمة بناء بصلاحيات دنيا وأسرار قصيرة، وذاكرة بناء تسرع بلا تسريب. ومصدر بناء وتوقيع صورة يثبتان ما نشر ومن أي كود.",
            "وبيئة تجريبية تنشر آليًا واختبار دخان رحلة مستخدم، وإنتاج تدريجي بحركة ومراقبة أخطاء. وفرع محمي ومراجعة كود وفحص اعتماديات في خط. وتراجع مجرب بزمن لا نظرية. CI/CD ناضج يجعل نشرًا صغيرًا متكررًا آمنًا، فيقل خطر دفعات ضخمة نادرة. أتمتة بلا اختبارات جيدة تسرع نشر أخطاء فقط.",
          ],
          en: [
            "Continuous deployment with Cloud Build steps building, testing, scanning, and pushing an image to Artifact Registry with a version tag, then deploying with a production approval gate and previous-revision rollback. The code shows a shortened pipeline file; a test failure stops pushing a corrupt image. A build service account with minimal permissions and short secrets, and build cache speeding without leakage. Build provenance and image signing prove what deployed and from which code.",
            "A staging environment deploys automatically with a user-journey smoke test, and production gradually with traffic and error monitoring. A protected branch, code review, and dependency scanning in the pipeline. Tested rollback with measured time, not theory. Mature CI/CD makes small frequent deployment safe, reducing the danger of rare huge batches. Automation without good tests only speeds deploying errors.",
          ],
        },
        code: {
          language: "yaml",
          snippet: "steps:\n  - name: 'gcr.io/cloud-builders/docker'\n    args: ['build', '-t', 'europe-west1-docker.pkg.dev/$PROJECT_ID/apps/store:$SHORT_SHA', '.']\n  - name: 'python:3.12-slim'\n    entrypoint: 'bash'\n    args: ['-c', 'pip install -r requirements.txt && pytest -q']\n  - name: 'gcr.io/cloud-builders/docker'\n    args: ['push', 'europe-west1-docker.pkg.dev/$PROJECT_ID/apps/store:$SHORT_SHA']\n# deploy only after tests pass; tag ties image to commit",
          explanation: {
            ar: "خط بناء واختبار ودفع بوسم بصمة كود يمنع صورة فاشلة اختبار من مستودع ونشر.",
            en: "A build, test, and push pipeline tagged by code hash prevents a test-failing image from registry and deployment.",
          },
          expectedOutput: "image pushed only after tests pass",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: نشر لابتوب يدوي إنتاجًا",
          en: "Mistake: manual laptop production deploy",
        },
        body: {
          ar: "بيئة وصلاحية وسجل غير قابلين تكرار؛ خط سحابي موثق بمشغل واختبار.",
          en: "Irreproducible environment, permission, record; documented cloud pipeline with trigger and tests.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: خط بلا اختبار بوابة",
          en: "Mistake: pipeline without test gate",
        },
        body: {
          ar: "أتمتة كسر أسرع؛ اختبار يفشل يوقف صورة ونشرًا.",
          en: "Automated faster breakage; failing test stops image and deployment.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: هوية بناء Owner وأسرار بملف",
          en: "Mistake: Owner build identity and secrets in file",
        },
        body: {
          ar: "اختراق خط يملك مشروعًا؛ حساب ضيق وأسرار مدارة وتدقيق بناء.",
          en: "Pipeline compromise owns project; narrow account, managed secrets, build audit.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: خط بناء واختبار",
          en: "Exercise: build and test pipeline",
        },
        prompt: {
          ar: "اكتب cloudbuild يختبر ويبني صورة SHA ويدفع Artifact Registry واختبر فشل اختبار يوقف نشرًا.",
          en: "Write cloudbuild testing, building SHA image, pushing Artifact Registry; test a failing test stops deployment.",
        },
        requirements: {
          ar: ["لا latest ولا سر بملف.", "فشل اختبار أحمر مثبت."],
          en: ["No latest, no secret in file.", "Proven red failing test."],
        },
        hint: {
          ar: "اختبار قبل بناء صورة دائمًا.",
          en: "Test before image build always.",
        },
        solution: {
          language: "bash",
          code: "gcloud builds submit --config=cloudbuild.yaml",
          explanation: {
            ar: "بناء موثق باختبار وصورة إصدار قابل تدقيق وتراجع.",
            en: "Documented build with tests and versioned image, auditable and rollbackable.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: نشر تدريجي وتراجع",
          en: "Exercise: gradual deploy and rollback",
        },
        prompt: {
          ar: "انشر مرشحًا بلا حركة ثم 10% وراقب وتراجع لسابق ووثق صورة ومراجعة وموافقًا.",
          en: "Deploy candidate no-traffic, then 10%, monitor, roll back to prior; document image, revision, approver.",
        },
        requirements: {
          ar: ["حركة تدريجية مراقبة أخطاء وزمن.", "تراجع بأمر واحد مثبت."],
          en: [
            "Gradual traffic monitoring errors and latency.",
            "Rollback proven in one command.",
          ],
        },
        hint: {
          ar: "وسم مستقرة قبل مرشح.",
          en: "Tag stable before candidate.",
        },
        solution: {
          language: "bash",
          code: "gcloud run services update-traffic sanad-store-web --region=europe-west1 --to-revisions=STABLE_REVISION=100",
          explanation: {
            ar: "تراجع فوري لمعروف آمن قلب نشر موثوق.",
            en: "Instant rollback to known-safe is reliable deployment's heart.",
          },
        },
      },
    ],
    takeawaysAr: [
      "CI اختبار بوابة وCD نشر تدريجي مراقب.",
      "صورة SHA ثابتة بسجل وفحص ثغرات.",
      "هوية بناء ضيقة وأسرار مدارة لا ملف.",
      "موافقة إنتاج لخطر وتراجع مراجعة جاهز.",
      "لا نشر لابتوب يدوي إنتاجًا.",
    ],
    takeawaysEn: [
      "CI test gate; CD gradual monitored deployment.",
      "Immutable SHA image in registry with vulnerability scan.",
      "Narrow build identity, managed secrets, not file secrets.",
      "Production approval for risk; ready revision rollback.",
      "No manual laptop production deploys.",
    ],
    glossary: [
      {
        term: "CI/CD",
        termAr: "تكامل ونشر مستمران",
        definition: {
          ar: "بناء واختبار آلي ونشر تدريجي ببوابات.",
          en: "Automated build/test and gated gradual deployment.",
        },
      },
      {
        term: "Artifact Registry",
        termAr: "سجل صور",
        definition: {
          ar: "مستودع صور خاص بإصدارات وفحص ثغرات.",
          en: "Private image repository with versions and vulnerability scan.",
        },
      },
      {
        term: "Build trigger",
        termAr: "مشغل بناء",
        definition: {
          ar: "حدث دمج أو فرع يبدأ خط بناء آليًا.",
          en: "Merge or branch event starting automated build pipeline.",
        },
      },
      {
        term: "Immutable tag",
        termAr: "وسم ثابت",
        definition: {
          ar: "معرف صورة إصدار لا يتغير كSHA دمج.",
          en: "Unchanging image version identifier like merge SHA.",
        },
      },
      {
        term: "Approval gate",
        termAr: "بوابة موافقة",
        definition: {
          ar: "إنسان أو مقياس يوافق نشر إنتاج خطر.",
          en: "Human or metric approving risky production deployment.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — Google Cloud demo: Cloud Build steps\nsteps:\n- name: 'python:3.12'\n  entrypoint: 'bash'\n  args: ['-c', 'pytest -q']\n- name: 'gcr.io/cloud-builders/docker'\n  args: ['build', '-t', 'europe-west1-docker.pkg.dev/$PROJECT_ID/sanad/web:$SHORT_SHA', '.']",
    quiz: [
      {
        questionAr: "اختبار فشل لكن صورة نشرت إنتاجًا. خلل خط؟",
        questionEn:
          "Test failed but image deployed to production. Pipeline flaw?",
        optionsAr: [
          "لا بوابة اختبار توقف صورة ونشرًا",
          "بناء سريع",
          "وسم SHA",
          "سجل صور",
        ],
        optionsEn: [
          "No test gate stopping image and deployment",
          "Fast build",
          "SHA tag",
          "Image registry",
        ],
        answer: 0,
        explanationAr: "CI بلا بوابة أتمتة كسر لا جودة.",
        explanationEn: "CI without a gate automates breakage, not quality.",
      },
      {
        questionAr: "صورة latest نشرت ولا يعرف مصدرها عند حادث. الإصلاح؟",
        questionEn: "Latest image deployed, source unknown at incident. Fix?",
        optionsAr: [
          "latest أحدث دائمًا",
          "وسم SHA ثابت يربط دمجًا واختبارًا وثغرات وتراجعًا",
          "حذف سجل",
          "نشر لابتوب",
        ],
        optionsEn: [
          "Latest always newest",
          "Immutable SHA tag linking merge, tests, vulnerabilities, rollback",
          "Delete registry",
          "Laptop deploy",
        ],
        answer: 1,
        explanationAr: "إصدار ثابت قابل تدقيق وتراجع دقيق.",
        explanationEn:
          "Immutable version is auditable and precisely rollbackable.",
      },
      {
        questionAr: "هوية بناء Owner وأسرار بملف بناء. الخطر؟",
        questionEn: "Owner build identity and secrets in build file. Risk?",
        optionsAr: [
          "سرعة نشر",
          "بساطة محمودة",
          "اختراق خط يملك مشروعًا ويسرب أسرارًا؛ ضيق ومدارة",
          "أمن سحابي تلقائي",
        ],
        optionsEn: [
          "Deploy speed",
          "Praiseworthy simplicity",
          "Pipeline compromise owns project and leaks secrets; narrow and managed",
          "Automatic cloud security",
        ],
        answer: 2,
        explanationAr: "خط نشر هدف عالي قيمة يحمى بأقل امتياز.",
        explanationEn:
          "Delivery pipeline is a high-value target protected least-privilege.",
      },
      {
        questionAr: "تغيير دفع خطر نشر كاملًا فوريًا بلا موافقة. بوابة أرشد؟",
        questionEn:
          "Risky payment change deployed full instantly without approval. Wiser gate?",
        optionsAr: [
          "نشر ليلي صامت",
          "حذف سابق",
          "اختبار بعد نشر",
          "موافقة إنتاج وحركة تدريجية ومراقبة وتراجع مجرب",
        ],
        optionsEn: [
          "Silent night deploy",
          "Delete prior",
          "Test after deployment",
          "Production approval, gradual traffic, monitoring, tested rollback",
        ],
        answer: 3,
        explanationAr: "خطر أعلى بوابة وحركة أبطأ وانفجار محدود.",
        explanationEn: "Higher risk means gate, slower traffic, limited blast.",
      },
    ],
  },
  {
    slug: "reliability-backup-disaster-recovery",
    titleAr:
      "الموثوقية والاسترداد (Reliability & DR): توافر ومناطق ونسخ وRTO وRPO وتجربة سقوط",
    titleEn:
      "Reliability and disaster recovery: availability, regions, backups, RTO, RPO, and failure drills",
    summaryAr:
      "تصمم موثوقية متجر سند: توافر عبر نطاقات ومناطق ونسخ مجربة وأهداف RTO وRPO بكلفة معلنة وتدهور رشيق وتجربة سقوط محاكاة، بلا نسخة وحيدة ولا خطة ورقية.",
    summaryEn:
      "You design Sanad Store reliability: availability across zones and regions, tested backups, RTO and RPO objectives with declared cost, graceful degradation, and simulated failure drills—no single copy, no paper plan.",
    duration: "95 دقيقة",
    source: "https://cloud.google.com/architecture/framework/reliability",
    prerequisitesAr: [
      "الدرس السابق: نشر مستمر (CI/CD): Cloud Build وArtifact Registry واختبار وبوابة وتراجع آمن.",
      "حافة وCloud Run وقاعدة ومراقبة SLO.",
    ],
    prerequisitesEn: [
      "Previous lesson: CI/CD: Cloud Build, Artifact Registry, testing, gates, and safe rollback.",
      "Edge, Cloud Run, database, SLO observability.",
    ],
    objectivesAr: [
      "تعريف RTO وRPO وربطهما بكلفة معمارية.",
      "توافر عبر نطاقات وموازنة وفحوص صحة.",
      "نسخ متعدد منطقة واستعادة مجربة مقاسة.",
      "تدهور رشيق عند سقوط خدمة تابعة.",
      "تجربة سقوط محاكاة ودليل تشغيل حادث.",
    ],
    objectivesEn: [
      "Define RTO and RPO and tie them to architecture cost.",
      "Availability across zones, balancing, health checks.",
      "Multi-region backup and timed tested restore.",
      "Graceful degradation when a dependency falls.",
      "Simulated failure drill and incident runbook.",
    ],
    explanationAr: [
      "RTO زمن استرداد خدمة بعد سقوط، وRPO أقصى بيانات تفقد زمنيًا. RTO دقائق وRPO صفر معمارية متعددة مناطق نشطة غالية؛ RTO ساعات وRPO يوم نسخ أرخص. هدفان بقرار عمل وكلفة لا أمنية تقنية.",
      "توافر عبر نطاقات داخل منطقة يحمي سقوط مركز بيانات بموازنة ونسخ خلفية وقاعدة توافر عالٍ إقليمي. متعدد مناطق يحمي كارثة منطقة بتعقيد بيانات واتساق وكلفة؛ مستوى بحسب أثر سقوط على عمل.",
      "نسخ احتياطي بمنطقة أخرى وحساب أو مشروع منفصل يحمي حذفًا أو اختراقًا أو كارثة، واستعادة مجربة تقيس RTO فعليًا. نسخة بنفس مشروع وصلاحية حذف واحدة ليست حماية كاملة.",
      "تدهور رشيق (Graceful Degradation): توصيات تسقط فيعرض متجر بلا توصيات، بحث بطيء فيعرض مخزن مؤقت، دفع لا يتدهور بصمت بل رسالة واضحة وإعادة آمنة. أولويات خدمة معلنة قبل حادث.",
    ],
    explanationEn: [
      "RTO is time to restore service after failure; RPO is maximum data loss in time. Minute RTO and zero RPO mean expensive active multi-region architecture; hour RTO and day RPO mean cheaper backups. Both are business-and-cost decisions, not technical wishes.",
      "Availability across zones in a region protects data-center failure with balancing, backend replicas, regional HA database. Multi-region protects regional disaster with data, consistency, cost complexity; level by business failure impact.",
      "Backup in another region and separate account/project protects deletion, compromise, disaster; tested restore measures actual RTO. A backup in the same project with one delete permission isn't complete protection.",
      "Graceful degradation: recommendations fall, store shows without them; search slows, cached results show; payment never silently degrades but gives clear message and safe retry. Service priorities declared before incident.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — RTO وRPO في قرار",
          en: "Start here: an easy example first—RTO and RPO in a decision",
        },
        paragraphs: {
          ar: [
            "متجر يتحمل توقف ساعتين وفقد ساعة طلبات بكلفة معتدلة، أو دقائق وصفر بكلفة عالية. قرار عمل برقمين.",
            "غيّر RPO لصفر ولاحظ معمارية نسخ متزامن متعدد مناطق تفرض نفسها.",
          ],
          en: [
            "Store tolerates two-hour outage and one hour order loss at moderate cost, or minutes and zero at high cost. Business decision in two numbers.",
            "Change RPO to zero and watch synchronous multi-region replication architecture impose itself.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Store checkout: RTO 2h, RPO 1h -> regional HA + hourly backup restore\nPayment ledger: RTO 15m, RPO ~0 -> multi-zone HA + synchronous replication\nStatic assets: RTO 24h, RPO 24h -> versioned bucket + lifecycle",
          explanation: {
            ar: "(1) دفع متجر توقف وفقد معتدلان بتوافر إقليمي ونسخ ساعي. (2) دفتر مدفوعات صارم بتوافر متعدد نطاقات ونسخ متزامن. (3) أصول ثابتة رخيصة بإصدارات دلو. أهداف بحسب حساسية خدمة لا رقم واحد للكل.",
            en: "(1) Store checkout moderate outage/loss with regional HA and hourly backup. (2) Strict payment ledger with multi-zone HA and synchronous replication. (3) Cheap static assets with bucket versioning. Objectives by service sensitivity, not one number for all.",
          },
          expectedOutput:
            "RTO/RPO documented per service with architecture and cost",
        },
        table: {
          title: {
            ar: "قرار: مستوى موثوقية بكلفة",
            en: "Decision: reliability level by cost",
          },
          headers: {
            ar: ["الحاجة", "الاختيار", "لماذا"],
            en: ["Need", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "سقوط نطاق مركز بيانات",
                "توافر متعدد نطاقات وموازنة",
                "حماية شائعة بكلفة معتدلة",
              ],
              cellsEn: [
                "Zone data-center failure",
                "Multi-zone availability and balancing",
                "Common protection, moderate cost",
              ],
            },
            {
              cellsAr: [
                "كارثة منطقة كاملة لقلب حرج",
                "متعدد مناطق ونسخ بيانات مصمم",
                "كلفة وتعقيد اتساق مبرران بأثر",
              ],
              cellsEn: [
                "Whole-region disaster for critical core",
                "Multi-region with designed data replication",
                "Cost and consistency complexity justified by impact",
              ],
            },
            {
              cellsAr: [
                "حذف أو اختراق نسخ",
                "نسخ مشروع ومنطقة منفصلين صلاحية حذف",
                "عزل حماية لا نسخة بنفس باب",
              ],
              cellsEn: [
                "Deletion or backup compromise",
                "Separate project/region backups, delete permission",
                "Protection isolation, not same-door copy",
              ],
            },
            {
              cellsAr: [
                "خدمة تابعة غير حرجة تسقط",
                "تدهور رشيق وميزة معطلة واضحة",
                "قلب يخدم بلا سقوط كلي",
              ],
              cellsEn: [
                "Non-critical dependency falls",
                "Graceful degradation, clear disabled feature",
                "Core serves without total failure",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "نسخ واستعادة مجربة مقاسة",
          en: "Backup and timed tested restore",
        },
        paragraphs: {
          ar: [
            "استعد قاعدة ودلاء لبيئة جانبية وقس زمنًا وتحقق طلبات وملفات، ثم احذف جانبية. RTO مقاس لا مأمول.",
            "نسخ بمنطقة ومشروع منفصلين وصلاحية حذف منفصلة عن إنتاج.",
          ],
          en: [
            "Restore database and buckets to a side environment, measure time, verify orders and files, delete side environment. Measured RTO, not hoped.",
            "Backups in separate region and project with delete permission separate from production.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "gcloud sql backups list --instance=sanad-db\ngcloud sql instances clone sanad-db sanad-db-dr-test\n# verify row counts and latest order, record restore duration, delete clone",
          explanation: {
            ar: "(1) نسخ قاعدة بزمن وحالة. (2) استنساخ اختبار استرداد جانبي. (3) تحقق صفوف وأحدث طلب وسجل مدة واحذف نسخة اختبار. تجربة دورية تثبت خطة.",
            en: "(1) Database backups with time and state. (2) Clone side disaster-recovery test. (3) Verify rows and latest order, record duration, delete test clone. Periodic drill proves plan.",
          },
          expectedOutput:
            "restore drill: 38 minutes, latest order verified, clone deleted",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: خطة استرداد ورقية بلا تجربة وهم",
            en: "Warning: paper recovery plan without drill is illusion",
          },
          body: {
            ar: "نسخ لم تستعد وRTO لم يقس ودليل لم يجرب يكشفان عند كارثة؛ تجربة دورية مقاسة بمالك وتحديث خطة.",
            en: "Unrestored backups, unmeasured RTO, undrilled runbook reveal themselves at disaster; periodic timed drill with owner and plan update.",
          },
        },
      },
      {
        title: {
          ar: "تجربة سقوط وتدهور رشيق",
          en: "Failure drill and graceful degradation",
        },
        paragraphs: {
          ar: [
            "حاكِ سقوط توصيات وبطء بحث في بيئة اختبار وراقب متجرًا يخدم أساسًا ورسائل واضحة وتنبيه مالك. سقوط مدروس خير مفاجأة إنتاج.",
            "دليل تشغيل حادث بأدوار واتصال وقرار تراجع واسترداد يراجع بعد كل تجربة وحادث حقيقي.",
          ],
          en: [
            "Simulate recommendation failure and search slowness in test; watch store serve core with clear messages and owner alert. Studied failure beats production surprise.",
            "Incident runbook with roles, communication, rollback and recovery decisions, reviewed after every drill and real incident.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Drill: kill recommendation service in staging\nExpected: store loads without recommendations, checkout unaffected,\nalert to owner, SLO dashboard shows degraded feature not core failure",
          explanation: {
            ar: "(1) قتل خدمة توصيات باختبار محاكاة. (2-3) متجر يحمل بلا توصيات ودفع لا يتأثر وتنبيه مالك ولوحة تميز تدهور ميزة عن فشل قلب. أولويات معلنة تعمل.",
            en: "(1) Kill recommendation service in test simulation. (2-3) Store loads without recommendations, checkout unaffected, owner alerted, dashboard distinguishes feature degradation from core failure. Declared priorities work.",
          },
          expectedOutput:
            "drill passed: graceful degradation, core checkout healthy",
        },
      },
      {
        title: {
          ar: "استعادة مجربة بأهداف زمن وفقد معلنة",
          en: "Tested recovery with declared time and loss objectives",
        },
        paragraphs: {
          ar: [
            "موثوقية سحابية توافر مناطق متعددة لخدمات حرجة ونسخ بيانات واستعادة بأهداف RTO زمن عودة وRPO فقد بيانات مقبول. في الكود فحص نسخ قاعدة ولقطات؛ نسخة بلا استعادة مجربة أمل، فتدرب استعادة لبيئة معزولة بزمن مقاس وتحقق بيانات. وتجربة سقوط منطقة أو خدمة بمحاكاة تكشف اعتماديات خفية وصلاحيات ناقصة. وكلفة تعدد مناطق توازن خسارة توقف متوقعة.",
            "وخطة كارثة بترتيب استعادة خدمات واتصال ومسؤولي قرار وبيانات اتصال مزود. ونسخ خارج منطقة ومشروع يحمي حذفًا أو اختراق حساب. ومراقبة نسخ ناجحة بتنبيه فشل لا صمت. استعادة قدرة مدربة بمواعيد وأدلة، لا وثيقة خطة منسية تكتشف ثغراتها يوم كارثة حقيقية.",
          ],
          en: [
            "Cloud reliability is multi-zone availability for critical services, data backup, and recovery with RTO return-time and RPO acceptable data-loss objectives. In the code, checking database backups and snapshots; a backup without tested restore is hope, so drill restore to an isolated environment with measured time and data verification. Simulating a zone or service fall reveals hidden dependencies and missing permissions. Multi-region cost balances expected downtime loss.",
            "A disaster plan with service recovery order, communication, decision owners, and provider contacts. Copies outside region and project protect from deletion or account compromise. Monitoring successful backups with failure alerting, not silence. Recovery is a drilled capability with dates and evidence, not a forgotten plan document whose gaps are discovered on real disaster day.",
          ],
        },
        code: {
          language: "bash",
          snippet: "gcloud sql backups list --instance=store-db --limit=5\n# ID  WINDOW_START_TIME  STATUS\n# ... 2026-12-29T02:00   SUCCESSFUL\n# drill: restore to an isolated instance and verify row counts + time",
          explanation: {
            ar: "سرد نسخ قاعدة ناجحة وتدريب استعادة معزولة بتحقق بيانات وزمن يثبت قدرة استرجاع لا مجرد نسخ.",
            en: "Listing successful database backups and drilling isolated restore with data and time verification proves recovery capability, not just copies.",
          },
          expectedOutput: "latest backup SUCCESSFUL; restore drill required",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: نسخة وحيدة بنفس مشروع وصلاحية",
          en: "Mistake: single backup in same project and permission",
        },
        body: {
          ar: "حذف أو اختراق يمسح أصلًا ونسخة؛ منطقة ومشروع وصلاحية منفصلة.",
          en: "Deletion or compromise erases original and backup; separate region, project, permission.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: RTO وRPO أمنية بلا كلفة",
          en: "Mistake: RTO/RPO wishes without cost",
        },
        body: {
          ar: "صفر فقد ودقائق استرداد معمارية غالية؛ هدفان بقرار عمل وميزانية.",
          en: "Zero loss and minute recovery are expensive architecture; objectives by business decision and budget.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: خدمة تابعة تسقط متجرًا كاملًا",
          en: "Mistake: dependency felling whole store",
        },
        body: {
          ar: "توصيات تقتل دفعًا؛ تدهور رشيق وأولويات قلب معلنة ومهلات وقواطع.",
          en: "Recommendations kill checkout; graceful degradation, declared core priorities, timeouts, circuit breakers.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: أهداف ونسخ واستعادة",
          en: "Exercise: objectives, backup, restore",
        },
        prompt: {
          ar: "وثق RTO وRPO لخدمتين واستعد نسخة جانبية مقاسة زمنًا وتحقق بيانات واحذف جانبية.",
          en: "Document RTO/RPO for two services; restore a timed side copy, verify data, delete side copy.",
        },
        requirements: {
          ar: ["هدفان بكلفة معمارية معلنة.", "زمن استعادة مقاس موثق."],
          en: [
            "Objectives with declared architecture cost.",
            "Documented measured restore time.",
          ],
        },
        hint: {
          ar: "أحدث طلب مستعاد دليل RPO فعلي.",
          en: "Latest restored order evidences actual RPO.",
        },
        solution: {
          language: "bash",
          code: "gcloud sql instances clone sanad-db sanad-db-dr-test",
          explanation: {
            ar: "استنساخ اختبار يقيس استردادًا قبل كارثة حقيقية.",
            en: "Test clone measures recovery before real disaster.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تجربة سقوط",
          en: "Exercise: failure drill",
        },
        prompt: {
          ar: "حاكِ سقوط خدمة تابعة باختبار وراقب تدهورًا رشيقًا وتنبيهًا ولوحة SLO ووثق دروسًا ودليل تشغيل محدثًا.",
          en: "Simulate dependency failure in test; observe graceful degradation, alert, SLO dashboard; document lessons and updated runbook.",
        },
        requirements: {
          ar: ["قلب خدمة يبقى عاملًا.", "درس واحد على الأقل يحدث خطة."],
          en: [
            "Core service stays working.",
            "At least one lesson updates plan.",
          ],
        },
        hint: {
          ar: "ابدأ بميزة غير حرجة كتوصيات.",
          en: "Start with non-critical feature like recommendations.",
        },
        solution: {
          language: "text",
          code: "Drill result: recommendations down, checkout healthy, alert fired, runbook updated with owner and rollback step.",
          explanation: {
            ar: "تجربة سقوط تحول خطة ورقية لقدرة مثبتة.",
            en: "Failure drill turns paper plan into proven capability.",
          },
        },
      },
    ],
    takeawaysAr: [
      "RTO زمن استرداد وRPO فقد بيانات بقرار كلفة.",
      "نطاقات لمركز بيانات ومناطق لكارثة إقليمية.",
      "نسخ منفصل منطقة ومشروعًا واستعادة مجربة مقاسة.",
      "تدهور رشيق يحمي قلبًا من تابعة غير حرجة.",
      "تجربة سقوط ودليل تشغيل محدث بدرس.",
    ],
    takeawaysEn: [
      "RTO recovery time, RPO data loss, by cost decision.",
      "Zones for data-center failure; regions for regional disaster.",
      "Separate region/project backups; timed tested restore.",
      "Graceful degradation protects core from non-critical dependencies.",
      "Failure drill and runbook updated with lessons.",
    ],
    glossary: [
      {
        term: "RTO",
        termAr: "زمن استرداد",
        definition: {
          ar: "أقصى زمن عودة خدمة بعد سقوط.",
          en: "Maximum service return time after failure.",
        },
      },
      {
        term: "RPO",
        termAr: "نقطة استرداد",
        definition: {
          ar: "أقصى فقد بيانات زمنيًا مقبول.",
          en: "Maximum acceptable data loss in time.",
        },
      },
      {
        term: "High availability",
        termAr: "توافر عالٍ",
        definition: {
          ar: "استمرار خدمة رغم سقوط مكوّن أو نطاق.",
          en: "Service continuity despite component or zone failure.",
        },
      },
      {
        term: "Graceful degradation",
        termAr: "تدهور رشيق",
        definition: {
          ar: "ميزة تتعطل وقلب يخدم برسالة واضحة.",
          en: "Feature disables while core serves with clear message.",
        },
      },
      {
        term: "Disaster recovery",
        termAr: "استرداد كوارث",
        definition: {
          ar: "خطة وتجربة عودة بعد كارثة واسعة.",
          en: "Plan and drill for return after wide disaster.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — Google Cloud demo: RTO/RPO\n# checkout: RTO 2h, RPO 1h, regional HA + hourly backup\n# payment ledger: RTO 15m, RPO ~0, multi-zone HA + synchronous replication",
    quiz: [
      {
        questionAr: "RPO صفر وRTO دقائق لخدمة عادية بلا ميزانية. التقييم؟",
        questionEn:
          "Zero RPO and minute RTO for ordinary service without budget. Assessment?",
        optionsAr: [
          "أمنية معمارية غالية بلا قرار عمل وكلفة",
          "هدف مجاني",
          "نسخ يومي يكفي حتمًا",
          "منطقة واحدة تكفي",
        ],
        optionsEn: [
          "Expensive architecture wish without business and cost decision",
          "Free objective",
          "Daily backup certainly enough",
          "One region enough",
        ],
        answer: 0,
        explanationAr: "هدفا استرداد يشتريان بمعمارية وكلفة معلنة.",
        explanationEn:
          "Recovery objectives are bought with declared architecture and cost.",
      },
      {
        questionAr: "نسخة احتياطية بنفس مشروع وصلاحية حذف إنتاج. ثغرة؟",
        questionEn:
          "Backup in same project with production delete permission. Gap?",
        optionsAr: [
          "نسخ أسرع",
          "حذف أو اختراق يمسح أصلًا ونسخة؛ عزل منطقة ومشروع وصلاحية",
          "استعادة فورية حتمًا",
          "كلفة أقل بلا خطر",
        ],
        optionsEn: [
          "Faster backup",
          "Deletion/compromise erases original and backup; isolate region, project, permission",
          "Certainly instant restore",
          "Lower cost without risk",
        ],
        answer: 1,
        explanationAr: "حماية نسخ بعزل باب حذف عن إنتاج.",
        explanationEn:
          "Backup protection isolates deletion door from production.",
      },
      {
        questionAr: "توصيات سقطت فتعطل دفع متجر كاملًا. خلل تصميم؟",
        questionEn:
          "Recommendations fell, disabling whole store checkout. Design flaw?",
        optionsAr: [
          "نسخ توصيات قليلة فقط",
          "CDN غائب",
          "لا تدهور رشيق وأولويات قلب ومهلات تابعة",
          "شهادة منتهية",
        ],
        optionsEn: [
          "Only few recommendation replicas",
          "Missing CDN",
          "No graceful degradation, core priorities, dependency timeouts",
          "Expired certificate",
        ],
        answer: 2,
        explanationAr: "غير حرج لا يقتل قلبًا معلن أولوية.",
        explanationEn: "Non-critical must not kill declared-priority core.",
      },
      {
        questionAr: "خطة استرداد مكتوبة ولم تجرب استعادة قط. الثقة؟",
        questionEn: "Written recovery plan, restore never drilled. Confidence?",
        optionsAr: [
          "مضمونة بوثيقة",
          "RTO معروف بلا قياس",
          "نسخ وحده يكفي",
          "وهم حتى استعادة جانبية مقاسة وتجربة سقوط موثقة",
        ],
        optionsEn: [
          "Guaranteed by document",
          "RTO known without measurement",
          "Backup alone enough",
          "Illusion until timed side restore and documented failure drill",
        ],
        answer: 3,
        explanationAr: "تجربة مقاسة تحول خطة لقدرة مثبتة.",
        explanationEn: "Timed drill turns plan into proven capability.",
      },
    ],
  },
];
