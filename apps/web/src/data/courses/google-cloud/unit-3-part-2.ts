import type { CourseLesson } from "@/data/course-types";

export const googleCloudUnit3Part2Lessons: CourseLesson[] = [
  {
    slug: "cost-optimization-finops",
    titleAr:
      "كلفة سحابية وFinOps: ميزانيات ووسوم وحقوق حجم والتزامات وخمول ومراجعة شهرية بمالك",
    titleEn:
      "Cloud cost and FinOps: budgets, labels, rightsizing, commitments, idle, and monthly owner review",
    summaryAr:
      "تدير فاتورة متجر سند بوعي: تصدير فوترة BigQuery ووسوم مالك وميزانيات تنبيه وحقوق حجم وخمول والتزامات استخدام ومراجعة شهرية، بلا تضحية موثوقية لوفورات وهمية.",
    summaryEn:
      "You manage the Sanad Store bill consciously: billing export to BigQuery, owner labels, budget alerts, rightsizing, idle resources, committed-use discounts, and monthly review—without sacrificing reliability for illusory savings.",
    duration: "85 دقيقة",
    source: "https://cloud.google.com/billing/docs",
    prerequisitesAr: [
      "الدرس السابق: الموثوقية والاسترداد (Reliability & DR): توافر ومناطق ونسخ وRTO وRPO وتجربة سقوط.",
      "ميزانية وموارد حوسبة وتخزين ومستودع.",
    ],
    prerequisitesEn: [
      "Previous lesson: Reliability and disaster recovery: availability, regions, backups, RTO, RPO, and failure drills.",
      "Budget, compute, storage, warehouse resources.",
    ],
    objectivesAr: [
      "تصدير فوترة وتحليل كلفة بخدمة ووسم مالك.",
      "ميزانيات تنبيه بمالك وتصرف لا إنذار منسي.",
      "حقوق حجم وخمول وإيقاف آلي لغير إنتاج.",
      "التزامات استخدام لحمل ثابت محسوب.",
      "مراجعة شهرية كلفة وموثوقية معًا.",
    ],
    objectivesEn: [
      "Export billing and analyze cost by service and owner label.",
      "Budget alerts with owner and action, not forgotten warning.",
      "Rightsizing, idle detection, auto-stop for non-production.",
      "Committed-use discounts for calculated steady load.",
      "Monthly cost and reliability review together.",
    ],
    explanationAr: [
      "FinOps ممارسة كلفة سحابية بمالكين وبيانات وقرارات: كل مورد بوسم مشروع وبيئة ومالك، وفوترة مصدرة لتحليل، ومراجعة شهرية تربط كلفة بقيمة عمل وموثوقية. فاتورة بلا مالك تتضخم صامتًا.",
      "خمول أرخص وفورات: آلة تعلم تعمل، عنقود اختبار، قرص يتيم، عنوان محجوز، بيئة ليلية بلا مستخدم. كشف خمول وإيقاف آلي غير إنتاج وحذف يتيم بمالك وتأكيد.",
      "حقوق حجم (Rightsizing) بقياس استخدام حقيقي: آلة ضخمة بمعالج 5% تصغر، وذاكرة دالة زائدة تخفض، وطبقة قاعدة بلا حمل تنزل. قياس ذروة وموسمية قبل تصغير حتى لا تشتري وفورات بسقوط.",
      "التزامات استخدام (Committed Use) خصم مقابل تعهد حمل ثابت سنة أو أكثر؛ تناسب قاعدة وحوسبة مستقرة محسوبة لا تجربة متقلبة. التزام بلا قياس استقرار قيد مكلف متنكر خصمًا.",
    ],
    explanationEn: [
      "FinOps is cloud cost practice with owners, data, decisions: every resource labeled project, environment, owner; billing exported for analysis; monthly review tying cost to business value and reliability. An ownerless bill silently grows.",
      "Idle is the cheapest saving: learning VM running, test cluster, orphan disk, reserved address, night environment with no users. Detect idle, auto-stop non-production, delete orphans with owner and confirmation.",
      "Rightsizing by real usage measurement: huge VM at 5% CPU shrinks, excess function memory lowers, idle database tier downsizes. Measure peak and seasonality before shrinking so savings aren't bought with failure.",
      "Committed-use discounts trade steady-load commitment for a year or more; fitting calculated stable database and compute, not volatile experiments. Commitment without stability measurement is an expensive constraint disguised as discount.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — أغلى خدمات شهرك",
          en: "Start here: an easy example first—your month's costliest services",
        },
        paragraphs: {
          ar: [
            "صدّر فوترة أو افتح تقريرها ورتب خدمة ووسم مالك تنازليًا. كلفة مرئية قبل تحسين.",
            "ابحث خمولًا أولًا؛ أرخص وفورات بلا أثر موثوقية غالبًا.",
          ],
          en: [
            "Export billing or open its report, rank by service and owner label descending. Visible cost before optimization.",
            "Look for idle first; cheapest savings usually without reliability impact.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "SELECT service.description AS service,\n  labels.value AS owner,\n  SUM(cost) AS monthly_cost\nFROM `sanad-store-demo.billing.gcp_billing_export`\nLEFT JOIN UNNEST(labels) AS labels ON labels.key = 'owner'\nWHERE invoice.month = '202612'\nGROUP BY service, owner ORDER BY monthly_cost DESC;",
          explanation: {
            ar: "(1-3) خدمة ووسم مالك وكلفة شهرية مجمعة. (4) تصدير فوترة BigQuery مصدر تحليل. (5) فك وسوم لمالك مسؤول. (6-7) شهر محدد وترتيب أغلى أولًا لقرار وفورات بأثر.",
            en: "(1-3) Service, owner label, aggregated monthly cost. (4) BigQuery billing export as analysis source. (5) Unnest labels to accountable owner. (6-7) Specific month ranked costliest first for impact-ordered savings decisions.",
          },
          expectedOutput:
            "Compute Engine | data-team | 182.40 (example monthly cost)",
        },
        table: {
          title: {
            ar: "قرار: وفورات بلا كسر موثوقية",
            en: "Decision: savings without breaking reliability",
          },
          headers: {
            ar: ["الحاجة", "الاختيار", "لماذا"],
            en: ["Need", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "خمول تعلم واختبار ليلي",
                "إيقاف آلي وحذف يتيم مالك",
                "وفورات بلا أثر إنتاج",
              ],
              cellsEn: [
                "Idle learning/test at night",
                "Auto-stop and owner orphan deletion",
                "Savings without production impact",
              ],
            },
            {
              cellsAr: [
                "آلة ضخمة استخدام 5% ذروة مقاسة",
                "حقوق حجم ومراقبة بعد تغيير",
                "تصغير بقياس لا تخمين",
              ],
              cellsEn: [
                "Huge VM, measured 5% peak use",
                "Rightsize and monitor after change",
                "Shrink by measurement, not guessing",
              ],
            },
            {
              cellsAr: [
                "حمل ثابت سنة محسوب",
                "التزام استخدام بغطاء جزئي",
                "خصم استقرار لا قيد تجربة",
              ],
              cellsEn: [
                "Calculated steady year load",
                "Partial committed-use coverage",
                "Stability discount, not experiment constraint",
              ],
            },
            {
              cellsAr: [
                "تصغير يهدد SLO ذروة",
                "رفض أو تأجيل بموسمية",
                "موثوقية قبل وفورات وهمية",
              ],
              cellsEn: [
                "Downsize threatening peak SLO",
                "Reject or defer by seasonality",
                "Reliability before illusory savings",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "خمول وحقوق حجم بقياس",
          en: "Idle and rightsizing by measurement",
        },
        paragraphs: {
          ar: [
            "قائمة آلات وعناقيد وأقراص خاملة أو يتيمة بمالك وآخر استخدام، وإيقاف آلي بيئات غير إنتاج ليلًا وعطلات. حذف بتأكيد مالك لا حماس وفورات.",
            "تصغير حجم بعد قياس ذروة أسبوعين وموسمية ومراقبة زمن وأخطاء بعد تغيير.",
          ],
          en: [
            "List idle or orphan VMs, clusters, disks with owner and last use; auto-stop non-production nights and weekends. Delete with owner confirmation, not savings enthusiasm.",
            "Downsize after two-week peak and seasonality measurement; monitor latency and errors after change.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "gcloud compute instances list --format='table(name,zone,machineType,status,labels.owner)'\ngcloud compute disks list --filter='-users:*' --format='table(name,zone,sizeGb,labels.owner)'",
          explanation: {
            ar: "(1) آلات بحالة ونوع ووسم مالك لكشف خامل يعمل. (2) أقراص بلا مستخدم يتيمة مرشحة حذف مالك مؤكد. قائمة بمالك قبل حذف أي مورد.",
            en: "(1) VMs with status, type, owner label revealing running idle. (2) Disks with no users, orphan candidates for owner-confirmed deletion. Owner list before deleting any resource.",
          },
          expectedOutput:
            "idle VM and orphan disk listed with owners for action",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: التزام بلا استقرار قيد متنكر خصمًا",
            en: "Warning: commitment without stability is a constraint disguised as discount",
          },
          body: {
            ar: "تعهد سنة لحمل تجريبي متقلب يدفع خمولًا مقفلًا؛ قس استقرارًا وغطِّ جزءًا ثابتًا فقط بمراجعة مالك.",
            en: "A year commitment for volatile experimental load pays locked idle; measure stability and cover only the steady portion with owner review.",
          },
        },
      },
      {
        title: {
          ar: "ميزانية ومراجعة شهرية بمالك",
          en: "Budget and monthly owner review",
        },
        paragraphs: {
          ar: [
            "ميزانية مشروع وبيئة بتنبيهات مالك وتصرف موثق عند 90%، ومراجعة شهرية أغلى خدمات وخمول والتزامات وموثوقية SLO معًا. وفورات لا تكسر هدف خدمة.",
            "كلفة وحدة عمل ككلفة لكل ألف طلب تربط فاتورة بقيمة نمو لا رقم مطلق مخيف.",
          ],
          en: [
            "Project and environment budgets with owner alerts and documented action at 90%; monthly review of costliest services, idle, commitments, and SLO reliability together. Savings don't break service objectives.",
            "Unit cost like cost per thousand orders ties bill to growth value, not a scary absolute number.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Monthly FinOps review: top services, idle deleted, rightsizing done,\ncommitment coverage, budget forecast, SLO/error budget impact,\ncost per 1000 orders trend, owners and next actions",
          explanation: {
            ar: "(1) أغلى خدمات وخمول محذوف وحقوق حجم منجزة. (2) تغطية التزامات وتوقع ميزانية وأثر موثوقية. (3) كلفة ألف طلب اتجاهًا ومالكون وإجراءات تالية. مراجعة قرار لا قراءة فاتورة.",
            en: "(1) Costliest services, deleted idle, completed rightsizing. (2) Commitment coverage, budget forecast, reliability impact. (3) Cost-per-thousand-orders trend, owners, next actions. Decision review, not bill reading.",
          },
          expectedOutput: "monthly review documented with owners and actions",
        },
      },
      {
        title: {
          ar: "ميزانية وتنبيه ووسوم تكشف هدرًا بمالك",
          en: "Budget, alert, and labels revealing waste with an owner",
        },
        paragraphs: {
          ar: [
            "كلفة سحابية FinOps رؤية ومسؤولية: ميزانيات بحدود وتنبيهات نسب إنفاق، ووسوم مشروع وبيئة ومالك على موارد، وتقارير كلفة لكل خدمة. في الكود فحص موارد خاملة ووسوم؛ آلة تجربة منسية وقرص يتيم وIP محجوز هدر صامت. وحقوق حجم بقياس استخدام فعلي، والتزامات خصم لأحمال ثابتة بعد ثبات نمط، وإطفاء بيئات تطوير ليلًا بجدولة.",
            "ومراجعة شهرية بمالك كل خدمة تقرر إبقاء أو تقليص أو حذفًا، بكلفة مقابل قيمة عمل لا تقشف أعمى يكسر موثوقية. وتنبيه شذوذ إنفاق يصيد تسريب مفاتيح تعدين أو خطأ توسع مبكرًا. وكلفة لكل مستخدم أو طلب تربط نموًا بهامش. سحابة مرنة بلا حوكمة كلفة فاتورة مفاجئة، وبحوكمة ميزة تنافسية.",
          ],
          en: [
            "Cloud cost FinOps is visibility and responsibility: budgets with limits and spend-percentage alerts, project, environment, and owner labels on resources, and cost reports per service. In the code, checking idle resources and labels; a forgotten trial machine, orphan disk, and reserved IP are silent waste. Rightsizing by actual usage measurement, discount commitments for steady workloads after pattern stability, and scheduling development environments off at night.",
            "A monthly review with each service owner deciding keep, shrink, or delete, by cost against business value, not blind austerity breaking reliability. Spend anomaly alerting catches leaked-key mining or scaling error early. Cost per user or request links growth to margin. A flexible cloud without cost governance is a surprise bill, and with governance a competitive advantage.",
          ],
        },
        code: {
          language: "bash",
          snippet: "gcloud compute instances list \\\n  --format='table(name,zone,machineType.basename(),status,labels.owner)'\n# find forgotten trial machines and their owners\ngcloud compute disks list --filter='-users:*' \\\n  --format='table(name,zone,sizeGb)'\n# orphan disks costing silently",
          explanation: {
            ar: "سرد آلات بمالكين وأقراص يتيمة يكشف هدرًا خاملًا بمسؤول قرار حذف أو إبقاء.",
            en: "Listing machines with owners and orphan disks reveals idle waste with a delete-or-keep decision owner.",
          },
          expectedOutput: "idle resources listed with owners for review",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: موارد بلا وسم مالك",
          en: "Mistake: resources without owner labels",
        },
        body: {
          ar: "فاتورة بلا مساءلة وخمول منسي؛ وسم مشروع وبيئة ومالك عند إنشاء.",
          en: "Bill without accountability, forgotten idle; label project, environment, owner at creation.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تصغير حجم بلا قياس ذروة",
          en: "Mistake: rightsizing without peak measurement",
        },
        body: {
          ar: "وفورات تشتري سقوط ذروة؛ قياس موسمية ومراقبة بعد تغيير.",
          en: "Savings buy peak failure; seasonality measurement and post-change monitoring.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: ميزانية تنبيه بلا مالك وتصرف",
          en: "Mistake: budget alert without owner and action",
        },
        body: {
          ar: "إنذار ينسى وفاتورة تكبر؛ مالك وتصرف 90% موثق ومراجعة شهرية.",
          en: "Alert forgotten, bill grows; owner, documented 90% action, monthly review.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: تحليل فاتورة وخمول",
          en: "Exercise: bill analysis and idle",
        },
        prompt: {
          ar: "رتب كلفة خدمة ومالك شهرًا وحدد خمولًا أو يتيمًا واحدًا واحذفه أو أوقفه بتأكيد مالك ووثق وفورات.",
          en: "Rank monthly cost by service and owner; identify one idle or orphan, delete or stop with owner confirmation, document savings.",
        },
        requirements: {
          ar: ["وسم مالك لكل مرشح حذف.", "وفورات مقدرة برقم."],
          en: [
            "Owner label per deletion candidate.",
            "Estimated savings in numbers.",
          ],
        },
        hint: {
          ar: "ابدأ بأغلى خدمة وخمول واضح.",
          en: "Start with costliest service and clear idle.",
        },
        solution: {
          language: "bash",
          code: "gcloud compute instances list --format='table(name,status,machineType,labels.owner)'",
          explanation: {
            ar: "قائمة مالكين تحول فاتورة لمساءلة وإجراء.",
            en: "Owner list turns bill into accountability and action.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: مراجعة FinOps شهرية",
          en: "Exercise: monthly FinOps review",
        },
        prompt: {
          ar: "وثق مراجعة أغلى خدمات وخمول وحقوق حجم والتزام وكلفة ألف طلب وأثر SLO وإجراءات مالكين.",
          en: "Document review of costliest services, idle, rightsizing, commitment, cost per thousand orders, SLO impact, owner actions.",
        },
        requirements: {
          ar: ["كلفة وحدة عمل باتجاه.", "موثوقية مع كلفة لا وفورات عمياء."],
          en: ["Unit-cost trend.", "Reliability with cost, not blind savings."],
        },
        hint: {
          ar: "قارن شهرًا بسابق ونمو طلبات.",
          en: "Compare month with prior and order growth.",
        },
        solution: {
          language: "text",
          code: "Top cost, idle deleted, rightsized, commitment coverage, cost/1000 orders, SLO budget, next owner actions.",
          explanation: {
            ar: "مراجعة قرار شهرية تمنع تضخمًا صامتًا.",
            en: "Monthly decision review prevents silent growth.",
          },
        },
      },
    ],
    takeawaysAr: [
      "وسم مالك وتصدير فوترة يجعلان كلفة مساءلة.",
      "خمول أرخص وفورات وحذف بتأكيد مالك.",
      "حقوق حجم بقياس ذروة وموسمية ومراقبة.",
      "التزام لحمل ثابت محسوب جزئيًا فقط.",
      "مراجعة شهرية كلفة وموثوقية وكلفة وحدة عمل.",
    ],
    takeawaysEn: [
      "Owner labels and billing export make cost accountable.",
      "Idle is cheapest saving; delete with owner confirmation.",
      "Rightsizing by peak and seasonality measurement, monitored.",
      "Commitment for calculated steady load, partial coverage only.",
      "Monthly review: cost, reliability, unit cost together.",
    ],
    glossary: [
      {
        term: "FinOps",
        termAr: "عمليات مالية سحابية",
        definition: {
          ar: "كلفة بمالكين وبيانات وقرارات قيمة وموثوقية.",
          en: "Cost with owners, data, value and reliability decisions.",
        },
      },
      {
        term: "Rightsizing",
        termAr: "حقوق حجم",
        definition: {
          ar: "ملاءمة موارد لاستخدام مقاس ذروة وموسمية.",
          en: "Fitting resources to measured peak and seasonality use.",
        },
      },
      {
        term: "Idle resource",
        termAr: "مورد خامل",
        definition: {
          ar: "يعمل ويكلف بلا مستخدم أو قيمة حالية.",
          en: "Running and costing with no current user or value.",
        },
      },
      {
        term: "Committed use",
        termAr: "التزام استخدام",
        definition: {
          ar: "خصم تعهد حمل ثابت مدة معلنة.",
          en: "Discount for declared-duration steady-load commitment.",
        },
      },
      {
        term: "Unit cost",
        termAr: "كلفة وحدة",
        definition: {
          ar: "كلفة لكل طلب أو مستخدم تربط فاتورة بقيمة.",
          en: "Cost per order or user tying bill to value.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "-- Sanad Academy — Google Cloud demo: billing analysis\nSELECT service.description AS service, SUM(cost) AS monthly_cost\nFROM `sanad-store-demo.billing.gcp_billing_export`\nWHERE invoice.month = '202612'\nGROUP BY service ORDER BY monthly_cost DESC;",
    quiz: [
      {
        questionAr: "فاتورة تتضخم وموارد بلا وسم مالك. أساس إصلاح؟",
        questionEn:
          "Bill growing, resources without owner labels. Repair foundation?",
        optionsAr: [
          "وسم مشروع وبيئة ومالك وتصدير فوترة ومراجعة شهرية",
          "حذف عشوائي",
          "ميزانية أكبر صامتة",
          "التزام فوري",
        ],
        optionsEn: [
          "Label project/environment/owner, billing export, monthly review",
          "Random deletion",
          "Bigger silent budget",
          "Immediate commitment",
        ],
        answer: 0,
        explanationAr: "مساءلة مالك وبيانات قبل وفورات عشوائية.",
        explanationEn: "Owner accountability and data before random savings.",
      },
      {
        questionAr: "آلة ضخمة معالج ذروة 5% أسبوعين وموسمية مستقرة. قرار؟",
        questionEn:
          "Huge VM, 5% peak CPU two weeks, stable seasonality. Decision?",
        optionsAr: [
          "إبقاء خوفًا بلا قياس",
          "حقوق حجم تصغير ومراقبة زمن وأخطاء بعد تغيير",
          "تكبير أكثر",
          "حذف إنتاج فورًا",
        ],
        optionsEn: [
          "Keep from unmeasured fear",
          "Rightsize down and monitor latency/errors after change",
          "Enlarge more",
          "Delete production immediately",
        ],
        answer: 1,
        explanationAr: "قياس ذروة يبرر تصغيرًا مراقبًا آمنًا.",
        explanationEn: "Peak measurement justifies monitored safe downsizing.",
      },
      {
        questionAr: "حمل تجريبي متقلب والتزام سنة مقترح لخصم. التقييم؟",
        questionEn:
          "Volatile experimental load, year commitment proposed for discount. Assessment?",
        optionsAr: [
          "خصم دائمًا ربح",
          "أرخص حتمًا",
          "قيد خمول مقفل؛ التزام لحمل ثابت محسوب جزئيًا فقط",
          "بلا خطر",
        ],
        optionsEn: [
          "Discount always profit",
          "Certainly cheaper",
          "Locked idle constraint; commitment only for calculated steady partial load",
          "No risk",
        ],
        answer: 2,
        explanationAr: "استقرار مقاس شرط التزام لا سعر خصم وحده.",
        explanationEn:
          "Measured stability conditions commitment, not discount price alone.",
      },
      {
        questionAr: "تصغير يهدد SLO ذروة موسمية لوفورات صغيرة. قرار FinOps؟",
        questionEn:
          "Downsizing threatens seasonal peak SLO for small savings. FinOps decision?",
        optionsAr: [
          "تنفيذ فورًا",
          "حذف SLO",
          "إخفاء فاتورة",
          "رفض أو تأجيل؛ موثوقية وقيمة قبل وفورات وهمية",
        ],
        optionsEn: [
          "Execute immediately",
          "Delete SLO",
          "Hide bill",
          "Reject or defer; reliability and value before illusory savings",
        ],
        answer: 3,
        explanationAr: "كلفة وموثوقية قرار واحد لا وفورات عمياء.",
        explanationEn:
          "Cost and reliability are one decision, not blind savings.",
      },
    ],
  },
  {
    slug: "google-cloud-architecture-design",
    titleAr:
      "تصميم معمارية Google Cloud: متطلبات وخدمات مدارة ومقايضات وترحيل مرحلي وADR",
    titleEn:
      "Google Cloud architecture design: requirements, managed services, trade-offs, phased migration, and ADR",
    summaryAr:
      "تصمم منصة متجر سند على Google Cloud كمعماري: متطلبات حداثة وتوافر وأمن وكلفة، اختيار خدمات مدارة مقابل VM وKubernetes، معمارية مرجعية وترحيل مرحلي وقرارات ADR.",
    summaryEn:
      "You design the Sanad Store platform on Google Cloud as an architect: freshness, availability, security, and cost requirements; managed services versus VM and Kubernetes; reference architecture, phased migration, and ADR decisions.",
    duration: "95 دقيقة",
    source: "https://cloud.google.com/architecture/framework",
    prerequisitesAr: [
      "الدرس السابق: كلفة سحابية وFinOps: ميزانيات ووسوم وحقوق حجم والتزامات وخمول ومراجعة شهرية بمالك.",
      "كل وحدات الكورس السابقة.",
    ],
    prerequisitesEn: [
      "Previous lesson: Cloud cost and FinOps: budgets, labels, rightsizing, commitments, idle, and monthly owner review.",
      "All prior course units.",
    ],
    objectivesAr: [
      "متطلبات مقاسة قبل أسماء خدمات Google.",
      "معمارية مرجعية حافة وتطبيق وبيانات ومراقبة.",
      "مقايضات مُدار وVM وKubernetes بتشغيل وكلفة.",
      "ترحيل مرحلي بلا توقف كبير وتراجع.",
      "ADR بسياق وخيارات وعواقب وشرط مراجعة.",
    ],
    objectivesEn: [
      "Measured requirements before Google service names.",
      "Reference architecture: edge, app, data, observability.",
      "Managed, VM, Kubernetes trade-offs by operations and cost.",
      "Phased migration without big downtime, with rollback.",
      "ADR with context, options, consequences, revisit condition.",
    ],
    explanationAr: [
      "معمارية تبدأ متطلبات: مستخدمون ومناطق وحداثة وتوافر RTO وRPO وحساسية وميزانية وفريق مناوبة. خدمة Google نتيجة متطلب لا نقطة بداية؛ اسم منتج أول اجتماع تصميم مقلوب.",
      "معمارية مرجعية متجر: DNS وموازن وArmor وCDN حافة، Cloud Run تطبيق، Cloud SQL خاص ودلاء أصول، Pub/Sub أحداث ودوال، BigQuery تحليل، مراقبة وSLO وFinOps عرضية. كل طبقة مالك وكلفة وحد أمن.",
      "مُدار يقلل تشغيلًا بقفل مورد وحدود خدمة، VM سيطرة بتشغيل نظام، Kubernetes تحكم وخدمات كثيرة بتعقيد. فريق صغير يبدأ مُدارًا ويثبت حاجة سيطرة قبل شراء تعقيدها.",
      "ترحيل مرحلي: أساس مشروع وشبكة وهوية، بيانات بنسخ ومزامنة، تطبيق بظل وحركة تدريجية، قطع بتراجع جاهز. قفزة كاملة يوم واحد خطر توقف وفقد بلا عودة سهلة.",
    ],
    explanationEn: [
      "Architecture starts with requirements: users, regions, freshness, availability RTO/RPO, sensitivity, budget, on-call team. A Google service is a requirement result, not a starting point; a product name first in a meeting is inverted design.",
      "Store reference architecture: DNS, balancer, Armor, CDN edge; Cloud Run app; private Cloud SQL and asset buckets; Pub/Sub events and functions; BigQuery analytics; observability, SLO, FinOps cross-cutting. Every layer with owner, cost, security boundary.",
      "Managed reduces operations with vendor lock-in and service limits; VM gives control with OS operations; Kubernetes gives control and many services with complexity. A small team starts managed and proves control need before buying its complexity.",
      "Phased migration: project, network, identity foundation; data copy and sync; app shadow and gradual traffic; cutover with ready rollback. A one-day full leap risks downtime and loss without easy return.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — متطلبات قبل خدمات",
          en: "Start here: an easy example first—requirements before services",
        },
        paragraphs: {
          ar: [
            "خمسة متطلبات مقاسة لمتجر سند قبل ذكر Cloud Run أو GKE. تصميم يتبعها.",
            "غيّر توافرًا لمناطق متعددة ولاحظ كلفة وتعقيدًا يقفزان؛ متطلب يحسم بنية.",
          ],
          en: [
            "Five measured Sanad Store requirements before naming Cloud Run or GKE. Design follows them.",
            "Change availability to multi-region and watch cost and complexity jump; a requirement decides structure.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Users: Egypt + Gulf, peak 500 req/s\nFreshness: stock hourly, revenue daily, fraud alert minutes\nAvailability: checkout RTO 2h RPO 1h; ledger stricter\nSensitivity: customer PII, deletion rights, region residency\nTeam/budget: small, no night on-call, managed preferred",
          explanation: {
            ar: "(1) مستخدمون وذروة طلب مرتبة مقدار. (2) حداثات مختلفة لا لحظي شامل. (3) توافر واسترداد بحساسية خدمة. (4) خصوصية وإقامة بيانات قانونية. (5) فريق وميزانية يفضلان مُدارًا. خدمات بعد هذا فقط.",
            en: "(1) Users and peak request order of magnitude. (2) Varied freshness, not all real-time. (3) Availability and recovery by service sensitivity. (4) Privacy and legal data residency. (5) Team and budget preferring managed. Services only after this.",
          },
          expectedOutput:
            "requirements documented; managed-first architecture justified",
        },
        table: {
          title: {
            ar: "قرار: معمارية بمتطلب حاسم",
            en: "Decision: architecture by decisive requirement",
          },
          headers: {
            ar: ["الحاجة", "الاختيار", "لماذا"],
            en: ["Need", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "تطبيق واحد وفريق صغير",
                "Cloud Run مُدار",
                "تشغيل أقل وخمول صفر",
              ],
              cellsEn: [
                "One app, small team",
                "Managed Cloud Run",
                "Less operations, zero idle",
              ],
            },
            {
              cellsAr: [
                "خدمات كثيرة تحكم دقيق",
                "GKE Autopilot",
                "منسق كامل بلا عقد تديرها",
              ],
              cellsEn: [
                "Many services, fine control",
                "GKE Autopilot",
                "Full orchestrator, no node management",
              ],
            },
            {
              cellsAr: [
                "برمجية نظام خاصة",
                "Compute Engine VM",
                "سيطرة بتشغيل نظام مسؤوليتك",
              ],
              cellsEn: [
                "Special OS software",
                "Compute Engine VM",
                "Control with your OS operations",
              ],
            },
            {
              cellsAr: [
                "كارثة منطقة لقلب حرج",
                "متعدد مناطق مصمم بيانات",
                "كلفة وتعقيد بأثر سقوط مبرر",
              ],
              cellsEn: [
                "Regional disaster for critical core",
                "Multi-region with designed data",
                "Cost/complexity justified by failure impact",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "معمارية مرجعية بطبقات وحدود",
          en: "Reference architecture with layers and boundaries",
        },
        paragraphs: {
          ar: [
            "رسم حافة وتطبيق وبيانات وأحداث وتحليل ومراقبة بمالك وكلفة وحد أمن لكل طبقة. معمارية قابلة تشغيل ومراجعة.",
            "أصل خاص وحافة بوابة وحيدة وأسرار مدارة وهوية ضيقة عبر طبقات.",
          ],
          en: [
            "Diagram edge, app, data, events, analytics, observability with owner, cost, security boundary per layer. Operable, reviewable architecture.",
            "Private origins, edge as sole gate, managed secrets, narrow identity across layers.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "DNS -> LB + Armor + CDN -> Cloud Run app -> private Cloud SQL\n                              |-> buckets assets (signed URLs)\n                              |-> Pub/Sub events -> Functions\n                              |-> BigQuery analytics (masked views)\nCross-cutting: IAM, KMS/Secrets, logging/metrics/SLO, budgets/FinOps",
          explanation: {
            ar: "(1) حافة آمنة لتطبيق Cloud Run لقاعدة خاصة. (2) أصول دلاء بروابط موقعة. (3) أحداث Pub/Sub لدوال آمنة إعادة. (4) تحليل BigQuery بعروض مقنعة. (5) هوية وتشفير ومراقبة وكلفة عرضية بمالكين.",
            en: "(1) Secure edge to Cloud Run app to private database. (2) Bucket assets by signed URLs. (3) Pub/Sub events to idempotent functions. (4) BigQuery analytics with masked views. (5) Identity, encryption, observability, cost cross-cutting with owners.",
          },
          expectedOutput:
            "reference architecture documented with owners, cost, security boundaries",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "قاعدة: مُدار أولًا وسيطرة بحاجة مثبتة",
            en: "Rule: managed first, control on proven need",
          },
          body: {
            ar: "فريق صغير يشتري تشغيلًا مُدارًا ويثبت حد خدمة أو تحكم لازم قبل VM أو Kubernetes تعقيدًا وكلفة مناوبة.",
            en: "A small team buys managed operations and proves a service limit or control need before VM or Kubernetes complexity and on-call cost.",
          },
        },
      },
      {
        title: {
          ar: "ترحيل مرحلي وADR",
          en: "Phased migration and ADR",
        },
        paragraphs: {
          ar: [
            "أساس ثم بيانات مزامنة ثم تطبيق ظل وحركة تدريجية وقطع بتراجع. ADR يوثق اختيار مُدار ومرفوض Kubernetes وشرط إعادة نظر.",
            "كل مرحلة قيمة وتراجع مستقل حتى لو توقف مشروع بعدها.",
          ],
          en: [
            "Foundation, then data sync, app shadow, gradual traffic, cutover with rollback. ADR documents managed choice, rejected Kubernetes, revisit condition.",
            "Each phase has independent value and rollback even if project stops after it.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "ADR-001: Cloud Run first, GKE rejected for single app complexity.\nRevisit if >10 interrelated services or fine network control required.\nMigration: foundation -> data sync -> shadow -> 10/50/100% traffic -> cutover",
          explanation: {
            ar: "(1) قرار Cloud Run ورفض GKE لتعقيد تطبيق واحد. (2) شرط إعادة نظر بعدد خدمات وتحكم شبكي. (3) ترحيل أساس ومزامنة وظل وحركة تدريجية وقطع. قرار وخطة بتراجع موثقان.",
            en: "(1) Cloud Run decision, GKE rejected for single-app complexity. (2) Revisit condition by service count and network control. (3) Migration foundation, sync, shadow, gradual traffic, cutover. Decision and plan with documented rollback.",
          },
          expectedOutput: "ADR and phased migration plan accepted",
        },
      },
      {
        title: {
          ar: "معمارية بمتطلبات ومقايضات موثقة وترحيل مرحلي",
          en: "Architecture with requirements, documented tradeoffs, and phased migration",
        },
        paragraphs: {
          ar: [
            "تصميم معمارية يبدأ متطلبات: مستخدمون وحمل وزمن وتوافر وبيانات وتنظيم وميزانية وفريق، ثم خدمات مدارة تناسب كل حاجة بأقل تشغيل. في الكود هيكل قرار معماري ADR بسياق وخيارات وقرار وعواقب؛ توثيق لماذا اخترنا Cloud Run لا GKE يحمي فريقًا مستقبليًا من إعادة جدال أو عكس أعمى. ومقايضات كلفة وتعقيد وارتباط مزود تعلن بصدق.",
            "وترحيل مرحلي بلا انفجار كبير: انقل خدمة عديمة حالة، وكرر بيانات وتحقق، وحول حركة تدريجيًا بتراجع. ورسم معمارية بحدود ثقة وتدفق بيانات وأسرار ونسخ. ومراجعة أمن وكلفة وموثوقية قبل بناء واسع. معمارية جيدة أبسط حل يحقق متطلبات اليوم ويترك طريق نمو، لا نسخ معمارية شركة عملاقة لحمل صغير.",
          ],
          en: [
            "Architecture design starts with requirements: users, load, latency, availability, data, regulation, budget, and team, then managed services suiting each need with least operations. The code shows an architecture decision record ADR structure with context, options, decision, and consequences; documenting why we chose Cloud Run not GKE protects a future team from re-arguing or blind reversal. Cost, complexity, and vendor lock-in tradeoffs are declared honestly.",
            "Phased migration without a big bang: move a stateless service, replicate data and verify, and shift traffic gradually with rollback. An architecture diagram with trust boundaries, data flow, secrets, and backups. Security, cost, and reliability review before wide building. Good architecture is the simplest solution meeting today's requirements leaving a growth path, not copying a giant company's architecture for a small load.",
          ],
        },
        code: {
          language: "markdown",
          snippet: "# ADR-001: Cloud Run for store API\n## Context\nSmall team, container API, variable traffic, no cluster expertise.\n## Options\nCloud Run vs GKE vs Compute Engine.\n## Decision\nCloud Run: managed scaling, revisions, least operations.\n## Consequences\nCold starts possible; revisit GKE if many services need orchestration.",
          explanation: {
            ar: "سجل قرار بسياق وخيارات واختيار وعواقب يوثق مقايضة معمارية فيفهم فريق مستقبلي سببها وحدودها.",
            en: "A decision record with context, options, choice, and consequences documents an architecture tradeoff so a future team understands its reason and limits.",
          },
          expectedOutput: "ADR-001 accepted: Cloud Run for store API",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: أسماء خدمات قبل متطلبات",
          en: "Mistake: service names before requirements",
        },
        body: {
          ar: "تصميم مقلوب بموضة؛ حداثة وتوافر وحساسية وكلفة وفريق أولًا.",
          en: "Inverted fashion design; freshness, availability, sensitivity, cost, team first.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: قفزة ترحيل كاملة يوم واحد",
          en: "Mistake: one-day full migration leap",
        },
        body: {
          ar: "توقف وفقد بلا تراجع سهل؛ مراحل ومزامنة وظل وحركة تدريجية.",
          en: "Downtime and loss without easy rollback; phases, sync, shadow, gradual traffic.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: قرار بلا ADR وشرط مراجعة",
          en: "Mistake: decision without ADR and revisit condition",
        },
        body: {
          ar: "جدال يعاد وسياق يضيع؛ سياق وخيارات وعواقب وشرط إعادة نظر.",
          en: "Arguments repeat, context lost; context, options, consequences, revisit condition.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: معمارية مرجعية كاملة",
          en: "Exercise: complete reference architecture",
        },
        prompt: {
          ar: "ارسم منصة متجر بطبقات ومالك وكلفة وحد أمن ومتطلبات مقاسة وخدمة مبررة لكل طبقة.",
          en: "Draw a store platform with layers, owner, cost, security boundary, measured requirements, justified service per layer.",
        },
        requirements: {
          ar: [
            "حافة وتطبيق وبيانات وأحداث وتحليل ومراقبة.",
            "لا خدمة بلا متطلب يبررها.",
          ],
          en: [
            "Edge, app, data, events, analytics, observability.",
            "No service without a justifying requirement.",
          ],
        },
        hint: {
          ar: "ابدأ بذروة وحداثة وتوافر وحساسية وميزانية.",
          en: "Start with peak, freshness, availability, sensitivity, budget.",
        },
        solution: {
          language: "text",
          code: "Edge LB/Armor/CDN -> Cloud Run -> private Cloud SQL + buckets; Pub/Sub/Functions; BigQuery masked; SLO/FinOps cross-cutting.",
          explanation: {
            ar: "معمارية بمالك وكلفة وأمن قابلة تشغيل ومراجعة.",
            en: "Architecture with owner, cost, security is operable and reviewable.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: ADR وترحيل مرحلي",
          en: "Exercise: ADR and phased migration",
        },
        prompt: {
          ar: "اكتب ADR اختيار منصة تطبيق وخطة ترحيل أساس ومزامنة وظل وحركة وقطع وتراجع بمعايير قبول.",
          en: "Write an ADR for app platform choice and migration plan: foundation, sync, shadow, traffic, cutover, rollback with acceptance criteria.",
        },
        requirements: {
          ar: ["خيار مرفوض بسبب وشرط مراجعة.", "تراجع كل مرحلة مستقل."],
          en: [
            "Rejected option with reason and revisit condition.",
            "Independent rollback per phase.",
          ],
        },
        hint: {
          ar: "حركة 10/50/100 بمراقبة أخطاء وزمن.",
          en: "10/50/100 traffic monitoring errors and latency.",
        },
        solution: {
          language: "text",
          code: "ADR Cloud Run first; migration foundation->sync->shadow->10/50/100->cutover; rollback traffic to old at each step.",
          explanation: {
            ar: "قرار وخطة بتراجع يقللان خطر ترحيل بنيويًا.",
            en: "Decision and plan with rollback structurally reduce migration risk.",
          },
        },
      },
    ],
    takeawaysAr: [
      "متطلبات مقاسة قبل أسماء خدمات Google.",
      "معمارية طبقات بمالك وكلفة وحد أمن.",
      "مُدار أولًا وسيطرة VM أو GKE بحاجة مثبتة.",
      "ترحيل مرحلي مزامنة وظل وحركة وتراجع.",
      "ADR سياق وخيارات وعواقب وشرط مراجعة.",
    ],
    takeawaysEn: [
      "Measured requirements before Google service names.",
      "Layered architecture with owner, cost, security boundary.",
      "Managed first; VM or GKE control on proven need.",
      "Phased migration: sync, shadow, traffic, rollback.",
      "ADR: context, options, consequences, revisit condition.",
    ],
    glossary: [
      {
        term: "Reference architecture",
        termAr: "معمارية مرجعية",
        definition: {
          ar: "طبقات وخدمات وحدود ومالكون نمط قابل مراجعة.",
          en: "Layers, services, boundaries, owners as reviewable pattern.",
        },
      },
      {
        term: "ADR",
        termAr: "سجل قرار معماري",
        definition: {
          ar: "سياق وخيارات وقرار وعواقب وشرط مراجعة.",
          en: "Context, options, decision, consequences, revisit condition.",
        },
      },
      {
        term: "Managed-first",
        termAr: "مُدار أولًا",
        definition: {
          ar: "شراء تشغيل مزود قبل سيطرة معقدة بلا حاجة.",
          en: "Buying provider operations before complex control without need.",
        },
      },
      {
        term: "Phased migration",
        termAr: "ترحيل مرحلي",
        definition: {
          ar: "أساس ومزامنة وظل وحركة تدريجية وقطع بتراجع.",
          en: "Foundation, sync, shadow, gradual traffic, cutover with rollback.",
        },
      },
      {
        term: "Vendor lock-in",
        termAr: "قفل مورد",
        definition: {
          ar: "كلفة انتقال من خدمة خاصة تقابل بساطة مُدارة.",
          en: "Migration cost from specific service traded for managed simplicity.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — Google Cloud demo: reference architecture\n# DNS -> LB + Armor + CDN -> Cloud Run -> private Cloud SQL\n# Pub/Sub events -> Functions; BigQuery masked analytics\n# Cross-cutting: IAM, KMS/Secrets, SLO observability, FinOps budgets",
    quiz: [
      {
        questionAr:
          "اجتماع تصميم يبدأ أسماء خدمات بلا حداثة أو توافر أو كلفة. الخلل؟",
        questionEn:
          "Design meeting starts with service names, no freshness, availability, cost. Flaw?",
        optionsAr: [
          "تصميم مقلوب؛ متطلبات مقاسة تحسم خدمات",
          "سرعة قرار محمودة",
          "مُدار دائمًا صحيح",
          "توثيق زائد",
        ],
        optionsEn: [
          "Inverted design; measured requirements decide services",
          "Praiseworthy decision speed",
          "Managed always correct",
          "Excess documentation",
        ],
        answer: 0,
        explanationAr: "خدمة نتيجة متطلب لا نقطة بداية موضة.",
        explanationEn:
          "Service is a requirement result, not fashion starting point.",
      },
      {
        questionAr: "ترحيل كامل يوم واحد بلا ظل أو تراجع. الخطر؟",
        questionEn: "Full one-day migration without shadow or rollback. Risk?",
        optionsAr: [
          "سرعة بلا عيب",
          "توقف وفقد بلا عودة سهلة؛ مراحل وحركة تدريجية",
          "كلفة أقل حتمًا",
          "أمن أعلى",
        ],
        optionsEn: [
          "Flawless speed",
          "Downtime and loss without easy return; phases and gradual traffic",
          "Certainly lower cost",
          "Higher security",
        ],
        answer: 1,
        explanationAr: "مرحلية وظل وتراجع يحدون انفجار ترحيل.",
        explanationEn: "Phases, shadow, rollback bound migration blast.",
      },
      {
        questionAr: "تطبيق واحد فريق صغير وKubernetes مقترح لسمعة. التقييم؟",
        questionEn:
          "One app, small team, Kubernetes proposed for reputation. Assessment?",
        optionsAr: [
          "أفضل دائمًا",
          "أرخص خمولًا",
          "تعقيد بلا حاجة؛ Cloud Run مُدار أولًا وشرط مراجعة",
          "أبسط تشغيلًا",
        ],
        optionsEn: [
          "Always better",
          "Cheaper idle",
          "Complexity without need; managed Cloud Run first with revisit condition",
          "Simpler operations",
        ],
        answer: 2,
        explanationAr: "سيطرة تشترى بخدمات وتحكم مثبتين.",
        explanationEn:
          "Control is bought with proven services and control need.",
      },
      {
        questionAr: "قرار معماري بلا سياق أو عواقب بعد سنة. الغائب؟",
        questionEn:
          "Architecture decision without context or consequences a year later. Missing?",
        optionsAr: [
          "خدمة أحدث",
          "رسم أجمل",
          "اجتماع أطول",
          "ADR بخيارات مرفوضة وشرط إعادة نظر",
        ],
        optionsEn: [
          "Newer service",
          "Prettier diagram",
          "Longer meeting",
          "ADR with rejected options and revisit condition",
        ],
        answer: 3,
        explanationAr: "سياق موثق يمنع إعادة جدال من صفر.",
        explanationEn: "Documented context prevents re-arguing from zero.",
      },
    ],
  },
  {
    slug: "google-cloud-capstone",
    titleAr:
      "المشروع الختامي (Capstone): منصة متجر سند على Google Cloud بروبرك 100 نقطة وشهادة",
    titleEn:
      "Capstone: Sanad Store platform on Google Cloud with a 100-point rubric and certificate",
    summaryAr:
      "تجمع الكورس في منصة متجر سند سحابية: مشروع وIAM وشبكة وحافة وتطبيق وبيانات وأحداث وتحليل ومراقبة وأمن وكلفة وموثوقية، بروبرك 100 ونجاح 60 بلا صفر محور وشهادة مسار سند.",
    summaryEn:
      "You assemble the course into the Sanad Store cloud platform: project, IAM, network, edge, app, data, events, analytics, observability, security, cost, and reliability, with a 100-point rubric, 60 to pass with no zero axis, and a Sanad track certificate.",
    duration: "120 دقيقة",
    source: "https://cloud.google.com/architecture/framework",
    prerequisitesAr: [
      "الدرس السابق: تصميم معمارية Google Cloud: متطلبات وخدمات مدارة ومقايضات وترحيل مرحلي وADR.",
      "كل دروس الكورس وبوابات وحداته 60%.",
    ],
    prerequisitesEn: [
      "Previous lesson: Google Cloud architecture design: requirements, managed services, trade-offs, phased migration, and ADR.",
      "All course lessons and 60% unit gates.",
    ],
    objectivesAr: [
      "بناء منصة سحابية كاملة آمنة قابلة تشغيل.",
      "إثبات أمن وموثوقية وكلفة ومراقبة بمقاييس.",
      "توثيق معمارية وADR وترحيل وتشغيل.",
      "عرض مشروع بمعايير قبول وروبرك معلن.",
      "خطة مناوبة وحادث وتطور لاحق.",
    ],
    objectivesEn: [
      "Build a complete secure operable cloud platform.",
      "Prove security, reliability, cost, observability with metrics.",
      "Document architecture, ADRs, migration, operations.",
      "Present project against acceptance criteria and declared rubric.",
      "On-call, incident, and future evolution plan.",
    ],
    explanationAr: [
      "ختامي Google Cloud إثبات حكم معماري وتشغيلي: متطلبات مقاسة وخدمات مدارة مبررة وأمن أقل امتياز وحافة محمية وبيانات خاصة ومراقبة SLO وكلفة بمالك وموثوقية مجربة. صفر محور ثغرة لا يعوضها بريق تطبيق يعمل.",
      "نطاق واقعي: مشروع وميزانية وIAM وVPC وحافة موازن وArmor وCDN وCloud Run وقاعدة خاصة ودلاء وPub/Sub ودالة وBigQuery مجمع ومراقبة وتنبيه. عمق موثوق محدد خير اتساع خدمات هش.",
      "معايير قبول قبل بناء: موقع HTTPS بفحص صحة، دفع بلا كشف قاعدة، حذف عميل موثق، استعادة مقاسة، تنبيه خطأ بمالك، ميزانية وكلفة وحدة. مشروع بلا معايير عرض لا منصة.",
      "عرض أدلة حية: نشر تدريجي وتراجع، كسر محاكى وتنبيه، استعادة، رفض وصول خام، لوحة كلفة وSLO. شهادة سند إتمام مسار تحضيري لا ادعاء شهادة Google رسمية.",
    ],
    explanationEn: [
      "The Google Cloud capstone proves architectural and operational judgment: measured requirements, justified managed services, least-privilege security, protected edge, private data, SLO observability, owned cost, drilled reliability. A zero axis is a gap no working-app brilliance compensates.",
      "Realistic scope: project, budget, IAM, VPC, balancer/Armor/CDN edge, Cloud Run, private database, buckets, Pub/Sub and function, BigQuery aggregate, observability and alerts. Trustworthy bounded depth beats fragile service breadth.",
      "Acceptance criteria before building: HTTPS site with health checks, checkout without database exposure, documented customer deletion, timed restore, owner error alert, budget and unit cost. A project without criteria is a demo, not a platform.",
      "Live evidence presentation: gradual deploy and rollback, simulated breakage and alert, restore, raw-access denial, cost and SLO dashboard. Sanad certificate is track completion, not a claimed official Google certification.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — معايير قبول منصة",
          en: "Start here: an easy example first—platform acceptance criteria",
        },
        paragraphs: {
          ar: [
            "خمسة معايير مقاسة قبل إنشاء موارد. نجاح معلن يوجه معمارية وروبرك.",
            "كل معيار اختبار أو مقياس أو دليل حي، لا وصف إنشائي.",
          ],
          en: [
            "Five measured criteria before creating resources. Declared success guides architecture and rubric.",
            "Each criterion is a test, metric, or live evidence—not essay description.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "1) HTTPS store via LB/Armor/CDN, origin private, health checks green\n2) Checkout on Cloud Run, private Cloud SQL, secrets managed, IAM narrow\n3) Restore drill measured; customer deletion documented end-to-end\n4) Error alert to owner; SLO dashboard; rollback proven\n5) Budget alerts; monthly cost + cost/1000 orders with owner",
          explanation: {
            ar: "(1) حافة آمنة وأصل خاص وصحة خضراء. (2) تطبيق وقاعدة خاصة وأسرار وهوية ضيقة. (3) استعادة مقاسة وحذف شامل موثق. (4) تنبيه مالك وSLO وتراجع مثبت. (5) ميزانية وكلفة وحدة بمالك. منصة بمعايير لا عرض خدمات.",
            en: "(1) Secure edge, private origin, green health. (2) App, private database, secrets, narrow identity. (3) Timed restore, documented end-to-end deletion. (4) Owner alert, SLO, proven rollback. (5) Budget and unit cost with owner. Platform by criteria, not service showcase.",
          },
          expectedOutput: "acceptance criteria documented before building",
        },
        table: {
          title: {
            ar: "قرار: نطاق ختامي موثوق قابل إتمام",
            en: "Decision: trustworthy completable capstone scope",
          },
          headers: {
            ar: ["الحاجة", "الاختيار", "لماذا"],
            en: ["Need", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "منصة متجر طبقات أساسية كاملة",
                "نطاق مثالي بعمق مثبت",
                "كل محور بدليل حي",
              ],
              cellsEn: [
                "Complete core-layer store platform",
                "Ideal scope, proven depth",
                "Every axis with live evidence",
              ],
            },
            {
              cellsAr: [
                "كل خدمات Google دفعة واحدة",
                "اتساع هش مرفوض",
                "لا محور يكتمل",
              ],
              cellsEn: [
                "All Google services at once",
                "Rejected fragile breadth",
                "No axis completes",
              ],
            },
            {
              cellsAr: [
                "تطبيق يعمل بلا أمن ومراقبة",
                "صفر محور لا نجاح",
                "بريق لا يعوض ثغرة",
              ],
              cellsEn: [
                "Working app without security/observability",
                "Zero axis, no pass",
                "Brilliance doesn't compensate gaps",
              ],
            },
            {
              cellsAr: [
                "عرض شرائح بلا أدلة حية",
                "مرفوض تقييميًا",
                "ادعاء لا إثبات منصة",
              ],
              cellsEn: [
                "Slides without live evidence",
                "Rejected in assessment",
                "Claim, not platform proof",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "روبرك 100 بلا صفر محور",
          en: "100-point rubric, no zero axis",
        },
        paragraphs: {
          ar: [
            "محاور: معمارية ومتطلبات 15، هوية وشبكة وأمن 20، تطبيق وحافة 15، بيانات وأحداث وتحليل 20، مراقبة وموثوقية 15، كلفة وتشغيل وعرض 15. نجاح 60 بلا صفر.",
            "دليل لكل محور: تهيئة واختبار ومقياس ووثيقة حية.",
          ],
          en: [
            "Axes: architecture/requirements 15, identity/network/security 20, app/edge 15, data/events/analytics 20, observability/reliability 15, cost/operations/presentation 15. Pass 60, no zero.",
            "Evidence per axis: configuration, test, metric, live document.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Architecture 15 | Identity/network/security 20 | App/edge 15\nData/events/analytics 20 | Observability/reliability 15 | Cost/ops/presentation 15\nPass: >=60 total AND no axis = 0",
          explanation: {
            ar: "(1) معمارية وأمن وتطبيق أساس منصة. (2) بيانات ومراقبة وكلفة نضج تشغيل. (3) ستون نجاح وبلا صفر يمنع تعويض ثغرة أمن أو موثوقية ببريق واجهة.",
            en: "(1) Architecture, security, app platform foundation. (2) Data, observability, cost operational maturity. (3) Sixty to pass, no zero prevents compensating security or reliability gaps with interface brilliance.",
          },
          expectedOutput: "rubric total 100; pass 60 with no zero axis",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "قاعدة: دليل حي لكل محور",
            en: "Rule: live evidence for every axis",
          },
          body: {
            ar: "أمن برفض مثبت وموثوقية باستعادة مقاسة وكلفة بلوحة ومراقبة بتنبيه محاكى؛ منصة تثبت لا تعلن فقط.",
            en: "Security by proven denial, reliability by timed restore, cost by dashboard, observability by simulated alert; a platform proves, not merely announces.",
          },
        },
      },
      {
        title: {
          ar: "عرض أدلة وتشغيل وتطور",
          en: "Evidence presentation, operations, evolution",
        },
        paragraphs: {
          ar: [
            "عرض حي: نشر وتراجع، كسر وتنبيه، استعادة، رفض خام، كلفة وSLO. أسئلة مقايضات بـADR ومقاييس.",
            "خطة تشغيل مالك ومناوبة وحادث ومراجعة كلفة وأمن وموثوقية شهرية وتطور مبرر.",
          ],
          en: [
            "Live demo: deploy and rollback, breakage and alert, restore, raw denial, cost and SLO. Trade-off questions answered with ADRs and metrics.",
            "Operations plan: owner, on-call, incident, monthly cost/security/reliability review, justified evolution.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Demo: deploy 10% -> monitor -> rollback; break dependency -> alert + graceful degradation;\nrestore clone timed; raw DB access denied; budget + SLO dashboards",
          explanation: {
            ar: "(1) نشر تدريجي وتراجع وكسر تابعة بتنبيه وتدهور رشيق. (2) استعادة مقاسة ورفض خام ولوحتا ميزانية وSLO. أدلة حية لكل محور روبرك.",
            en: "(1) Gradual deploy, rollback, dependency breakage with alert and graceful degradation. (2) Timed restore, raw denial, budget and SLO dashboards. Live evidence per rubric axis.",
          },
          expectedOutput:
            "capstone demo: deploy, incident, restore, security, cost proven live",
        },
      },
      {
        title: {
          ar: "منصة متجر سحابية كاملة بأدلة تشغيل وكلفة",
          en: "Complete cloud store platform with operations and cost evidence",
        },
        paragraphs: {
          ar: [
            "مشروع ختامي منصة متجر على Google Cloud: مشروعان بيئة، وCloud Run تطبيق، وCloud SQL خاص بنسخ، وتخزين ملفات خاص بروابط موقعة، وPub/Sub طلبات بعامل، وأسرار مدارة، وCI/CD باختبار وبوابة، ومراقبة وتنبيه SLO، وميزانية ووسوم كلفة، وبنية ككود. في الكود روبرك تقييم؛ رحلة مستخدم واستعادة وتراجع مجربة بأدلة أرقام وسجلات. عرض بمعمارية وقرارات ومقايضات وكلفة شهرية مقدرة.",
            "وحد قبول بحد أدنى أمن ونسخ ومراقبة لا واجهة جميلة فقط. ووثّق تشغيلًا كأن مناوبًا جديدًا يستلم: نشر وتراجع واستعادة وتنبيه وكلفة. محفظة سحابية كاملة تثبت تصميمًا وتشغيلًا مسؤولًا لا نقر خدمات متناثرة. بعد كورس، انشر مشروعًا حقيقيًا صغيرًا بميزانية صارمة وراقب كلفة وموثوقية شهرًا.",
          ],
          en: [
            "A capstone store platform on Google Cloud: two environment projects, Cloud Run app, private Cloud SQL with backups, private file storage with signed URLs, Pub/Sub orders with a worker, managed secrets, CI/CD with tests and a gate, monitoring and SLO alerting, budget and cost labels, and infrastructure as code. The code shows an evaluation rubric; a user journey, recovery, and rollback tested with number and log evidence. Present with architecture, decisions, tradeoffs, and estimated monthly cost.",
            "An acceptance minimum of security, backup, and monitoring, not just a pretty interface. Document operations as if a new on-call receives it: deployment, rollback, recovery, alerting, and cost. A complete cloud portfolio proves responsible design and operation, not scattered service clicking. After the course, deploy a small real project with a strict budget and monitor cost and reliability for a month.",
          ],
        },
        code: {
          language: "python",
          snippet: "rubric = {\"architecture + IAM\": 20, \"app + data services\": 25,\n          \"security + secrets\": 15, \"CI/CD + rollback\": 15,\n          \"observability + DR drill\": 15, \"cost governance\": 10}\nscores = {\"architecture + IAM\": 18, \"app + data services\": 23,\n          \"security + secrets\": 14, \"CI/CD + rollback\": 14,\n          \"observability + DR drill\": 13, \"cost governance\": 9}\nprint(\"capstone score:\", sum(scores.values()), \"/\", sum(rubric.values()))",
          explanation: {
            ar: "روبرك منصة سحابية من معمارية وأمن لنشر واستعادة وكلفة يجعل مشروعًا ختاميًا قابل تقييم تشغيلي شامل.",
            en: "A cloud platform rubric from architecture and security to deployment, recovery, and cost makes the capstone comprehensively operationally assessable.",
          },
          expectedOutput: "capstone score: 91 / 100",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: اتساع خدمات بلا محور مكتمل",
          en: "Mistake: service breadth with no completed axis",
        },
        body: {
          ar: "كل شيء نصفًا وصفر أمن أو موثوقية؛ نطاق محدد بعمق موثوق.",
          en: "Everything half-done, zero security or reliability; bounded trustworthy depth.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: معايير قبول بعد بناء",
          en: "Mistake: acceptance criteria after building",
        },
        body: {
          ar: "نجاح يعاد تعريفه لناتج؛ معايير مقاسة قبل موارد.",
          en: "Success redefined to output; measured criteria before resources.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: موارد تعلم منسية بعد عرض",
          en: "Mistake: forgotten learning resources after presentation",
        },
        body: {
          ar: "فاتورة صامتة بعد نجاح؛ حذف أو إيقاف مؤكد وميزانية تنبيه.",
          en: "Silent bill after success; confirmed deletion/stop and budget alert.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: بناء منصة ختامية",
          en: "Exercise: build capstone platform",
        },
        prompt: {
          ar: "ابنِ منصة بمعايير قبولك: أساس وحافة وتطبيق وبيانات وأحداث وتحليل ومراقبة وأمن وكلفة.",
          en: "Build platform to your acceptance criteria: foundation, edge, app, data, events, analytics, observability, security, cost.",
        },
        requirements: {
          ar: ["كل محور روبرك بدليل حي.", "حذف أو إيقاف تعلم مؤكد بعد عرض."],
          en: [
            "Every rubric axis with live evidence.",
            "Confirmed learning deletion/stop after presentation.",
          ],
        },
        hint: {
          ar: "مرحلة أساس تعمل ثم نضج محورًا محورًا.",
          en: "Working foundation phase first, then mature axis by axis.",
        },
        solution: {
          language: "bash",
          code: "gcloud run services describe sanad-store-web --region=europe-west1 --format='value(status.url,status.latestReadyRevisionName)'",
          explanation: {
            ar: "رابط ومراجعة موثقان بداية دليل منصة حية.",
            en: "Documented URL and revision begin live platform evidence.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: حادث واستعادة وعرض",
          en: "Exercise: incident, restore, presentation",
        },
        prompt: {
          ar: "حاكِ كسر تابعة واستعد نسخة واعرض تنبيهًا وتدهورًا وتراجعًا وكلفة وSLO ووثق دروس تشغيل.",
          en: "Simulate dependency breakage, restore a copy, present alert, degradation, rollback, cost, SLO; document operations lessons.",
        },
        requirements: {
          ar: ["قلب يخدم بتدهور رشيق.", "استعادة مقاسة ودرس يحدث خطة."],
          en: [
            "Core serves with graceful degradation.",
            "Timed restore and lesson updating plan.",
          ],
        },
        hint: {
          ar: "ابدأ بميزة غير حرجة واستنساخ قاعدة جانبي.",
          en: "Start with non-critical feature and side database clone.",
        },
        solution: {
          language: "text",
          code: "Incident drill: dependency down, checkout healthy, owner alerted, restore 38m, rollback proven, cost/SLO reviewed.",
          explanation: {
            ar: "حادث محاكى واستعادة مقاسة نضج تشغيل مثبت.",
            en: "Simulated incident and timed restore: proven operational maturity.",
          },
        },
      },
    ],
    takeawaysAr: [
      "منصة كاملة متطلبات لحافة لبيانات لتشغيل.",
      "روبرك 100 ونجاح 60 بلا صفر محور.",
      "معايير قبول مقاسة قبل موارد.",
      "دليل حي أمن وموثوقية وكلفة ومراقبة.",
      "تشغيل بمالك ومناوبة ومراجعة شهرية وحذف تعلم.",
    ],
    takeawaysEn: [
      "Complete platform: requirements to edge to data to operations.",
      "100-point rubric, 60 pass, no zero axis.",
      "Measured acceptance criteria before resources.",
      "Live evidence: security, reliability, cost, observability.",
      "Operations with owner, on-call, monthly review, learning cleanup.",
    ],
    glossary: [
      {
        term: "Capstone",
        termAr: "مشروع ختامي",
        definition: {
          ar: "منصة كاملة تثبت حكمًا معماريًا وتشغيليًا.",
          en: "Complete platform proving architectural and operational judgment.",
        },
      },
      {
        term: "Rubric",
        termAr: "روبرك تقييم",
        definition: {
          ar: "محاور نقاط معلنة ونجاح بلا صفر محور.",
          en: "Declared point axes; pass with no zero axis.",
        },
      },
      {
        term: "Acceptance criteria",
        termAr: "معايير قبول",
        definition: {
          ar: "شروط نجاح مقاسة قبل بناء موارد.",
          en: "Measured success conditions before building resources.",
        },
      },
      {
        term: "Evidence",
        termAr: "دليل حي",
        definition: {
          ar: "اختبار ومقياس ومحاكاة تثبت محورًا.",
          en: "Test, metric, simulation proving an axis.",
        },
      },
      {
        term: "Certificate",
        termAr: "شهادة",
        definition: {
          ar: "إتمام مسار سند التحضيري لا شهادة Google رسمية.",
          en: "Sanad track completion, not official Google certification.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — Google Cloud capstone\n# DNS/LB/Armor/CDN -> Cloud Run -> private Cloud SQL + buckets\n# Pub/Sub/Functions events; BigQuery masked analytics\n# IAM/KMS/Secrets, SLO observability, FinOps budgets, DR drills",
    quiz: [
      {
        questionAr: "منصة براقة بلا محور أمن إطلاقًا. نتيجة روبرك؟",
        questionEn:
          "Brilliant platform with zero security axis. Rubric result?",
        optionsAr: [
          "لا نجاح: صفر محور يمنع تعويض ثغرة خطرة",
          "نجاح ببريق تطبيق",
          "نجاح فوق 60 فقط",
          "أمن لاحق بلا أثر",
        ],
        optionsEn: [
          "No pass: zero axis prevents compensating dangerous gap",
          "Pass by app brilliance",
          "Pass over 60 only",
          "Security later without effect",
        ],
        answer: 0,
        explanationAr: "بلا صفر محور شرط نجاح صريح.",
        explanationEn: "No zero axis is an explicit pass condition.",
      },
      {
        questionAr: "معايير قبول بعد بناء لتناسب ناتجًا. الخلل؟",
        questionEn: "Acceptance criteria after building to fit output. Flaw?",
        optionsAr: [
          "توثيق متأخر مقبول دائمًا",
          "نجاح أعيد تعريفه بدل قياس هدف مسبق",
          "مرونة محمودة",
          "روبرك شكلي",
        ],
        optionsEn: [
          "Late documentation always acceptable",
          "Success redefined instead of measuring prior goal",
          "Praiseworthy flexibility",
          "Formalistic rubric",
        ],
        answer: 1,
        explanationAr: "معايير قبل موارد توجه وتصدق؛ بعدها تبرر.",
        explanationEn:
          "Criteria before resources guide and verify; after, they rationalize.",
      },
      {
        questionAr: "عرض يدعي موثوقية بلا استعادة أو تجربة سقوط. التقييم؟",
        questionEn:
          "Presentation claims reliability without restore or failure drill. Assessment?",
        optionsAr: [
          "كافٍ بثقة عارض",
          "شهادة تلقائية",
          "ادعاء بلا دليل لا يثبت محور موثوقية",
          "نسخ وحده إثبات",
        ],
        optionsEn: [
          "Sufficient by presenter confidence",
          "Automatic certificate",
          "Claim without evidence proves no reliability axis",
          "Backup alone is proof",
        ],
        answer: 2,
        explanationAr: "استعادة مقاسة وتجربة سقوط دليل موثوقية حي.",
        explanationEn:
          "Timed restore and failure drill are live reliability evidence.",
      },
      {
        questionAr: "بعد عرض ختامي موارد تعلم تعمل منسية. إجراء أخير؟",
        questionEn:
          "After capstone presentation, learning resources run forgotten. Final action?",
        optionsAr: [
          "تركها لذكرى",
          "توسيعها",
          "إخفاء فاتورة",
          "حذف أو إيقاف مؤكد ومراجعة ميزانية وفوترة",
        ],
        optionsEn: [
          "Leave as souvenir",
          "Scale them up",
          "Hide bill",
          "Confirmed deletion/stop and budget/billing review",
        ],
        answer: 3,
        explanationAr: "نجاح منصة يشمل إغلاق كلفة تعلم بوعي.",
        explanationEn:
          "Platform success includes consciously closing learning cost.",
      },
    ],
  },
];
