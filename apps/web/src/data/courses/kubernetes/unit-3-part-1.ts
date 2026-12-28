import type { CourseLesson } from "@/data/course-types";

export const kubernetesUnit3Part1Lessons: CourseLesson[] = [
  {
    slug: "observability-metrics-logs-traces",
    titleAr:
      "قابلية المراقبة (Observability): مقاييس وسجلات وتتبع وتنبيهات صادقة",
    titleEn: "Observability: metrics, logs, traces, and honest alerts",
    summaryAr:
      "تعرف صحة متجرك قبل زوارك: مقاييس رقمية وسجلات نصية وتتبع طلبات عبر الخدمات، ولوحات وتنبيهات على أعراض تهم الزائر لا ضجيج يوقظك بلا سبب.",
    summaryEn:
      "You know your store's health before your visitors do: numeric metrics, text logs, and request tracing across services, with dashboards and alerts on symptoms visitors care about, not noise waking you for nothing.",
    duration: "100 دقيقة",
    source:
      "https://kubernetes.io/docs/concepts/cluster-administration/observability/",
    prerequisitesAr: [
      "فحوص صحة وموارد وتشخيص مرتب.",
      "خدمات تنادي بعضها بالاسم.",
    ],
    prerequisitesEn: [
      "Health probes, resources, ordered diagnosis.",
      "Services calling each other by name.",
    ],
    objectivesAr: [
      "تمييز المقاييس والسجلات والتتبع وأسئلة كل منها.",
      "شرح Prometheus وGrafana ودورهما في العنقود.",
      "تعريف مؤشرات خدمة وأهدافها بلغة الزائر.",
      "كتابة تنبيه على عرض مهم لا على كل تقلب.",
      "قراءة لوحة صحة متجر وتشخيص تدهور منها.",
    ],
    objectivesEn: [
      "Distinguish metrics, logs, and traces and each one's questions.",
      "Explain Prometheus and Grafana and their cluster roles.",
      "Define service indicators and objectives in visitor language.",
      "Write an alert on an important symptom, not every fluctuation.",
      "Read a store health dashboard and diagnose degradation from it.",
    ],
    explanationAr: [
      "قابلية المراقبة (Observability) قدرتك على فهم داخل نظامك من خارجه: لماذا بطؤت صفحة المتجر الآن؟ ثلاث عدسات تجيب: المقاييس (Metrics) أرقام عبر الزمن كطلبات بالثانية ونسبة أخطاء، والسجلات (Logs) نصوص أحداث كتبها البرنامج، والتتبع (Traces) رحلة طلب واحد عبر الخدمات بزمن كل محطة.",
      "في عالم Kubernetes يجمع Prometheus المقاييس دوريًا من خدماتك وعقدك ويحفظها سلاسل زمنية ويحسب تنبيهات، ويرسم Grafana لوحاتها للعين. السجلات تُجمع مركزيًا خارج النسخ لأن النسخة تموت وسجلّها معها إن لم يُرسل، والتتبع يربط محطات الطلب بمعرف واحد يمر بين الخدمات.",
      "لا تراقب كل رقم؛ راقب ما يشعر به الزائر: نسبة طلبات ناجحة وزمن استجابة وتشبع موارد. مؤشر مستوى خدمة (SLI) قياس كـ«نسبة الطلبات أسرع من 300ms»، وهدف مستوى خدمة (SLO) وعد كـ«99.9% شهريًا». التنبيه على كسر الوعد أو قرب كسره، لا على كل قفزة معالج عابرة توقظك فتتجاهل التنبيهات كلها.",
      "سجلات جيدة منظمة بمستوى ووقت ومعرف طلب وبلا أسرار، ومقاييس بأسماء ووسوم متسقة، ولوحة واحدة تجيب في نظرة: هل الزوار بخير؟ أين البطء؟ متى بدأ؟ المراقبة تصميم من أول يوم لا إضافة بعد أول حادث مؤلم.",
    ],
    explanationEn: [
      "Observability is your ability to understand your system's inside from outside: why is the store page slow now? Three lenses answer: metrics are numbers over time like requests per second and error ratio; logs are event texts the program wrote; traces are one request's journey across services with each stop's time.",
      "In the Kubernetes world Prometheus periodically collects metrics from your services and nodes, stores them as time series, and evaluates alerts; Grafana draws their dashboards for the eye. Logs are collected centrally outside copies because a copy dies with its log if unsent; tracing links a request's stops with one ID passed between services.",
      "Do not watch every number; watch what visitors feel: success ratio, response time, resource saturation. A service level indicator (SLI) is a measurement like “share of requests faster than 300ms”; an objective (SLO) is a promise like “99.9% monthly.” Alert on breaking the promise or nearing it, not every passing CPU spike that wakes you until you ignore all alerts.",
      "Good logs are structured with level, time, request ID, and no secrets; metrics have consistent names and labels; one dashboard answers at a glance: are visitors well, where is slowness, when did it start? Observability is designed from day one, not added after the first painful incident.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: أسئلة الصحة الثلاثة",
          en: "Start here: the three health questions",
        },
        paragraphs: {
          ar: [
            "قبل أدوات، حدد أسئلة متجرك: هل الطلبات تنجح؟ هل الاستجابة سريعة؟ هل الموارد مشبعة؟ كل مقياس ولوحة وتنبيه يجب أن يخدم سؤالًا منها وإلا فهو ضجيج.",
            "اعرض استهلاك نسخك وعقدك الحالي كنقطة بدء قياس، ولو غابت خدمة مقاييس محليًا فالفكرة تطبق سحابيًا بنفس الأسئلة.",
          ],
          en: [
            "Before tools, define your store questions: are requests succeeding, is response fast, are resources saturated? Every metric, dashboard, and alert must serve one of them or it is noise.",
            "Show your copies' and nodes' current consumption as a measurement starting point; if metrics are absent locally, the idea applies in cloud with the same questions.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "kubectl top pods -n sanad\nkubectl top nodes\nkubectl get pods -n sanad -o wide",
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) استهلاك نسخ متجرك معالجًا وذاكرة الآن. (2) استهلاك العقد ونسب تشبعها. (3) النسخ بتفاصيل عقدها وعناوينها لربط رقم بمكان. ثلاث لقطات بداية، والمراقبة الحقيقية سلاسل عبر الزمن لا لقطة واحدة.",
            en: "Line by line: (1) your store copies' current CPU and memory use. (2) node consumption and saturation percentages. (3) copies with node and address detail to tie a number to a place. Three starting snapshots; real observability is series over time, not one snapshot.",
          },
          expectedOutput:
            "NAME                         CPU(cores)   MEMORY(bytes)\nstore-web-7d9c8f6b5-abc12    2m           12Mi",
        },
      },
      {
        title: {
          ar: "مقاييس وتنبيه بلغة الزائر",
          en: "Metrics and an alert in visitor language",
        },
        paragraphs: {
          ar: [
            "تنبيه جيد يقول: نسبة أخطاء المتجر فوق 5% لعشر دقائق، مع رابط لوحة وخطوات تشخيص. تنبيه سيئ يقول: المعالج فوق 80% لحظة، فيوقظك لذروة بيع ناجحة.",
            "كل تنبيه بلا إجراء واضح يُحذف أو يتحول لوحة؛ التنبيه وعد بأن إنسانًا سيتصرف الآن.",
          ],
          en: [
            "A good alert says: store error ratio above 5% for ten minutes, with a dashboard link and diagnosis steps. A bad alert says: CPU above 80% for a moment, waking you for a successful sales peak.",
            "Every alert without a clear action is deleted or becomes a dashboard; an alert promises a human will act now.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            '# Prometheus alert rule (excerpt)\ngroups:\n  - name: store\n    rules:\n      - alert: StoreHighErrorRate\n        expr: |\n          sum(rate(http_requests_total{app="store",status=~"5.."}[5m]))\n          / sum(rate(http_requests_total{app="store"}[5m])) > 0.05\n        for: 10m\n        labels:\n          severity: page\n        annotations:\n          summary: "Store error rate above 5% for 10m"\n          runbook: "Check gateway, endpoints, recent rollout"',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) تعليق: قاعدة تنبيه Prometheus. (2-4) مجموعة store وقواعدها. (5) اسم التنبيه نسبة أخطاء عالية. (6-8) التعبير: معدل طلبات أخطاء الخادم 5xx مقسومًا على كل الطلبات خلال 5 دقائق أكبر من 5%. (9) for استمرار الشرط 10 دقائق قبل الإيقاظ. (10-11) خطورة تستدعي إنسانًا. (12-14) ملخص ودليل تشخيص مرتب يبدأ بالبوابة والأهداف وآخر انتشار.",
            en: "Line by line: (1) comment: a Prometheus alert rule. (2-4) store group and rules. (5) alert name, high error rate. (6-8) expression: rate of 5xx server-error requests divided by all requests over 5 minutes above 5%. (9) for: condition must persist 10 minutes before waking. (10-11) severity paging a human. (12-14) summary and ordered runbook starting with gateway, endpoints, recent rollout.",
          },
          expectedOutput: "alert: StoreHighErrorRate  state: inactive",
        },
        table: {
          title: {
            ar: "قرار: أي عدسة لأي سؤال؟",
            en: "Decision: which lens for which question?",
          },
          headers: {
            ar: ["السؤال", "العدسة", "مثال"],
            en: ["Question", "Lens", "Example"],
          },
          rows: [
            {
              cellsAr: [
                "هل الأخطاء ترتفع ومتى بدأت؟",
                "مقاييس",
                "نسبة 5xx عبر الزمن",
              ],
              cellsEn: [
                "Are errors rising and when did they start?",
                "Metrics",
                "5xx ratio over time",
              ],
            },
            {
              cellsAr: [
                "ماذا قال البرنامج عند الفشل؟",
                "سجلات",
                "اتصال قاعدة رُفض",
              ],
              cellsEn: [
                "What did the program say at failure?",
                "Logs",
                "Database connection refused",
              ],
            },
            {
              cellsAr: [
                "أين قضى الطلب البطيء وقته؟",
                "تتبع",
                "ثانيتان في الدفع",
              ],
              cellsEn: [
                "Where did the slow request spend time?",
                "Traces",
                "Two seconds in payment",
              ],
            },
            {
              cellsAr: [
                "هل نكسر وعد الخدمة؟",
                "مؤشر وهدف SLO",
                "99.9% أسرع من 300ms",
              ],
              cellsEn: [
                "Are we breaking the service promise?",
                "SLI and SLO",
                "99.9% faster than 300ms",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "سجلات وتتبع: من الرقم إلى القصة",
          en: "Logs and traces: from number to story",
        },
        paragraphs: {
          ar: [
            "المقياس يقول «الأخطاء ارتفعت»، والسجل يقول «اتصال قاعدة البيانات رُفض»، والتتبع يقول «الطلب قضى ثانيتين في خدمة الدفع». ثلاث عدسات لقصة واحدة، ومعرف طلب واحد يربط سجلًا بتتبع.",
            "اجمع السجلات مركزيًا خارج النسخ، ونسّقها بمستوى ووقت ومعرف، واحذف الأسرار منها قبل أن تولد لا بعد انتشارها.",
          ],
          en: [
            "The metric says “errors rose,” the log says “database connection refused,” the trace says “the request spent two seconds in payment.” Three lenses on one story, with one request ID linking log to trace.",
            "Collect logs centrally outside copies, structure them with level, time, and ID, and remove secrets before they are born, not after spreading.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            'kubectl logs -l app=store --tail=20 --prefix=true\nkubectl logs -l app=store --since=10m | grep -i "error\\|refused\\|timeout" | tail -20',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) آخر عشرين سطر سجل من نسخ المتجر مع اسم كل نسخة قبل سطرها. (2) سجلات آخر عشر دقائق مصفاة لكلمات خطأ ورفض ومهلة. تصفية ذكية تختصر آلاف الأسطر إلى قصة قابلة للقراءة، والسجل المركزي يحتفظ بها بعد موت النسخ.",
            en: "Line by line: (1) last twenty log lines from store copies with each copy's name prefixed. (2) last ten minutes' logs filtered for error, refused, timeout words. Smart filtering compresses thousands of lines into a readable story, and central collection keeps it after copies die.",
          },
          expectedOutput:
            '[pod/store-web-7d9c8f6b5-abc12/web] 10.244.0.1 - - "GET / HTTP/1.1" 200 615',
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: تنبيه بلا إجراء ضجيج",
            en: "Tip: an alert without action is noise",
          },
          body: {
            ar: "كل تنبيه يجب أن يجيب: ماذا يفعل المستيقظ الآن؟ إن لم يجب فهو لوحة لا تنبيه، حتى لا تتعلم تجاهل الصراخ.",
            en: "Every alert must answer: what does the awakened human do now? If it cannot, it is a dashboard, not an alert—lest you learn to ignore shouting.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: تنبيه على كل قفزة معالج عابرة",
          en: "Mistake: alerting on every passing CPU spike",
        },
        body: {
          ar: "إرهاق تنبيهات وتجاهل الحقيقي؛ نبه على أعراض الزائر المستمرة.",
          en: "Alert fatigue and ignoring the real; alert on sustained visitor symptoms.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: سجلات داخل النسخ فقط",
          en: "Mistake: logs only inside copies",
        },
        body: {
          ar: "تموت معها وقت الحاجة إليها؛ اجمع مركزيًا.",
          en: "They die with copies when needed; collect centrally.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: أسرار ومعرفات حساسة في السجلات",
          en: "Mistake: secrets and sensitive IDs in logs",
        },
        body: {
          ar: "السجلات تُقرأ وتُحفظ وتُشارك؛ نظف قبل الولادة.",
          en: "Logs are read, retained, shared; clean before birth.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: أسئلة ولوحة متجر",
          en: "Exercise: store questions and dashboard",
        },
        prompt: {
          ar: "اكتب ثلاثة أسئلة صحة لمتجرك ومقياسًا لكل سؤال وتنبيهًا واحدًا بعرض زائر ومدة استمرار وإجراء.",
          en: "Write three store health questions, a metric per question, and one alert with visitor symptom, duration, and action.",
        },
        requirements: {
          ar: ["التنبيه على عرض لا رقم داخلي وحده.", "إجراء تشخيص مرتب مكتوب."],
          en: [
            "Alert on a symptom, not an internal number alone.",
            "Written ordered diagnosis action.",
          ],
        },
        hint: {
          ar: "نسبة أخطاء وزمن استجابة وتشبع بداية جيدة.",
          en: "Error ratio, response time, saturation are a good start.",
        },
        solution: {
          language: "bash",
          code: "kubectl top pods -n sanad\nkubectl top nodes\nkubectl logs -l app=store --tail=20 --prefix=true",
          explanation: {
            ar: "مراقبة تبدأ بأسئلة زائر لا بأدوات.",
            en: "Observability starting with visitor questions, not tools.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: قصة تدهور بثلاث عدسات",
          en: "Exercise: a degradation story in three lenses",
        },
        prompt: {
          ar: "صف تدهورًا متخيلًا: ماذا تقول المقاييس والسجلات والتتبع فيه، وما أول إجراء تشخيص؟",
          en: "Describe an imagined degradation: what metrics, logs, and traces say in it, and the first diagnosis action.",
        },
        requirements: {
          ar: ["عدسة لكل سؤال مختلف.", "معرف طلب يربط سجلًا بتتبع."],
          en: [
            "One lens per distinct question.",
            "A request ID linking log to trace.",
          ],
        },
        hint: {
          ar: "مقياس يوقظ وسجل يفسر وتتبع يحدد المحطة.",
          en: "Metric wakes, log explains, trace locates the stop.",
        },
        solution: {
          language: "bash",
          code: "kubectl get events --sort-by=.lastTimestamp | tail -20\nkubectl logs -l app=store --since=10m | tail -20",
          explanation: {
            ar: "ثلاث عدسات لقصة واحدة قابلة للإصلاح.",
            en: "Three lenses on one fixable story.",
          },
        },
      },
    ],
    takeawaysAr: [
      "مقاييس أرقام وسجلات نصوص وتتبع رحلة طلب.",
      "Prometheus يجمع وينبه وGrafana يرسم اللوحات.",
      "راقب أعراض الزائر ووعد SLO لا كل تقلب.",
      "سجلات مركزية منظمة بلا أسرار.",
      "تنبيه بلا إجراء واضح ضجيج يحذف.",
    ],
    takeawaysEn: [
      "Metrics are numbers, logs texts, traces a request journey.",
      "Prometheus collects and alerts; Grafana draws dashboards.",
      "Watch visitor symptoms and the SLO promise, not every fluctuation.",
      "Central structured logs without secrets.",
      "An alert without clear action is noise to delete.",
    ],
    glossary: [
      {
        term: "Metrics",
        definition: {
          ar: "مقاييس: أرقام عبر الزمن كأخطاء واستجابة.",
          en: "Numbers over time like errors and response.",
        },
      },
      {
        term: "Logs",
        definition: {
          ar: "سجلات: نصوص أحداث كتبها البرنامج.",
          en: "Event texts the program wrote.",
        },
      },
      {
        term: "Traces",
        definition: {
          ar: "تتبع: رحلة طلب عبر الخدمات بأزمنتها.",
          en: "A request journey across services with timings.",
        },
      },
      {
        term: "SLO",
        definition: {
          ar: "هدف مستوى خدمة: وعد قياسي للزائر.",
          en: "Service level objective: a measured visitor promise.",
        },
      },
      {
        term: "Alert fatigue",
        definition: {
          ar: "إرهاق تنبيهات من ضجيج يعلّم التجاهل.",
          en: "Alert exhaustion from noise teaching ignoring.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — Kubernetes demo: observability checks\nkubectl top pods -n sanad\nkubectl top nodes\nkubectl logs -l app=store --tail=20 --prefix=true\n# Metrics wake, logs explain, traces locate.",
    quiz: [
      {
        questionAr:
          "أخطاء المتجر ارتفعت قبل ساعة. أي عدسة تريك متى بدأت وحجمها؟",
        questionEn:
          "Store errors rose an hour ago. Which lens shows when they started and their size?",
        optionsAr: [
          "المقاييس عبر الزمن",
          "سجل نسخة واحدة فقط",
          "اسم البوابة",
          "وسوم الخدمة",
        ],
        optionsEn: [
          "Metrics over time",
          "One copy's log only",
          "Gateway name",
          "Service labels",
        ],
        answer: 0,
        explanationAr: "الأرقام الزمنية ترسم البداية والحجم.",
        explanationEn: "Time numbers draw start and size.",
      },
      {
        questionAr: "طلب بطيء عبر ثلاث خدمات ولا تعرف محطة البطء. العدسة؟",
        questionEn:
          "A slow request across three services, slow stop unknown. Lens?",
        optionsAr: [
          "مقياس معالج العقدة وحده",
          "التتبع بزمن كل محطة",
          "حذف السجلات",
          "زيادة النسخ عشوائيًا",
        ],
        optionsEn: [
          "Node CPU metric alone",
          "Traces with each stop's time",
          "Deleting logs",
          "Randomly adding copies",
        ],
        answer: 1,
        explanationAr: "رحلة الطلب تحدد أين قضى وقته.",
        explanationEn: "The request journey locates where time went.",
      },
      {
        questionAr:
          "تنبيه معالج فوق 80% لحظة يوقظ الفريق أسبوعيًا بلا إجراء. الحكم؟",
        questionEn:
          "A momentary CPU-above-80% alert wakes the team weekly with no action. Judgment?",
        optionsAr: [
          "ممتاز لأنه حساس",
          "زد حساسيته أكثر",
          "ضجيج: احذفه أو حوله لوحة ونبه على عرض زائر مستمر",
          "أيقظ مديرين إضافيين",
        ],
        optionsEn: [
          "Excellent because sensitive",
          "Make it more sensitive",
          "Noise: delete it or make it a dashboard; alert on sustained visitor symptoms",
          "Wake extra managers",
        ],
        answer: 2,
        explanationAr: "إرهاق التنبيهات يقتل الاستجابة للحقيقي.",
        explanationEn: "Alert fatigue kills response to the real.",
      },
      {
        questionAr: "سجلات نسخة ماتت أثناء حادث ولم تجدها. الوقاية؟",
        questionEn:
          "A dead copy's logs vanished during an incident. Prevention?",
        optionsAr: [
          "سجلات أطول داخل النسخة",
          "حذف السجلات أسرع",
          "نسخ أكثر فقط",
          "جمع مركزي خارج النسخ بلا أسرار",
        ],
        optionsEn: [
          "Longer logs inside the copy",
          "Faster log deletion",
          "Only more copies",
          "Central collection outside copies, without secrets",
        ],
        answer: 3,
        explanationAr: "الدليل يجب أن ينجو من موت صاحبه.",
        explanationEn: "Evidence must survive its owner's death.",
      },
    ],
  },
  {
    slug: "security-rbac-network-policies",
    titleAr: "الأمن في العنقود (Cluster Security): صلاحيات وشبكات ونسخ مقيدة",
    titleEn: "Cluster security: permissions, networks, and restricted copies",
    summaryAr:
      "أقل امتياز ممكن لكل إنسان وبرنامج: حسابات خدمة وصلاحيات RBAC ضيقة، وسياسات شبكة تغلق ما بين الخدمات إلا اللازم، ومعايير أمن نسخ تمنع الامتيازات الخطرة وصورًا مفحوصة.",
    summaryEn:
      "Least privilege for every human and program: service accounts and narrow RBAC permissions, network policies closing inter-service paths except the necessary, pod security standards blocking dangerous privileges, and inspected images.",
    duration: "105 دقائق",
    source: "https://kubernetes.io/docs/concepts/security/",
    prerequisitesAr: [
      "مساحات ووسوم وخدمات وأسرار.",
      "فهم أقل امتياز من دروس سابقة.",
    ],
    prerequisitesEn: [
      "Namespaces, labels, services, secrets.",
      "Least-privilege understanding from earlier lessons.",
    ],
    objectivesAr: [
      "شرح حساب الخدمة وصلاحيات RBAC ومكوناتها.",
      "كتابة دور ضيق يقرأ نسخ مساحة واحدة فقط.",
      "كتابة سياسة شبكة تسمح للواجهة بالخادم وتمنع غيره.",
      "تطبيق معايير أمن نسخ: لا جذر ولا امتياز زائد.",
      "فحص صورة وثغراتها قبل دخول العنقود.",
    ],
    objectivesEn: [
      "Explain service accounts, RBAC permissions, and components.",
      "Write a narrow role reading copies in one namespace only.",
      "Write a network policy allowing frontend to API and denying others.",
      "Apply pod security: no root, no excess privilege.",
      "Scan an image and its vulnerabilities before cluster entry.",
    ],
    explanationAr: [
      "كل نسخة تعمل بهوية حساب خدمة (Service Account) تحمل رمزًا تستطيع به كلام API العنقود. افتراضيًا صلاحياتها ضيقة، والخطر أن تمنح برنامجك صلاحيات مدير عنقود «ليعمل بسرعة» فيصبح اختراق نسخة واحدة اختراقًا للعنقود كله. أقل امتياز (Least Privilege) قانون الأمن الأول هنا.",
      "صلاحيات RBAC ثلاث قطع: دور (Role) قائمة أفعال مسموحة على موارد في مساحة، وربط (RoleBinding) يمنح الدور لهوية، وحساب خدمة هوية النسخ. دور يقرأ النسخ فقط في مساحة المتجر مثال ضيق صحيح، ومدير عنقود لكل شيء مثال كارثي مهما بدا مريحًا.",
      "الشبكة بين الخدمات مفتوحة افتراضيًا كما حذّرنا، وسياسة الشبكة (NetworkPolicy) جدران داخلية بالوسوم: الواجهة تكلم الخادم، والخادم يكلم القاعدة، ولا أحد يكلم القاعدة غير الخادم. اختراق واجهة لا يعني وصولًا حرًا للبيانات إن كانت الجدران صحيحة ومختبرة.",
      "معايير أمن النسخ (Pod Security Standards) تمنع تشغيلًا خطيرًا: لا مستخدم جذر داخل الحاوية، لا امتيازات نظام واسعة، نظام ملفات للقراءة فقط حيث أمكن. وصورك تُفحص ثغرات قبل النشر وتُثبّت بإصدار وبصمة، لأن صورة مخترقة تدخل بصلاحيات نسختك كلها.",
    ],
    explanationEn: [
      "Every copy runs with a service account identity carrying a token to talk to the cluster API. By default its permissions are narrow; the danger is granting your program cluster-admin “to make it work fast,” turning one copy's compromise into the whole cluster's. Least privilege is security's first law here.",
      "RBAC permissions are three pieces: a Role listing allowed verbs on resources in a namespace, a RoleBinding granting the role to an identity, and a service account as copies' identity. A role reading copies only in the store namespace is a correct narrow example; cluster-admin for everything is a disastrous example however convenient.",
      "Networking between services is open by default as we warned; a NetworkPolicy is internal walls by labels: frontend talks to API, API talks to database, nobody else talks to the database. A frontend compromise does not mean free data access if walls are correct and tested.",
      "Pod Security Standards block dangerous running: no root user inside the container, no broad system privileges, read-only filesystem where possible. Your images are vulnerability-scanned before deployment and pinned by version and digest, because a compromised image enters with all your copy's permissions.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: دور قراءة ضيق",
          en: "Start here: a narrow read-only role",
        },
        paragraphs: {
          ar: [
            "دور يقرأ نسخ مساحة sanad فقط وربطه بحساب خدمة تطبيق. لاحظ الأفعال get وlist وwatch قراءة فقط، والموارد pods فقط، والمساحة واحدة.",
            "اختبر الصلاحية بأمر auth can-i قبل الاعتماد عليها؛ الافتراض في الأمن خطأ.",
          ],
          en: [
            "A role reading copies in the sanad namespace only, bound to an app service account. Notice verbs get, list, watch are read-only, resources pods only, one namespace.",
            "Test permission with auth can-i before relying on it; assuming in security is error.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            'apiVersion: v1\nkind: ServiceAccount\nmetadata:\n  name: store-app\n  namespace: sanad\n---\napiVersion: rbac.authorization.k8s.io/v1\nkind: Role\nmetadata:\n  name: pod-reader\n  namespace: sanad\nrules:\n  - apiGroups: [""]\n    resources: ["pods"]\n    verbs: ["get", "list", "watch"]\n---\napiVersion: rbac.authorization.k8s.io/v1\nkind: RoleBinding\nmetadata:\n  name: store-app-pod-reader\n  namespace: sanad\nsubjects:\n  - kind: ServiceAccount\n    name: store-app\n    namespace: sanad\nroleRef:\n  kind: Role\n  name: pod-reader\n  apiGroup: rbac.authorization.k8s.io',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1-5) حساب خدمة store-app في مساحة sanad هوية النسخ. (6) فاصل مستندات ---. (7-11) دور pod-reader في نفس المساحة. (12) rules قواعد الصلاحية. (13) apiGroups فارغة تعني المجموعة الأساسية. (14) resources pods فقط. (15) verbs قراءة فقط get وlist وwatch. (16) فاصل. (17-21) ربط يمنح الدور. (22-25) subjects الهوية الممنوحة حساب الخدمة. (26-29) roleRef الدور الممنوح ومجموعته. لا حذف ولا أسرار ولا مساحات أخرى.",
            en: "Line by line: (1-5) service account store-app in sanad, copies' identity. (6) document separator ---. (7-11) role pod-reader in same namespace. (12) rules. (13) empty apiGroups means core group. (14) resources pods only. (15) read-only verbs get, list, watch. (16) separator. (17-21) binding granting the role. (22-25) subjects, the granted service account identity. (26-29) roleRef, the granted role and group. No deletion, no secrets, no other namespaces.",
          },
          expectedOutput:
            "serviceaccount/store-app created\nrole.rbac.authorization.k8s.io/pod-reader created\nrolebinding.rbac.authorization.k8s.io/store-app-pod-reader created",
        },
      },
      {
        title: {
          ar: "جدران شبكة بالوسوم",
          en: "Network walls by labels",
        },
        paragraphs: {
          ar: [
            "سياسة تحمي قاعدة البيانات: لا يدخلها إلا نسخ الخادم على منفذها. كل ما عداها مرفوض ضمنًا عندما توجد سياسة تختار القاعدة.",
            "اختبر الجدار من نسخة واجهة يجب أن تفشل، ومن نسخة خادم يجب أن تنجح؛ جدار بلا اختبار أمل لا أمن.",
          ],
          en: [
            "A policy protecting the database: only API copies enter on its port. Everything else is implicitly denied once a policy selects the database.",
            "Test the wall from a frontend copy, which must fail, and an API copy, which must succeed; an untested wall is hope, not security.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            "apiVersion: networking.k8s.io/v1\nkind: NetworkPolicy\nmetadata:\n  name: db-only-from-api\n  namespace: sanad\nspec:\n  podSelector:\n    matchLabels:\n      app: store\n      tier: db\n  policyTypes:\n    - Ingress\n  ingress:\n    - from:\n        - podSelector:\n            matchLabels:\n              app: store\n              tier: api\n      ports:\n        - protocol: TCP\n          port: 5432",
          explanation: {
            ar: "شرح سطرًا سطرًا: (1-5) نوع سياسة شبكة واسمها ومساحتها. (6) spec. (7-10) podSelector يختار نسخ القاعدة بوسمي app وtier=db لحمايتها. (11-12) policyTypes دخول Ingress فقط هنا. (13) ingress قواعد الداخل. (14-18) from مصدر مسموح وحيد: نسخ tier=api. (19-21) ports منفذ القاعدة 5432 ببروتوكول TCP. كل مصدر آخر مرفوض ضمنًا لوجود السياسة.",
            en: "Line by line: (1-5) network policy kind, name, namespace. (6) spec. (7-10) podSelector choosing database copies by app and tier=db to protect. (11-12) policyTypes Ingress only here. (13) ingress rules. (14-18) from, the sole allowed source: tier=api copies. (19-21) ports, database port 5432 TCP. Every other source is implicitly denied because the policy exists.",
          },
          expectedOutput:
            "networkpolicy.networking.k8s.io/db-only-from-api created",
        },
        table: {
          title: {
            ar: "قرار: طبقات حماية متجر",
            en: "Decision: store protection layers",
          },
          headers: {
            ar: ["الخطر", "الطبقة", "مثال"],
            en: ["Risk", "Layer", "Example"],
          },
          rows: [
            {
              cellsAr: [
                "نسخة مخترقة تتحكم بالعنقود",
                "RBAC أقل امتياز",
                "قراءة نسخ مساحة فقط",
              ],
              cellsEn: [
                "Compromised copy controls cluster",
                "Least-privilege RBAC",
                "Read copies in one namespace only",
              ],
            },
            {
              cellsAr: [
                "واجهة مخترقة تصل للقاعدة",
                "سياسة شبكة",
                "القاعدة من الخادم فقط",
              ],
              cellsEn: [
                "Compromised frontend reaches database",
                "Network policy",
                "Database from API only",
              ],
            },
            {
              cellsAr: [
                "حاوية بجذر وامتيازات نظام",
                "معايير أمن نسخ",
                "لا جذر وإسقاط قدرات",
              ],
              cellsEn: [
                "Root container with system privileges",
                "Pod security standards",
                "No root, drop capabilities",
              ],
            },
            {
              cellsAr: [
                "صورة بثغرات معروفة",
                "فحص وتثبيت وتحديث قاعدة",
                "فحص قبل نشر دوري",
              ],
              cellsEn: [
                "Image with known vulnerabilities",
                "Scan, pin, update base",
                "Scan before deploy, regularly",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "نسخ مقيدة وصور مفحوصة",
          en: "Restricted copies and scanned images",
        },
        paragraphs: {
          ar: [
            "في قالب النسخة سياق أمن يمنع الجذر والامتياز الزائد ويجعل نظام الملفات للقراءة فقط مع مجلد مؤقت للكتابة عند الحاجة. كثير من الصور تعمل مقيدة إن اختبرتها مبكرًا.",
            "افحص صورة بثغراتها قبل النشر بأداة فحص، وثبّت إصدارها، وحدّث قاعدتها دوريًا؛ صورة قديمة بثغرات معروفة باب مفتوح بعنوان معروف.",
          ],
          en: [
            "In the copy template a security context blocks root and excess privilege and makes the filesystem read-only with a temporary writable folder when needed. Many images run restricted if tested early.",
            "Scan an image for vulnerabilities before deployment, pin its version, and update its base regularly; an old image with known vulnerabilities is an open door at a known address.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            'securityContext:\n  runAsNonRoot: true\n  runAsUser: 10001\n  allowPrivilegeEscalation: false\n  readOnlyRootFilesystem: true\n  capabilities:\n    drop: ["ALL"]',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) securityContext سياق أمن الحاوية. (2) runAsNonRoot امنع مستخدم الجذر. (3) runAsUser رقم مستخدم عادي محدد. (4) allowPrivilegeEscalation امنع تصعيد الامتياز. (5) readOnlyRootFilesystem نظام ملفات للقراءة فقط. (6-7) capabilities drop ALL إسقاط كل قدرات نظام زائدة. قيود قد تكسر صورة تحتاج كتابة، فاختبر وأضف مجلدًا مؤقتًا محددًا لا فتحًا كاملًا.",
            en: "Line by line: (1) securityContext. (2) runAsNonRoot blocks root user. (3) runAsUser, a specific ordinary user ID. (4) allowPrivilegeEscalation false blocks escalation. (5) readOnlyRootFilesystem. (6-7) capabilities drop ALL, dropping all extra system capabilities. Restrictions may break an image needing writes, so test and add a specific temporary folder, not a full opening.",
          },
          expectedOutput: "deployment.apps/store-web configured",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "أمن: لا مدير عنقود لبرنامجك",
            en: "Security: no cluster-admin for your program",
          },
          body: {
            ar: "صلاحية واسعة «لتعمل بسرعة» تحوّل اختراق نسخة إلى اختراق عنقود. ابدأ بلا صلاحية وأضف فعلًا واحدًا مبررًا كل مرة.",
            en: "Broad permission “to work fast” turns one copy's compromise into a cluster compromise. Start with none and add one justified verb at a time.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: حساب خدمة بصلاحيات مدير عنقود",
          en: "Mistake: service account with cluster-admin",
        },
        body: {
          ar: "اختراق نسخة يصبح اختراق كل شيء؛ أقل امتياز دائمًا.",
          en: "One copy's compromise becomes everything's; least privilege always.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: سياسة شبكة بلا اختبار فشل ونجاح",
          en: "Mistake: network policy without fail-and-succeed testing",
        },
        body: {
          ar: "جدار غير مختبر قد يكون مفتوحًا أو خانقًا؛ اختبر الطرفين.",
          en: "An untested wall may be open or choking; test both sides.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: حاوية جذر بصورة قديمة غير مفحوصة",
          en: "Mistake: root container with old unscanned image",
        },
        body: {
          ar: "امتياز واسع وباب معروف؛ قيّد وافحص وحدّث.",
          en: "Broad privilege and a known door; restrict, scan, update.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: دور ضيق مختبر",
          en: "Exercise: a tested narrow role",
        },
        prompt: {
          ar: "طبّق حساب خدمة ودور قراءة نسخ وربطًا، واختبر بـauth can-i فعلًا مسموحًا وآخر ممنوعًا وسجّل النتيجتين.",
          en: "Apply a service account, pod-reading role, and binding; test with auth can-i one allowed and one forbidden verb and record both.",
        },
        requirements: {
          ar: ["قراءة نسخ مسموحة.", "حذف أو قراءة أسرار ممنوعة."],
          en: [
            "Reading copies allowed.",
            "Deletion or secret reading forbidden.",
          ],
        },
        hint: {
          ar: "auth can-i --as يختبر بهوية غيرك.",
          en: "auth can-i --as tests as another identity.",
        },
        solution: {
          language: "bash",
          code: "kubectl apply -f rbac.yaml\nkubectl auth can-i get pods -n sanad --as=system:serviceaccount:sanad:store-app\nkubectl auth can-i delete pods -n sanad --as=system:serviceaccount:sanad:store-app\nkubectl auth can-i get secrets -n sanad --as=system:serviceaccount:sanad:store-app",
          explanation: {
            ar: "نعم للقراءة ولا للحذف والأسرار؛ أقل امتياز مثبت.",
            en: "Yes to reading, no to deletion and secrets; least privilege proven.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: جدار قاعدة مختبر",
          en: "Exercise: a tested database wall",
        },
        prompt: {
          ar: "طبّق سياسة شبكة القاعدة واختبر اتصالًا من نسخة خادم ينجح ومن واجهة يفشل، وسجّل النتيجتين.",
          en: "Apply the database network policy and test connection from an API copy succeeding and a frontend copy failing; record both.",
        },
        requirements: {
          ar: ["نجاح من tier=api فقط.", "فشل من tier=web موثق."],
          en: [
            "Success from tier=api only.",
            "Documented failure from tier=web.",
          ],
        },
        hint: {
          ar: "وسوم النسخ الاختبارية هي مفتاح الجدار.",
          en: "Test copies' labels are the wall's key.",
        },
        solution: {
          language: "bash",
          code: "kubectl apply -f networkpolicy.yaml\nkubectl get networkpolicy -n sanad\nkubectl describe networkpolicy db-only-from-api -n sanad",
          explanation: {
            ar: "جدار مختبر من الطرفين أمن حقيقي لا أمل.",
            en: "A wall tested from both sides is real security, not hope.",
          },
        },
      },
    ],
    takeawaysAr: [
      "أقل امتياز لكل هوية إنسان وبرنامج.",
      "RBAC دور وربط وحساب خدمة بحدود ضيقة.",
      "سياسات شبكة جدران داخلية بالوسوم مختبرة.",
      "لا جذر ولا امتياز زائد في النسخ.",
      "صور مفحوصة مثبّتة محدثة القاعدة.",
    ],
    takeawaysEn: [
      "Least privilege for every human and program identity.",
      "RBAC is role, binding, and service account with narrow bounds.",
      "Network policies are tested internal walls by labels.",
      "No root and no excess privilege in copies.",
      "Images scanned, pinned, base updated.",
    ],
    glossary: [
      {
        term: "ServiceAccount",
        definition: {
          ar: "حساب خدمة: هوية نسخ تكلم بها API.",
          en: "Identity copies use to talk to the API.",
        },
      },
      {
        term: "RBAC",
        definition: {
          ar: "تحكم وصول بأدوار: أفعال على موارد لهويات.",
          en: "Role-based access: verbs on resources for identities.",
        },
      },
      {
        term: "NetworkPolicy",
        definition: {
          ar: "سياسة شبكة: جدران داخلية بالوسوم.",
          en: "Internal walls by labels.",
        },
      },
      {
        term: "Least privilege",
        definition: {
          ar: "أقل امتياز يكفي للمهمة فقط.",
          en: "Minimum privilege sufficient for the task.",
        },
      },
      {
        term: "Pod Security Standards",
        definition: {
          ar: "معايير تمنع تشغيل نسخ خطيرًا.",
          en: "Standards blocking dangerous copy running.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# Sanad Academy — Kubernetes demo: least privilege role\napiVersion: rbac.authorization.k8s.io/v1\nkind: Role\nmetadata: {name: pod-reader, namespace: sanad}\nrules:\n  - apiGroups: [""]\n    resources: ["pods"]\n    verbs: ["get", "list", "watch"]',
    quiz: [
      {
        questionAr:
          "برنامجك يحتاج قراءة نسخ مساحته فقط، والمطور طلب مدير عنقود. الرد المهني؟",
        questionEn:
          "Your program needs reading its namespace copies only; a developer asked cluster-admin. Professional reply?",
        optionsAr: [
          "دور قراءة ضيق مختبر بـauth can-i",
          "منح المدير لتسريع العمل",
          "حذف حساب الخدمة",
          "فتح الشبكة كلها",
        ],
        optionsEn: [
          "A narrow read role tested with auth can-i",
          "Grant admin to speed work",
          "Delete the service account",
          "Open the whole network",
        ],
        answer: 0,
        explanationAr: "أقل امتياز يمنع اختراق نسخة من ابتلاع العنقود.",
        explanationEn:
          "Least privilege stops one copy's compromise swallowing the cluster.",
      },
      {
        questionAr:
          "واجهة مخترقة تحاول كلام قاعدة البيانات مباشرة. الطبقة المصممة لمنعها؟",
        questionEn:
          "A compromised frontend tries talking to the database directly. The layer designed to stop it?",
        optionsAr: [
          "فحص جاهزية أسرع",
          "سياسة شبكة: القاعدة من الخادم فقط",
          "نسخ واجهة أكثر",
          "اسم خدمة أطول",
        ],
        optionsEn: [
          "Faster readiness probe",
          "Network policy: database from API only",
          "More frontend copies",
          "Longer service name",
        ],
        answer: 1,
        explanationAr: "جدران داخلية بالوسوم تحصر الطرق اللازمة.",
        explanationEn: "Internal label walls confine necessary paths.",
      },
      {
        questionAr: "حاوية تعمل بجذر وقدرات نظام كاملة بلا حاجة. الإصلاح؟",
        questionEn:
          "A container runs as root with full system capabilities needlessly. Fix?",
        optionsAr: [
          "زيادة نسخها",
          "حذف فحوصها",
          "سياق أمن مقيد مختبر: لا جذر وإسقاط قدرات",
          "فتح منافذ إضافية",
        ],
        optionsEn: [
          "Add copies",
          "Delete its probes",
          "Tested restricted security context: no root, drop capabilities",
          "Open extra ports",
        ],
        answer: 2,
        explanationAr: "تقييد النسخة يقلل ثمن اختراقها.",
        explanationEn: "Restricting a copy reduces its compromise cost.",
      },
      {
        questionAr: "صورة قاعدة عمرها سنة بثغرات معروفة في إنتاج. التصرف؟",
        questionEn:
          "A year-old base image with known vulnerabilities in production. Action?",
        optionsAr: [
          "تجاهل ما دامت تعمل",
          "تسميتها latest",
          "إخفاء رقم إصدارها",
          "فحص وتحديث قاعدة وإعادة نشر مختبرة",
        ],
        optionsEn: [
          "Ignore while it works",
          "Rename it latest",
          "Hide its version number",
          "Scan, update base, tested redeploy",
        ],
        answer: 3,
        explanationAr: "باب معروف العنوان لا يترك مفتوحًا.",
        explanationEn: "A door at a known address is not left open.",
      },
    ],
  },
  {
    slug: "autoscaling-scheduling",
    titleAr:
      "التوسع التلقائي (Autoscaling) والجدولة (Scheduling): نسخ بحسب الحمل وأماكن بحسب القواعد",
    titleEn: "Autoscaling and scheduling: copies by load, places by rules",
    summaryAr:
      "نسخ متجرك تزيد وقت الذروة وتنقص وقت الهدوء تلقائيًا، وتتوزع على العقد بقواعد تمنع اجتماعها في مكان واحد يسقط معًا، مع حدود موارد صادقة أساسًا للقياس.",
    summaryEn:
      "Your store copies grow at peak and shrink in calm automatically, spread across nodes by rules preventing them gathering in one place that falls together, with honest resource bounds as the measurement base.",
    duration: "95 دقيقة",
    source: "https://kubernetes.io/docs/concepts/workloads/autoscaling/",
    prerequisitesAr: [
      "فحوص وموارد وطلبات صادقة ونشر.",
      "مقاييس واستهلاك من درس المراقبة.",
    ],
    prerequisitesEn: [
      "Probes, resources, honest requests, deployment.",
      "Metrics and consumption from observability.",
    ],
    objectivesAr: [
      "شرح توسع أفقي HPA بمقياس وحدود وهدف.",
      "ربط HPA بنشر وطلبات موارد صحيحة.",
      "شرح توسع عمودي VPA ومتى يناسب ومتى يتعارض.",
      "توزيع نسخ بقواعد ضد التجمع وقيود عقد.",
      "تشخيص توسع لا يتحرك: مقاييس وطلبات وحدود.",
    ],
    objectivesEn: [
      "Explain horizontal autoscaling HPA with metric, bounds, target.",
      "Attach HPA to a deployment with correct resource requests.",
      "Explain vertical autoscaling VPA, when it fits and conflicts.",
      "Spread copies with anti-affinity and node constraints.",
      "Diagnose autoscaling that will not move: metrics, requests, bounds.",
    ],
    explanationAr: [
      "ذروة بيع ترفع حمل الواجهة فتختنق ثلاث نسخ، وليل هادئ يهدر عشر نسخ خاملة. التوسع الأفقي (Horizontal Pod Autoscaler أو HPA) يراقب مقياسًا كاستهلاك المعالج نسبة لطلبك، فيزيد النسخ عند تجاوز هدف وينقصها عند الهدوء، ضمن حدين أدنى وأقصى تضعهما أنت.",
      "HPA بلا طلبات موارد صادقة أعمى: نسبة الاستهلاك تحسب من الطلب، فطلب خيالي صغير يجعل النسبة مرعبة دائمًا وطلب ضخم يجعلها مطمئنة كاذبة. وبلا خدمة مقاييس لا أرقام أصلًا. التوسع ثمرة انضباط موارد ومراقبة سابقين لا زر سحري.",
      "التوسع العمودي (Vertical Pod Autoscaler أو VPA) يكبّر طلبات النسخة نفسها بدل عددها، ويناسب أعمالًا لا تتعدد نسخها بسهولة، لكنه قد يعيد تشغيل النسخ لتطبيق حجم جديد ويتعارض مع HPA على مقياس المعالج نفسه. اختر أفقيًا للخدمات عديمة الحالة غالبًا، وعموديًا بحذر وقياس.",
      "أين تسكن النسخ قرار بقاء: ثلاث نسخ على عقدة واحدة تسقط معًا عند عطلها، فتوزيع ضد التجمع (Anti-Affinity) وقواعد انتشار تفرقها على عقد ومناطق. وقيود عقد (Node Affinity) ووصمات (Taints) توجه أعمالًا خاصة لأجهزة خاصة كمعالجات رسومية وتمنع غيرها عنها.",
    ],
    explanationEn: [
      "A sales peak raises frontend load choking three copies; a quiet night wastes ten idle copies. The Horizontal Pod Autoscaler (HPA) watches a metric like CPU use relative to your request, adding copies above a target and removing in calm, within minimum and maximum bounds you set.",
      "HPA without honest resource requests is blind: usage percentage is computed from the request, so a tiny fantasy request makes the ratio always terrifying and a huge one falsely calm. Without a metrics service there are no numbers at all. Autoscaling is the fruit of prior resource and observability discipline, not a magic button.",
      "The Vertical Pod Autoscaler (VPA) enlarges a copy's own requests instead of count, suiting work whose copies do not multiply easily, but it may restart copies to apply new size and conflicts with HPA on the same CPU metric. Choose horizontal for stateless services usually, vertical carefully with measurement.",
      "Where copies live is a survival decision: three copies on one node fall together at its failure, so anti-affinity and spread rules scatter them across nodes and zones. Node affinity and taints direct special work to special machines like GPUs and keep others away.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: توسع واجهة بحسب المعالج",
          en: "Start here: frontend autoscaling by CPU",
        },
        paragraphs: {
          ar: [
            "HPA يراقب معالج واجهة المتجر نسبة لطلبها، ويحرك النسخ بين حدين. تأكد أولًا أن طلبات موارد النشر موجودة وصادقة وأن خدمة مقاييس تعمل.",
            "راقب HPA ونسخه أثناء حمل تجريبي؛ التوسع يحتاج دقائق قياس لا ثواني حماس.",
          ],
          en: [
            "HPA watches store frontend CPU relative to its request and moves copies between bounds. First confirm deployment resource requests exist honestly and a metrics service runs.",
            "Watch HPA and copies during practice load; autoscaling needs measurement minutes, not excitement seconds.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            "apiVersion: autoscaling/v2\nkind: HorizontalPodAutoscaler\nmetadata:\n  name: store-web\n  namespace: sanad\nspec:\n  scaleTargetRef:\n    apiVersion: apps/v1\n    kind: Deployment\n    name: store-web\n  minReplicas: 2\n  maxReplicas: 10\n  metrics:\n    - type: Resource\n      resource:\n        name: cpu\n        target:\n          type: Utilization\n          averageUtilization: 70",
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) apiVersion مجموعة التوسع. (2) kind HPA موسّع أفقي. (3-5) الاسم والمساحة. (6) spec. (7-10) scaleTargetRef الهدف: نشر store-web. (11) minReplicas حد أدنى نسختان للبقاء. (12) maxReplicas سقف عشر نسخ للثمن والحماية. (13-17) metrics مقياس مورد المعالج cpu. (18-20) target هدف استهلاك متوسط 70% من الطلب. فوق الهدف يزيد وتحت الهدوء ينقص تدريجيًا.",
            en: "Line by line: (1) autoscaling apiVersion. (2) kind HPA. (3-5) name and namespace. (6) spec. (7-10) scaleTargetRef: deployment store-web. (11) minReplicas two for survival. (12) maxReplicas ceiling ten for cost and protection. (13-17) metrics: CPU resource metric. (18-20) target average utilization 70% of request. Above target it adds; in calm it gradually removes.",
          },
          expectedOutput:
            "horizontalpodautoscaler.autoscaling/store-web created\nNAME        REFERENCE             TARGETS   MINPODS   MAXPODS   REPLICAS\nstore-web   Deployment/store-web  12%/70%   2         10        3",
        },
      },
      {
        title: {
          ar: "فرّق النسخ حتى لا تسقط معًا",
          en: "Scatter copies so they do not fall together",
        },
        paragraphs: {
          ar: [
            "قاعدة انتشار تفضّل عقدًا مختلفة لنسخ الواجهة. على عنقودك المحلي عقدة واحدة فالتفضيل لا يمنع التشغيل، وفي إنتاج متعدد العقد يصبح بقاء حقيقيًا.",
            "اجعلها تفضيلًا لا شرطًا صارمًا حيث البقاء أهم من التوزيع المثالي، وشرطًا حيث اجتماع النسخ خطر مقبول؟ فكّر بالثمن دائمًا.",
          ],
          en: [
            "A spread rule preferring different nodes for frontend copies. Your local cluster has one node so preference does not block running; in multi-node production it becomes real survival.",
            "Make it preference, not hard requirement, where survival matters more than perfect spread, and requirement where gathering copies is an unacceptable risk—always think of the price.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            "affinity:\n  podAntiAffinity:\n    preferredDuringSchedulingIgnoredDuringExecution:\n      - weight: 100\n        podAffinityTerm:\n          labelSelector:\n            matchLabels:\n              app: store\n              tier: web\n          topologyKey: kubernetes.io/hostname",
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) affinity قواعد قرب وبعد في قالب النسخة. (2) podAntiAffinity ابتعد عن نسخ مشابهة. (3) preferred تفضيل عند الجدولة لا شرط يمنع التشغيل. (4) weight قوة التفضيل القصوى هنا. (5-9) podAffinityTerm نسخ الواجهة بوسميها هي ما تبتعد عنه. (10) topologyKey اسم العقدة معيار التفرقة: عقد مختلفة مفضلة. سقوط عقدة يفقد نسخة لا الخدمة كلها.",
            en: "Line by line: (1) affinity, closeness rules in the copy template. (2) podAntiAffinity, stay away from similar copies. (3) preferred during scheduling, not a blocking requirement. (4) weight, maximum preference strength here. (5-9) podAffinityTerm: frontend copies by their labels are what to avoid. (10) topologyKey hostname: different nodes preferred. A node fall loses a copy, not the whole service.",
          },
          expectedOutput: "deployment.apps/store-web configured",
        },
        table: {
          title: {
            ar: "قرار: أفقي أم عمودي أم ثابت؟",
            en: "Decision: horizontal, vertical, or fixed?",
          },
          headers: {
            ar: ["الحمل", "الاختيار", "لماذا"],
            en: ["Load", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "واجهة عديمة حالة ذروات متغيرة",
                "HPA أفقي",
                "نسخ تزيد وتنقص بالحمل",
              ],
              cellsEn: [
                "Stateless frontend, varying peaks",
                "Horizontal HPA",
                "Copies grow and shrink with load",
              ],
            },
            {
              cellsAr: [
                "عمل واحد لا يتعدد ويحتاج حجمًا",
                "VPA عمودي بحذر",
                "طلبات أكبر لا نسخ أكثر",
              ],
              cellsEn: [
                "Single work not multiplying, needs size",
                "Vertical VPA carefully",
                "Bigger requests, not more copies",
              ],
            },
            {
              cellsAr: [
                "حمل ثابت معروف صغير",
                "عدد ثابت مدروس",
                "بساطة بلا قياس زائد",
              ],
              cellsEn: [
                "Known small steady load",
                "Considered fixed count",
                "Simplicity without excess measurement",
              ],
            },
            {
              cellsAr: [
                "عنق زجاجة قاعدة بيانات",
                "إصلاح القاعدة لا توسع واجهة",
                "نسخ أكثر تخنقها أكثر",
              ],
              cellsEn: [
                "Database bottleneck",
                "Fix database, not frontend scaling",
                "More copies choke it more",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "توسع لا يتحرك: تشخيص",
          en: "Autoscaling will not move: diagnosis",
        },
        paragraphs: {
          ar: [
            "افحص بالترتيب: هل خدمة المقاييس تعطي أرقامًا؟ هل طلبات الموارد موجودة؟ هل الهدف والحدود منطقية؟ هل النسخ جاهزة أصلًا؟ وصف HPA يعرض مقاييسه الحالية وأحداث قراره.",
            "لا ترفع الحد الأقصى عشوائيًا عند بطء؛ قد يكون عنق الزجاجة قاعدة بيانات لا عدد واجهات، فتزيد نسخًا تخنق القاعدة أكثر.",
          ],
          en: [
            "Check in order: does the metrics service give numbers, do resource requests exist, are target and bounds sane, are copies ready at all? Describing HPA shows current metrics and decision events.",
            "Do not raise the maximum randomly at slowness; the bottleneck may be the database, not frontend count, so more copies choke the database further.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "kubectl get hpa store-web -n sanad\nkubectl describe hpa store-web -n sanad | tail -25\nkubectl top pods -n sanad",
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) اعرض HPA وهدفه الحالي والنسخ. (2) صفه وآخر أسطره حيث المقاييس وأحداث التوسع أو تعذره. (3) استهلاك النسخ الفعلي للمقارنة بطلباتها. ثلاث إجابات تحدد هل العطل قياس أم طلب أم حد أم عنق زجاجة آخر.",
            en: "Line by line: (1) list HPA, current target, copies. (2) describe it, last lines where metrics and scaling events or inability are. (3) actual copy consumption versus requests. Three answers determine whether the fault is measurement, request, bound, or another bottleneck.",
          },
          expectedOutput:
            "NAME        REFERENCE             TARGETS   MINPODS   MAXPODS   REPLICAS\nstore-web   Deployment/store-web  12%/70%   2         10        3",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "تحذير: سقف توسع يحمي فاتورتك",
            en: "Warning: a scaling ceiling protects your bill",
          },
          body: {
            ar: "حد أقصى مدروس يمنع حملًا خاطئًا أو هجومًا من صنع نسخ بلا نهاية وثمن بلا سقف. التوسع بلا سقف مخاطرة مالية وتشغيلية.",
            en: "A considered maximum prevents wrong load or an attack creating endless copies and uncapped cost. Uncapped autoscaling is a financial and operational risk.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: HPA بلا طلبات موارد صادقة",
          en: "Mistake: HPA without honest resource requests",
        },
        body: {
          ar: "نسبة بلا أساس؛ قس واطلب بصدق أولًا.",
          en: "A ratio without a base; measure and request honestly first.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: توسع بلا حد أقصى",
          en: "Mistake: autoscaling with no maximum",
        },
        body: {
          ar: "ثمن وحمل بلا سقف؛ ضع حدًا مدروسًا.",
          en: "Uncapped cost and load; set a considered bound.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: نسخ كلها على عقدة واحدة",
          en: "Mistake: all copies on one node",
        },
        body: {
          ar: "سقوط واحد يفقد الخدمة؛ فرّق بقواعد انتشار.",
          en: "One fall loses the service; scatter with spread rules.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: HPA موثق الأساس",
          en: "Exercise: HPA with documented base",
        },
        prompt: {
          ar: "تحقق من طلبات موارد نشر الواجهة، وطبّق HPA بحدين وهدف، واعرضه وصفه وسجّل مقياسه الحالي.",
          en: "Verify frontend deployment resource requests, apply HPA with bounds and target, list and describe it, record its current metric.",
        },
        requirements: {
          ar: ["طلبات موجودة قبل HPA.", "حد أدنى وأقصى مبرران."],
          en: ["Requests exist before HPA.", "Justified minimum and maximum."],
        },
        hint: {
          ar: "مثال الدرس بداية قياس.",
          en: "The lesson example is a measurement start.",
        },
        solution: {
          language: "bash",
          code: "kubectl apply -f hpa.yaml\nkubectl get hpa store-web -n sanad\nkubectl describe hpa store-web -n sanad | tail -25",
          explanation: {
            ar: "توسع مبني على قياس وطلب صادق وحدود.",
            en: "Autoscaling built on measurement, honest request, and bounds.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: انتشار نسخ مبرر",
          en: "Exercise: justified copy spread",
        },
        prompt: {
          ar: "أضف قاعدة ضد تجمع تفضيلية لنشر الواجهة واشرح ثمن جعلها شرطًا صارمًا في عنقود عقدة واحدة ومتعدد العقد.",
          en: "Add a preferred anti-affinity rule to the frontend deployment and explain the price of making it a hard requirement on one-node and multi-node clusters.",
        },
        requirements: {
          ar: ["تفضيل لا شرط في ملفك.", "شرح ثمن مكتوب للحالتين."],
          en: [
            "Preference, not requirement, in your file.",
            "Written price explanation for both cases.",
          ],
        },
        hint: {
          ar: "البقاء أهم من توزيع مثالي غالبًا.",
          en: "Survival usually matters more than perfect spread.",
        },
        solution: {
          language: "bash",
          code: "kubectl apply -f deployment.yaml\nkubectl rollout status deployment/store-web -n sanad\nkubectl get pods -n sanad -o wide",
          explanation: {
            ar: "نسخ مفرقة تنجو من سقوط عقدة.",
            en: "Scattered copies survive a node fall.",
          },
        },
      },
    ],
    takeawaysAr: [
      "HPA يزيد النسخ بالحمل وينقصها بالهدوء ضمن حدين.",
      "طلبات موارد صادقة ومقاييس أساس أي توسع.",
      "VPA يكبّر النسخة وHPA يكثّرها؛ لا تخلط بلا قياس.",
      "فرّق النسخ على عقد حتى لا تسقط معًا.",
      "عنق زجاجة قاعدة لا يعالجه توسع واجهة.",
    ],
    takeawaysEn: [
      "HPA adds copies with load and removes in calm within bounds.",
      "Honest resource requests and metrics base all autoscaling.",
      "VPA enlarges a copy, HPA multiplies it; do not mix unmeasured.",
      "Scatter copies across nodes so they do not fall together.",
      "A database bottleneck is not cured by frontend scaling.",
    ],
    glossary: [
      {
        term: "HPA",
        definition: {
          ar: "موسّع أفقي يحرّك عدد النسخ بمقياس.",
          en: "Horizontal autoscaler moving copy count by metric.",
        },
      },
      {
        term: "VPA",
        definition: {
          ar: "موسّع عمودي يكبّر طلبات النسخة نفسها.",
          en: "Vertical autoscaler enlarging a copy's requests.",
        },
      },
      {
        term: "Anti-affinity",
        definition: {
          ar: "قاعدة إبعاد نسخ متشابهة عن مكان واحد.",
          en: "Rule keeping similar copies from one place.",
        },
      },
      {
        term: "Taint",
        definition: {
          ar: "وصمة عقدة تمنع نسخًا لا تتحملها.",
          en: "Node mark repelling copies that do not tolerate it.",
        },
      },
      {
        term: "Utilization target",
        definition: {
          ar: "هدف استهلاك نسبة لطلب الموارد.",
          en: "Consumption target relative to resource request.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — Kubernetes demo: autoscaling\napiVersion: autoscaling/v2\nkind: HorizontalPodAutoscaler\nmetadata: {name: store-web, namespace: sanad}\nspec:\n  scaleTargetRef: {apiVersion: apps/v1, kind: Deployment, name: store-web}\n  minReplicas: 2\n  maxReplicas: 10\n  metrics:\n    - type: Resource\n      resource:\n        name: cpu\n        target: {type: Utilization, averageUtilization: 70}",
    quiz: [
      {
        questionAr: "HPA لا يتحرك والمقاييس تظهر مجهولة. أول فحص؟",
        questionEn: "HPA will not move and metrics show unknown. First check?",
        optionsAr: [
          "خدمة مقاييس وطلبات موارد النسخ",
          "اسم المتجر",
          "عدد الوسوم",
          "لون اللوحة",
        ],
        optionsEn: [
          "Metrics service and copy resource requests",
          "Store name",
          "Label count",
          "Dashboard color",
        ],
        answer: 0,
        explanationAr: "بلا أرقام أو أساس طلب لا قرار توسع.",
        explanationEn:
          "Without numbers or a request base, no scaling decision.",
      },
      {
        questionAr: "ذروة بيع واجهة عديمة حالة. التوسع الأنسب؟",
        questionEn: "Sales peak on a stateless frontend. Fitting autoscaling?",
        optionsAr: [
          "VPA وحده دائمًا",
          "HPA أفقي بحدين وهدف معالج",
          "عدد ثابت صغير",
          "حذف فحوص الجاهزية",
        ],
        optionsEn: [
          "VPA alone always",
          "Horizontal HPA with bounds and CPU target",
          "Small fixed count",
          "Delete readiness probes",
        ],
        answer: 1,
        explanationAr: "نسخ متطابقة تزيد بالحمل وتنقص بالهدوء.",
        explanationEn: "Identical copies grow with load, shrink in calm.",
      },
      {
        questionAr: "ثلاث نسخ على عقدة واحدة سقطت فماتت الخدمة. الوقاية؟",
        questionEn:
          "Three copies on one node fell and the service died. Prevention?",
        optionsAr: [
          "نسخ أكثر على نفس العقدة",
          "طلبات أصغر فقط",
          "قواعد انتشار ضد تجمع على عقد مختلفة",
          "اسم خدمة جديد",
        ],
        optionsEn: [
          "More copies on the same node",
          "Only smaller requests",
          "Spread anti-affinity across different nodes",
          "A new service name",
        ],
        answer: 2,
        explanationAr: "التفرقة بقاء عند سقوط مكان واحد.",
        explanationEn: "Scattering is survival when one place falls.",
      },
      {
        questionAr: "بطء سببه قاعدة مختنقة ورفعت نسخ الواجهة فازداد. الدرس؟",
        questionEn:
          "Slowness from a choked database worsened by raising frontend copies. Lesson?",
        optionsAr: [
          "ارفع النسخ أكثر دائمًا",
          "احذف القاعدة",
          "أوقف المراقبة",
          "عالج عنق الزجاجة الحقيقي لا توسع ما قبله",
        ],
        optionsEn: [
          "Always raise copies more",
          "Delete the database",
          "Stop observability",
          "Treat the real bottleneck, not scale what precedes it",
        ],
        answer: 3,
        explanationAr: "توسع خاطئ يضخّم الاختناق.",
        explanationEn: "Wrong scaling amplifies choking.",
      },
    ],
  },
  {
    slug: "upgrades-backup-disaster-recovery",
    titleAr:
      "ترقيات ونسخ احتياطي واستعادة (Upgrades, Backup & Disaster Recovery): تغيير بلا كسر وعودة مجربة",
    titleEn:
      "Upgrades, backup, and disaster recovery: change without breaking, drilled return",
    summaryAr:
      "عنقودك يتغير ويكبر ويحتاج ترقيات آمنة ونسخًا احتياطيًا لبياناته وحالته، وخطة استعادة مجربة بأهداف زمن وفقد واضحة، لا أملًا عند الكارثة.",
    summaryEn:
      "Your cluster changes and grows and needs safe upgrades, backup of its data and state, and a drilled recovery plan with clear time and loss objectives—not hope during disaster.",
    duration: "100 دقيقة",
    source:
      "https://kubernetes.io/docs/tasks/administer-cluster/cluster-upgrade/",
    prerequisitesAr: [
      "تخزين دائم وHelm وإصدارات ومراقبة.",
      "فهم etcd دفتر حالة العنقود.",
    ],
    prerequisitesEn: [
      "Persistent storage, Helm releases, observability.",
      "etcd as the cluster state ledger.",
    ],
    objectivesAr: [
      "شرح ترقية عنقود آمنة بخطوات ونسخة احتياطية قبلها.",
      "تمييز نسخ بيانات ونسخ حالة عنقود وملفات وصف.",
      "تعريف RTO وRPO بلغة عمل واضحة.",
      "تمرين استعادة في مساحة أو عنقود تجريبي والتحقق.",
      "خطة كوارث بمسؤوليات وترتيب استعادة خدمات.",
    ],
    objectivesEn: [
      "Explain a safe cluster upgrade with steps and pre-backup.",
      "Distinguish data backup, cluster-state backup, and description files.",
      "Define RTO and RPO in clear business language.",
      "Drill restore in a practice namespace or cluster and verify.",
      "A disaster plan with responsibilities and service restore order.",
    ],
    explanationAr: [
      "Kubernetes يصدر إصدارات جديدة بانتظام وإصلاحات أمنية، والبقاء على قديم مخاطرة والقفز بلا خطة مخاطرة أخرى. ترقية آمنة: اقرأ ملاحظات الإصدار، انسخ احتياطيًا، رقِّ بيئة اختبار، ثم مستوى التحكم فالعقد واحدة واحدة مع مراقبة، وتراجع مخطط إن ساءت الأمور. في العنقود المُدار سحابيًا المزود يقود كثيرًا من هذا وتختار أنت التوقيت والتحقق.",
      "ثلاثة أشياء تُنسخ ولا يغني واحد عن آخر: بيانات التطبيق على الأقراص، وحالة العنقود في etcd أو عبر أدوات نسخ كائنات، وملفات الوصف في مستودع Git. ملفاتك تعيد بناء البنية، وبياناتك تعيد المتجر، وحالة العنقود تعيد ما لا في الملفات كأسرار وحالات إصدارات. نسخ بلا استعادة مجربة أمل لا نسخ.",
      "هدف زمن الاستعادة (RTO) كم تقبل أن تبقى الخدمة واقفة، وهدف نقطة الاستعادة (RPO) كم بيانات تقبل فقدها زمنيًا. متجر يقبل ساعة توقف وخمس دقائق بيانات يصمم نسخًا وتكرارًا مختلفًا عن أرشيف يقبل يومًا. الأهداف قرار عمل بثمن، لا رقم تقني يختاره المهندس وحده.",
      "تمرين الاستعادة دوري في بيئة معزولة: استعد نسخة، شغّل الخدمة، تحقق من بيانات وطلبات، وقس الزمن الفعلي وقارنه بهدفك. كارثة أول مرة تجرب فيها الاستعادة هي أسوأ وقت للتعلم، وخطة مكتوبة بمسؤوليات وترتيب خدمات تمنع ارتجالًا مذعورًا.",
    ],
    explanationEn: [
      "Kubernetes releases new versions and security fixes regularly; staying old is a risk and jumping unplanned is another. A safe upgrade: read release notes, back up, upgrade a test environment, then control plane and nodes one by one with watching, and a planned rollback if things go bad. In a managed cloud cluster the provider leads much of this; you choose timing and verification.",
      "Three things are backed up, none replacing another: application data on disks, cluster state in etcd or object-backup tools, and description files in a Git repository. Files rebuild structure, data restores the store, cluster state restores what files lack like secrets and release states. Backup without drilled restore is hope, not backup.",
      "Recovery time objective (RTO) is how long service may stay down; recovery point objective (RPO) is how much data loss in time you accept. A store accepting one hour down and five minutes of data designs backup and replication differently from an archive accepting a day. Objectives are business decisions with a price, not a technical number the engineer chooses alone.",
      "Restore drills are periodic in an isolated environment: restore a backup, run the service, verify data and requests, measure actual time against your objective. A disaster is the worst first time to try restoring, and a written plan with responsibilities and service order prevents panicked improvisation.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: جرد ما يجب نسخه",
          en: "Start here: inventory what must be backed up",
        },
        paragraphs: {
          ar: [
            "اسرد كائنات مساحة متجرك وأقراصها وإصدارات Helm فيها، وصنّف كل عنصر: ملف وصف في Git أم بيانات قرص أم حالة عنقود. الجرد أول خطة نسخ صادقة.",
            "لاحظ ما لا تعرف مصدر استعادته؛ هذه فجواتك قبل الكارثة لا بعدها.",
          ],
          en: [
            "List your store namespace objects, disks, and Helm releases, classifying each: description file in Git, disk data, or cluster state. Inventory is the first honest backup plan.",
            "Notice what you do not know a restore source for; those are your gaps before disaster, not after.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "kubectl get all,pvc,ingress,configmap -n sanad\nhelm list -n sanad\nkubectl get pv",
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) كائنات مساحة sanad وأقراص مطالباتها وبواباتها وإعداداتها. (2) إصدارات Helm وحالتها وتاريخها. (3) الأقراص الفعلية وسعاتها وحالتها. جرد بثلاثة أوامر يرسم خريطة ما تحميه وما ينقصك.",
            en: "Line by line: (1) sanad namespace objects, claim disks, gateways, config. (2) Helm releases, status, history. (3) actual disks, capacities, status. A three-command inventory maps what you protect and what you lack.",
          },
          expectedOutput:
            "NAME                         READY   STATUS\npod/store-web-7d9c8f6b5-abc12 1/1    Running",
        },
      },
      {
        title: {
          ar: "نسخ وصف وبيانات بلا أسرار مكشوفة",
          en: "Back up description and data without exposed secrets",
        },
        paragraphs: {
          ar: [
            "تصدير كائنات مساحة لملف نسخ احتياطي تعليمي، مع تنبيه أن الأسرار لا تُصدّر نصيًا إلى ملفات عادية. في الإنتاج أداة نسخ متخصصة تشفّر وتجدول وتحتفظ بنسخ خارج العنقود.",
            "اختبر ملف النسخ بقراءته وتطبيقه في مساحة تجريبية معزولة، لا بافتراض سلامته.",
          ],
          en: [
            "Export namespace objects to a teaching backup file, noting secrets are never exported as plain text to ordinary files. In production a specialized backup tool encrypts, schedules, and retains copies outside the cluster.",
            "Test the backup file by reading it and applying in an isolated practice namespace, not assuming its soundness.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            'kubectl get deployment,service,ingress,configmap -n sanad -o yaml > store-backup.yaml\nwc -l store-backup.yaml\ngrep -c "^kind:" store-backup.yaml',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) صدّر وصف نشر وخدمة وبوابة وإعدادات مساحة sanad إلى ملف YAML، دون أسرار عمدًا. (2) عدّ أسطر الملف للتأكد أنه غير فارغ. (3) عدّ الكائنات المصدرة. نسخ تعليمي بسيط، والإنتاجي مشفر مجدول خارج العنقود مع احتفاظ وتمرين.",
            en: "Line by line: (1) export deployment, service, gateway, config description from sanad to YAML, deliberately without secrets. (2) count file lines confirming non-empty. (3) count exported objects. A simple teaching backup; production is encrypted, scheduled, outside the cluster, with retention and drills.",
          },
          expectedOutput: "420 store-backup.yaml\n6",
        },
        table: {
          title: {
            ar: "قرار: أهداف استعادة بحسب العمل",
            en: "Decision: recovery objectives by business need",
          },
          headers: {
            ar: ["العمل", "RTO توقف مقبول", "RPO فقد مقبول"],
            en: ["Business", "Acceptable downtime RTO", "Acceptable loss RPO"],
          },
          rows: [
            {
              cellsAr: ["متجر بيع مباشر", "ساعة", "5 دقائق طلبات"],
              cellsEn: ["Live sales store", "One hour", "5 minutes of orders"],
            },
            {
              cellsAr: ["مدونة محتوى", "يوم", "يوم منشورات"],
              cellsEn: ["Content blog", "One day", "One day of posts"],
            },
            {
              cellsAr: ["نظام دفع حساس", "دقائق", "صفر تقريبًا"],
              cellsEn: ["Sensitive payment system", "Minutes", "Near zero"],
            },
            {
              cellsAr: ["بيئة تطوير", "أيام", "أسبوع تجارب"],
              cellsEn: [
                "Development environment",
                "Days",
                "A week of experiments",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "تمرين استعادة مقاس بالزمن",
          en: "A timed restore drill",
        },
        paragraphs: {
          ar: [
            "استعد وصفك في مساحة تجريبية جديدة، شغّل خدمة، اطلب صفحة، وقس الزمن من البدء للعمل. قارنه بهدف RTO متجرك واكتب الفجوة وخطة سدها.",
            "احذف مساحة التمرين بعد التوثيق؛ تمرين نظيف لا يترك فوضى ولا بيانات تجريبية مكشوفة.",
          ],
          en: [
            "Restore your description into a new practice namespace, run a service, fetch a page, and measure time from start to working. Compare with your store RTO and write the gap and its closing plan.",
            "Delete the drill namespace after documenting; a clean drill leaves no mess or exposed practice data.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "kubectl create namespace sanad-drill\nkubectl apply -n sanad-drill -f store-backup.yaml\nkubectl get pods -n sanad-drill\nkubectl delete namespace sanad-drill",
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) أنشئ مساحة تمرين معزولة. (2) طبّق ملف النسخ فيها. (3) اعرض نسخها حتى تعمل وتحقق من خدمة. (4) احذف مساحة التمرين كاملة بعد التوثيق. زمن هذه الخطوات ونجاحها هو حقيقة استعدادك لا ادعاؤه.",
            en: "Line by line: (1) create an isolated drill namespace. (2) apply the backup file there. (3) list its copies until working and verify a service. (4) delete the whole drill namespace after documenting. These steps' time and success are your readiness truth, not its claim.",
          },
          expectedOutput:
            'namespace/sanad-drill created\nnamespace "sanad-drill" deleted',
        },
        callout: {
          kind: "tip",
          title: {
            ar: "تحذير: نسخ بلا تمرين استعادة أمل",
            en: "Warning: backup without restore drill is hope",
          },
          body: {
            ar: "أول استعادة حقيقية يجب ألا تكون يوم الكارثة. تمرّن دوريًا وقس الزمن ووثّق الفجوات وأصلحها.",
            en: "The first real restore must not be disaster day. Drill periodically, measure time, document gaps, and fix them.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: ترقية إنتاج بلا نسخ واختبار",
          en: "Mistake: production upgrade without backup and testing",
        },
        body: {
          ar: "ملاحظات إصدار ونسخ وبيئة اختبار قبل لمس الإنتاج.",
          en: "Release notes, backup, and test environment before touching production.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: ملفات Git وحدها نسخًا كاملًا",
          en: "Mistake: Git files alone as complete backup",
        },
        body: {
          ar: "البيانات والأسرار وحالة الإصدارات خارج الملفات؛ انسخ الطبقات الثلاث.",
          en: "Data, secrets, and release states are outside files; back up all three layers.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: أهداف استعادة بلا قياس تمرين",
          en: "Mistake: recovery objectives without drill measurement",
        },
        body: {
          ar: "هدف لا يقاس ادعاء؛ تمرّن وقارن ووثّق فجوة.",
          en: "An unmeasured objective is a claim; drill, compare, document the gap.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: جرد وخطة نسخ ثلاثية",
          en: "Exercise: inventory and three-layer backup plan",
        },
        prompt: {
          ar: "اجرد كائنات وأقراص وإصدارات مساحتك وصنّفها وصفًا وبيانات وحالة، واكتب مصدر استعادة كل طبقة.",
          en: "Inventory your namespace objects, disks, and releases, classify description, data, and state, and write each layer's restore source.",
        },
        requirements: {
          ar: ["ثلاث طبقات مصنفة.", "فجوة واحدة على الأقل مسماة وخطة سدها."],
          en: [
            "Three classified layers.",
            "At least one named gap with closing plan.",
          ],
        },
        hint: {
          ar: "أوامر الجرد في الدرس بداية.",
          en: "Lesson inventory commands are the start.",
        },
        solution: {
          language: "bash",
          code: "kubectl get all,pvc,ingress,configmap -n sanad\nhelm list -n sanad\nkubectl get pv",
          explanation: {
            ar: "خريطة حماية صادقة قبل شراء أدوات.",
            en: "An honest protection map before buying tools.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: استعادة مقاسة موثقة",
          en: "Exercise: timed documented restore",
        },
        prompt: {
          ar: "صدّر وصفًا بلا أسرار واستعده في مساحة تمرين وقس الزمن وتحقق من خدمة ثم احذف المساحة ووثّق.",
          en: "Export description without secrets, restore into a drill namespace, measure time, verify a service, delete the namespace, and document.",
        },
        requirements: {
          ar: ["زمن فعلي مسجل.", "مقارنة بهدف RTO مكتوب."],
          en: ["Actual time recorded.", "Comparison with a written RTO."],
        },
        hint: {
          ar: "ساعة توقيت وملاحظات تكفيان.",
          en: "A timer and notes suffice.",
        },
        solution: {
          language: "bash",
          code: "kubectl get deployment,service,ingress,configmap -n sanad -o yaml > store-backup.yaml\nkubectl create namespace sanad-drill\nkubectl apply -n sanad-drill -f store-backup.yaml\nkubectl get pods -n sanad-drill\nkubectl delete namespace sanad-drill",
          explanation: {
            ar: "استعداد مقاس لا مدّعى.",
            en: "Measured readiness, not claimed.",
          },
        },
      },
    ],
    takeawaysAr: [
      "ترقية آمنة: ملاحظات ونسخ واختبار وتدرج ومراقبة.",
      "انسخ وصفًا وبيانات وحالة عنقود؛ لا طبقة تغني عن أخرى.",
      "RTO زمن توقف مقبول وRPO فقد مقبول بقرار عمل.",
      "تمرين استعادة دوري مقاس في عزلة.",
      "خطة كوارث بمسؤوليات وترتيب خدمات مكتوبة.",
    ],
    takeawaysEn: [
      "Safe upgrade: notes, backup, testing, gradual rollout, watching.",
      "Back up description, data, and cluster state; no layer replaces another.",
      "RTO acceptable downtime and RPO acceptable loss are business decisions.",
      "Periodic timed restore drills in isolation.",
      "Disaster plan with written responsibilities and service order.",
    ],
    glossary: [
      {
        term: "RTO",
        definition: {
          ar: "هدف زمن استعادة: توقف مقبول للعمل.",
          en: "Recovery time objective: acceptable downtime.",
        },
      },
      {
        term: "RPO",
        definition: {
          ar: "هدف نقطة استعادة: فقد بيانات مقبول زمنيًا.",
          en: "Recovery point objective: acceptable data loss in time.",
        },
      },
      {
        term: "etcd backup",
        definition: {
          ar: "نسخ دفتر حالة العنقود لاستعادة بنيته.",
          en: "Backing up the cluster state ledger to restore structure.",
        },
      },
      {
        term: "Restore drill",
        definition: {
          ar: "تمرين استعادة معزول مقاس بالزمن.",
          en: "Isolated timed restore practice.",
        },
      },
      {
        term: "Managed cluster",
        definition: {
          ar: "عنقود مُدار يقود المزود ترقياته وبنيته.",
          en: "Cluster whose provider leads upgrades and infrastructure.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — Kubernetes demo: backup inventory\nkubectl get all,pvc,ingress,configmap -n sanad\nhelm list -n sanad\nkubectl get pv\n# Description + data + state: three layers.",
    quiz: [
      {
        questionAr: "ملفات وصفك في Git كاملة، هل متجرك محمي كليًا؟",
        questionEn:
          "Your description files in Git are complete—is your store fully protected?",
        optionsAr: [
          "لا، البيانات والأسرار وحالة الإصدارات طبقات أخرى",
          "نعم، الملفات هي كل شيء",
          "نعم إن كان المستودع خاصًا",
          "يكفي اسم الحزمة",
        ],
        optionsEn: [
          "No, data, secrets, and release states are other layers",
          "Yes, files are everything",
          "Yes if repository is private",
          "Chart name suffices",
        ],
        answer: 0,
        explanationAr: "ثلاث طبقات نسخ لا تغني واحدة عن أخرى.",
        explanationEn: "Three backup layers, none replacing another.",
      },
      {
        questionAr: "متجر يقبل ساعة توقف وخمس دقائق فقد طلبات. هذان الرقمان؟",
        questionEn:
          "A store accepts one hour down and five minutes of order loss. These numbers are?",
        optionsAr: [
          "سرعة معالج وذاكرة",
          "RTO ساعة وRPO خمس دقائق بقرار عمل",
          "عدد نسخ وحد توسع",
          "إصدارا عنقود وحزمة",
        ],
        optionsEn: [
          "CPU speed and memory",
          "RTO one hour and RPO five minutes, a business decision",
          "Copy count and scaling bound",
          "Cluster and chart versions",
        ],
        answer: 1,
        explanationAr: "أهداف استعادة تصمم النسخ والتكرار وثمنهما.",
        explanationEn:
          "Recovery objectives design backup, replication, and their price.",
      },
      {
        questionAr: "نسخ احتياطي يعمل منذ سنة ولم يُستعد قط. الحكم المهني؟",
        questionEn:
          "Backup running a year, never restored. Professional judgment?",
        optionsAr: [
          "ممتاز لأنه مجدول",
          "يكفي حجم ملفاته",
          "أمل لا نسخ حتى تمرين استعادة مقاس",
          "لا يحتاج تحققًا أبدًا",
        ],
        optionsEn: [
          "Excellent because scheduled",
          "File size suffices",
          "Hope, not backup, until a timed restore drill",
          "Never needs verification",
        ],
        answer: 2,
        explanationAr: "الاستعادة المجربة هي قيمة النسخ الوحيدة.",
        explanationEn: "Drilled restore is backup's only value.",
      },
      {
        questionAr: "ترقية عنقود إنتاج غدًا. ترتيب آمن؟",
        questionEn: "Production cluster upgrade tomorrow. Safe order?",
        optionsAr: [
          "قفز مباشر ومراقبة لاحقًا",
          "حذف النسخ الاحتياطي أولًا",
          "ترقية كل العقد دفعة واحدة صامتًا",
          "ملاحظات إصدار ونسخ واختبار ثم تدرج ومراقبة وتراجع مخطط",
        ],
        optionsEn: [
          "Direct jump, watch later",
          "Delete backup first",
          "Upgrade all nodes at once silently",
          "Release notes, backup, test, then gradual watched rollout with planned rollback",
        ],
        answer: 3,
        explanationAr: "تغيير كبير بخطوات صغيرة قابلة للعودة.",
        explanationEn: "Big change in small returnable steps.",
      },
    ],
  },
];
