import type { CourseLesson } from "@/data/course-types";

export const dataEngineeringUnit3Part2Lessons: CourseLesson[] = [
  {
    slug: "cloud-data-platforms",
    titleAr:
      "منصات بيانات سحابية (Cloud Data Platforms): تخزين كائنات ومستودع مُدار وخدمات مدارة بكلفة واعية",
    titleEn:
      "Cloud data platforms: object storage, managed warehouse, and managed services with cost awareness",
    summaryAr:
      "تنقل منصة متجر سند للسحابة بوعي: تخزين كائنات للبحيرة ومستودع مُدار كBigQuery وخدمات تنسيق وتدفق مدارة، بمعمارية مرجعية وكلفة وأمن وحدود مورد، جسرًا لكورس Google Cloud.",
    summaryEn:
      "You move the Sanad Store platform to the cloud consciously: object storage for the lake, managed warehouse like BigQuery, managed orchestration and streaming, with reference architecture, cost, security, and vendor limits—a bridge to the Google Cloud course.",
    duration: "90 دقيقة",
    source: "https://cloud.google.com/bigquery/docs/introduction",
    prerequisitesAr: [
      "الدرس السابق: الأداء والكلفة (Performance & Cost): تقسيم وتقليم (Pruning) وملفات صغيرة ومسح محسوب.",
      "بحيرة وأداء وكلفة وأمن بيانات.",
    ],
    prerequisitesEn: [
      "Previous lesson: Performance and cost: partitioning, pruning, small files, and measured scanning.",
      "Lakehouse, performance, cost, data security.",
    ],
    objectivesAr: [
      "معمارية مرجعية سحابية: هبوط وبحيرة ومستودع وخدمة.",
      "اختيار مُدار مقابل ذاتي بكلفة تشغيل كاملة.",
      "تخزين كائنات بطبقات وصول ودورة حياة.",
      "أمن سحابي: هوية وشبكة خاصة وتشفير وتدقيق.",
      "كلفة سحابية: تخزين وحساب ومسح وخروج بيانات.",
    ],
    objectivesEn: [
      "Cloud reference architecture: landing, lake, warehouse, serving.",
      "Choose managed versus self-hosted by total operating cost.",
      "Object storage access tiers and lifecycle.",
      "Cloud security: identity, private networking, encryption, audit.",
      "Cloud cost: storage, compute, scanning, data egress.",
    ],
    explanationAr: [
      "معمارية مرجعية: مصادر تهبط خامًا في تخزين كائنات، بحيرة بصيغة جدول للمنظم، مستودع مُدار لتحليل SQL، طبقة خدمة لتقارير وواجهات. كل طبقة خدمة مدارة غالبًا؛ فريق صغير يشتري تشغيلًا بدل بناء بنية.",
      "مُدار مقابل ذاتي قرار كلفة كاملة: ذاتي أرخص ترخيصًا وأغلى تشغيلًا ومناوبة وترقية وأمنًا. فريق بلا مناوبة ليلية يختار مُدارًا غالبًا، وحجم ضخم ثابت قد يبرر ذاتيًا بحساب موثق لا حماس سيطرة.",
      "تخزين كائنات طبقات: ساخن لمتكرر، بارد لأرشيف نادر، دورة حياة تنقل وتحذف آليًا بسياسة احتفاظ. كلفة تخزين صغيرة وكلفة خروج بيانات (Egress) مفاجئة؛ صمم حسابًا قرب بياناته.",
      "أمن سحابي مسؤولية مشتركة: مزود يحمي بنية، وأنت هوية وصلاحيات وبيانات. هوية خدمة بأقل امتياز وشبكة خاصة وتشفير وتدقيق وصول ونسخ بمنطقة تفي بإقامة بيانات مطلوبة قانونًا.",
    ],
    explanationEn: [
      "Reference architecture: sources land raw in object storage, lakehouse table format for structured data, managed warehouse for SQL analytics, serving layer for reports and APIs. Each layer usually a managed service; a small team buys operations instead of building infrastructure.",
      "Managed versus self-hosted is a total-cost decision: self-hosted is cheaper in license, dearer in operations, on-call, upgrades, security. A team without night on-call usually chooses managed; huge steady volume may justify self-hosted by documented math, not control enthusiasm.",
      "Object storage tiers: hot for frequent, cold for rare archive, lifecycle moving and deleting automatically by retention policy. Storage cost is small, data egress cost surprises; design compute near its data.",
      "Cloud security is shared responsibility: provider secures infrastructure, you own identity, permissions, data. Least-privilege service identity, private networking, encryption, access audit, and region choice satisfying legal data residency.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — استعلام مستودع مُدار بمسح محسوب",
          en: "Start here: an easy example first—managed warehouse query with measured scan",
        },
        paragraphs: {
          ar: [
            "استعلام BigQuery أو ما يعادله على جدول مقسم مع تجربة جافة (Dry Run) تقدّر مسحًا قبل دفع. كلفة مرئية قبل تنفيذ.",
            "قارن تقدير مسح بمرشح قسم وبدونه؛ قرار كلفة قبل تشغيل.",
          ],
          en: [
            "A BigQuery or equivalent query on a partitioned table with a dry run estimating scan before paying. Visible cost before execution.",
            "Compare scan estimate with and without partition filter; a cost decision before running.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "-- BigQuery example with partition filter\nSELECT category, SUM(amount) AS revenue\nFROM `sanad.marts.fact_sales`\nWHERE sale_date = DATE '2026-12-27'\nGROUP BY category;",
          explanation: {
            ar: "(2) مقياس بحسب فئة. (3) جدول مستودع مُدار بمشروع ومجموعة. (4) مرشح قسم تاريخ يقلم مسحًا وكلفة. (5) تجميع. تجربة جافة قبلها تقدّر بايتات مسح.",
            en: "(2) Measure by category. (3) Managed warehouse table by project and dataset. (4) Date partition filter prunes scan and cost. (5) Aggregate. A dry run before estimates bytes scanned.",
          },
          expectedOutput: "dry run estimate: 38 MB scanned (example)",
        },
        table: {
          title: {
            ar: "قرار: مُدار أم ذاتي؟",
            en: "Decision: managed or self-hosted?",
          },
          headers: {
            ar: ["الحاجة", "الاختيار", "لماذا"],
            en: ["Need", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "فريق صغير بلا مناوبة ليلية",
                "مُدار غالبًا",
                "يشتري تشغيلًا وأمنًا وترقية",
              ],
              cellsEn: [
                "Small team, no night on-call",
                "Usually managed",
                "Buys operations, security, upgrades",
              ],
            },
            {
              cellsAr: [
                "حجم ضخم ثابت وفريق منصة قوي",
                "ذاتي بحساب موثق",
                "اقتصاد حجم يبرر تشغيلًا",
              ],
              cellsEn: [
                "Huge steady volume, strong platform team",
                "Self-hosted by documented math",
                "Scale economics justify operations",
              ],
            },
            {
              cellsAr: [
                "متطلب إقامة بيانات صارم",
                "منطقة مزود مطابقة أو ذاتي",
                "قانون قبل راحة",
              ],
              cellsEn: [
                "Strict data residency",
                "Compliant provider region or self-hosted",
                "Law before convenience",
              ],
            },
            {
              cellsAr: [
                "تجربة قصيرة غير مؤكدة",
                "مُدار بلا التزام",
                "خروج سهل بلا بنية عالقة",
              ],
              cellsEn: [
                "Short uncertain experiment",
                "Managed, no commitment",
                "Easy exit, no stranded infrastructure",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "دورة حياة تخزين كائنات",
          en: "Object storage lifecycle",
        },
        paragraphs: {
          ar: [
            "خام ساخن تسعين يومًا ثم بارد ثم حذف باحتفاظ معلن، آليًا بسياسة لا تذكير بشري. أرشيف ينسى يكلف ويخاطر خصوصية.",
            "استثناءات قانونية (Legal Hold) توقف حذفًا لبيانات نزاع بتوثيق مالك.",
          ],
          en: [
            "Raw hot ninety days, then cold, then deletion by declared retention, automatically by policy not human reminder. Forgotten archives cost money and risk privacy.",
            "Legal holds pause deletion for disputed data with documented owner.",
          ],
        },
        code: {
          language: "json",
          snippet:
            '{"lifecycle": {"rule": [\n  {"action": {"type": "SetStorageClass", "storageClass": "NEARLINE"},\n   "condition": {"age": 90, "matchesPrefix": ["raw/"]}},\n  {"action": {"type": "Delete"}, "condition": {"age": 400}}\n]}}',
          explanation: {
            ar: "(2-3) خام أقدم من تسعين يومًا لطبقة أبرد أرخص. (4) حذف بعد أربعمائة يوم بسياسة احتفاظ. دورة حياة آلية تنفذ قرارًا موثقًا بلا نسيان.",
            en: "(2-3) Raw older than ninety days to cheaper colder tier. (4) Delete after four hundred days by retention policy. Automated lifecycle executes a documented decision without forgetting.",
          },
          expectedOutput: "lifecycle policy applied to bucket sanad-lake",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: كلفة خروج ومسح مفاجئة",
            en: "Warning: surprise egress and scan costs",
          },
          body: {
            ar: "تخزين رخيص يغري بنقل وحساب بعيد ومسح ضخم متكرر؛ احسب قرب بيانات واقلم أقسام وراجع كلفة بمالك شهريًا.",
            en: "Cheap storage tempts distant compute and huge repeated scans; compute near data, prune partitions, review cost monthly with an owner.",
          },
        },
      },
      {
        title: {
          ar: "معمارية مرجعية وكلفة كاملة",
          en: "Reference architecture and total cost",
        },
        paragraphs: {
          ar: [
            "رسم طبقات بمالك وكلفة كل طبقة: هبوط وبحيرة ومستودع وتنسيق وتدفق وخدمة. قرار مُدار بكلفة تشغيل ومناوبة لا سعر قائمة فقط.",
            "خروج بيانات ومسح استعلامات بندا كلفة يراجعان شهريًا بمالك ميزانية.",
          ],
          en: [
            "Layer diagram with owner and cost per layer: landing, lake, warehouse, orchestration, streaming, serving. Managed decisions by operating and on-call cost, not list price only.",
            "Data egress and query scanning are cost lines reviewed monthly by a budget owner.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "sources -> landing (object storage) -> lakehouse (Iceberg/Delta)\n        -> warehouse (managed SQL) -> BI / APIs\norchestration: managed Airflow | streaming: managed Kafka/Pub/Sub\nowner + monthly cost review per layer",
          explanation: {
            ar: "(1) مصادر لهبوط لبحيرة حديثة. (2) مستودع SQL مُدار لخدمة تقارير وواجهات. (3) تنسيق وتدفق مداران لفريق صغير. (4) مالك ومراجعة كلفة شهرية لكل طبقة.",
            en: "(1) Sources to landing to lakehouse. (2) Managed SQL warehouse serving reports and APIs. (3) Managed orchestration and streaming for a small team. (4) Owner and monthly cost review per layer.",
          },
          expectedOutput:
            "reference architecture documented with owners and cost lines",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: ذاتي بلا مناوبة وتشغيل",
          en: "Mistake: self-hosted without on-call and operations",
        },
        body: {
          ar: "ترخيص رخيص وتوقف غالٍ؛ كلفة كاملة بتشغيل وأمن وترقية.",
          en: "Cheap license, expensive downtime; total cost with operations, security, upgrades.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: أرشيف بلا دورة حياة",
          en: "Mistake: archive without lifecycle",
        },
        body: {
          ar: "كلفة وخصوصية تتراكمان منسيًا؛ طبقات وحذف آلي باحتفاظ معلن.",
          en: "Cost and privacy accumulate forgotten; tiers and automated deletion by declared retention.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: هوية خدمة واسعة الصلاحية",
          en: "Mistake: over-privileged service identity",
        },
        body: {
          ar: "تسريب مفتاح يفتح كل شيء؛ أقل امتياز وتدقيق وتدوير.",
          en: "Leaked key opens everything; least privilege, audit, rotation.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: معمارية مرجعية",
          en: "Exercise: reference architecture",
        },
        prompt: {
          ar: "ارسم منصة متجر سحابية بطبقات ومالك وكلفة وخدمة مدارة أو ذاتية مبررة لكل طبقة.",
          en: "Draw a cloud store platform with layers, owner, cost, and justified managed or self-hosted per layer.",
        },
        requirements: {
          ar: ["هبوط وبحيرة ومستودع وخدمة.", "كلفة كاملة لا سعر قائمة."],
          en: [
            "Landing, lake, warehouse, serving.",
            "Total cost, not list price.",
          ],
        },
        hint: {
          ar: "ابدأ بأسئلة عمل وحداثة وكلفة.",
          en: "Start from business questions, freshness, cost.",
        },
        solution: {
          language: "text",
          code: "landing(object storage) -> lakehouse(Iceberg) -> warehouse(BigQuery) -> BI; managed Airflow; owner+cost review monthly.",
          explanation: {
            ar: "معمارية بمالك وكلفة قابلة تشغيل ومراجعة.",
            en: "Architecture with owners and cost is operable and reviewable.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تجربة جافة وكلفة",
          en: "Exercise: dry run and cost",
        },
        prompt: {
          ar: "قدّر مسح استعلام بتجربة جافة بمرشح قسم وبدونه وقرر تشغيلًا بوعي كلفة.",
          en: "Estimate query scan by dry run with and without partition filter; decide execution cost-consciously.",
        },
        requirements: {
          ar: ["تقديران موثقان قبل تشغيل.", "قرار مبني على مسح."],
          en: [
            "Two documented estimates before running.",
            "Decision based on scan.",
          ],
        },
        hint: {
          ar: "bq query --dry_run أو واجهة مستودع.",
          en: "bq query --dry_run or warehouse UI.",
        },
        solution: {
          language: "bash",
          code: "bq query --dry_run --use_legacy_sql=false 'SELECT category, SUM(amount) FROM `sanad.marts.fact_sales` WHERE sale_date = DATE \"2026-12-27\" GROUP BY category'",
          explanation: {
            ar: "كلفة مرئية قبل تنفيذ عادة مهندس سحابة مسؤول.",
            en: "Visible cost before execution is a responsible cloud engineer's habit.",
          },
        },
      },
    ],
    takeawaysAr: [
      "طبقات هبوط وبحيرة ومستودع وخدمة بمالكين.",
      "مُدار قرار كلفة كاملة ومناوبة لا سعر قائمة.",
      "دورة حياة طبقات وحذف آلي باحتفاظ.",
      "أمن مشترك: هويتك وصلاحياتك وبياناتك مسؤوليتك.",
      "مسح وخروج بندا كلفة بمراجعة شهرية.",
    ],
    takeawaysEn: [
      "Landing, lake, warehouse, serving layers with owners.",
      "Managed is total-cost and on-call decision, not list price.",
      "Lifecycle tiers and automated deletion by retention.",
      "Shared security: your identity, permissions, data are yours.",
      "Scan and egress are monthly-reviewed cost lines.",
    ],
    glossary: [
      {
        term: "Object storage",
        termAr: "تخزين كائنات",
        definition: {
          ar: "ملفات ككائنات بطبقات وصول ودورة حياة.",
          en: "Files as objects with access tiers and lifecycle.",
        },
      },
      {
        term: "Managed service",
        termAr: "خدمة مدارة",
        definition: {
          ar: "مزود يشغل بنية وأنت تستخدم قدرة.",
          en: "Provider operates infrastructure; you use capability.",
        },
      },
      {
        term: "Egress",
        termAr: "خروج بيانات",
        definition: {
          ar: "نقل بيانات خارج مزود بكلفة غالبًا.",
          en: "Moving data out of a provider, usually billed.",
        },
      },
      {
        term: "Data residency",
        termAr: "إقامة بيانات",
        definition: {
          ar: "بقاء بيانات بمنطقة قانونية مطلوبة.",
          en: "Data staying in a legally required region.",
        },
      },
      {
        term: "Shared responsibility",
        termAr: "مسؤولية مشتركة",
        definition: {
          ar: "مزود بنية وأنت هوية وبيانات وصلاحيات.",
          en: "Provider infrastructure; you identity, data, permissions.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "-- Sanad Academy — Data Engineering demo: managed warehouse\nSELECT category, SUM(amount) AS revenue\nFROM `sanad.marts.fact_sales`\nWHERE sale_date = DATE '2026-12-27'\nGROUP BY category;",
    quiz: [
      {
        questionAr:
          "فريق صغير بلا مناوبة يختار Kafka ذاتيًا لترخيص مجاني. التقييم؟",
        questionEn:
          "Small team without on-call chooses self-hosted Kafka for free license. Assessment?",
        optionsAr: [
          "كلفة كاملة تشغيل ومناوبة وأمن قد تفوق مُدارًا",
          "مجاني تمامًا",
          "أسرع حتمًا",
          "أأمن حتمًا",
        ],
        optionsEn: [
          "Total operations, on-call, security cost may exceed managed",
          "Completely free",
          "Certainly faster",
          "Certainly safer",
        ],
        answer: 0,
        explanationAr: "ترخيص بند واحد في كلفة تشغيل كاملة.",
        explanationEn: "License is one line in total operating cost.",
      },
      {
        questionAr: "أرشيف خام ينمو سنوات بلا سياسة. الخطر؟",
        questionEn: "Raw archive grows years without policy. Risk?",
        optionsAr: [
          "سرعة زائدة",
          "كلفة وخصوصية منسية بلا دورة حياة وحذف",
          "جودة أعلى",
          "أمن تلقائي",
        ],
        optionsEn: [
          "Excess speed",
          "Forgotten cost and privacy without lifecycle and deletion",
          "Higher quality",
          "Automatic security",
        ],
        answer: 1,
        explanationAr: "احتفاظ معلن ودورة حياة آلية يمنعان تراكمًا منسيًا.",
        explanationEn:
          "Declared retention and automated lifecycle prevent forgotten accumulation.",
      },
      {
        questionAr: "استعلام مستودع غالٍ متكرر. عادة قبل تشغيل؟",
        questionEn: "Expensive repeated warehouse query. Habit before running?",
        optionsAr: [
          "تشغيل واكتشاف فاتورة",
          "حذف جدول",
          "تجربة جافة تقدّر مسحًا ومرشح قسم يقلم",
          "توسيع مسح",
        ],
        optionsEn: [
          "Run and discover the bill",
          "Delete table",
          "Dry run estimating scan; partition filter pruning",
          "Widen scan",
        ],
        answer: 2,
        explanationAr: "كلفة مرئية قبل تنفيذ قرار مسؤول.",
        explanationEn:
          "Visible cost before execution is responsible decision-making.",
      },
      {
        questionAr: "من مسؤول عن صلاحية هوية خدمة واسعة في سحابة؟",
        questionEn:
          "Who is responsible for an over-broad service identity in cloud?",
        optionsAr: [
          "مزود وحده",
          "لا أحد",
          "مستخدم نهائي",
          "أنت: هوية وصلاحيات وبيانات مسؤولية عميل",
        ],
        optionsEn: [
          "Provider alone",
          "Nobody",
          "End user",
          "You: identity, permissions, data are customer responsibility",
        ],
        answer: 3,
        explanationAr: "مسؤولية مشتركة لا تعني مزودًا يتحمل كل شيء.",
        explanationEn:
          "Shared responsibility doesn't mean provider bears everything.",
      },
    ],
  },
  {
    slug: "data-architecture-design",
    titleAr:
      "تصميم معمارية بيانات (Data Architecture Design): متطلبات ومقايضات وقرارات موثقة (ADR)",
    titleEn:
      "Data architecture design: requirements, trade-offs, and documented decisions (ADR)",
    summaryAr:
      "تصمم منصة بيانات متجر سند كمهندس معماري: متطلبات عمل وحداثة وحجم وأمن وكلفة، خيارات دفعي وتدفقي وبحيرة ومستودع، ومقايضات موثقة بسجلات قرار ADR وخطة تطور مرحلية.",
    summaryEn:
      "You design the Sanad Store data platform as an architect: business, freshness, volume, security, and cost requirements; batch, streaming, lake, warehouse options; trade-offs documented in ADRs and a phased evolution plan.",
    duration: "95 دقيقة",
    source: "https://cloud.google.com/architecture/framework",
    prerequisitesAr: [
      "الدرس السابق: منصات بيانات سحابية (Cloud Data Platforms): تخزين كائنات ومستودع مُدار وخدمات مدارة بكلفة واعية.",
      "كل وحدات الكورس السابقة.",
    ],
    prerequisitesEn: [
      "Previous lesson: Cloud data platforms: object storage, managed warehouse, and managed services with cost awareness.",
      "All prior course units.",
    ],
    objectivesAr: [
      "استخراج متطلبات قابلة قياس من أسئلة عمل.",
      "تقدير حجم وحداثة وكلفة بمرتبة مقدار.",
      "مقارنة خيارات بمقايضات صريحة لا أفضلية مطلقة.",
      "كتابة سجل قرار معماري ADR بسياق وعواقب.",
      "خطة تطور مرحلية من بسيط يعمل لمتقدم مبرر.",
    ],
    objectivesEn: [
      "Extract measurable requirements from business questions.",
      "Estimate volume, freshness, cost by order of magnitude.",
      "Compare options by explicit trade-offs, not absolute preference.",
      "Write an ADR with context and consequences.",
      "Phased evolution from simple working to justified advanced.",
    ],
    explanationAr: [
      "تصميم يبدأ بأسئلة عمل لا أدوات: ما قرار يخدمه الرقم؟ ما حداثة لازمة فعلًا؟ حجم اليوم ونموه؟ حساسية وخصوصية؟ ميزانية ومناوبة؟ إجابات قابلة قياس تحسم دفعيًا أو تدفقيًا وبحيرة أو مستودعًا قبل ذكر منتج.",
      "تقدير مرتبة مقدار (Order of Magnitude): أحداث يوميًا وحجم حدث واحتفاظ يعطي تخزينًا، واستعلامات ومسح يعطي حسابًا. تقدير خشن موثق بافتراضات خير من دقة زائفة أو مفاجأة فاتورة.",
      "كل خيار مقايضة: تدفق حداثة بكلفة تعقيد، مستودع بساطة بقفل مورد، بحيرة مرونة بتشغيل أكثر، دفعي بساطة بحداثة أقل. معماري جيد يسمي ما يضحي به ولماذا يناسب سياقه، لا يدعي فوزًا في كل محور.",
      "سجل قرار (ADR) وثيقة قصيرة: سياق وخيارات وقرار وعواقب وتاريخ. بعد سنة يعرف فريق لماذا اختير Kafka أو لم يختر، بدل إعادة جدال من الصفر أو قرار يتيم بلا سبب.",
    ],
    explanationEn: [
      "Design starts with business questions, not tools: what decision does the number serve? What freshness is truly needed? Today's volume and growth? Sensitivity and privacy? Budget and on-call? Measurable answers decide batch or streaming, lake or warehouse, before naming a product.",
      "Order-of-magnitude estimation: daily events, event size, retention give storage; queries and scan give compute. A rough estimate with documented assumptions beats false precision or a bill surprise.",
      "Every option is a trade-off: streaming freshness for complexity cost, warehouse simplicity for vendor lock-in, lake flexibility for more operations, batch simplicity for less freshness. A good architect names what they sacrifice and why it fits context, never claiming victory on every axis.",
      "An ADR is a short document: context, options, decision, consequences, date. A year later the team knows why Kafka was or wasn't chosen, instead of re-arguing from zero or inheriting an orphan decision.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — متطلبات في جدول",
          en: "Start here: an easy example first—requirements in a table",
        },
        paragraphs: {
          ar: [
            "خمسة متطلبات مقاسة لمتجر سند قبل أي أداة. التصميم يتبعها لا يسبقها.",
            "غيّر حداثة من يوم لثوانٍ ولاحظ المعمارية كلها تتغير؛ متطلب واحد يحسم بنية.",
          ],
          en: [
            "Five measured Sanad Store requirements before any tool. Design follows them, not precedes.",
            "Change freshness from a day to seconds and watch the whole architecture change; one requirement decides structure.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Decision: morning revenue + hourly stock alert\nFreshness: revenue daily 06:00; stock hourly\nVolume: 50k orders/day, growth 3x/year\nSensitivity: customer PII, deletion rights\nBudget/team: small team, no night on-call, managed preferred",
          explanation: {
            ar: "(1) قرارا عمل يخدمان. (2) حداثتان مختلفتان: يومي وساعي لا لحظي. (3) حجم ونمو مرتبة مقدار. (4) حساسية وخصوصية. (5) فريق وميزانية يفضلان مُدارًا. لا أداة ذكرت بعد والتصميم بدأ فعلًا.",
            en: "(1) Two business decisions served. (2) Two freshness needs: daily and hourly, not real-time. (3) Volume and growth order of magnitude. (4) Sensitivity and privacy. (5) Team and budget preferring managed. No tool named yet and design has truly begun.",
          },
          expectedOutput:
            "requirements documented: batch hourly+daily fits; streaming not justified",
        },
        table: {
          title: {
            ar: "قرار: معمارية بحسب متطلب حاسم",
            en: "Decision: architecture by decisive requirement",
          },
          headers: {
            ar: ["الحاجة", "الاختيار", "لماذا"],
            en: ["Need", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: ["حداثة يومية وساعية", "دفعي مجدول", "أبسط وأرخص كافٍ"],
              cellsEn: [
                "Daily/hourly freshness",
                "Scheduled batch",
                "Simplest cheapest sufficient",
              ],
            },
            {
              cellsAr: [
                "قرار احتيال بثوانٍ",
                "تدفق Kafka ومعالجة",
                "زمن قرار يبرر تعقيدًا",
              ],
              cellsEn: [
                "Fraud decision in seconds",
                "Kafka streaming processing",
                "Decision latency justifies complexity",
              ],
            },
            {
              cellsAr: [
                "حذف خصوصية وترتيب كامل",
                "CDC وبحيرة حديثة",
                "حذف ينعكس ويدقق",
              ],
              cellsEn: [
                "Privacy deletes, full order",
                "CDC and lakehouse",
                "Deletes propagate and audit",
              ],
            },
            {
              cellsAr: [
                "فريق صغير بلا مناوبة",
                "خدمات مدارة",
                "تشغيل مشترى لا مبني",
              ],
              cellsEn: [
                "Small team, no on-call",
                "Managed services",
                "Operations bought, not built",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "خيارات ومقايضات موثقة",
          en: "Options and documented trade-offs",
        },
        paragraphs: {
          ar: [
            "ثلاثة خيارات تقارن بحداثة وكلفة وتعقيد وأمن وقفل مورد. اختيار بمصفوفة سياق لا شعار أداة.",
            "خيار مرفوض موثق بسبب يمنع إعادة اقتراحه كل ربع بلا سياق جديد.",
          ],
          en: [
            "Three options compared on freshness, cost, complexity, security, lock-in. Choice by context matrix, not tool slogan.",
            "A rejected option documented with reason prevents re-proposing it quarterly without new context.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "A) Batch hourly+daily, lakehouse+warehouse, managed orchestration\n   + simple, cheap, fits freshness  - hourly not seconds\nB) Full streaming Kafka+Flink\n   + seconds freshness  - cost/complexity/on-call unjustified\nC) Warehouse-only ELT\n   + simplest SQL  - raw/event flexibility limited\nDecision: A now, revisit B if fraud-seconds requirement appears",
          explanation: {
            ar: "(1-2) دفعي ساعي ويومي ببحيرة ومستودع: بسيط رخيص يناسب حداثة. (3-4) تدفق كامل: ثوانٍ بكلفة وتعقيد غير مبررين. (5-6) مستودع فقط: بساطة بمرونة أقل. (7) قرار وشرط إعادة نظر معلن.",
            en: "(1-2) Hourly+daily batch, lakehouse+warehouse: simple, cheap, fits freshness. (3-4) Full streaming: seconds at unjustified cost/complexity. (5-6) Warehouse-only: simplicity, less flexibility. (7) Decision with declared revisit condition.",
          },
          expectedOutput:
            "ADR-001 accepted: option A; revisit trigger documented",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "قاعدة: لا أداة قبل متطلب مقاس",
            en: "Rule: no tool before a measured requirement",
          },
          body: {
            ar: "اسم أداة في أول اجتماع علامة تصميم مقلوب؛ قرار وحداثة وحجم وحساسية وكلفة أولًا، والأداة نتيجة.",
            en: "A tool name in the first meeting signals inverted design; decision, freshness, volume, sensitivity, cost first—the tool is a result.",
          },
        },
      },
      {
        title: {
          ar: "خطة تطور مرحلية",
          en: "Phased evolution plan",
        },
        paragraphs: {
          ar: [
            "مرحلة أولى بسيطة تعمل وتقاس، ثم تحسينات مبررة بقياس: جودة ومراقبة، ثم تدفق جزئي عند حاجة مثبتة. معمارية تنمو بأدلة لا قفزة كاملة يوم أول.",
            "كل مرحلة قيمة عمل مستقلة حتى لو توقف التمويل بعدها.",
          ],
          en: [
            "Phase one simple, working, measured; then measurement-justified improvements: quality and observability, then partial streaming on proven need. Architecture grows by evidence, not a day-one full leap.",
            "Each phase delivers independent business value even if funding stops after it.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Phase 1 (weeks): landing + dbt warehouse + daily/hourly batch + quality gates\nPhase 2: lineage, SLA dashboards, cost budgets, masking views\nPhase 3 (if justified): streaming stock alerts, CDC for deletes\nEach phase: ADR + metrics + rollback",
          explanation: {
            ar: "(1) أساس دفعي بجودة يعمل سريعًا. (2) مراقبة وحوكمة وكلفة نضجًا. (3) تدفق وCDC عند تبرير مقاس فقط. (4) كل مرحلة قرار ومقاييس وتراجع.",
            en: "(1) Batch foundation with quality, working fast. (2) Observability, governance, cost maturity. (3) Streaming and CDC only on measured justification. (4) Each phase: decision, metrics, rollback.",
          },
          expectedOutput:
            "roadmap: value in phase 1, complexity only when justified",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: تدفق لحظي لحداثة يومية",
          en: "Mistake: real-time streaming for daily freshness",
        },
        body: {
          ar: "تعقيد وكلفة ومناوبة بلا قرار ثوانٍ؛ متطلب حداثة يحسم بنية.",
          en: "Complexity, cost, on-call with no seconds decision; freshness requirement decides structure.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: قرار بلا ADR وعواقب",
          en: "Mistake: decision without ADR and consequences",
        },
        body: {
          ar: "جدال يعاد وسياق يضيع؛ سجل قصير بسياق وخيارات وعواقب.",
          en: "Arguments repeat, context lost; short record with context, options, consequences.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: قفزة معمارية كاملة يوم أول",
          en: "Mistake: full architecture leap on day one",
        },
        body: {
          ar: "قيمة متأخرة وخطر ضخم؛ مرحلة بسيطة تعمل وتقاس أولًا.",
          en: "Late value, huge risk; simple working measured phase first.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: متطلبات وتقدير",
          en: "Exercise: requirements and estimation",
        },
        prompt: {
          ar: "لمنصة متجر افتراضية اكتب متطلبات مقاسة وقدر تخزين سنة وحساب استعلامات بافتراضات موثقة.",
          en: "For a hypothetical store platform write measured requirements; estimate a year's storage and query compute with documented assumptions.",
        },
        requirements: {
          ar: ["حداثة وحجم وحساسية وكلفة.", "افتراضات مرتبة مقدار مكتوبة."],
          en: [
            "Freshness, volume, sensitivity, cost.",
            "Written order-of-magnitude assumptions.",
          ],
        },
        hint: {
          ar: "أحداث يوم × حجم حدث × احتفاظ.",
          en: "Daily events × event size × retention.",
        },
        solution: {
          language: "text",
          code: "50k orders/day x 2KB = 100MB/day raw; x365 = 36GB/year before compression. Queries: 200/day x 50MB scan = 10GB/day scanned.",
          explanation: {
            ar: "تقدير خشن موثق يحسم مرتبة حل قبل أسعار دقيقة.",
            en: "Rough documented estimation decides solution scale before exact prices.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: ADR كامل",
          en: "Exercise: complete ADR",
        },
        prompt: {
          ar: "اكتب ADR اختيار دفعي أو تدفقي بسياق وخيارات وقرار وعواقب وشرط إعادة نظر.",
          en: "Write an ADR choosing batch or streaming with context, options, decision, consequences, revisit condition.",
        },
        requirements: {
          ar: ["خياران مرفوضان بأسباب.", "عواقب سلبية معلنة بصدق."],
          en: [
            "Two rejected options with reasons.",
            "Honestly declared negative consequences.",
          ],
        },
        hint: {
          ar: "قرار بلا عيب معلن غير موثوق.",
          en: "A decision with no declared downside is untrustworthy.",
        },
        solution: {
          language: "text",
          code: "ADR-001: Batch hourly. Context: hourly stock, daily revenue. Rejected: full streaming (cost/on-call). Consequence: no seconds alerts. Revisit if fraud-seconds needed.",
          explanation: {
            ar: "ADR قصير يحفظ سياق قرار لسنوات.",
            en: "A short ADR preserves decision context for years.",
          },
        },
      },
    ],
    takeawaysAr: [
      "متطلبات مقاسة قبل أسماء أدوات.",
      "تقدير مرتبة مقدار بافتراضات موثقة.",
      "كل خيار مقايضة تسمى تضحيتها.",
      "ADR يحفظ سياق قرار وعواقبه وشرط مراجعته.",
      "تطور مرحلي قيمة كل مرحلة مستقلة.",
    ],
    takeawaysEn: [
      "Measured requirements before tool names.",
      "Order-of-magnitude estimation with documented assumptions.",
      "Every option is a trade-off naming its sacrifice.",
      "ADR preserves decision context, consequences, revisit condition.",
      "Phased evolution, each phase independently valuable.",
    ],
    glossary: [
      {
        term: "ADR",
        termAr: "سجل قرار معماري",
        definition: {
          ar: "وثيقة سياق وخيارات وقرار وعواقب.",
          en: "Document of context, options, decision, consequences.",
        },
      },
      {
        term: "Trade-off",
        termAr: "مقايضة",
        definition: {
          ar: "مكسب محور بثمن محور آخر معلن.",
          en: "Gain on one axis at declared cost on another.",
        },
      },
      {
        term: "Order of magnitude",
        termAr: "مرتبة مقدار",
        definition: {
          ar: "تقدير خشن بحجم تقريبي وافتراضات.",
          en: "Rough estimate of approximate scale with assumptions.",
        },
      },
      {
        term: "Freshness requirement",
        termAr: "متطلب حداثة",
        definition: {
          ar: "أقصى تأخر بيانات يقبله قرار عمل.",
          en: "Maximum data delay a business decision accepts.",
        },
      },
      {
        term: "Vendor lock-in",
        termAr: "قفل مورد",
        definition: {
          ar: "كلفة انتقال عالية من خدمة خاصة بمزود.",
          en: "High migration cost from a provider-specific service.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — Data Engineering demo: ADR sketch\n# ADR-001 Batch hourly+daily. Context: hourly stock, daily revenue.\n# Rejected: full streaming (cost/on-call unjustified).\n# Consequence: no seconds alerts. Revisit if fraud-seconds required.",
    quiz: [
      {
        questionAr:
          "حداثة مطلوبة يومية وفريق يقترح تدفقًا لحظيًا كاملًا. التقييم؟",
        questionEn:
          "Required freshness is daily; team proposes full real-time streaming. Assessment?",
        optionsAr: [
          "تعقيد وكلفة بلا قرار ثوانٍ يبررهما",
          "أفضل دائمًا",
          "أرخص حتمًا",
          "أبسط تشغيلًا",
        ],
        optionsEn: [
          "Complexity and cost with no seconds decision justifying them",
          "Always better",
          "Certainly cheaper",
          "Simpler to operate",
        ],
        answer: 0,
        explanationAr: "متطلب حداثة يحسم بنية لا حداثة أداة.",
        explanationEn:
          "Freshness requirement decides structure, not tool novelty.",
      },
      {
        questionAr: "بعد سنة لا أحد يعرف لماذا اختيرت بحيرة. الغائب؟",
        questionEn:
          "A year later nobody knows why a lakehouse was chosen. Missing?",
        optionsAr: [
          "أداة أحدث",
          "ADR بسياق وخيارات وعواقب",
          "اجتماع أطول",
          "رسم أجمل",
        ],
        optionsEn: [
          "Newer tool",
          "ADR with context, options, consequences",
          "Longer meeting",
          "Prettier diagram",
        ],
        answer: 1,
        explanationAr: "قرار بلا سياق موثق يعاد جداله من الصفر.",
        explanationEn:
          "Undocumented-context decisions get re-argued from zero.",
      },
      {
        questionAr: "تقدير تخزين بلا افتراضات مكتوبة برقم دقيق جدًا. المشكلة؟",
        questionEn:
          "Storage estimate with no written assumptions and very precise number. Problem?",
        optionsAr: [
          "تقدير ممنوع",
          "رقم كبير",
          "دقة زائفة تخفي حساسية افتراضات",
          "حساب سريع",
        ],
        optionsEn: [
          "Estimation forbidden",
          "Large number",
          "False precision hiding assumption sensitivity",
          "Fast calculation",
        ],
        answer: 2,
        explanationAr: "مرتبة مقدار بافتراضات أصدق من دقة مختلقة.",
        explanationEn:
          "Order of magnitude with assumptions beats invented precision.",
      },
      {
        questionAr: "خطة معمارية قيمة أولى بعد سنة كاملة. الخطر؟",
        questionEn:
          "Architecture plan with first value after a full year. Risk?",
        optionsAr: [
          "جودة زائدة",
          "توثيق زائد",
          "مراحل كثيرة",
          "تمويل أو سياق يتغير قبل أي قيمة مثبتة",
        ],
        optionsEn: [
          "Excess quality",
          "Excess documentation",
          "Too many phases",
          "Funding or context changes before any proven value",
        ],
        answer: 3,
        explanationAr: "مرحلة بسيطة تعمل مبكرًا تثبت قيمة وتقلل خطرًا.",
        explanationEn:
          "A simple early working phase proves value and reduces risk.",
      },
    ],
  },
  {
    slug: "data-engineering-capstone",
    titleAr:
      "المشروع الختامي (Capstone): منصة بيانات متجر سند كاملة بروبرك 100 نقطة وشهادة",
    titleEn:
      "Capstone: complete Sanad Store data platform with a 100-point rubric and certificate",
    summaryAr:
      "تجمع الكورس كله في منصة بيانات متجر سند: استقبال وبحيرة ومستودع نجمي وdbt وجودة ومراقبة وأمن وكلفة وتصميم موثق، بروبرك 100 نقطة ونجاح 60 بلا صفر محور، وشهادة إتمام مسار سند.",
    summaryEn:
      "You assemble the whole course into the Sanad Store data platform: ingestion, lakehouse, star warehouse, dbt, quality, observability, security, cost, and documented design, with a 100-point rubric, 60 to pass with no zero axis, and a Sanad track certificate.",
    duration: "120 دقيقة",
    source: "https://docs.getdbt.com/docs/introduction",
    prerequisitesAr: [
      "الدرس السابق: تصميم معمارية بيانات (Data Architecture Design): متطلبات ومقايضات وقرارات موثقة (ADR).",
      "كل دروس الكورس وبوابات وحداته 60%.",
    ],
    prerequisitesEn: [
      "Previous lesson: Data architecture design: requirements, trade-offs, and documented decisions (ADR).",
      "All course lessons and 60% unit gates.",
    ],
    objectivesAr: [
      "بناء منصة بيانات كاملة من مصدر لتقرير موثوق.",
      "إثبات جودة وحداثة وأمن وكلفة بمقاييس.",
      "توثيق معمارية وقرارات ADR وسلالة.",
      "عرض مشروع بمعايير قبول وروبرك معلن.",
      "خطة تشغيل ومناوبة وتطور لاحق.",
    ],
    objectivesEn: [
      "Build a complete data platform from source to trusted report.",
      "Prove quality, freshness, security, cost with metrics.",
      "Document architecture, ADRs, and lineage.",
      "Present the project against acceptance criteria and declared rubric.",
      "Operations, on-call, and future evolution plan.",
    ],
    explanationAr: [
      "المشروع الختامي ليس تجميع أدوات بل إثبات حكم مهندس بيانات: متطلبات مقاسة، معمارية مبررة، خط آمن إعادة، جودة بوابات، مراقبة تنبه، أمن أقل امتياز، كلفة مرئية. كل محور روبرك يقابل درسًا؛ صفر في محور يعني ثغرة لا يعوضها بريق آخر.",
      "نطاق واقعي قابل إتمام: مصدرا بيانات (طلبات API وملفات منتجات)، هبوط خام، تحويل dbt لنجمة، اختبارات جودة، تنسيق مجدول، لوحة صحة، عرض مقنع. عمق موثوق في نطاق محدد خير من اتساع هش.",
      "معايير قبول قبل بناء: تقرير إيراد يومي 06:00 باكتمال 99.9%، إعادة تشغيل بلا تضاعف مثبتة، حذف عميل شامل موثق، كلفة شهرية مقدرة بمالك. مشروع بلا معايير قبول عرض لا منصة.",
      "عرض ختامي يحكي قرارات ومقايضات وأدلة: لماذا دفعي، أين الجودة، كيف ينبه الفشل، ما الكلفة، ما التالي. شهادة سند إتمام مسار تحضيري مهني لا تدعي شهادة مورد رسمية.",
    ],
    explanationEn: [
      "The capstone is not tool assembly but proof of data-engineer judgment: measured requirements, justified architecture, idempotent pipeline, quality gates, alerting observability, least-privilege security, visible cost. Each rubric axis maps to lessons; a zero axis is a gap no other brilliance compensates.",
      "Realistic completable scope: two data sources (orders API, product files), raw landing, dbt transform to a star, quality tests, scheduled orchestration, health dashboard, masked view. Trustworthy depth in bounded scope beats fragile breadth.",
      "Acceptance criteria before building: daily revenue report 06:00 at 99.9% completeness, proven rerun without doubling, documented end-to-end customer deletion, estimated monthly cost with owner. A project without acceptance criteria is a demo, not a platform.",
      "The final presentation narrates decisions, trade-offs, evidence: why batch, where quality lives, how failure alerts, what it costs, what's next. The Sanad certificate is a professional track completion, not a claimed official vendor certification.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — معايير قبول في خمسة أسطر",
          en: "Start here: an easy example first—acceptance criteria in five lines",
        },
        paragraphs: {
          ar: [
            "اكتب معايير قبول مشروعك قبل شيفرة. نجاح معلن مسبقًا يوجه كل قرار لاحق.",
            "كل معيار قابل قياس برقم أو اختبار، لا وصف إنشائي.",
          ],
          en: [
            "Write your project's acceptance criteria before code. Pre-declared success guides every later decision.",
            "Each criterion measurable by number or test, not essay description.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "1) Daily revenue ready 06:00 Cairo, completeness >= 99.9%\n2) Rerun any day: totals unchanged (proven by counts)\n3) Quality gates block publish on schema/freshness failure\n4) Customer deletion end-to-end, logged, <= 30 days\n5) Monthly cost estimate with owner and budget alert",
          explanation: {
            ar: "(1) حداثة واكتمال برقم وموعد. (2) آمن إعادة مثبت بعدّ. (3) جودة تحجب نشرًا فاسدًا. (4) حذف شامل بمهلة وتوثيق. (5) كلفة بمالك وتنبيه ميزانية. خمسة أسطر تحسم مشروعًا كاملًا.",
            en: "(1) Freshness and completeness by number and deadline. (2) Idempotency proven by counts. (3) Quality blocks corrupt publish. (4) End-to-end deletion with deadline and log. (5) Cost with owner and budget alert. Five lines govern a whole project.",
          },
          expectedOutput: "acceptance criteria documented before building",
        },
        table: {
          title: {
            ar: "قرار: نطاق مشروع قابل إتمام موثوق",
            en: "Decision: completable trustworthy project scope",
          },
          headers: {
            ar: ["الحاجة", "الاختيار", "لماذا"],
            en: ["Need", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "مصدران ونجمة وتقرير يومي",
                "نطاق ختامي مثالي",
                "عمق موثوق قابل إثبات",
              ],
              cellsEn: [
                "Two sources, star, daily report",
                "Ideal capstone scope",
                "Provable trustworthy depth",
              ],
            },
            {
              cellsAr: [
                "كل أدوات الكورس دفعة واحدة",
                "اتساع هش مرفوض",
                "لا محور يكتمل",
              ],
              cellsEn: [
                "All course tools at once",
                "Rejected fragile breadth",
                "No axis completes",
              ],
            },
            {
              cellsAr: [
                "تدفق لحظي بلا متطلب ثوانٍ",
                "تعقيد غير مبرر",
                "مقايضة خاسرة موثقة",
              ],
              cellsEn: [
                "Real-time without seconds need",
                "Unjustified complexity",
                "Documented losing trade-off",
              ],
            },
            {
              cellsAr: [
                "عرض بلا معايير قبول",
                "مرفوض قبل بناء",
                "نجاح غير قابل قياس",
              ],
              cellsEn: [
                "Presentation without acceptance criteria",
                "Rejected before building",
                "Unmeasurable success",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "روبرك 100 نقطة بلا صفر محور",
          en: "100-point rubric with no zero axis",
        },
        paragraphs: {
          ar: [
            "محاور: معمارية ومتطلبات 15، استقبال وبحيرة 15، نمذجة وdbt 20، جودة ومراقبة 20، أمن وخصوصية 15، كلفة وتشغيل وعرض 15. نجاح 60 بشرط لا صفر في أي محور.",
            "دليل لكل محور: شيفرة واختبار ومقياس ووثيقة، لا ادعاء عرض فقط.",
          ],
          en: [
            "Axes: architecture and requirements 15, ingestion and lakehouse 15, modeling and dbt 20, quality and observability 20, security and privacy 15, cost, operations, presentation 15. Pass at 60 with no zero axis.",
            "Evidence per axis: code, test, metric, document—not presentation claims only.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Architecture/requirements 15 | Ingestion/lakehouse 15\nModeling/dbt 20 | Quality/observability 20\nSecurity/privacy 15 | Cost/operations/presentation 15\nPass: >=60 total AND no axis = 0",
          explanation: {
            ar: "(1) معمارية واستقبال أساس. (2) نمذجة وجودة قلب المنصة بأعلى وزن. (3) أمن وكلفة وتشغيل نضج مهني. (4) نجاح بستين وبلا صفر محور يمنع تعويض ثغرة خطرة ببريق.",
            en: "(1) Architecture and ingestion foundation. (2) Modeling and quality, platform heart, highest weight. (3) Security, cost, operations professional maturity. (4) Sixty to pass with no zero axis prevents compensating a dangerous gap with brilliance.",
          },
          expectedOutput: "rubric total 100; pass 60 with no zero axis",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "قاعدة: دليل لكل ادعاء",
            en: "Rule: evidence for every claim",
          },
          body: {
            ar: "جودة باختبار، حداثة بمقياس، أمن برفض وصول مثبت، كلفة بلوحة. مشروع ختامي يقنع بأدلة تعمل لا بوعود شرائح.",
            en: "Quality by test, freshness by metric, security by proven access denial, cost by dashboard. A capstone convinces with working evidence, not slide promises.",
          },
        },
      },
      {
        title: {
          ar: "عرض وتشغيل وتطور",
          en: "Presentation, operations, evolution",
        },
        paragraphs: {
          ar: [
            "عرض عشر دقائق: مشكلة ومتطلبات ومعمارية ودليل جودة وحادث محاكى وكلفة وتالٍ. أسئلة مقايضات تجاب بـADR ومقاييس.",
            "خطة تشغيل: مالك ومناوبة وتنبيه وتراجع ومراجعة كلفة وجودة شهرية.",
          ],
          en: [
            "Ten-minute presentation: problem, requirements, architecture, quality evidence, simulated incident, cost, next steps. Trade-off questions answered with ADRs and metrics.",
            "Operations plan: owner, on-call, alerts, rollback, monthly cost and quality review.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Demo script: break schema -> quality gate blocks -> alert owner\n             rerun day -> totals unchanged -> lineage to report\n             delete customer -> proof log -> cost dashboard",
          explanation: {
            ar: "(1) كسر مخطط محاكى تحجبه جودة وينبه مالكًا. (2) إعادة يوم بلا تضاعف وسلالة لتقرير. (3) حذف عميل بإثبات ولوحة كلفة. عرض أدلة لا شرائح ادعاء.",
            en: "(1) Simulated schema break blocked by quality, owner alerted. (2) Day rerun without doubling, lineage to report. (3) Customer deletion with proof and cost dashboard. Evidence demo, not claim slides.",
          },
          expectedOutput:
            "capstone demo: gate, rerun, deletion, cost all proven live",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: اتساع أدوات بلا محور مكتمل",
          en: "Mistake: tool breadth with no completed axis",
        },
        body: {
          ar: "كل شيء نصفًا وصفر جودة أو أمن؛ نطاق محدد بعمق موثوق.",
          en: "Everything half-done, zero quality or security; bounded scope with trustworthy depth.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: معايير قبول بعد بناء",
          en: "Mistake: acceptance criteria after building",
        },
        body: {
          ar: "نجاح يعاد تعريفه ليناسب ما بني؛ معايير مقاسة قبل شيفرة.",
          en: "Success redefined to fit what was built; measured criteria before code.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: عرض ادعاء بلا دليل حي",
          en: "Mistake: claim presentation without live evidence",
        },
        body: {
          ar: "بوابة وإعادة وحذف وكلفة تثبت حيًا أو لا تثبت.",
          en: "Gate, rerun, deletion, cost proven live or not at all.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: بناء المنصة",
          en: "Exercise: build the platform",
        },
        prompt: {
          ar: "ابنِ منصة بنطاق معايير قبولك: هبوط وdbt نجمة وجودة وتنسيق ومراقبة وعرض مقنع.",
          en: "Build the platform to your acceptance criteria: landing, dbt star, quality, orchestration, observability, masked view.",
        },
        requirements: {
          ar: ["كل محور روبرك بدليل.", "إعادة تشغيل مثبتة بعدّ."],
          en: ["Every rubric axis with evidence.", "Rerun proven by counts."],
        },
        hint: {
          ar: "مرحلة بسيطة تعمل ثم نضج محورًا محورًا.",
          en: "Simple working phase first, then mature axis by axis.",
        },
        solution: {
          language: "bash",
          code: "dbt build && pytest -q  # models, data tests, unit tests green",
          explanation: {
            ar: "بناء أخضر شامل دليل قلب منصة يعمل.",
            en: "All-green build evidences a working platform heart.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: محاكاة حادث وعرض",
          en: "Exercise: incident simulation and presentation",
        },
        prompt: {
          ar: "حاكِ كسر مخطط وتأخر مصدر وحذف عميل، واعرض استجابة منصة وتنبيه وتراجع.",
          en: "Simulate schema break, source delay, customer deletion; present platform response, alert, rollback.",
        },
        requirements: {
          ar: ["تنبيه مالك بسياق قابل فعل.", "إثبات حذف وتراجع موثق."],
          en: [
            "Owner alert with actionable context.",
            "Documented deletion proof and rollback.",
          ],
        },
        hint: {
          ar: "حادث محاكى يكشف ثغرات قبل حادث حقيقي.",
          en: "Simulated incident reveals gaps before a real one.",
        },
        solution: {
          language: "text",
          code: "Incident: schema break blocked at intake, owner alerted, publish held, source fixed, backfill day, totals verified.",
          explanation: {
            ar: "استجابة كاملة موثقة نضج تشغيل لا حظ.",
            en: "Documented complete response is operational maturity, not luck.",
          },
        },
      },
    ],
    takeawaysAr: [
      "منصة كاملة متطلبات لمعمارية لتقرير موثوق.",
      "روبرك 100 ونجاح 60 بلا صفر محور.",
      "معايير قبول مقاسة قبل بناء.",
      "دليل حي لكل ادعاء جودة وأمن وكلفة.",
      "تشغيل بمالك وتنبيه وتراجع ومراجعة شهرية.",
    ],
    takeawaysEn: [
      "Complete platform: requirements to architecture to trusted report.",
      "100-point rubric, 60 to pass, no zero axis.",
      "Measured acceptance criteria before building.",
      "Live evidence for every quality, security, cost claim.",
      "Operations with owner, alerts, rollback, monthly review.",
    ],
    glossary: [
      {
        term: "Capstone",
        termAr: "مشروع ختامي",
        definition: {
          ar: "منصة كاملة تثبت حكم مهندس بيانات.",
          en: "Complete platform proving data-engineer judgment.",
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
          ar: "شروط نجاح مقاسة قبل بناء.",
          en: "Measured success conditions before building.",
        },
      },
      {
        term: "Evidence",
        termAr: "دليل",
        definition: {
          ar: "اختبار ومقياس ووثيقة تثبت ادعاء.",
          en: "Test, metric, document proving a claim.",
        },
      },
      {
        term: "Certificate",
        termAr: "شهادة",
        definition: {
          ar: "إتمام مسار سند التحضيري المهني.",
          en: "Sanad professional track completion.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — Data Engineering capstone\n# landing -> lakehouse -> dbt star -> quality gates -> report\n# evidence: dbt build green, rerun totals unchanged, deletion logged",
    quiz: [
      {
        questionAr: "مشروع براق بلا محور أمن إطلاقًا. نتيجة روبرك؟",
        questionEn: "Brilliant project with zero security axis. Rubric result?",
        optionsAr: [
          "لا نجاح: صفر محور يمنع تعويض ثغرة خطرة",
          "نجاح ببريق آخر",
          "نجاح إن تجاوز 60 فقط",
          "تأجيل أمن لاحقًا بلا أثر",
        ],
        optionsEn: [
          "No pass: zero axis prevents compensating a dangerous gap",
          "Pass by other brilliance",
          "Pass if over 60 only",
          "Defer security with no effect",
        ],
        answer: 0,
        explanationAr: "بلا صفر محور شرط نجاح صريح في الروبرك.",
        explanationEn: "No zero axis is an explicit rubric pass condition.",
      },
      {
        questionAr: "معايير قبول كتبت بعد بناء لتناسب الناتج. الخلل؟",
        questionEn:
          "Acceptance criteria written after building to fit output. Flaw?",
        optionsAr: [
          "توثيق متأخر مقبول دائمًا",
          "نجاح أعيد تعريفه بدل قياس هدف مسبق",
          "مرونة محمودة",
          "روبرك زائد",
        ],
        optionsEn: [
          "Late documentation always acceptable",
          "Success redefined instead of measuring a prior goal",
          "Praiseworthy flexibility",
          "Excess rubric",
        ],
        answer: 1,
        explanationAr: "معايير قبل بناء توجه وتصدق؛ بعدها تبرر.",
        explanationEn:
          "Criteria before building guide and verify; after, they rationalize.",
      },
      {
        questionAr: "عرض يدعي جودة بلا اختبار أو مقياس. التقييم المهني؟",
        questionEn:
          "Presentation claims quality with no test or metric. Professional assessment?",
        optionsAr: [
          "كافٍ بثقة عارض",
          "شهادة تلقائية",
          "ادعاء بلا دليل لا يثبت محور جودة",
          "روبرك شكلي",
        ],
        optionsEn: [
          "Sufficient by presenter confidence",
          "Automatic certificate",
          "Claim without evidence proves no quality axis",
          "Rubric is formalistic",
        ],
        answer: 2,
        explanationAr: "دليل حي لكل ادعاء قاعدة ختامي.",
        explanationEn: "Live evidence for every claim is the capstone rule.",
      },
      {
        questionAr: "نطاق مشروع كل أدوات الكورس دفعة واحدة. النصيحة؟",
        questionEn: "Project scope: all course tools at once. Advice?",
        optionsAr: [
          "اتساع أقصى دائمًا",
          "أدوات أكثر نقاط أكثر حتمًا",
          "حذف جودة لتوسع",
          "نطاق محدد بعمق موثوق ومحاور مكتملة",
        ],
        optionsEn: [
          "Maximum breadth always",
          "More tools certainly more points",
          "Drop quality for breadth",
          "Bounded scope, trustworthy depth, completed axes",
        ],
        answer: 3,
        explanationAr: "عمق مثبت يهزم اتساعًا هشًا في روبرك وتشغيل.",
        explanationEn:
          "Proven depth beats fragile breadth in rubric and operations.",
      },
    ],
  },
];
