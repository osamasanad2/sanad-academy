import type { CourseLesson } from "@/data/course-types";

export const azureUnit4Part2Lessons: CourseLesson[] = [
  {
    slug: "azure-cost-optimization-finops",
    titleAr:
      "تسعير Azure وتحسين الكلفة وFinOps: إنفاق بوعي قيمة (Pricing, Cost Optimization & FinOps)",
    titleEn:
      "Azure pricing, cost optimization, and FinOps: spending with value awareness",
    summaryAr:
      "اقتصاديات سحابة بلا صدمة فاتورة: حاسبة تسعير (Pricing Calculator) وكلفة ملكية كلية (TCO)، وحجوزات وخطط ادخار وSpot، وحق حجم (Right-Sizing) وموارد خاملة ووسوم وميزانيات، واقتصاديات وحدة (Unit Economics) وFinOps بمساءلة فرق وقرارات قيمة لا خفض أعمى.",
    summaryEn:
      "Cloud economics without bill shock: Pricing Calculator and total cost of ownership, reservations, savings plans, and Spot, right-sizing, idle resources, tags and budgets, unit economics, and FinOps with team accountability and value decisions, not blind cutting.",
    duration: "60 دقيقة",
    source:
      "https://learn.microsoft.com/en-us/azure/cost-management-billing/costs/pricing-calculator",
    prerequisitesAr: [
      "إكمال وحدة التطبيقات الحديثة وبوابتها.",
      "حساب Azure تجريبي أو بيئة تجربة معزولة عند التطبيق العملي، بلا بيانات حقيقية حساسة.",
    ],
    prerequisitesEn: [
      "Complete the modern applications unit gate.",
      "An Azure trial account or isolated sandbox for hands-on work, with no sensitive real data.",
    ],
    objectivesAr: [
      "تقدير كلفة معمارية بحاسبة تسعير وافتراضات موثقة.",
      "اختيار دفع عند استخدام أو حجوزات أو خطط ادخار أو Spot بحسب استقرار حمل.",
      "حق حجم موارد وحذف خامل ويتيم ببيانات استخدام حقيقية.",
      "ربط كلفة بوسوم ومالك وميزانيات وتنبيهات شذوذ.",
      "قياس اقتصاديات وحدة ككلفة لكل طلب أو مستخدم أو معاملة.",
    ],
    objectivesEn: [
      "Estimate architecture cost with Pricing Calculator and documented assumptions.",
      "Choose pay-as-you-go, reservations, savings plans, or Spot by load stability.",
      "Right-size resources and delete idle and orphaned ones with real usage data.",
      "Tie cost to tags, owners, budgets, and anomaly alerts.",
      "Measure unit economics such as cost per request, user, or transaction.",
    ],
    explanationAr: [
      "تسعير Azure بحسب خدمة ومنطقة ومستوى واستهلاك: حساب بساعة ونسخ، وتخزين بسعة وعمليات، وشبكة بخروج بيانات (Egress) غالبًا، وقواعد بحساب وتخزين ونسخ. حاسبة تسعير (Pricing Calculator) تقدير بافتراضات ساعات وحمل ونمو يجب توثيقها ومراجعتها بفاتورة فعلية. كلفة ملكية كلية (TCO) تقارن سحابة بمحلي شامل عتاد وطاقة ومساحة وموظفين وتراخيص ومخاطر، لا سعر خادم فقط.",
      "خصومات التزام لعبء مستقر: حجوزات (Reservations) سنة أو ثلاث لآلات وقواعد وخدمات محددة بخصم كبير مقابل التزام، وخطط ادخار (Savings Plans) التزام إنفاق حساب مرن عبر خدمات ومناطق، وSpot قدرة فائضة رخيصة قابلة استرداد لدفعات. عبء متغير أو قصير دفع عند استخدام وتوسع لصفر، ومستقر أساسي التزام، وذروة مرنة فوق أساس ملتزم. التزام بلا قياس استخدام شهور سجن كلفة لموارد لم تعد تحتاجها.",
      "حق حجم (Right-Sizing) مطابقة مورد لاستخدام مقاس: آلة معالجها 5 بالمئة تصغر أو تتوقف ليلًا، وقاعدة مفرطة تخفض مستوى، وتخزين ساخن نائم ينقل باردًا بدورة حياة، وأقراص يتيمة وعناوين عامة ولقطات قديمة وبيئات تجربة منسية تحذف بأتمتة ومالك. مستشار Azure وتقارير كلفة يرشحان، ومهندس يتحقق أثر أداء وتوافر قبل تنفيذ. خفض كلفة يكسر SLO أو نسخًا احتياطيًا توفير كاذب يدفع حادثًا.",
      "FinOps ممارسة ثقافية ومالية: فرق ترى كلفة مواردها بوسوم ومالك ولوحات، وميزانيات وتنبيهات شذوذ، وقرارات معمارية بكلفة لكل وحدة عمل (Unit Economics) ككلفة طلب شراء أو مستخدم نشط أو معاملة دفع. فاتورة تنمو مع إيراد ونسبة ثابتة صحية، وفاتورة تنمو بلا قيمة تسريب. مساءلة بلا لوم: مهندس يملك قرار حجم وتوسع، ومالية تملك التزامًا وتفاوضًا، ومنتج يملك قيمة ميزة تبرر كلفة.",
    ],
    explanationEn: [
      "Azure pricing varies by service, Region, tier, and consumption: compute by hour and replicas, storage by capacity and transactions, networking often by data egress, databases by compute, storage, and backup. The Pricing Calculator estimates with assumptions of hours, load, and growth to document and review against actual bills. Total cost of ownership compares cloud with on-premises including hardware, power, space, staff, licenses, and risk, not server price alone.",
      "Commitment discounts fit stable load: Reservations for one or three years on specific VMs, databases, and services at deep discount for commitment; Savings Plans commit compute spend flexibly across services and Regions; Spot is cheap reclaimable spare capacity for batch. Variable or short load pays as you go and scales to zero; stable baseline commits; flexible peak rides above committed baseline. Commitment without months of usage measurement is a cost prison for resources you no longer need.",
      "Right-sizing matches resources to measured use: a VM at 5 percent CPU shrinks or stops at night, an oversized database drops tier, sleeping Hot storage moves Cool by lifecycle, orphaned disks, public IPs, old snapshots, and forgotten sandbox environments delete by automation with owners. Azure Advisor and cost reports nominate; an engineer verifies performance and availability impact before acting. Cost cutting that breaks SLO or backup is false saving paid in incidents.",
      "FinOps is a cultural and financial practice: teams see their resource cost by tags, owners, and dashboards; budgets and anomaly alerts; architecture decisions by unit economics such as cost per order, active user, or payment transaction. A bill growing with revenue at a stable ratio is healthy; a bill growing without value is leakage. Accountability without blame: engineers own sizing and scaling decisions, finance owns commitments and negotiation, product owns feature value justifying cost.",
    ],
    sections: [
      {
        title: {
          ar: "تقدير وافتراضات ومراجعة فاتورة (Estimate & Review)",
          en: "Estimate, assumptions, and bill review",
        },
        paragraphs: {
          ar: [
            "ابنِ تقديرًا بسيناريو أساسي وذروة ونمو، ووثق ساعات تشغيل ومنطقة ومستوى ونسخ وخروج بيانات ونسخ احتياطي ودعم، ثم قارن أول فاتورة شهرية بتقدير واشرح انحرافًا فوق 10 بالمئة. كلفة خفية شائعة: خروج بيانات وطلبات تخزين وسجلات مراقبة ونسخ جغرافي وبيئات غير إنتاج تعمل دائمًا. تقدير بلا افتراضات رقم تسويقي يصدم إدارة عند أول فاتورة حقيقية.",
          ],
          en: [
            "Build an estimate with baseline, peak, and growth scenarios; document running hours, Region, tier, replicas, data egress, backup, and support; compare the first monthly bill with estimate and explain variance above 10 percent. Common hidden costs: data egress, storage transactions, monitoring logs, geo-replication, non-production environments always on. An estimate without assumptions is a marketing number shocking management at the first real bill.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "az consumption usage list --output table\naz costmanagement query --type ActualCost --timeframe MonthToDate \\\n  --dataset-grouping name=ServiceName type=Dimension",
          explanation: {
            ar: "مثال عملي قابل للتنفيذ والمراجعة لدرس: تسعير Azure وتحسين الكلفة وFinOps: إنفاق بوعي قيمة.",
            en: "A runnable, reviewable practical example for: Azure pricing, cost optimization, and FinOps: spending with value awareness.",
          },
          expectedOutput: "Virtual Machines  412.30",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة عملية (Practical Note)",
            en: "Practical note",
          },
          body: {
            ar: "أرخص منطقة بعيدة قد تكلف زمن استجابة وامتثالًا وخروج بيانات أكثر من توفيرها.",
            en: "The cheapest far Region may cost latency, compliance, and egress more than it saves.",
          },
        },
        table: {
          title: {
            ar: "قرار: أي نموذج دفع؟ (Decision Guide)",
            en: "Decision: which payment model?",
          },
          headers: {
            ar: [
              "القرار (Decision)",
              "متى تختاره (When)",
              "المقايضة (Trade-off)",
            ],
            en: ["Decision", "When to choose it", "Trade-off"],
          },
          rows: [
            {
              cellsAr: [
                "دفع عند استخدام",
                "عبء متغير أو قصير أو تجربة وتوسع لصفر",
                "أعلى سعر وحدة بلا التزام",
              ],
              cellsEn: [
                "Pay-as-you-go",
                "Variable, short, or experimental load, scale to zero",
                "Highest unit price, no commitment",
              ],
            },
            {
              cellsAr: [
                "حجز أو خطة ادخار",
                "أساس مستقر سنة فأكثر بقياس استخدام",
                "التزام قد يحبس معمارية متغيرة",
              ],
              cellsEn: [
                "Reservation or savings plan",
                "Stable baseline a year or more with measured use",
                "Commitment may lock changing architecture",
              ],
            },
            {
              cellsAr: [
                "Spot",
                "دفعات تتحمل مقاطعة وإعادة تشغيل ونقاط حفظ",
                "استرداد مفاجئ بلا إنتاج حساس",
              ],
              cellsEn: [
                "Spot",
                "Batch tolerating interruption, restart, checkpointing",
                "Sudden reclaim, no sensitive production",
              ],
            },
            {
              cellsAr: [
                "إيقاف مجدول",
                "بيئات تطوير وتجربة خارج ساعات عمل",
                "نسيان إعادة تشغيل واختبارات ليلية",
              ],
              cellsEn: [
                "Scheduled shutdown",
                "Dev and sandbox outside work hours",
                "Forgotten restart and night tests",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "التزام وSpot وتوسع لصفر (Commitment, Spot & Scale to Zero)",
          en: "Commitment, Spot, and scale to zero",
        },
        paragraphs: {
          ar: [
            "قاعدة أساس مستقرة 24 ساعة لحجز أو خطة ادخار، ومعالج دفعات ليلي Spot بنقاط حفظ، وواجهة متقطعة بلا خوادم تتوسع لصفر، وبيئة تطوير تتوقف خارج عمل بجدولة. راجع استخدام التزام شهريًا وتبادل أو تعديل عند تغير معمارية ضمن شروط. خصم التزام على مورد سيهاجر أو يتوقف قريبًا خسارة مقفلة، وSpot لإنتاج حساس بلا تحمل مقاطعة توقف رخيص الثمن غالي الأثر.",
          ],
          en: [
            "A stable 24-hour baseline database fits reservation or savings plan; nightly batch processor fits Spot with checkpointing; intermittent front fits serverless scaling to zero; development environment stops outside work by schedule. Review commitment utilization monthly and exchange or adjust on architecture change within terms. Commitment discount on a resource soon migrating or stopping is locked loss; Spot for sensitive production without interruption tolerance is cheap price, expensive impact.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            'az consumption reservation list --output table\naz vm list -g rg-shop-prod --query "[].{name:name,size:hardwareProfile.vmSize}" --output table',
          explanation: {
            ar: "مثال عملي قابل للتنفيذ والمراجعة لدرس: تسعير Azure وتحسين الكلفة وFinOps: إنفاق بوعي قيمة.",
            en: "A runnable, reviewable practical example for: Azure pricing, cost optimization, and FinOps: spending with value awareness.",
          },
          expectedOutput: "reservation-db  utilization 96%",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة مهنية (Professional Tip)",
            en: "Professional tip",
          },
          body: {
            ar: "التزام بلا قياس استخدام ثلاثة أشهر شراء خصم لموارد قد لا تحتاجها.",
            en: "Commitment without three months usage measurement buys a discount for resources you may not need.",
          },
        },
      },
      {
        title: {
          ar: "FinOps واقتصاديات وحدة (FinOps & Unit Economics)",
          en: "FinOps and unit economics",
        },
        paragraphs: {
          ar: [
            "لوحة فريق بكلفة يومية ووسم مشروع ومالك وكلفة لكل ألف طلب ونسبة كلفة لإيراد، وتنبيه شذوذ عند قفزة غير مفسرة بنمو عمل. مراجعة شهرية مهندسين ومالية ومنتج: أكبر موارد وخامل والتزامات وقرارات معمارية قادمة بكلفة. هدف ليس أقل فاتورة بل أعلى قيمة لكل جنيه أو دولار: ميزة ترفع كلفة وحدة وتضاعف إيرادًا قرار جيد، وتوفير يخفض تحويل عملاء قرار سيئ.",
          ],
          en: [
            "A team dashboard with daily cost, project tag, owner, cost per thousand requests, and cost-to-revenue ratio; anomaly alert on a spike unexplained by business growth. Monthly review of engineers, finance, product: largest resources, idle, commitments, upcoming architecture decisions with cost. The goal is not lowest bill but highest value per pound or dollar: a feature raising unit cost and doubling revenue is a good decision; saving that lowers customer conversion is a bad one.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "az costmanagement query --type ActualCost --timeframe MonthToDate \\\n  --dataset-grouping name=TagKey type=Tag --dataset-grouping-name project",
          explanation: {
            ar: "مثال عملي قابل للتنفيذ والمراجعة لدرس: تسعير Azure وتحسين الكلفة وFinOps: إنفاق بوعي قيمة.",
            en: "A runnable, reviewable practical example for: Azure pricing, cost optimization, and FinOps: spending with value awareness.",
          },
          expectedOutput: "project=shop  1284.50",
        },
        callout: {
          kind: "security",
          title: {
            ar: "تنبيه أمني (Security Alert)",
            en: "Security alert",
          },
          body: {
            ar: "كلفة بلا مالك ووسم وقيمة وحدة فاتورة يتيمة لا يستطيع أحد تحسينها.",
            en: "Cost without owner, tag, and unit value is an orphan bill nobody can optimize.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: التزام سنة لعبء غير مقاس",
          en: "Mistake: one-year commitment for unmeasured load",
        },
        body: {
          ar: "خصم يحبس كلفة موارد زائدة أو مهاجرة؛ قياس شهور وأساس مستقر أولًا.",
          en: "Discount locks cost of excess or migrating resources; months of measurement and stable baseline first.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: خفض كلفة بكسر نسخ أو توافر أو SLO",
          en: "Mistake: cutting cost by breaking backup, availability, or SLO",
        },
        body: {
          ar: "توفير شهري صغير يدفع حادثًا وفقد عملاء؛ قيمة ووحدة وخطر معًا.",
          en: "Small monthly saving pays in incident and lost customers; value, unit, and risk together.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: موارد بلا وسوم ومالك وميزانية",
          en: "Mistake: resources without tags, owner, and budget",
        },
        body: {
          ar: "فاتورة يتيمة وخامل منسي وشذوذ بلا تنبيه؛ وسم إلزامي ومالك ولوحة فريق.",
          en: "Orphan bill, forgotten idle, anomaly without alert; mandatory tags, owner, team dashboard.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: قدّر معمارية متجر وراجع انحرافًا (Estimate & Variance)",
          en: "Exercise: estimate store architecture and review variance",
        },
        prompt: {
          ar: "حاسبة تسعير بافتراضات أساس وذروة وخروج ونسخ، ثم مقارنة فاتورة شهر وشرح انحراف فوق 10 بالمئة.",
          en: "Pricing Calculator with baseline, peak, egress, backup assumptions; compare a month bill and explain variance above 10 percent.",
        },
        requirements: {
          ar: [
            "تنفيذ كامل قابل للمراجعة والعرض بأدلة.",
            "توثيق القرار والمقايضة وخطوة التحقق أو التراجع.",
          ],
          en: [
            "Complete implementation, reviewable and demonstrable with evidence.",
            "Document the decision, trade-off, and verification or rollback step.",
          ],
        },
        hint: {
          ar: "ابدأ بأصغر إعداد آمن، وقس النتيجة، ثم وسّع بوعي كلفة وخطر.",
          en: "Start with the smallest safe setup, measure the result, then expand with cost and risk awareness.",
        },
        solution: {
          language: "bash",
          code: "cat <<'EOF'\nEstimate: app 2 replicas, SQL zone-redundant, Redis, storage, egress, logs, backup\nAssumptions: 730h prod, dev 12h/day, growth 20%, Region UAE North\nMonth 1 actual vs estimate: explain top 3 variances with owners\nEOF",
          explanation: {
            ar: "تقدير موثق يتعلم من فاتورة فعلية لا رقمًا وحيدًا.",
            en: "A documented estimate learning from the actual bill, not a lone number.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: خطة خفض كلفة بلا كسر موثوقية (Cost Reduction Plan)",
          en: "Exercise: cost reduction without breaking reliability",
        },
        prompt: {
          ar: "موارد خاملة ومفرطة وبيئات دائمة والتزام مستقر: خطة خفض بقياس أثر أداء وتوافر وSLO.",
          en: "Idle, oversized, always-on environments, stable commitment: reduction plan measuring performance, availability, SLO impact.",
        },
        requirements: {
          ar: [
            "تنفيذ كامل قابل للمراجعة والعرض بأدلة.",
            "توثيق القرار والمقايضة وخطوة التحقق أو التراجع.",
          ],
          en: [
            "Complete implementation, reviewable and demonstrable with evidence.",
            "Document the decision, trade-off, and verification or rollback step.",
          ],
        },
        hint: {
          ar: "ابدأ بأصغر إعداد آمن، وقس النتيجة، ثم وسّع بوعي كلفة وخطر.",
          en: "Start with the smallest safe setup, measure the result, then expand with cost and risk awareness.",
        },
        solution: {
          language: "bash",
          code: "az advisor recommendation list --category Cost --output table\naz disk list --query \"[?diskState=='Unattached'].name\" --output table\n# right-size, schedule dev off, delete orphans, commit stable baseline only",
          explanation: {
            ar: "خفض كلفة بقيمة محفوظة لا بتقشف أعمى.",
            en: "Cost reduction with value preserved, not blind austerity.",
          },
        },
      },
    ],
    takeawaysAr: [
      "تسعير بافتراضات موثقة ومراجعة فاتورة فعلية.",
      "أساس مستقر التزام، ومتغير دفع عند استخدام، ودفعات Spot.",
      "حق حجم وخامل ويتيم ببيانات استخدام ومالك.",
      "FinOps كلفة لكل وحدة قيمة ومساءلة فرق بلا لوم.",
      "أقل فاتورة ليست هدفًا؛ أعلى قيمة لكل إنفاق هدف.",
    ],
    takeawaysEn: [
      "Pricing with documented assumptions and actual bill review.",
      "Stable baseline commits, variable pays as you go, batch uses Spot.",
      "Right-size, idle, and orphaned by usage data and owner.",
      "FinOps is cost per unit of value and team accountability without blame.",
      "Lowest bill is not the goal; highest value per spend is.",
    ],
    glossary: [
      {
        term: "حاسبة تسعير (Pricing Calculator)",
        definition: {
          ar: "تقدير كلفة خدمات Azure بافتراضات منطقة ومستوى واستهلاك.",
          en: "Estimating Azure service cost with Region, tier, consumption assumptions.",
        },
      },
      {
        term: "حجز (Reservation)",
        definition: {
          ar: "التزام سنة أو ثلاث لمورد محدد بخصم كبير.",
          en: "One or three year commitment to a specific resource at deep discount.",
        },
      },
      {
        term: "خطة ادخار (Savings Plan)",
        definition: {
          ar: "التزام إنفاق حساب مرن عبر خدمات ومناطق بخصم.",
          en: "Flexible compute spend commitment across services and Regions at discount.",
        },
      },
      {
        term: "حق حجم (Right-Sizing)",
        definition: {
          ar: "مطابقة حجم مورد لاستخدام مقاس فعلي بلا كسر أداء.",
          en: "Matching resource size to measured actual use without breaking performance.",
        },
      },
      {
        term: "عمليات مالية سحابية (FinOps)",
        definition: {
          ar: "ممارسة مساءلة فرق عن كلفة سحابة وقيمة وحدة عمل.",
          en: "Practice of team accountability for cloud cost and unit business value.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Azure CLI: cost at a glance\naz consumption budget list --output table\naz advisor recommendation list --category Cost --output table",
    quiz: [
      {
        questionAr:
          "قاعدة إنتاج مستقرة تعمل 24 ساعة منذ سنة واستخدامها مقاس ثابت. نموذج دفع أوفر؟",
        questionEn:
          "A production database runs 24 hours for a year with measured stable use. Cheaper payment model?",
        optionsAr: [
          "Spot قابل استرداد لقاعدة حساسة",
          "إيقاف قاعدة ليلًا",
          "حجز أو خطة ادخار لأساس مستقر مع مراجعة استخدام شهريًا",
          "دفع عند استخدام للأبد بلا مراجعة",
        ],
        optionsEn: [
          "Reclaimable Spot for sensitive database",
          "Stop database at night",
          "Reservation or savings plan for stable baseline with monthly utilization review",
          "Pay-as-you-go forever without review",
        ],
        answer: 2,
        explanationAr: "الالتزام يخصم أساسًا مستقرًا مقاسًا لا عبئًا متخيلًا.",
        explanationEn:
          "Commitment discounts a measured stable baseline, not imagined load.",
      },
      {
        questionAr:
          "معالج دفعات ليلي يتحمل مقاطعة وإعادة من نقطة حفظ ويريد أقل كلفة. اختيار؟",
        questionEn:
          "A nightly batch processor tolerates interruption and checkpoint restart, wants lowest cost. Choice?",
        optionsAr: [
          "حجز ثلاث سنوات",
          "قاعدة ممتازة دائمة",
          "واجهة دفع حساسة على Spot",
          "آلات Spot بنقاط حفظ وإعادة محاولة ومراقبة استرداد",
        ],
        optionsEn: [
          "Three-year reservation",
          "Permanent premium database",
          "Sensitive checkout on Spot",
          "Spot VMs with checkpointing, retries, reclaim monitoring",
        ],
        answer: 3,
        explanationAr: "Spot قدرة فائضة رخيصة مقابل استرداد تتحمله دفعات.",
        explanationEn:
          "Spot is cheap spare capacity for reclaim that batch tolerates.",
      },
      {
        questionAr:
          "فاتورة نمت 40 بالمئة وإيراد نما 40 بالمئة وكلفة لكل طلب ثابتة. حكم FinOps؟",
        questionEn:
          "Bill grew 40 percent, revenue grew 40 percent, cost per order is flat. FinOps judgment?",
        optionsAr: [
          "كارثة كلفة حتمًا",
          "نمو صحي بقيمة وحدة ثابتة، راقب هامشًا وشذوذًا لا خفضًا أعمى",
          "احذف نسخًا احتياطيًا فورًا",
          "أوقف توسعًا لعملاء",
        ],
        optionsEn: [
          "Certain cost disaster",
          "Healthy growth at flat unit value; watch margin and anomalies, not blind cutting",
          "Delete backups immediately",
          "Stop scaling for customers",
        ],
        answer: 1,
        explanationAr: "اقتصاديات وحدة تقرر قيمة إنفاق لا رقم فاتورة وحده.",
        explanationEn:
          "Unit economics decide spend value, not bill number alone.",
      },
      {
        questionAr:
          "بيئات تطوير تعمل 24 ساعة وموارد يتيمة بلا وسوم أو مالك. أول خطة كلفة؟",
        questionEn:
          "Dev environments run 24 hours and orphaned resources have no tags or owner. First cost plan?",
        optionsAr: [
          "وسوم إلزامية ومالك وإيقاف مجدول وحذف يتيم وميزانيات تنبيه",
          "حجز سنة لبيئات تطوير",
          "شراء دعم أعلى",
          "تجاهل حتى نهاية سنة",
        ],
        optionsEn: [
          "Mandatory tags, owners, scheduled shutdown, orphan deletion, budget alerts",
          "One-year reservation for dev environments",
          "Buy higher support",
          "Ignore until year end",
        ],
        answer: 0,
        explanationAr: "مساءلة وجدولة وحذف خامل توفير بلا كسر إنتاج.",
        explanationEn:
          "Accountability, scheduling, and idle deletion save without breaking production.",
      },
    ],
  },
  {
    slug: "azure-well-architected-cloud-adoption",
    titleAr:
      "إطار المعمارية الجيدة واعتماد السحابة ومنطقة هبوط (Well-Architected, CAF & Landing Zone)",
    titleEn:
      "Well-Architected Framework, Cloud Adoption Framework, and landing zones",
    summaryAr:
      "مراجعة معمارية ناضجة: ركائز إطار Azure للمعمارية الجيدة (Well-Architected Framework) موثوقية وأمن وكلفة وتميز تشغيلي وأداء، وإطار اعتماد سحابة (Cloud Adoption Framework) ومنطقة هبوط Azure (Azure Landing Zone) بحوكمة وشبكة وهوية جاهزة، ومراجعة مخاطر وخطة تحسين بأولويات.",
    summaryEn:
      "Mature architecture review: Azure Well-Architected Framework pillars of reliability, security, cost, operational excellence, and performance, Cloud Adoption Framework and Azure Landing Zone with ready governance, networking, and identity, plus risk review and prioritized improvement plan.",
    duration: "60 دقيقة",
    source: "https://learn.microsoft.com/en-us/azure/well-architected/",
    prerequisitesAr: [
      "إكمال وحدة التطبيقات الحديثة وبوابتها.",
      "حساب Azure تجريبي أو بيئة تجربة معزولة عند التطبيق العملي، بلا بيانات حقيقية حساسة.",
    ],
    prerequisitesEn: [
      "Complete the modern applications unit gate.",
      "An Azure trial account or isolated sandbox for hands-on work, with no sensitive real data.",
    ],
    objectivesAr: [
      "مراجعة نظام بركائز موثوقية وأمن وكلفة وتشغيل وأداء.",
      "التمييز بين CAF رحلة اعتماد وWAF جودة معمارية عبء عمل.",
      "تصميم منطقة هبوط (Landing Zone) بهوية وشبكة وسياسات ومراقبة جاهزة.",
      "ترتيب مخاطر تحسين بأثر وجهد ومالك ومهلة.",
      "موازنة مقايضات ركائز بلا تعظيم ركيزة على حساب أخواتها.",
    ],
    objectivesEn: [
      "Review a system by reliability, security, cost, operations, and performance pillars.",
      "Distinguish CAF adoption journey from WAF workload architecture quality.",
      "Design a landing zone with ready identity, networking, policies, and monitoring.",
      "Prioritize improvement risks by impact, effort, owner, and deadline.",
      "Balance pillar trade-offs without maximizing one at others expense.",
    ],
    explanationAr: [
      "إطار Azure للمعمارية الجيدة (Well-Architected Framework - WAF) خمس ركائز لعبء عمل: موثوقية تنجو فشلًا، وأمن هوية وبيانات وشبكة، وتحسين كلفة بقيمة وحدة، وتميز تشغيلي أتمتة ومراقبة واستجابة، وكفاءة أداء زمن وتوسع. مراجعة WAF أسئلة وقرارات ومقايضات موثقة لا درجة تجميلية؛ نظام سريع رخيص بلا نسخ أو أمن فشل معماري مهما أعجب عرضًا.",
      "إطار اعتماد سحابة (Cloud Adoption Framework - CAF) رحلة منظمة: استراتيجية وتخطيط وجاهزية واعتماد وحوكمة وإدارة وأمن عبر دورة حياة، بأدوار ومهارات وترحيل وتحديث. منطقة هبوط Azure (Azure Landing Zone) بيئة جاهزة مسبقًا باشتراكات ومجموعات إدارة وشبكة محور ومتحدثين وهوية وسياسات ومراقبة ونسخ، فينشر فريق عبء عمل داخل حواجز آمنة بدل إعادة اختراع أساس كل مرة. منطقة هبوط صغيرة تبدأ بسيطة وتنمو، لا مشروع سنة قبل أول تطبيق.",
      "مقايضات ركائز حقيقية: نشط نشط موثوقية قصوى بكلفة وتعقيد، وتشفير وشبكة خاصة أمن بزمن وتعقيد تشغيل، وتوسع أداء بفاتورة، وأتمتة تشغيل بجهد بناء أولي. معمارية ناضجة توثق قرارًا وبدائل وسببًا وشرط إعادة نظر، كسجل قرار معماري (Architecture Decision Record). تعظيم ركيزة واحدة بلا حدود يصنع نظامًا آمنًا لا يستخدم، أو رخيصًا يسقط، أو سريعًا يتسرب.",
      "مراجعة مخاطر عملية تبدأ بخريطة عبء وتبعيات وبيانات ومستخدمين وSLO وميزانية، ثم أسئلة ركائز وأدلة لا ادعاءات: تمرين استرداد أخير، وصلاحيات مالك دائمة، وكلفة وحدة، وزمن نشر وتراجع، وزمن تسعين مئوي تحت ذروة. خطة تحسين بأثر خطر وجهد ومالك ومهلة وترتيب: إغلاق منفذ إدارة ونسخ معزول قبل تحسين أداء تجميلي. إعادة مراجعة بعد تغيير كبير وحادث ونمو، فمعمارية جيدة حالة متحركة لا شهادة جدار.",
    ],
    explanationEn: [
      "Azure Well-Architected Framework has five workload pillars: reliability surviving failure, security of identity, data, and network, cost optimization by unit value, operational excellence in automation, monitoring, and response, and performance efficiency in latency and scaling. A WAF review is documented questions, decisions, and trade-offs, not a cosmetic score; a fast cheap system without backup or security is an architectural failure however impressive the demo.",
      "Cloud Adoption Framework is an organization journey: strategy, planning, readiness, adoption, governance, management, and security across the lifecycle, with roles, skills, migration, and modernization. An Azure Landing Zone is a pre-ready environment with subscriptions, management groups, hub-spoke networking, identity, policies, monitoring, and backup, so a team deploys a workload inside safe guardrails instead of reinventing foundations each time. A small landing zone starts simple and grows, not a year project before the first app.",
      "Pillar trade-offs are real: active-active maximum reliability at cost and complexity, encryption and private networking security at latency and operational complexity, performance scaling at bill, operations automation at upfront build effort. Mature architecture documents decision, alternatives, reason, and revisit condition as an Architecture Decision Record. Maximizing one pillar without bounds creates a secure system nobody uses, a cheap one that falls, or a fast one that leaks.",
      "A practical risk review starts with workload, dependency, data, user, SLO, and budget maps, then pillar questions with evidence, not claims: last recovery drill, standing Owner permissions, unit cost, deployment and rollback time, ninetieth-percentile latency under peak. Improvement plan by risk impact, effort, owner, deadline, and order: close management port and isolated backup before cosmetic performance tuning. Re-review after major change, incident, and growth; good architecture is a moving state, not a wall certificate.",
    ],
    sections: [
      {
        title: {
          ar: "مراجعة ركائز بأدلة (Evidence-Based Pillar Review)",
          en: "Evidence-based pillar review",
        },
        paragraphs: {
          ar: [
            "لكل ركيزة دليل قابل فحص: موثوقية بتمرين فشل وRTO مقاس، وأمن بصلاحيات وسياسات وسجلات، وكلفة بوحدة ومالك، وتشغيل بزمن نشر وتراجع وتنبيهات، وأداء باختبار حمل وزمن تسعين مئوي. ادعاء «لدينا نسخ احتياطي» بلا استرداد مختبر صفر دليل. رتب فجوات بخطر عمل: فقد بيانات وتسريب وتوقف إيراد قبل دين تقني مزعج. مراجعة بلا مهام مالك ومهلة اجتماع لطيف لا تحسين.",
          ],
          en: [
            "Every pillar needs checkable evidence: reliability by failure drill and measured RTO, security by permissions, policies, and logs, cost by unit and owner, operations by deployment and rollback time and alerts, performance by load test and ninetieth-percentile latency. We have backup without tested restore is zero evidence. Order gaps by business risk: data loss, leakage, and revenue downtime before annoying technical debt. A review without owned tasks and deadlines is a pleasant meeting, not improvement.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "cat <<'EOF'\nReliability: last drill date, measured RTO/RPO, SPOF list\nSecurity: standing Owners, public resources, secret rotation evidence\nCost: unit cost, idle, commitment utilization, owner\nOperations: deploy/rollback time, alert quality, postmortem tasks\nPerformance: load test peak, p90 latency, scaling limits\nEOF",
          explanation: {
            ar: "مثال عملي قابل للتنفيذ والمراجعة لدرس: إطار المعمارية الجيدة واعتماد السحابة ومنطقة هبوط.",
            en: "A runnable, reviewable practical example for: Well-Architected Framework, Cloud Adoption Framework, and landing zones.",
          },
          expectedOutput: "review evidence collected",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة عملية (Practical Note)",
            en: "Practical note",
          },
          body: {
            ar: "درجة مراجعة بلا أدلة ومهام مالك ومهلة طمأنينة ورقية.",
            en: "A review score without evidence and owned tasks with deadlines is paper reassurance.",
          },
        },
        table: {
          title: {
            ar: "قرار: أي أولوية تحسين؟ (Decision Guide)",
            en: "Decision: which improvement priority?",
          },
          headers: {
            ar: [
              "القرار (Decision)",
              "متى تختاره (When)",
              "المقايضة (Trade-off)",
            ],
            en: ["Decision", "When to choose it", "Trade-off"],
          },
          rows: [
            {
              cellsAr: [
                "إغلاق خطر أمن وبيانات",
                "منفذ مفتوح وتخزين عام ونسخ غير معزول",
                "قد يؤجل ميزات قصيرًا",
              ],
              cellsEn: [
                "Close security and data risk",
                "Open port, public storage, non-isolated backup",
                "May briefly delay features",
              ],
            },
            {
              cellsAr: [
                "موثوقية واسترداد مختبر",
                "نقطة فشل وخطة استرداد غير مثبتة",
                "تمرين وكلفة ثانوية محسوبة",
              ],
              cellsEn: [
                "Reliability and tested recovery",
                "Single point of failure, unproven recovery plan",
                "Drill and calculated secondary cost",
              ],
            },
            {
              cellsAr: [
                "تشغيل وأتمتة نشر",
                "نشر يدوي بطيء وتراجع مرتجل وتنبيهات ضعيفة",
                "جهد خطوط ومراقبة أولي",
              ],
              cellsEn: [
                "Operations and deployment automation",
                "Slow manual deployment, improvised rollback, weak alerts",
                "Upfront pipeline and monitoring effort",
              ],
            },
            {
              cellsAr: [
                "أداء وكلفة وحدة",
                "زمن ذروة وكلفة طلب تنمو بلا قيمة",
                "قياس حمل وحق حجم قبل شراء",
              ],
              cellsEn: [
                "Performance and unit cost",
                "Peak latency and cost per order growing without value",
                "Load measurement and right-sizing before buying",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "منطقة هبوط صغيرة تنمو (Small Growing Landing Zone)",
          en: "A small landing zone that grows",
        },
        paragraphs: {
          ar: [
            "ابدأ بمجموعات إدارة إنتاج وغير إنتاج، واشتراكات منفصلة، وشبكة محور بجدار وباستيون وDNS، وهوية وRBAC وPIM ووصول مشروط، وسياسات مناطق ووسوم وتخزين عام، ومراقبة ونسخ مركزيين، وخط IaC ينشر أساسًا قابل تكرار. أضف تعقيدًا عند حاجة مثبتة: مناطق متعددة وExpressRoute وSentinel كامل. منطقة هبوط تمنع فرقًا من نشر إنتاج آمن شهورًا فشل اعتماد، وغيابها يجعل كل فريق يعيد أخطاء أساس.",
          ],
          en: [
            "Start with production and non-production management groups, separate subscriptions, hub network with firewall, Bastion, DNS, identity with RBAC, PIM, Conditional Access, policies for Regions, tags, and public storage, central monitoring and backup, and an IaC pipeline deploying repeatable foundations. Add complexity on proven need: multiple Regions, ExpressRoute, full Sentinel. A landing zone blocking teams from safe production for months is adoption failure; its absence makes every team repeat foundation mistakes.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "az account management-group list --output table\naz policy assignment list --output table\naz network vnet list -g rg-network --output table",
          explanation: {
            ar: "مثال عملي قابل للتنفيذ والمراجعة لدرس: إطار المعمارية الجيدة واعتماد السحابة ومنطقة هبوط.",
            en: "A runnable, reviewable practical example for: Well-Architected Framework, Cloud Adoption Framework, and landing zones.",
          },
          expectedOutput: "landing-zone  ready",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة مهنية (Professional Tip)",
            en: "Professional tip",
          },
          body: {
            ar: "منطقة هبوط جيدة حواجز طريق سريع تسرع فرقًا، لا بوابة بيروقراطية توقفها.",
            en: "A good landing zone is highway guardrails speeding teams, not a bureaucratic gate stopping them.",
          },
        },
      },
      {
        title: {
          ar: "قرارات معمارية ومقايضات موثقة (Architecture Decisions)",
          en: "Documented architecture decisions and trade-offs",
        },
        paragraphs: {
          ar: [
            "سجل قرار معماري لكل اختيار كبير: سياق وخيارات وقرار ونتائج وشرط إعادة نظر، كاختيار Container Apps بدل AKS لفريق صغير حتى تعقيد Kubernetes مثبت، أو انتظار دافئ بدل نشط نشط بRTO ساعة. قرار بلا بدائل موثقة يصبح عقيدة، وقرار بلا شرط إعادة نظر يصبح سجنًا بعد نمو. شارك قرارات مع فريق ومنتج وأمن ومالية لأن مقايضات ركائز تخص عملًا كاملًا لا مهندسًا وحده.",
          ],
          en: [
            "An Architecture Decision Record for each major choice: context, options, decision, consequences, revisit condition, such as Container Apps over AKS for a small team until Kubernetes complexity is proven, or warm standby over active-active at one-hour RTO. A decision without documented alternatives becomes dogma; without revisit condition it becomes a prison after growth. Share decisions with team, product, security, and finance because pillar trade-offs belong to the whole business, not one engineer.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "cat <<'EOF'\nADR-007: Container Apps over AKS for shop microservices\nContext: small team, event scaling, no K8s operators\nConsequences: less cluster control, faster delivery, lower ops\nRevisit: custom operators or multi-cluster requirement proven\nEOF",
          explanation: {
            ar: "مثال عملي قابل للتنفيذ والمراجعة لدرس: إطار المعمارية الجيدة واعتماد السحابة ومنطقة هبوط.",
            en: "A runnable, reviewable practical example for: Well-Architected Framework, Cloud Adoption Framework, and landing zones.",
          },
          expectedOutput: "ADR-007 accepted",
        },
        callout: {
          kind: "security",
          title: {
            ar: "تنبيه أمني (Security Alert)",
            en: "Security alert",
          },
          body: {
            ar: "قرار معماري بلا شرط إعادة نظر يتحول من حكمة مرحلة إلى قيد نمو.",
            en: "An architecture decision without a revisit condition turns stage wisdom into a growth constraint.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: تعظيم ركيزة واحدة على حساب أخواتها",
          en: "Mistake: maximizing one pillar at others expense",
        },
        body: {
          ar: "أمن لا يستخدم أو رخيص يسقط أو سريع يتسرب؛ مقايضات موثقة بحدود عمل.",
          en: "Unused secure, falling cheap, or leaking fast; documented trade-offs within business bounds.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: منطقة هبوط مشروع سنة قبل أول تطبيق",
          en: "Mistake: landing zone as a year project before first app",
        },
        body: {
          ar: "اعتماد يتعطل وفرق تتجاوز حواجز؛ أساس صغير آمن ينمو بحاجة مثبتة.",
          en: "Adoption stalls and teams bypass guardrails; small safe foundation growing on proven need.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مراجعة WAF بلا أدلة ومهام مالك ومهلة",
          en: "Mistake: WAF review without evidence and owned tasks with deadlines",
        },
        body: {
          ar: "اجتماع طمأنينة لا يغير خطرًا؛ دليل وترتيب خطر ومالك وإعادة مراجعة.",
          en: "A reassurance meeting changing no risk; evidence, risk order, owner, re-review.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: مراجعة WAF لمتجر (Store WAF Review)",
          en: "Exercise: Well-Architected review of a store",
        },
        prompt: {
          ar: "خمس ركائز بأدلة وفجوات مرتبة خطرًا ومهام مالك ومهلة ومقايضات موثقة.",
          en: "Five pillars with evidence, risk-ordered gaps, owned tasks with deadlines, documented trade-offs.",
        },
        requirements: {
          ar: [
            "تنفيذ كامل قابل للمراجعة والعرض بأدلة.",
            "توثيق القرار والمقايضة وخطوة التحقق أو التراجع.",
          ],
          en: [
            "Complete implementation, reviewable and demonstrable with evidence.",
            "Document the decision, trade-off, and verification or rollback step.",
          ],
        },
        hint: {
          ar: "ابدأ بأصغر إعداد آمن، وقس النتيجة، ثم وسّع بوعي كلفة وخطر.",
          en: "Start with the smallest safe setup, measure the result, then expand with cost and risk awareness.",
        },
        solution: {
          language: "bash",
          code: "cat <<'EOF'\nP1 Security: close SSH, remove standing Owner, isolate backup (owner, 1 week)\nP1 Reliability: zone-redundant DB + failover drill (owner, 2 weeks)\nP2 Operations: canary pipeline + actionable alerts (owner, 1 month)\nP2 Cost/Performance: right-size, load test p90, unit cost dashboard\nEOF",
          explanation: {
            ar: "مراجعة معمارية تتحول لخطة تحسين مرتبة قابلة إغلاق.",
            en: "Architecture review becoming an ordered closable improvement plan.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: منطقة هبوط شركة ناشئة (Startup Landing Zone)",
          en: "Exercise: startup landing zone",
        },
        prompt: {
          ar: "مجموعات إدارة واشتراكات ومحور شبكة وهوية وسياسات ومراقبة ونسخ وIaC بأساس صغير ينمو.",
          en: "Management groups, subscriptions, hub network, identity, policies, monitoring, backup, IaC with a small growing foundation.",
        },
        requirements: {
          ar: [
            "تنفيذ كامل قابل للمراجعة والعرض بأدلة.",
            "توثيق القرار والمقايضة وخطوة التحقق أو التراجع.",
          ],
          en: [
            "Complete implementation, reviewable and demonstrable with evidence.",
            "Document the decision, trade-off, and verification or rollback step.",
          ],
        },
        hint: {
          ar: "ابدأ بأصغر إعداد آمن، وقس النتيجة، ثم وسّع بوعي كلفة وخطر.",
          en: "Start with the smallest safe setup, measure the result, then expand with cost and risk awareness.",
        },
        solution: {
          language: "bash",
          code: "cat <<'EOF'\nMG prod/nonprod -> subscriptions shared/prod/dev/sandbox\nHub: firewall, Bastion, DNS; spokes per environment, UDR egress\nIdentity: Entra, PIM, Conditional Access, group RBAC least privilege\nPolicy: allowed Regions, mandatory tags, deny public storage\nCentral Log Analytics, backup vault isolated, IaC pipeline with What-If\nEOF",
          explanation: {
            ar: "أساس سحابي آمن يسرع فرقًا ولا يعيد اختراع كل مرة.",
            en: "Safe cloud foundation speeding teams without reinventing each time.",
          },
        },
      },
    ],
    takeawaysAr: [
      "WAF خمس ركائز عبء عمل بمقايضات موثقة وأدلة.",
      "CAF رحلة اعتماد منظمة، ومنطقة هبوط أساس جاهز آمن.",
      "تعظيم ركيزة واحدة يصنع فشلًا في أخواتها.",
      "مراجعة بلا مهام مالك ومهلة اجتماع لا تحسين.",
      "قرار معماري موثق ببدائل وشرط إعادة نظر يحمي نموًا.",
    ],
    takeawaysEn: [
      "WAF is five workload pillars with documented trade-offs and evidence.",
      "CAF is an organization adoption journey; landing zone is a ready safe foundation.",
      "Maximizing one pillar creates failure in the others.",
      "A review without owned tasks and deadlines is a meeting, not improvement.",
      "A documented architecture decision with alternatives and revisit condition protects growth.",
    ],
    glossary: [
      {
        term: "إطار المعمارية الجيدة (Well-Architected Framework)",
        definition: {
          ar: "إطار ركائز موثوقية وأمن وكلفة وتشغيل وأداء لعبء عمل.",
          en: "Workload pillars framework: reliability, security, cost, operations, performance.",
        },
      },
      {
        term: "إطار اعتماد السحابة (Cloud Adoption Framework)",
        definition: {
          ar: "إطار رحلة اعتماد سحابة منظمة استراتيجية وحوكمة وإدارة.",
          en: "Organization cloud adoption journey framework: strategy, governance, management.",
        },
      },
      {
        term: "منطقة هبوط (Landing Zone)",
        definition: {
          ar: "بيئة أساس جاهزة بهوية وشبكة وسياسات ومراقبة ونسخ.",
          en: "Ready foundation environment with identity, networking, policies, monitoring, backup.",
        },
      },
      {
        term: "سجل قرار معماري (ADR)",
        definition: {
          ar: "وثيقة سياق وخيارات وقرار ونتائج وشرط إعادة نظر.",
          en: "Document of context, options, decision, consequences, revisit condition.",
        },
      },
      {
        term: "مقايضة (Trade-off)",
        definition: {
          ar: "تحسين ركيزة بكلفة ركيزة أخرى بوعي وحدود عمل.",
          en: "Improving one pillar at another cost, consciously within business bounds.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Azure CLI: landing-zone foundations at a glance\naz account management-group list --output table\naz policy assignment list --output table",
    quiz: [
      {
        questionAr:
          "نظام سريع رخيص بلا نسخ معزول ومنفذ إدارة مفتوح ومالك دائم. حكم WAF؟",
        questionEn:
          "A fast cheap system with no isolated backup, open management port, standing Owner. WAF judgment?",
        optionsAr: [
          "ممتاز لأن مستخدمين سعداء الآن",
          "أضف نسخ واجهة فقط",
          "اخفض كلفة أكثر",
          "فشل معماري رغم أداء وكلفة؛ أمن وموثوقية خطر أولوية قبل تحسين آخر",
        ],
        optionsEn: [
          "Excellent because users are happy now",
          "Only add front replicas",
          "Cut cost further",
          "Architectural failure despite performance and cost; security and reliability risk first before other tuning",
        ],
        answer: 3,
        explanationAr: "ركائز متوازنة، وخطر بيانات وأمن لا يعوضه سرعة ورخص.",
        explanationEn:
          "Pillars balance; data and security risk is not compensated by speed and cheapness.",
      },
      {
        questionAr:
          "شركة تبدأ Azure وفرق كثيرة ستنشر تطبيقات. أساس يمنع إعادة أخطاء هوية وشبكة وسياسات؟",
        questionEn:
          "A company starting Azure with many teams deploying apps. Foundation preventing repeated identity, network, policy mistakes?",
        optionsAr: [
          "كل فريق اشتراك حر بلا حواجز",
          "منطقة هبوط صغيرة بمجموعات إدارة ومحور وهوية وسياسات ومراقبة وIaC تنمو بحاجة",
          "مشروع منطقة هبوط سنة قبل أي تطبيق",
          "حساب مالك مشترك لكل فرق",
        ],
        optionsEn: [
          "Every team a free subscription with no guardrails",
          "Small landing zone with management groups, hub, identity, policies, monitoring, IaC growing on need",
          "Year-long landing-zone project before any app",
          "Shared Owner account for all teams",
        ],
        answer: 1,
        explanationAr: "منطقة هبوط حواجز آمنة تسرع فرقًا لا بوابة تعطل اعتمادًا.",
        explanationEn:
          "A landing zone is safe guardrails speeding teams, not a gate stalling adoption.",
      },
      {
        questionAr:
          "اختيار Container Apps بدل AKS لفريق صغير وثق بسياق وبدائل وشرط إعادة نظر. هذه الوثيقة؟",
        questionEn:
          "Choosing Container Apps over AKS for a small team documented with context, alternatives, revisit condition. This document?",
        optionsAr: [
          "سجل قرار معماري ADR",
          "فاتورة كلفة",
          "سجل نشاط Azure",
          "قاعدة NSG",
        ],
        optionsEn: [
          "Architecture Decision Record (ADR)",
          "Cost invoice",
          "Azure Activity Log",
          "NSG rule",
        ],
        answer: 0,
        explanationAr: "ADR يحفظ سبب قرار ومقايضته ومتى يعاد النظر فيه.",
        explanationEn:
          "An ADR preserves decision reason, trade-off, and when to revisit.",
      },
      {
        questionAr:
          "مراجعة WAF انتهت بدرجة واجتماع بلا أدلة أو مهام. نقص مهني؟",
        questionEn:
          "A WAF review ended with a score and meeting, no evidence or tasks. Professional gap?",
        optionsAr: [
          "عرض تقديمي أجمل",
          "درجة أعلى فورًا",
          "أدلة ركائز وفجوات مرتبة خطرًا ومهام مالك ومهلة وإعادة مراجعة",
          "حذف ركيزة كلفة",
        ],
        optionsEn: [
          "Prettier slide deck",
          "Higher score immediately",
          "Pillar evidence, risk-ordered gaps, owned tasks with deadlines, re-review",
          "Delete cost pillar",
        ],
        answer: 2,
        explanationAr: "مراجعة بلا إغلاق فجوات لا تحسن معمارية فعلية.",
        explanationEn:
          "A review without closing gaps improves no actual architecture.",
      },
    ],
  },
  {
    slug: "azure-capstone-production-web-app",
    titleAr:
      "المشروع الختامي: تطبيق ويب إنتاجي كامل على Azure بروبرك 100 نقطة (Production Capstone)",
    titleEn:
      "Capstone: a complete production web application on Azure with a 100-point rubric",
    summaryAr:
      "مشروع ختامي يجمع الكورس: تطبيق ويب إنتاجي على Azure بهوية Entra وRBAC وشبكة خاصة وقاعدة وتخزين وذاكرة ورسائل، وبنية Bicep أو Terraform وخط CI/CD بـOIDC وكناري، ومراقبة وتنبيهات ونسخ معزول واسترداد مختبر وكلفة وحدة، بروبرك تقييم 100 نقطة وتمرين فشل وعرض حي.",
    summaryEn:
      "Capstone integrating the course: a production web app on Azure with Entra identity and RBAC, private networking, database, storage, cache, and messaging, Bicep or Terraform infrastructure and OIDC CI/CD with canary, monitoring and alerts, isolated backup and tested recovery, and unit cost, with a 100-point rubric, failure drill, and live demo.",
    duration: "180 دقيقة",
    source: "https://learn.microsoft.com/en-us/azure/architecture/guide/",
    prerequisitesAr: [
      "إكمال وحدة التطبيقات الحديثة وبوابتها.",
      "حساب Azure تجريبي أو بيئة تجربة معزولة عند التطبيق العملي، بلا بيانات حقيقية حساسة.",
    ],
    prerequisitesEn: [
      "Complete the modern applications unit gate.",
      "An Azure trial account or isolated sandbox for hands-on work, with no sensitive real data.",
    ],
    objectivesAr: [
      "تصميم معمارية إنتاجية بمنطقتي توافر وشبكة طبقات وهوية أقل صلاحية.",
      "نشر بنية بـIaC وتطبيق بخط CI/CD وOIDC وكناري وتراجع.",
      "حماية بيانات بقاعدة وتخزين خاصين ونسخ معزول واسترداد مختبر.",
      "مراقبة SLO وتنبيهات وكلفة وحدة وتمرين فشل منطقة توافر.",
      "عرض مشروع حي بروبرك 100 نقطة وأدلة قرارات ومقايضات.",
    ],
    objectivesEn: [
      "Design production architecture with two AZs, tiered networking, least-privilege identity.",
      "Deploy infrastructure with IaC and app with OIDC CI/CD, canary, rollback.",
      "Protect data with private database and storage, isolated backup, tested recovery.",
      "Monitor SLO, alerts, unit cost, and an Availability Zone failure drill.",
      "Present a live project with a 100-point rubric and decision and trade-off evidence.",
    ],
    explanationAr: [
      "مشروعك تطبيق ويب إنتاجي حقيقي النطاق: متجر أو حجوزات أو منصة محتوى بواجهة وAPI وقاعدة علائقية وتخزين ملفات وذاكرة تخزين مؤقت ومعالج رسائل خلفي ومصادقة مستخدمين. معمارية مرجعية: Front Door أو Application Gateway بواجهة HTTPS وWAF، وتطبيق App Service أو Container Apps بنسخ عبر منطقتي توافر، وقاعدة Azure SQL منطقية التكرار بنقطة نهاية خاصة، وBlob خاص، وRedis، وService Bus لمهام خلفية، وKey Vault بهوية مُدارة.",
      "بنية تحتية ككود Bicep أو Terraform بمعلمات بيئتين وWhat-If أو Plan في طلب سحب، وخط CI/CD يبني قطعة واحدة مفحوصة موقعة وينشر تجهيزًا ثم كناري إنتاج باتحاد OIDC وصلاحية ضيقة وموافقة وتراجع تلقائي. أسرار لا في شيفرة ولا إعدادات منسوخة؛ هوية مُدارة ومراجع خزنة. شبكة طبقات وNSG وخروج مفحوص وباستيون، وسياسات مناطق ووسوم وتخزين عام، ووسوم مالك وبيئة ومركز كلفة على كل مورد.",
      "موثوقية وبيانات بأدلة: نسخ احتياطي معزول غير قابل تغيير، واسترداد نقطة زمنية مختبر، وتمرين إخلاء منطقة توافر أو إيقاف نسخة وتبعية، وقياس RTO وRPO فعليين، وخطة فشل منطقة ثانوية بانتظار دافئ أو نسخ واسترداد بحسب ميزانية موثقة. مراقبة Application Insights وLog Analytics بلوحة SLO وتنبيهات مالك وكلفة لكل ألف طلب، وDefender توصيات معالجة أو معفاة بتعويض وانتهاء.",
      "روبرك تقييم 100 نقطة يوزع: معمارية وتوافر 20، هوية وأمن وشبكة 20، بيانات وتخزين ونسخ واسترداد 15، بنية ككود ونشر CI/CD وتراجع 15، مراقبة وSLO وتمرين فشل 15، كلفة وحدة وتوثيق وعرض حي 15، والمجموع 100. عرض حي يثبت مستخدمًا يسجل وينشئ طلبًا وملفًا يرفع ورسالة تعالج وتنبيهًا يصل ونسخة تسقط والخدمة تستمر وتراجع إصدار يعمل. مشروع بلا أدلة حية عرض شرائح، ومشروع بأدلة محفظة مهنية.",
    ],
    explanationEn: [
      "Your project is a real-scope production web app: store, bookings, or content platform with frontend, API, relational database, file storage, cache, background message processor, and user authentication. Reference architecture: Front Door or Application Gateway with HTTPS and WAF, App Service or Container Apps replicas across two AZs, zone-redundant Azure SQL with Private Endpoint, private Blob, Redis, Service Bus for background jobs, and Key Vault by managed identity.",
      "Infrastructure as code with Bicep or Terraform, two environment parameter sets, What-If or Plan in pull requests, and a CI/CD pipeline building one scanned signed artifact, deploying staging then production canary with OIDC federation, narrow permission, approval, and automatic rollback. No secrets in code or copied settings; managed identity and Key Vault references. Tiered networking, NSGs, inspected egress, Bastion, policies for Regions, tags, and public storage, and owner, environment, cost-center tags on every resource.",
      "Reliability and data with evidence: isolated immutable backup, tested point-in-time restore, a drill evacuating an Availability Zone or stopping an instance and dependency, measured actual RTO and RPO, and a secondary-Region failover plan with warm standby or backup-restore by documented budget. Application Insights and Log Analytics monitoring with SLO dashboard, owner alerts, cost per thousand requests, and Defender recommendations remediated or exempted with compensation and expiry.",
      "The 100-point rubric distributes: architecture and availability 20, identity, security, and networking 20, data, storage, backup, and recovery 15, infrastructure as code, CI/CD, and rollback 15, monitoring, SLO, and failure drill 15, unit cost, documentation, and live demo 15, totaling 100. A live demo proves a user registering, creating an order, a file uploading, a message processing, an alert arriving, an instance falling while service continues, and release rollback working. A project without live evidence is a slide deck; with evidence it is a professional portfolio.",
    ],
    sections: [
      {
        title: {
          ar: "روبرك 100 نقطة ومعايير قبول (100-Point Rubric)",
          en: "100-point rubric and acceptance criteria",
        },
        paragraphs: {
          ar: [
            "معمارية وتوافر 20: نسخ منطقتي توافر وفحص صحة وتدهور رشيق وسلسلة بلا نقطة فشل مكشوفة. هوية وأمن وشبكة 20: Entra وRBAC أقل صلاحية وMFA وPIM لمسؤولين وشبكة طبقات ونقاط خاصة وWAF وأسرار خزنة بهوية. بيانات 15: قاعدة وتخزين خاصان ونسخ معزول واسترداد نقطة زمنية مختبر. بنية ونشر 15: IaC وWhat-If وCI/CD وOIDC وكناري وتراجع. مراقبة وفشل 15: SLO وتنبيهات وتمرين مقاس. كلفة وتوثيق وعرض 15: وحدة كلفة وقرارات ADR وعرض حي. مجموع 20+20+15+15+15+15 يساوي 100.",
          ],
          en: [
            "Architecture and availability 20: replicas across two AZs, health probes, graceful degradation, chain with no exposed single point of failure. Identity, security, networking 20: Entra, least-privilege RBAC, MFA and PIM for admins, tiered networking, private endpoints, WAF, vault secrets by identity. Data 15: private database and storage, isolated backup, tested point-in-time restore. Infrastructure and deployment 15: IaC, What-If, CI/CD, OIDC, canary, rollback. Monitoring and failure 15: SLO, alerts, measured drill. Cost, documentation, demo 15: unit cost, ADR decisions, live demo. Total 20+20+15+15+15+15 equals 100.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "cat <<'EOF'\nRubric: Architecture 20 + Security/Network 20 + Data/Recovery 15\n        IaC/CI-CD 15 + Monitoring/Drill 15 + Cost/Docs/Demo 15 = 100\nPass evidence: live demo, drill timings, restore proof, cost per 1k requests\nEOF",
          explanation: {
            ar: "مثال عملي قابل للتنفيذ والمراجعة لدرس: المشروع الختامي: تطبيق ويب إنتاجي كامل على Azure بروبرك 100 نقطة.",
            en: "A runnable, reviewable practical example for: Capstone: a complete production web application on Azure with a 100-point rubric.",
          },
          expectedOutput: "rubric total 100",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة عملية (Practical Note)",
            en: "Practical note",
          },
          body: {
            ar: "روبرك بلا أدلة حية وقياسات تمرين أرقام انطباعية لا تقييم مهني.",
            en: "A rubric without live evidence and drill measurements is impressionistic numbers, not professional assessment.",
          },
        },
        table: {
          title: {
            ar: "روبرك المشروع الختامي 100 نقطة (Capstone Rubric)",
            en: "Capstone rubric: 100 points",
          },
          headers: {
            ar: [
              "القرار (Decision)",
              "متى تختاره (When)",
              "المقايضة (Trade-off)",
            ],
            en: ["Decision", "When to choose it", "Trade-off"],
          },
          rows: [
            {
              cellsAr: [
                "معمارية وتوافر — 20 نقطة",
                "نسخ منطقتي توافر وفحص صحة وتدهور رشيق بلا نقطة فشل",
                "دليل تمرين إيقاف نسخة واستمرار خدمة",
              ],
              cellsEn: [
                "Architecture and availability — 20 points",
                "Replicas across two AZs, health probes, graceful degradation, no single point",
                "Evidence: instance-stop drill with service continuing",
              ],
            },
            {
              cellsAr: [
                "هوية وأمن وشبكة — 20 نقطة",
                "Entra وRBAC أقل صلاحية ونقاط خاصة وWAF وأسرار خزنة بهوية",
                "دليل صلاحيات وسياسات وسجلات قراءة خزنة",
              ],
              cellsEn: [
                "Identity, security, networking — 20 points",
                "Entra, least-privilege RBAC, private endpoints, WAF, vault secrets by identity",
                "Evidence: permissions, policies, vault read logs",
              ],
            },
            {
              cellsAr: [
                "بيانات ونسخ واسترداد — 15 نقطة",
                "قاعدة وتخزين خاصان ونسخ معزول واسترداد نقطة زمنية مختبر",
                "دليل استرداد جانبي ومقارنة وRTO وRPO مقاسان",
              ],
              cellsEn: [
                "Data, backup, recovery — 15 points",
                "Private database and storage, isolated backup, tested point-in-time restore",
                "Evidence: side restore, comparison, measured RTO and RPO",
              ],
            },
            {
              cellsAr: [
                "بنية ككود ونشر ومراقبة وكلفة وعرض — 45 نقطة",
                "IaC وCI/CD وOIDC وكناري وتراجع 15، SLO وتنبيه وتمرين 15، كلفة وحدة وتوثيق وعرض حي 15",
                "دليل خط نشر ولوحة SLO وكلفة ألف طلب وعرض مستخدم كامل",
              ],
              cellsEn: [
                "IaC, deployment, monitoring, cost, demo — 45 points",
                "IaC, CI/CD, OIDC, canary, rollback 15; SLO, alerts, drill 15; unit cost, docs, live demo 15",
                "Evidence: pipeline, SLO dashboard, cost per 1k requests, full user demo",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "خطة تنفيذ مرحلية وبيئات (Phased Build & Environments)",
          en: "Phased build and environments",
        },
        paragraphs: {
          ar: [
            "مرحلة أساس: منطقة هبوط صغيرة وهوية وشبكة وسياسات ومراقبة وIaC. مرحلة تطبيق: واجهة وAPI وقاعدة وتخزين وذاكرة ورسائل بهوية خاصة. مرحلة نشر: خط CI/CD وOIDC وفتحات أو كناري وتراجع وأعلام ميزات. مرحلة صلابة: نسخ معزول واسترداد وتمرين فشل وتنبيهات وDefender وكلفة وحدة. بيئة تجهيز تشبه إنتاجًا بنية وتصغر حجمًا، وبيانات اختبار بلا بيانات عملاء حقيقية، وكل مرحلة بعرض وقبول قبل تالية.",
          ],
          en: [
            "Foundation phase: small landing zone, identity, networking, policies, monitoring, IaC. Application phase: frontend, API, database, storage, cache, messaging with private identity. Deployment phase: CI/CD pipeline, OIDC, slots or canary, rollback, feature flags. Hardening phase: isolated backup, restore, failure drill, alerts, Defender, unit cost. Staging resembles production in structure at smaller size, test data without real customer data, and each phase has a demo and acceptance before the next.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            'az group list --query "[].name" --output table\naz deployment group what-if -g rg-shop-prod --template-file main.bicep --parameters @prod.parameters.json\naz webapp list -g rg-shop-prod --output table',
          explanation: {
            ar: "مثال عملي قابل للتنفيذ والمراجعة لدرس: المشروع الختامي: تطبيق ويب إنتاجي كامل على Azure بروبرك 100 نقطة.",
            en: "A runnable, reviewable practical example for: Capstone: a complete production web application on Azure with a 100-point rubric.",
          },
          expectedOutput: "rg-shop-prod  ready",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة مهنية (Professional Tip)",
            en: "Professional tip",
          },
          body: {
            ar: "مشروع ختامي بمراحل قبول صغيرة ينجو من انفجار نطاق آخر أسبوع.",
            en: "A capstone with small acceptance phases survives last-week scope explosion.",
          },
        },
      },
      {
        title: {
          ar: "تمرين فشل وعرض حي وقرارات (Failure Drill & Live Demo)",
          en: "Failure drill, live demo, and decisions",
        },
        paragraphs: {
          ar: [
            "تمرين مجدول بحدود إيقاف: أوقف نسخة تطبيق وتبعية ذاكرة، وراقب فحص صحة وتدهورًا وتنبيهًا واستمرار طلبات، ثم استرد قاعدة لنقطة زمنية جانبية وقارن، وارجع بإصدار كناري فاشل. عرض حي بسيناريو مستخدم كامل ولوحة SLO وكلفة وحدة وقرارات ADR بمقايضات: لماذا Container Apps أو App Service، ولماذا انتظار دافئ أو نسخ واسترداد، وما التالي بعد إطلاق. صدق حدود مشروع أهم من ادعاء كمال.",
          ],
          en: [
            "A scheduled drill with stop limits: stop an app instance and cache dependency, watch health probes, degradation, alerts, and continuing requests; restore the database to a side point in time and compare; roll back a failing canary release. Live demo with a complete user scenario, SLO dashboard, unit cost, and ADR decisions with trade-offs: why Container Apps or App Service, why warm standby or backup-restore, and what is next after launch. Honest project limits matter more than claimed perfection.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "cat <<'EOF'\nDrill: stop 1 replica + Redis, verify health probe, degraded mode, alert owner\nRestore: PITR to side DB, compare counts, merge proof, measured RTO/RPO\nRelease: canary 5% bad version, auto-rollback, feature flag off demo\nEOF",
          explanation: {
            ar: "مثال عملي قابل للتنفيذ والمراجعة لدرس: المشروع الختامي: تطبيق ويب إنتاجي كامل على Azure بروبرك 100 نقطة.",
            en: "A runnable, reviewable practical example for: Capstone: a complete production web application on Azure with a 100-point rubric.",
          },
          expectedOutput: "drill measured  service continued",
        },
        callout: {
          kind: "security",
          title: {
            ar: "تنبيه أمني (Security Alert)",
            en: "Security alert",
          },
          body: {
            ar: "عرض حي بلا تمرين فشل واسترداد يثبت سعادة يوم عادي لا إنتاجية يوم كارثة.",
            en: "A live demo without failure and recovery drills proves a happy normal day, not disaster-day production.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: مشروع عرض شرائح بلا أدلة حية",
          en: "Mistake: slide-deck project without live evidence",
        },
        body: {
          ar: "معمارية مرسومة لا تثبت نشرًا واستردادًا وفشلًا؛ عرض مستخدم وتمرين وقياسات شرط قبول.",
          en: "Drawn architecture proves no deployment, recovery, or failure handling; user demo, drill, and measurements are acceptance requirements.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: أسرار وصلاحيات واسعة لتسريع مشروع ختامي",
          en: "Mistake: secrets and broad permissions to speed the capstone",
        },
        body: {
          ar: "عادة خطرة تنتقل لإنتاج حقيقي؛ هوية وRBAC ضيق وخزنة وOIDC من أول مرحلة.",
          en: "A dangerous habit transferring to real production; identity, narrow RBAC, vault, OIDC from the first phase.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نطاق عملاق بلا مراحل قبول",
          en: "Mistake: giant scope without acceptance phases",
        },
        body: {
          ar: "انفجار آخر أسبوع بلا عرض؛ أساس وتطبيق ونشر وصلابة بعرض كل مرحلة.",
          en: "Last-week explosion with no demo; foundation, app, deployment, hardening with each phase demoed.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: نفذ مشروعًا بمراحل قبول (Phased Capstone Build)",
          en: "Exercise: build the capstone in acceptance phases",
        },
        prompt: {
          ar: "أساس وتطبيق ونشر وصلابة، كل مرحلة بعرض وقبول وروبرك جزئي قبل تالية.",
          en: "Foundation, application, deployment, hardening; each phase demoed, accepted, partially rubric-scored before the next.",
        },
        requirements: {
          ar: [
            "تنفيذ كامل قابل للمراجعة والعرض بأدلة.",
            "توثيق القرار والمقايضة وخطوة التحقق أو التراجع.",
          ],
          en: [
            "Complete implementation, reviewable and demonstrable with evidence.",
            "Document the decision, trade-off, and verification or rollback step.",
          ],
        },
        hint: {
          ar: "ابدأ بأصغر إعداد آمن، وقس النتيجة، ثم وسّع بوعي كلفة وخطر.",
          en: "Start with the smallest safe setup, measure the result, then expand with cost and risk awareness.",
        },
        solution: {
          language: "bash",
          code: "cat <<'EOF'\nPhase 1 foundation: landing zone, identity, network, policy, IaC What-If\nPhase 2 app: front/API/SQL/Blob/Redis/Service Bus, private identity\nPhase 3 deploy: CI/CD OIDC, staging, canary, rollback, feature flag\nPhase 4 hardening: isolated backup, PITR restore, failure drill, SLO/cost\nEOF",
          explanation: {
            ar: "مشروع إنتاجي مرحلي قابل عرض وقبول تدريجي.",
            en: "Phased production project demoable and acceptable incrementally.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: عرض حي وتمرين فشل أمام مقيم (Live Demo & Drill)",
          en: "Exercise: live demo and failure drill before an assessor",
        },
        prompt: {
          ar: "سيناريو مستخدم كامل وإيقاف نسخة وتبعية واسترداد جانبي وتراجع كناري ولوحة SLO وكلفة وحدة.",
          en: "Complete user scenario, instance and dependency stop, side restore, canary rollback, SLO dashboard, unit cost.",
        },
        requirements: {
          ar: [
            "تنفيذ كامل قابل للمراجعة والعرض بأدلة.",
            "توثيق القرار والمقايضة وخطوة التحقق أو التراجع.",
          ],
          en: [
            "Complete implementation, reviewable and demonstrable with evidence.",
            "Document the decision, trade-off, and verification or rollback step.",
          ],
        },
        hint: {
          ar: "ابدأ بأصغر إعداد آمن، وقس النتيجة، ثم وسّع بوعي كلفة وخطر.",
          en: "Start with the smallest safe setup, measure the result, then expand with cost and risk awareness.",
        },
        solution: {
          language: "bash",
          code: "cat <<'EOF'\nDemo: register -> order -> upload -> queue processed -> alert test\nDrill: stop replica + cache, service continues degraded, owner alerted\nRecovery: PITR side restore compared, RTO/RPO measured and stated\nRelease: bad canary auto-rollback, ADR trade-offs and next steps\nEOF",
          explanation: {
            ar: "أدلة حية بروبرك 100 لا ادعاءات معمارية.",
            en: "Live evidence against the 100-point rubric, not architecture claims.",
          },
        },
      },
    ],
    takeawaysAr: [
      "مشروع ختامي يجمع هوية وشبكة وبيانات ونشر ومراقبة واسترداد وكلفة.",
      "روبرك 100: معمارية 20 وأمن 20 وبيانات 15 ونشر 15 ومراقبة وفشل 15 وكلفة وعرض 15.",
      "أدلة حية وتمرين فشل واسترداد مقاس شرط قبول إنتاجي.",
      "هوية مُدارة وOIDC وIaC من أول مرحلة لا ترقيع أخير.",
      "صدق حدود ومقايضات وقرارات ADR محفظة مهنية حقيقية.",
    ],
    takeawaysEn: [
      "The capstone integrates identity, networking, data, deployment, monitoring, recovery, and cost.",
      "Rubric 100: architecture 20, security 20, data 15, deployment 15, monitoring and failure 15, cost and demo 15.",
      "Live evidence, failure drill, and measured recovery are production acceptance requirements.",
      "Managed identity, OIDC, and IaC from the first phase, not last-minute patching.",
      "Honest limits, trade-offs, and ADR decisions are a real professional portfolio.",
    ],
    glossary: [
      {
        term: "مشروع ختامي (Capstone)",
        definition: {
          ar: "تطبيق إنتاجي كامل يجمع مهارات كورس بأدلة حية وروبرك تقييم.",
          en: "Complete production app integrating course skills with live evidence and assessment rubric.",
        },
      },
      {
        term: "روبرك (Rubric)",
        definition: {
          ar: "معايير تقييم موزعة نقاطًا بأدلة قبول لكل بند.",
          en: "Assessment criteria distributed in points with acceptance evidence per item.",
        },
      },
      {
        term: "تدهور رشيق (Graceful Degradation)",
        definition: {
          ar: "استمرار وظيفة أساسية مخفضة عند عطل تبعية بدل سقوط كامل.",
          en: "Continuing reduced core function during dependency failure instead of total collapse.",
        },
      },
      {
        term: "عرض حي (Live Demo)",
        definition: {
          ar: "إثبات سيناريو مستخدم وفشل واسترداد وتراجع أمام مقيم.",
          en: "Proving user scenario, failure, recovery, and rollback before an assessor.",
        },
      },
      {
        term: "محفظة مهنية (Portfolio)",
        definition: {
          ar: "مشروع موثق بقرارات وقياسات وأدلة يثبت مهارة لصاحب عمل.",
          en: "Documented project with decisions, measurements, and evidence proving skill to an employer.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Capstone evidence checklist\naz resource list -g rg-shop-prod --output table\naz monitor metrics alert list -g rg-shop-prod --output table\naz backup vault list -g rg-shop-prod --output table",
    quiz: [
      {
        questionAr:
          "مشروع بمعمارية مرسومة ممتازة بلا نشر حي أو تمرين فشل أو استرداد مختبر. تقييم روبرك مهني؟",
        questionEn:
          "A project with excellent drawn architecture but no live deployment, failure drill, or tested recovery. Professional rubric assessment?",
        optionsAr: [
          "درجة كاملة لجمال مخطط",
          "أدلة ناقصة جوهريًا؛ عرض حي وتمرين واسترداد مقاس شرط قبول إنتاجي",
          "نقاط أمن كاملة بلا صلاحيات مثبتة",
          "تجاهل روبرك",
        ],
        optionsEn: [
          "Full marks for diagram beauty",
          "Essentially missing evidence; live demo, drill, and measured recovery are production acceptance requirements",
          "Full security points without proven permissions",
          "Ignore the rubric",
        ],
        answer: 1,
        explanationAr: "روبرك 100 يقيم قدرة مثبتة بأدلة لا ادعاء معمارية.",
        explanationEn:
          "The 100-point rubric assesses proven capability with evidence, not architecture claims.",
      },
      {
        questionAr:
          "روبرك مشروع: معمارية 20 وأمن 20 وبيانات 15 ونشر 15 ومراقبة وفشل 15 وكلفة وعرض 15. المجموع؟",
        questionEn:
          "Project rubric: architecture 20, security 20, data 15, deployment 15, monitoring and failure 15, cost and demo 15. Total?",
        optionsAr: ["100 نقطة", "90 نقطة", "110 نقاط", "85 نقطة"],
        optionsEn: ["100 points", "90 points", "110 points", "85 points"],
        answer: 0,
        explanationAr: "20+20+15+15+15+15 يساوي 100 نقطة بالضبط.",
        explanationEn: "20+20+15+15+15+15 equals exactly 100 points.",
      },
      {
        questionAr:
          "أثناء عرض حي أوقفت نسخة تطبيق وذاكرة فاستمرت خدمة متدهورة ووصل تنبيه مالك. هذا يثبت؟",
        questionEn:
          "During a live demo an app instance and cache stopped, service continued degraded, owner alert arrived. This proves?",
        optionsAr: [
          "كلفة صفر",
          "أمن كامل بلا مراجعة صلاحيات",
          "توافر وتدهور رشيق ومراقبة قابلة فعل بأدلة تمرين فشل",
          "استرداد قاعدة بلا اختبار",
        ],
        optionsEn: [
          "Zero cost",
          "Complete security without permission review",
          "Availability, graceful degradation, and actionable monitoring with failure-drill evidence",
          "Database recovery without testing",
        ],
        answer: 2,
        explanationAr: "تمرين فشل مقاس دليل موثوقية وتشغيل لا عرض سعادة عادي.",
        explanationEn:
          "A measured failure drill is reliability and operations evidence, not a normal happy demo.",
      },
      {
        questionAr:
          "فريق يريد تسريع مشروع ختامي بمالك اشتراك للجميع وأسرار في شيفرة ونشر يدوي. حكم مهني؟",
        questionEn:
          "A team wants to speed the capstone with subscription Owner for everyone, secrets in code, manual deployment. Professional judgment?",
        optionsAr: [
          "قبول لتوفير وقت ثم إصلاح بعد تقييم",
          "مالك مؤقت دائم",
          "أسرار في مستودع خاص آمنة",
          "رفض؛ هوية وRBAC ضيق وخزنة وOIDC وIaC من أول مرحلة عادات إنتاجية يقيمها روبرك",
        ],
        optionsEn: [
          "Accept to save time, fix after assessment",
          "Permanent temporary Owner",
          "Secrets in a private repo are safe",
          "Reject; identity, narrow RBAC, vault, OIDC, and IaC from the first phase are production habits the rubric assesses",
        ],
        answer: 3,
        explanationAr:
          "مشروع ختامي يبني عادات إنتاج، واختصارات أمنية فشل تعلم لا سرعة.",
        explanationEn:
          "A capstone builds production habits; security shortcuts are learning failure, not speed.",
      },
    ],
  },
];
