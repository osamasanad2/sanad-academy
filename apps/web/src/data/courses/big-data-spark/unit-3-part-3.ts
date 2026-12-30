import type { CourseLesson } from "@/data/course-types";

export const bigDataSparkUnit3Part3Lessons: CourseLesson[] = [
  {
    slug: "capstone-batch-pipeline-design-build",
    titleAr: "المشروع الختامي 1: تصميم وبناء خط دفعي متكامل",
    titleEn: "Capstone 1: Designing and Building an Integrated Batch Pipeline",
    summaryAr:
      "مشروع ختامي يجمع الكورس: خط مبيعات دفعي من مصادر خام إلى جداول موثوقة، بتقسيم وربط وجودة واختبار ونشر. هذا الدرس تصميم وبناء؛ التالي ضبط أداء وتقرير وتقييم بمئة نقطة.",
    summaryEn:
      "A capstone integrating the course: a batch sales pipeline from raw sources to trusted tables, with partitioning, joins, quality, testing, and deployment. This lesson designs and builds; the next tunes performance, reports, and grades with a 100-point rubric.",
    duration: "120 دقيقة",
    source: "https://spark.apache.org/docs/latest/",
    prerequisitesAr: [
      "كل دروس الكورس السابقة.",
      "مشروعا وحدتين أولى وثانية وتقاريرهما.",
    ],
    prerequisitesEn: [
      "All previous course lessons.",
      "Unit-one and unit-two projects and their reports.",
    ],
    objectivesAr: [
      "تصميم خط بطبقات خام ومنظفة وموثوقة بعقود ومالكين وحداثة.",
      "بناء قراءة وتنظيف وحجر وربط بث/دمج وتجميع ونافذة وكتابة مقسمة.",
      "اختبار دوال نقية وحدود وعدم تكرار أثر قبل حجم واقعي.",
      "إعداد نشر بوسائط وأسرار خارجية وصلاحيات وجدولة ومراقبة.",
      "توثيق قرارات وافتراضات ومخاطر بلا ادعاءات غير مقاسة.",
    ],
    objectivesEn: [
      "Design a pipeline with raw, cleaned, and trusted layers, contracts, owners, freshness.",
      "Build read, clean, quarantine, broadcast/merge joins, aggregation, window, partitioned write.",
      "Test pure functions, boundaries, and idempotency before realistic volume.",
      "Prepare deployment with arguments, external secrets, permissions, scheduling, monitoring.",
      "Document decisions, assumptions, and risks without unmeasured claims.",
    ],
    explanationAr: [
      "سيناريو المشروع: متجر إلكتروني بطلبات يومية ضخمة، وبعد منتجات صغير، وبعد عملاء متوسط، وأحداث حالة قد تتأخر. المطلوب جداول موثوقة: إيراد يومي حسب دولة وفئة، وأحدث حالة طلب، ومؤشرات جودة وحجر، بتحديث يومي ومهلة صباحية. طبقات: خام كما وصل بلا تعديل للتدقيق، ومنظفة بعقود وحجر، وموثوقة منشورة للمستهلكين ببوابة جودة. كل طبقة مالك وحداثة وعقد.",
      "قرارات بناء تبررها: مخططات صريحة، وتنظيف فراغ وسالب وحالة موثق، وفحص فرادة أبعاد قبل ربط، وبث منتجات صغيرة ودمج عملاء كبار حسب حجم مقاس، وتجميع يومي ونافذة تراكمية وأحدث صف، وكتابة Parquet أو Delta/Iceberg مقسمة بتاريخ بعدد ملفات مستهدف، وعدم تكرار أثر باستبدال قسم تاريخ. لا قرار بلا سبب مكتوب وبديل مرفوض.",
      "بناء بترتيب آمن: عينة صغيرة متوقعة يدويًا أولًا، دوال نقية واختبارات حدود، تكامل قراءة وكتابة، حجم واقعي وقياس أداء، نشر بوسائط وأسرار خارجية وصلاحيات أقل امتياز وجدولة باعتماديات ومراقبة حداثة وجودة. تسليم هذا الدرس كود يعمل وتوثيق تصميم واختبارات خضراء؛ ضبط الأداء العميق وتقريره وتقييم مئة نقطة في الدرس التالي.",
    ],
    explanationEn: [
      "Project scenario: an e-commerce store with huge daily orders, a small product dimension, a medium customer dimension, and possibly late status events. Required trusted tables: daily revenue by country and category, latest order status, and quality/quarantine indicators, updated daily by a morning deadline. Layers: raw as arrived unmodified for audit, cleaned with contracts and quarantine, trusted published to consumers behind a quality gate. Each layer has owner, freshness, and contract.",
      "Build decisions you justify: explicit schemas; documented null/negative/status cleaning; dimension-uniqueness checks before joins; broadcast small products and merge large customers by measured size; daily aggregation, running window, latest row; Parquet or Delta/Iceberg write partitioned by date with target file count; idempotency via date-partition replacement. No decision without a written reason and rejected alternative.",
      "Build in safe order: small hand-expected sample first, pure functions and boundary tests, read/write integration, realistic volume and performance measurement, deployment with arguments, external secrets, least-privilege permissions, dependency scheduling, and freshness/quality monitoring. This lesson's delivery is working code, design documentation, and green tests; deep performance tuning, its report, and the 100-point grading come next lesson.",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر: هيكل خط المشروع بخطوات مسماة",
          en: "From zero: capstone pipeline structure in named steps",
        },
        paragraphs: {
          ar: [
            "هيكل سهل القراءة سطرًا سطرًا: (1) وسائط تاريخ ومسارات. (2) قراءة خام بمخططات صريحة. (3) تنظيف وحجر بأسباب. (4) فحص فرادة أبعاد. (5) ربط بث منتجات ودمج عملاء حسب حجم. (6) تجميع يومي وتراكمي نافذة. (7) بوابة جودة. (8) كتابة مقسمة استبدال تاريخ وسجل تشغيل. كل خطوة دالة نقية أو حد منظومة واضح.",
            "هذا هيكل موثق لا كود إنتاج كامل بلا بياناتك؛ املأ مخططات ومصادر مشروعك واختبر عينة متوقعة قبل حجم. ادعاء اكتمال بلا اختبارات خضراء وقياس حجم واقعي مرفوض في تقييم المشروع.",
          ],
          en: [
            "Easy-reading structure line by line: (1) date/path arguments. (2) raw read with explicit schemas. (3) clean and quarantine with reasons. (4) dimension-uniqueness checks. (5) broadcast products, merge customers by size. (6) daily aggregation and window running total. (7) quality gate. (8) date-replacement partitioned write and run log. Each step a pure function or clear system boundary.",
            "This is a documented structure, not complete production code without your data; fill your schemas and sources and test an expected sample before volume. Claiming completeness without green tests and realistic-volume measurement is rejected in project grading.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# هيكل مشروع ختامي: خطوات مسماة وقرارات معلقة (توثيق بنية)\ndef main(args):\n    spark = build_session(args.run_date)\n    raw_orders = read_orders(spark, args.input)          # مخطط صريح\n    clean, quarantine = clean_and_quarantine(raw_orders) # أسباب فشل صريحة\n    assert_unique(products, "product_id")                 # قبل أي ربط\n    joined = join_dimensions(clean, products, customers) # بث صغير ودمج كبير\n    daily = daily_revenue(joined)                        # تجميع ونافذة\n    enforce_quality_gate(clean, quarantine, gate=0.01)   # بوابة قبل نشر\n    write_partitioned(daily, args.output, args.run_date) # استبدال تاريخ\n    write_run_log(args, clean, quarantine, daily)',
          explanation: {
            ar: "سطرًا سطرًا: (1) دالة رئيسية بوسائط. (2-3) جلسة وقراءة مخطط صريح. (4) تنظيف وحجر. (5) فرادة قبل ربط. (6) ربط باستراتيجيات مبررة. (7) تجميع ونافذة. (8) بوابة جودة. (9-10) كتابة عدم تكرار وسجل تدقيق.",
            en: "Line by line: (1) main with arguments. (2-3) session and explicit-schema read. (4) clean and quarantine. (5) uniqueness before join. (6) joins with justified strategies. (7) aggregation and window. (8) quality gate. (9-10) idempotent write and audit log.",
          },
          expectedOutput:
            "(documented pipeline structure; implement and test each function)",
        },
      },
      {
        title: {
          ar: "وثيقة تصميم قبل كود ضخم",
          en: "Design document before huge code",
        },
        paragraphs: {
          ar: [
            "وثيقة صفحتين: سيناريو ومستهلكون ومهلة، ومصادر وعقود وحداثة ومالكون، وطبقات وجداول ناتجة ومفاتيح، وقرارات ربط وتقسيم وصيغة وتخزين ببدائل مرفوضة، وجودة وحجر وبوابات، واختبار ونشر ومراقبة، ومخاطر نمو وانحراف وتأخر. تصميم يراجع قبل بناء يوفر إعادة كتابة خط كامل بعد اكتشاف مفتاح أو مهلة خاطئة.",
            "افتراضات صريحة: عملة موحدة أو تحويل، ومنطقة زمنية، وتعريف إيراد مكتمل، ومعالجة إلغاء واسترجاع متأخر. افتراض صامت في مشروع ختامي خصم تقييم مباشر.",
          ],
          en: [
            "Two-page document: scenario, consumers, deadline; sources, contracts, freshness, owners; layers, output tables, keys; join/partition/format/storage decisions with rejected alternatives; quality, quarantine, gates; testing, deployment, monitoring; growth, skew, and lateness risks. Design reviewed before building saves rewriting a whole pipeline after discovering a wrong key or deadline.",
            "Explicit assumptions: single currency or conversion, time zone, completed-revenue definition, late cancellation/refund handling. A silent assumption in the capstone is a direct grading deduction.",
          ],
        },
        table: {
          title: {
            ar: "قرار: طبقة خط ومسؤوليتها",
            en: "Decision: pipeline layer and responsibility",
          },
          headers: {
            ar: ["الطبقة", "المحتوى", "قاعدة"],
            en: ["Layer", "Content", "Rule"],
          },
          rows: [
            {
              cellsAr: [
                "خام Raw",
                "كما وصل بلا تعديل وطابع وصول",
                "تدقيق وإعادة معالجة ممكنة دائمًا",
              ],
              cellsEn: [
                "Raw",
                "As arrived unmodified with arrival timestamp",
                "Audit and reprocessing always possible",
              ],
            },
            {
              cellsAr: [
                "منظفة Cleaned",
                "عقود وحجر أسباب وفرادة مفاتيح",
                "لا حذف صامت ولا نشر فاسد",
              ],
              cellsEn: [
                "Cleaned",
                "Contracts, reasoned quarantine, key uniqueness",
                "No silent deletion, no corrupt publishing",
              ],
            },
            {
              cellsAr: [
                "موثوقة Trusted",
                "جداول مستهلكين ببوابة جودة وحداثة",
                "نشر فقط بعد بوابة ومالك مسؤول",
              ],
              cellsEn: [
                "Trusted",
                "Consumer tables behind quality gate and freshness",
                "Publish only after gate, responsible owner",
              ],
            },
            {
              cellsAr: [
                "حجر Quarantine",
                "فاشل بسبب ومصدر ووقت ومسار مراجعة",
                "مرض مصدر مرئي قابل علاج",
              ],
              cellsEn: [
                "Quarantine",
                "Failed with reason, source, time, review path",
                "Source disease visible and treatable",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "خطة بناء واختبار بترتيب آمن",
          en: "Build and test plan in safe order",
        },
        paragraphs: {
          ar: [
            "مراحل: عينة 20 صفًا متوقعة يدويًا تغطي حدودًا، دوال نقية واختبارات وحدة، تكامل قراءة وكتابة وحجر، حجم واقعي وقياس خطة وخلط وملفات، نشر تجريبي ببيئة تشبه إنتاجًا وإعادة تشغيل تاريخ، ثم جدولة ومراقبة. كل مرحلة بوابة قبول؛ قفز لحجم ضخم قبل منطق مثبت يحول خطأ صغيرًا إلى فاتورة عنقود كبيرة.",
            "احتفظ بسجل قرارات وتجارب ضبط منذ أول تشغيل؛ تقرير الدرس التالي يبنى عليه لا يخترع أرقامًا من ذاكرة.",
          ],
          en: [
            "Stages: 20-row hand-expected sample covering boundaries, pure functions and unit tests, read/write/quarantine integration, realistic volume with plan/shuffle/file measurement, trial deployment in production-like environment with date rerun, then scheduling and monitoring. Each stage an acceptance gate; jumping to huge volume before proven logic turns a small error into a large cluster bill.",
            "Keep a decision and tuning-experiment log from the first run; next lesson's report builds on it rather than inventing numbers from memory.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# بوابات قبول بناء مشروع (قائمة تحقق موثقة)\ngates = ["sample hand-expected", "unit tests green",\n  "integration read/write/quarantine", "realistic volume measured",\n  "rerun same date idempotent", "quality gate + owner alert"]\nfor g in gates: print("GATE:", g)',
          explanation: {
            ar: "سطرًا سطرًا: (1) تعليق بوابات. (2-4) ست بوابات من عينة إلى مراقبة. (5) طباعة قائمة؛ لا مرحلة تالية قبل قبول سابقتها بدليل.",
            en: "Line by line: (1) gates comment. (2-4) six gates from sample to monitoring. (5) print list; no next stage before previous acceptance with evidence.",
          },
          expectedOutput:
            "GATE: sample hand-expected\nGATE: unit tests green\n... (six gates)",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: عينة متوقعة قبل حجم واقعي",
            en: "Tip: expected sample before realistic volume",
          },
          body: {
            ar: "منطق مثبت على 20 صفًا تعرفها أرخص من اكتشاف خطأ على تيرابايتات وفاتورة عنقود.",
            en: "Logic proven on 20 rows you know is cheaper than discovering error over terabytes and a cluster bill.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: بناء خط ضخم قبل وثيقة تصميم وافتراضات",
          en: "Mistake: building a huge pipeline before design document and assumptions",
        },
        body: {
          ar: "مفتاح أو مهلة أو تعريف إيراد خاطئ يعيد كتابة كل شيء؛ صمم وراجع أولًا.",
          en: "Wrong key, deadline, or revenue definition rewrites everything; design and review first.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: طبقة واحدة خام منشورة مباشرة لمستهلكين",
          en: "Mistake: one raw layer published directly to consumers",
        },
        body: {
          ar: "لا حجر ولا بوابة ولا تدقيق إعادة؛ طبقات خام ومنظفة وموثوقة بمسؤوليات.",
          en: "No quarantine, gate, or reprocessing audit; raw, cleaned, trusted layers with responsibilities.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: ادعاء اكتمال بلا اختبارات وقياس حجم",
          en: "Mistake: claiming completeness without tests and volume measurement",
        },
        body: {
          ar: "يعمل على عينة لا يعني إنتاجًا؛ اختبارات خضراء وحجم واقعي وإعادة تشغيل أدلة قبول.",
          en: "Running on a sample is not production; green tests, realistic volume, and rerun are acceptance evidence.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين مشروع: وثيقة تصميم",
          en: "Project exercise: design document",
        },
        prompt: {
          ar: "اكتب وثيقة تصميم مشروعك في أقسام: سيناريو ومصادر وعقود وطبقات وقرارات وجودة واختبار ونشر ومخاطر، كل قرار ببديل مرفوض وافتراض صريح.",
          en: "Write your project design document in sections: scenario, sources, contracts, layers, decisions, quality, testing, deployment, risks — each decision with rejected alternative and explicit assumption.",
        },
        requirements: {
          ar: [
            "أقسام كاملة بلا افتراض صامت.",
            "قرارات ربط وتقسيم وصيغة مبررة.",
          ],
          en: [
            "Complete sections, no silent assumption.",
            "Join, partition, format decisions justified.",
          ],
        },
        hint: {
          ar: "قارئ زميل يجب أن يبني خطك من وثيقتك دون أسئلة جوهرية.",
          en: "A colleague reader should build your pipeline from the document without essential questions.",
        },
        solution: {
          language: "bash",
          code: "cat > design.md <<'EOF'\n# Scenario/consumers/deadline; sources/contracts/owners/freshness\n# Layers raw/cleaned/trusted/quarantine; keys and output tables\n# Decisions: broadcast products, merge customers, partition by date\n# Quality gates, tests, deployment, monitoring, risks, assumptions\nEOF\ncat design.md",
          explanation: {
            ar: "هيكل وثيقة يملأ بمشروعك الفعلي وقراراته وأرقامه.",
            en: "Document structure to fill with your actual project, decisions, and numbers.",
          },
        },
      },
      {
        title: {
          ar: "تمرين مشروع: عينة متوقعة واختبارات",
          en: "Project exercise: expected sample and tests",
        },
        prompt: {
          ar: "اصنع عينة 12 صفًا تغطي سليمًا وفراغًا وسالبًا وتكرار بعد وملغيًا ومتأخرًا، واكتب متوقع كل جدول ناتج يدويًا واختبارات وحدة لدوالك النقية.",
          en: "Make a 12-row sample covering sound, null, negative, dimension duplication, cancelled, and late rows; hand-write expected output per table and unit tests for pure functions.",
        },
        requirements: {
          ar: [
            "عينة حدود ومتوقع كامل لكل ناتج.",
            "اختبارات خضراء قبل حجم واقعي.",
          ],
          en: [
            "Boundary sample and complete expected per output.",
            "Green tests before realistic volume.",
          ],
        },
        hint: {
          ar: "كل صف عينة له غرض حدي مسمى في تعليق.",
          en: "Every sample row has a named boundary purpose in a comment.",
        },
        solution: {
          language: "bash",
          code: "cat > sample-plan.txt <<'EOF'\n12 rows: sound x6, null amount, negative, cancelled,\nduplicate dimension key, late status, orphan customer\nwrite expected cleaned/quarantine/daily tables by hand first\nEOF\ncat sample-plan.txt",
          explanation: {
            ar: "عينة مقصودة الحدود تثبت منطقًا قبل فاتورة حجم.",
            en: "Boundary-intentional sample proves logic before volume bill.",
          },
        },
      },
    ],
    takeawaysAr: [
      "مشروع ختامي طبقات خام ومنظفة وموثوقة وحجر بعقود ومالكين.",
      "قرارات ربط وتقسيم وصيغة مبررة ببديل مرفوض وافتراض صريح.",
      "بناء آمن: عينة متوقعة ودوال نقية واختبارات ثم حجم ونشر.",
      "بوابة جودة وعدم تكرار أثر ومراقبة حداثة شروط نشر لا زينة.",
      "سجل قرارات وتجارب منذ أول تشغيل أساس تقرير أداء تالٍ.",
    ],
    takeawaysEn: [
      "Capstone layers raw, cleaned, trusted, quarantine with contracts and owners.",
      "Join, partition, format decisions justified with rejected alternative and explicit assumption.",
      "Safe build: expected sample, pure functions, tests, then volume and deployment.",
      "Quality gate, idempotency, freshness monitoring are publishing conditions, not decoration.",
      "Decision and experiment log from first run grounds the next performance report.",
    ],
    glossary: [
      {
        term: "الطبقة الخام (Raw Layer)",
        definition: {
          ar: "بيانات كما وصلت بلا تعديل للتدقيق وإعادة معالجة.",
          en: "Data as arrived unmodified for audit and reprocessing.",
        },
      },
      {
        term: "الطبقة الموثوقة (Trusted Layer)",
        definition: {
          ar: "جداول منشورة للمستهلكين بعد بوابة جودة.",
          en: "Tables published to consumers after a quality gate.",
        },
      },
      {
        term: "وثيقة التصميم (Design Document)",
        definition: {
          ar: "قرارات وافتراضات ومخاطر قبل بناء ضخم.",
          en: "Decisions, assumptions, and risks before huge building.",
        },
      },
      {
        term: "بوابة قبول (Acceptance Gate)",
        definition: {
          ar: "دليل مرحلة يجب قبل انتقال لتالية.",
          en: "Stage evidence required before moving to the next.",
        },
      },
      {
        term: "سجل القرارات (Decision Log)",
        definition: {
          ar: "توثيق قرار وبديل مرفوض وسبب وتاريخ مراجعة.",
          en: "Documenting decision, rejected alternative, reason, review date.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# هيكل خط ختامي بخطوات مسماة (توثيق بنية)\nclean,quarantine=clean_and_quarantine(raw_orders)\njoined=join_dimensions(clean,products,customers)\ndaily=daily_revenue(joined)",
    quiz: [
      {
        questionAr: "لماذا طبقة خام بلا تعديل رغم وجود منظفة وموثوقة؟",
        questionEn:
          "Why a raw unmodified layer despite cleaned and trusted layers?",
        optionsAr: [
          "لتدقيق وإعادة معالجة عند اكتشاف خطأ منطق أو عقد",
          "لزيادة كلفة تخزين فقط",
          "لمنع أي تنظيف لاحق",
          "لإخفاء بيانات عن مالكين، دون حاجة إلى فحص جودة أو اختبار أو توثيق قرار أو مالك مسؤول",
        ],
        optionsEn: [
          "For audit and reprocessing when logic or contract error is discovered",
          "Only to raise storage cost",
          "To prevent later cleaning",
          "To hide data from owners, with no need for quality checks, testing, decision documentation, or a responsible owner",
        ],
        answer: 0,
        explanationAr: "أصل محفوظ يجعل إصلاح منطق وإعادة بناء ممكنين.",
        explanationEn:
          "Preserved origin makes logic fixes and rebuilding possible.",
      },
      {
        questionAr: "ترتيب بناء آمن لمشروع ختامي؟",
        questionEn: "Safe build order for a capstone?",
        optionsAr: [
          "حجم ضخم ثم عينة ثم اختبارات، مهما تغيرت المصادر والمخططات وأحجام الجداول وتوزيع مفاتيحها عبر الزمن",
          "عينة متوقعة ودوال واختبارات ثم تكامل وحجم ونشر",
          "نشر إنتاج ثم تصميم",
          "جدولة قبل منطق",
        ],
        optionsEn: [
          "Huge volume, then sample, then tests, however sources, schemas, table sizes, and key distributions change over time",
          "Expected sample, functions, tests, then integration, volume, deployment",
          "Production deployment, then design",
          "Scheduling before logic",
        ],
        answer: 1,
        explanationAr: "منطق مثبت رخيص قبل فاتورة حجم ونشر.",
        explanationEn: "Cheap proven logic before volume and deployment bills.",
      },
      {
        questionAr: "قرار ربط بلا بديل مرفوض أو حجم مقاس في وثيقة تصميم؟",
        questionEn:
          "Join decision with no rejected alternative or measured size in design document?",
        optionsAr: [
          "قرار ناضج مختصر",
          "أسلوب توثيق مفضل دائمًا، لأن زيادة الموارد وحدها تعالج كل سبب بطء أو خطأ منطقي في الخط",
          "ادعاء غير مبرر يخصم تقييمًا ويصعب مراجعته عند نمو",
          "ضمان أداء مستقبلي",
        ],
        optionsEn: [
          "Mature concise decision",
          "Always preferred documentation style, because adding resources alone fixes every cause of slowness or logic error in the pipeline",
          "Unjustified claim, grading deduction, hard to review on growth",
          "Future performance guarantee",
        ],
        answer: 2,
        explanationAr: "تبرير بحجم وبديل يجعل قرارًا قابل مراجعة وتغيير.",
        explanationEn:
          "Justification by size and alternative makes a decision reviewable and changeable.",
      },
      {
        questionAr: "دليل قبول قبل جدولة إنتاجية؟",
        questionEn: "Acceptance evidence before production scheduling?",
        optionsAr: [
          "كود يعمل مرة على عينة",
          "منفذون كثيرون في أمر إطلاق",
          "وثيقة تصميم وحدها بلا تشغيل، حتى لو أدى ذلك إلى مضاعفة الصفوف أو نشر أرقام غير موثوقة للمستهلكين",
          "اختبارات خضراء وحجم واقعي مقاس وإعادة تاريخ وبوابة جودة ومراقبة",
        ],
        optionsEn: [
          "Code running once on a sample",
          "Many executors in launch command",
          "Design document alone without running, even if that duplicates rows or publishes unreliable numbers to consumers",
          "Green tests, measured realistic volume, date rerun, quality gate, monitoring",
        ],
        answer: 3,
        explanationAr: "أدلة منطق وحجم وإعادة وجودة معًا شرط نشر مسؤول.",
        explanationEn:
          "Logic, volume, rerun, and quality evidence together condition responsible publishing.",
      },
    ],
  },
  {
    slug: "capstone-tuning-report-and-rubric",
    titleAr: "المشروع الختامي 2: ضبط أداء وتقرير وتقييم بمئة نقطة",
    titleEn: "Capstone 2: Performance Tuning, Report, and 100-Point Rubric",
    summaryAr:
      "تختم الكورس بضبط مشروعك بقياس، وتقرير أداء وجودة ونشر، وتقييم ذاتي صارم بمئة نقطة يكشف ثغرات قبل أن يكشفها إنتاج. شهادة إتقانك دليل لا ادعاء.",
    summaryEn:
      "Finish the course by tuning your project with measurement, a performance/quality/deployment report, and strict 100-point self-grading exposing gaps before production does. Your mastery certificate is evidence, not claim.",
    duration: "120 دقيقة",
    source: "https://spark.apache.org/docs/latest/sql-performance-tuning.html",
    prerequisitesAr: [
      "مشروع ختامي مبني ومختبر من الدرس السابق.",
      "واجهة Spark وتشخيص أداء وبوابات جودة.",
    ],
    prerequisitesEn: [
      "Built and tested capstone from previous lesson.",
      "Spark UI, performance diagnosis, quality gates.",
    ],
    objectivesAr: [
      "قياس خط أساس مشروع: زمن وخطة وخلط ومهام وانسكاب وملفات وكلفة.",
      "تجارب ضبط تغيير واحد: تقسيم وربط وذاكرة وcache وAQE بقياس.",
      "كتابة تقرير أداء وجودة ونشر ومخاطر بقرارات وبدائل وأدلة.",
      "تقييم ذاتي بمئة نقطة موزعة بمعايير قابلة فحص وخصومات صريحة.",
      "خطة تحسين تالية مرتبة أثرًا وكلفة ومالكًا وموعد مراجعة.",
    ],
    objectivesEn: [
      "Measure project baseline: time, plan, shuffle, tasks, spill, files, cost.",
      "Single-change tuning experiments: partitioning, joins, memory, cache, AQE measured.",
      "Write performance, quality, deployment, and risk report with decisions, alternatives, evidence.",
      "Self-grade with 100 points across checkable criteria and explicit deductions.",
      "Next improvement plan ordered by impact, cost, owner, and review date.",
    ],
    explanationAr: [
      "ضبط مشروع ختامي يبدأ خط أساس على حجم واقعي ممثل: زمن كلي ومراحل، وخطة explain بأنواع ربط وتبادلات، وأقسام ومهام ووسيط وأقصى، وخلط مقروء ومكتوب، وانسكاب وجمع قمامة، وملفات خروج ومتوسط حجم، وصفوف وجودة وحجر، وكلفة موارد تقريبية. بلا خط أساس، كل «تحسين» قصة. سجل ظروف قياس: حجم بيانات وإعدادات ونسخة كود وتاريخ منطقي.",
      "تجارب ضبط مرتبة بفرضيات: تقليل أعمدة ومرشح قبل خلط، وبث بعد صغير مقاس، وأقسام خلط مشتقة من حجم، وعلاج انحراف مفتاح، وcache إعادة استخدام أو إلغاؤه، وذاكرة وأنوية منفذ، وAQE وتلميحات موثقة. تغيير واحد وتشغيل نفس بيانات ومقارنة زمن وخلط وانسكاب وجودة ثابتة؛ تحسين يسرع بنشر أرقام مختلفة فشل لا نجاح. احتفظ بتجارب فاشلة في تقرير؛ معرفة ما لا ينفع قيمة فريق.",
      "تقرير ختامي يجمع تصميمًا وبناء واختبارًا وجودة وأداء ونشرًا ومخاطر وخطة تالية، وتقييم مئة نقطة: صحة منطق واختبارات 20، وجودة وعقود وحجر 15، وتقسيم وربط وخلط 15، وأداء مقاس وضبط 15، وصيغة وملفات وطبقات 10، ونشر وأمن وعدم تكرار ومراقبة 15، وتوثيق قرارات وتقرير 10. درجة بلا دليل لكل بند تخفيض ذاتي واجب؛ هدف التقييم كشف ثغرة لا تجميل شهادة.",
    ],
    explanationEn: [
      "Capstone tuning starts with a baseline at representative realistic volume: total and stage time, explain plan with join types and exchanges, partitions/tasks and median/maximum, shuffle read/write, spill and GC, output files and average size, rows/quality/quarantine, approximate resource cost. Without a baseline, every 'improvement' is a story. Record measurement conditions: data volume, settings, code version, logical date.",
      "Tuning experiments ordered by hypotheses: trim columns and filter before shuffle, broadcast measured-small dimension, shuffle partitions derived from volume, treat key skew, cache reuse or remove it, executor memory/cores, AQE and documented hints. One change, same-data run, compare time, shuffle, spill, and constant quality; a speedup publishing different numbers is failure, not success. Keep failed experiments in the report; knowing what does not work is team value.",
      "Final report gathers design, build, testing, quality, performance, deployment, risks, and next plan, with 100-point grading: logic correctness and tests 20, quality/contracts/quarantine 15, partitioning/joins/shuffle 15, measured performance and tuning 15, format/files/layers 10, deployment/security/idempotency/monitoring 15, decision documentation and report 10. A grade without evidence per item mandates self-deduction; grading's purpose is exposing gaps, not decorating a certificate.",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر: جدول تجارب ضبط يقود قرارك",
          en: "From zero: a tuning-experiment table driving your decision",
        },
        paragraphs: {
          ar: [
            "مثال حسابي سهل: خط أساس 60 دقيقة وخلط 120 غيغابايت. تجربة بث منتجات: 42 دقيقة وخلط 70. تجربة أقسام خلط مضاعفة بعدها: 40 دقيقة وانسكاب أقل لكن مهام أصغر. قرار إبقاء بث قطعًا، وأقسام بمراجعة نمو. كل تجربة تغيير واحد ونفس بيانات وجودة ثابتة؛ أرقام توضيحية تستبدل بقياس مشروعك الفعلي.",
            "احسب نسب تحسين بصدق: من 60 إلى 42 تحسين زمن 30% لا «أسرع بلا حد». تقرير بلا نسب وخط أساس وظروف قياس انطباع متنكر.",
          ],
          en: [
            "Easy calculated example: baseline 60 minutes, shuffle 120 GB. Broadcast-products experiment: 42 minutes, shuffle 70. Then doubled shuffle partitions: 40 minutes, less spill but smaller tasks. Decision: keep broadcast certainly, partitions with growth review. Each experiment one change, same data, constant quality; illustrative numbers replaced by your project's real measurement.",
            "Compute improvement ratios honestly: 60 to 42 is 30% time improvement, not 'infinitely faster'. A report without ratios, baseline, and measurement conditions is disguised impression.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# حساب تحسين تجارب ضبط بأرقام توضيحية (Python خالصة)\nbaseline_min, broadcast_min, parts_min = 60, 42, 40\nprint(f"broadcast improvement={(baseline_min-broadcast_min)/baseline_min:.0%}")\nprint(f"total improvement={(baseline_min-parts_min)/baseline_min:.0%}")\nprint("quality must stay identical; faster wrong numbers = failure")',
          explanation: {
            ar: "سطرًا سطرًا: (1) أزمنة خط أساس وتجربتين توضيحية. (2) تحسين بث 30%. (3) تحسين كلي 33%. (4) قاعدة قبول: جودة وأرقام ثابتة وإلا فشل مهما تسارع.",
            en: "Line by line: (1) illustrative baseline and two experiment times. (2) broadcast improvement 30%. (3) total improvement 33%. (4) acceptance rule: constant quality/numbers or failure however fast.",
          },
          expectedOutput:
            "broadcast improvement=30%\ntotal improvement=33%\nquality must stay identical; faster wrong numbers = failure",
        },
      },
      {
        title: {
          ar: "معيار مئة نقطة: درجة بدليل لكل بند",
          en: "100-point rubric: a grade with evidence per item",
        },
        paragraphs: {
          ar: [
            "قيّم بصرامة: منطق واختبارات 20 (عينة متوقعة وحدود وانحدار)، وجودة وعقود وحجر وبوابة 15، وتقسيم وربط وخلط وانحراف 15، وأداء خط أساس وتجارب وقياس 15، وصيغة وطبقات وملفات 10، ونشر وأمن وعدم تكرار ومراقبة 15، وتوثيق وتقرير وخطة تالية 10. بند بلا دليل قابل فتح وفحص يأخذ نصف درجته كحد أقصى في تقييم ذاتي أمين.",
            "درجة 85 بدليل وثغرات معلنة وخطة علاج أقوى مهنيًا من 100 ادعائية؛ إنتاج سيختبر ادعاءك بلا مجاملة.",
          ],
          en: [
            "Grade strictly: logic and tests 20 (expected sample, boundaries, regression), quality/contracts/quarantine/gate 15, partitioning/joins/shuffle/skew 15, performance baseline/experiments/measurement 15, format/layers/files 10, deployment/security/idempotency/monitoring 15, documentation/report/next plan 10. An item without openable, checkable evidence takes at most half its points in honest self-grading.",
            "An evidenced 85 with declared gaps and treatment plan is professionally stronger than a claimed 100; production will test your claim without courtesy.",
          ],
        },
        table: {
          title: {
            ar: "معيار تقييم المشروع الختامي (100 نقطة)",
            en: "Capstone grading rubric (100 points)",
          },
          headers: {
            ar: ["البند", "النقاط", "دليل قبول"],
            en: ["Item", "Points", "Acceptance evidence"],
          },
          rows: [
            {
              cellsAr: [
                "صحة منطق واختبارات وحدود وانحدار",
                "20",
                "عينة متوقعة واختبارات خضراء قابلة تشغيل",
              ],
              cellsEn: [
                "Logic correctness, tests, boundaries, regression",
                "20",
                "Expected sample and runnable green tests",
              ],
            },
            {
              cellsAr: [
                "جودة وعقود وحجر وبوابة نشر",
                "15",
                "قواعد وعدّ فشل وبوابة وتنبيه مالك",
              ],
              cellsEn: [
                "Quality, contracts, quarantine, publishing gate",
                "15",
                "Rules, failure counts, gate, owner alert",
              ],
            },
            {
              cellsAr: [
                "تقسيم وربط وخلط ومعالجة انحراف",
                "15",
                "خطة explain وأحجام طرفين وتوزيع مفاتيح",
              ],
              cellsEn: [
                "Partitioning, joins, shuffle, skew handling",
                "15",
                "explain plan, both-side sizes, key distribution",
              ],
            },
            {
              cellsAr: [
                "أداء خط أساس وتجارب ضبط مقاسة",
                "15",
                "قبل/بعد نفس بيانات زمن وخلط وانسكاب",
              ],
              cellsEn: [
                "Performance baseline and measured tuning experiments",
                "15",
                "Before/after same data: time, shuffle, spill",
              ],
            },
            {
              cellsAr: [
                "صيغة وطبقات وملفات وتقسيم مجلدات",
                "10",
                "عدد ملفات ومتوسط حجم وقص أقسام مثبت",
              ],
              cellsEn: [
                "Format, layers, files, directory partitioning",
                "10",
                "File count, average size, proven partition pruning",
              ],
            },
            {
              cellsAr: [
                "نشر وأمن وعدم تكرار ومراقبة",
                "15",
                "وسائط وأسرار خارجية وإعادة تاريخ وسجل تشغيل",
              ],
              cellsEn: [
                "Deployment, security, idempotency, monitoring",
                "15",
                "Arguments, external secrets, date rerun, run log",
              ],
            },
            {
              cellsAr: [
                "توثيق قرارات وتقرير وخطة تالية",
                "10",
                "بدائل مرفوضة ومخاطر ومالك وموعد مراجعة",
              ],
              cellsEn: [
                "Decision documentation, report, next plan",
                "10",
                "Rejected alternatives, risks, owner, review date",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "تقرير ختامي وخطة نمو تالية",
          en: "Final report and next growth plan",
        },
        paragraphs: {
          ar: [
            "تقريرك أقسام: ملخص تنفيذي بنتيجة ومهلة وجودة، وتصميم وطبقات وعقود، وبناء واختبارات، وجودة وحجر وبوابات، وأداء خط أساس وتجارب وقرارات، ونشر وأمن ومراقبة، وتقييم مئة نقطة بدليل وثغرات، وخطة تالية مرتبة أثرًا وكلفة ومالكًا وموعدًا. أرفق روابط كود وخطط وسجلات تشغيل وملفات؛ تقرير بلا أدلة قابلة فتح رأي.",
            "خطة نمو تسأل: أين يخنق عشرة أضعاف بيانات؟ مفتاح منحرف؟ ملفات صغيرة؟ حالة تدفق؟ كلفة عنقود؟ رتب علاجات قبل أن تصبح حوادث، وراجع تلميحات وإعدادات بنمو فعلي دوريًا. بهذا تختم الكورس مهندس بيانات Spark يقرر بقياس لا بانطباع.",
          ],
          en: [
            "Your report sections: executive summary with result, deadline, quality; design, layers, contracts; build and tests; quality, quarantine, gates; performance baseline, experiments, decisions; deployment, security, monitoring; 100-point grading with evidence and gaps; next plan ordered by impact, cost, owner, date. Attach code, plan, run-log, and file links; a report without openable evidence is opinion.",
            "Growth plan asks: where does tenfold data choke? Skewed key? Small files? Stream state? Cluster cost? Order treatments before they become incidents, and review hints/settings with actual growth periodically. Thus you finish the course a Spark data engineer deciding by measurement, not impression.",
          ],
        },
        code: {
          language: "python",
          snippet:
            '# تحقق مجموع معيار التقييم (Python خالصة)\nrubric = {"logic_tests":20,"quality":15,"partition_join_shuffle":15,\n  "performance":15,"format_files":10,"deployment_security":15,"docs_report":10}\nprint("total points:", sum(rubric.values()))\nassert sum(rubric.values()) == 100',
          explanation: {
            ar: "سطرًا سطرًا: (1-2) بنود معيار بنقاطها. (3) مجموع 100. (4) تأكيد آلي يمنع معيارًا ناقصًا أو زائدًا في تقييمك.",
            en: "Line by line: (1-2) rubric items with points. (3) total 100. (4) automated assertion preventing deficient or excess rubric in your grading.",
          },
          expectedOutput: "total points: 100",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: درجة أمينة بثغرات معلنة",
            en: "Tip: an honest grade with declared gaps",
          },
          body: {
            ar: "قيّم بدليل واخصم بلا دليل؛ ثغرة معلنة بخطة علاج إتقان، ودرجة كاملة ادعائية مخاطرة إنتاج.",
            en: "Grade with evidence and deduct without it; a declared gap with treatment plan is mastery, a claimed perfect grade is production risk.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: ضبط بلا خط أساس أو تغييرات متعددة",
          en: "Mistake: tuning without baseline or with multiple changes",
        },
        body: {
          ar: "لا سبب ولا نسبة تحسين موثوقة؛ تجربة تغيير واحد بنفس بيانات وجودة ثابتة.",
          en: "No cause and no trustworthy improvement ratio; one-change experiment, same data, constant quality.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تسريع ينشر أرقامًا مختلفة وقبوله نجاحًا",
          en: "Mistake: speedup publishing different numbers accepted as success",
        },
        body: {
          ar: "صحة قبل سرعة؛ قارن مجاميع وجودة وصفوفًا في كل تجربة ضبط.",
          en: "Correctness before speed; compare sums, quality, and rows in every tuning experiment.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تقييم مئة بلا دليل قابل فحص",
          en: "Mistake: grading 100 without checkable evidence",
        },
        body: {
          ar: "ادعاء ينهار إنتاجيًا؛ درجة بدليل وثغرات وخطة علاج أقوى مهنيًا.",
          en: "A claim collapsing in production; evidenced grade with gaps and treatment plan is professionally stronger.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين مشروع: جدول تجارب ضبط",
          en: "Project exercise: tuning experiment table",
        },
        prompt: {
          ar: "نفّذ ثلاث تجارب تغيير واحد على مشروعك (مرشح/أعمدة، ربط، أقسام أو ذاكرة) وسجل خط أساس وكل تجربة زمنًا وخلطًا وانسكابًا وجودة وقرار إبقاء/تراجع.",
          en: "Run three single-change experiments on your project (filter/columns, join, partitions or memory); record baseline and each experiment's time, shuffle, spill, quality, keep/revert decision.",
        },
        requirements: {
          ar: [
            "ثلاث تجارب تغيير واحد بنفس بيانات.",
            "جودة ثابتة مثبتة في كل تجربة.",
          ],
          en: [
            "Three single-change experiments on same data.",
            "Constant quality proven in each experiment.",
          ],
        },
        hint: {
          ar: "فرضية قبل كل تجربة وقرار بعد قياس لا قبله.",
          en: "Hypothesis before each experiment, decision after measurement, not before.",
        },
        solution: {
          language: "bash",
          code: "cat > tuning.csv <<'EOF'\nexperiment,change,time_min,shuffle_gb,spill,quality,decision\nbaseline,none,,,,,record\n1,filter+columns,,,,,keep/revert by measure\n2,join strategy,,,,,keep/revert by measure\n3,partitions/memory,,,,,keep/revert by measure\nEOF\ncat tuning.csv",
          explanation: {
            ar: "جدول يملأ بقياس مشروعك الفعلي لا أرقام توضيحية من درس.",
            en: "Table filled by your project's real measurement, not lesson illustrative numbers.",
          },
        },
      },
      {
        title: {
          ar: "تمرين مشروع: تقييم ذاتي وتقرير",
          en: "Project exercise: self-grading and report",
        },
        prompt: {
          ar: "قيّم مشروعك بمعيار مئة نقطة بندًا بندًا بدليل رابط أو ملف أو سجل لكل درجة، واكتب تقريرًا ختاميًا وخطة نمو مرتبة أثرًا وكلفة ومالكًا وموعد مراجعة.",
          en: "Grade your project by the 100-point rubric item by item with link/file/log evidence per score; write final report and growth plan ordered by impact, cost, owner, review date.",
        },
        requirements: {
          ar: [
            "درجات مجموعها 100 كحد أقصى وخصم بلا دليل.",
            "خطة تالية بمالك وموعد لا أمنيات عامة.",
          ],
          en: [
            "Scores totaling at most 100, deduction without evidence.",
            "Next plan with owner and date, not general wishes.",
          ],
        },
        hint: {
          ar: "كل نقطة تحتاج دليلًا يفتحه مقيّم غيرك ويفحصه.",
          en: "Every point needs evidence another grader can open and check.",
        },
        solution: {
          language: "bash",
          code: "cat > rubric-score.txt <<'EOF'\nlogic_tests /20 evidence:\nquality /15 evidence:\npartition_join_shuffle /15 evidence:\nperformance /15 evidence:\nformat_files /10 evidence:\ndeployment_security /15 evidence:\ndocs_report /10 evidence:\ntotal /100 gaps and next plan with owner/date:\nEOF\ncat rubric-score.txt",
          explanation: {
            ar: "تقييم أمين بدليل يحول مشروعًا ختاميًا إلى خطة إتقان تالية.",
            en: "Honest evidenced grading turns a capstone into a next mastery plan.",
          },
        },
      },
    ],
    takeawaysAr: [
      "ضبط مشروع بخط أساس واقعي وتجارب تغيير واحد وجودة ثابتة.",
      "تحسين مقاس بنسب وظروف وخلط وانسكاب لا انطباع سرعة.",
      "معيار مئة نقطة: منطق وجودة وتقسيم وأداء وصيغة ونشر وتوثيق.",
      "درجة بلا دليل تخفيض واجب؛ ثغرة معلنة بخطة علاج إتقان.",
      "خطة نمو بعشرة أضعاف بيانات مرتبة أثرًا وكلفة ومالكًا وموعدًا.",
    ],
    takeawaysEn: [
      "Project tuning with realistic baseline, single-change experiments, constant quality.",
      "Improvement measured by ratios, conditions, shuffle, spill — not speed impression.",
      "100-point rubric: logic, quality, partitioning, performance, format, deployment, documentation.",
      "Grade without evidence mandates deduction; declared gap with treatment plan is mastery.",
      "Tenfold-growth plan ordered by impact, cost, owner, and date.",
    ],
    glossary: [
      {
        term: "خط الأساس (Baseline)",
        definition: {
          ar: "قياس قبل ضبط بنفس بيانات وظروف لمقارنة عادلة.",
          en: "Pre-tuning measurement on same data and conditions for fair comparison.",
        },
      },
      {
        term: "تجربة ضبط (Tuning Experiment)",
        definition: {
          ar: "فرضية وتغيير واحد وقياس وقرار إبقاء أو تراجع.",
          en: "Hypothesis, one change, measurement, keep-or-revert decision.",
        },
      },
      {
        term: "معيار التقييم (Rubric)",
        definition: {
          ar: "بنود ونقاط وأدلة قبول لدرجة قابلة فحص.",
          en: "Items, points, and acceptance evidence for a checkable grade.",
        },
      },
      {
        term: "خطة نمو (Growth Plan)",
        definition: {
          ar: "علاجات مرتبة أثرًا وكلفة قبل أن تصبح حوادث.",
          en: "Treatments ordered by impact and cost before becoming incidents.",
        },
      },
      {
        term: "تقرير أداء (Performance Report)",
        definition: {
          ar: "خط أساس وتجارب وقرارات ومخاطر بأدلة قابلة فتح.",
          en: "Baseline, experiments, decisions, and risks with openable evidence.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# معيار مئة نقطة (Python خالصة)\nrubric=[20,15,15,15,10,15,10]\nprint(sum(rubric))  # 100",
    quiz: [
      {
        questionAr: "تجربة ضبط سرّعت وظيفة لكن مجاميع إيراد تغيرت. الحكم؟",
        questionEn:
          "A tuning experiment sped the job but revenue sums changed. Judgment?",
        optionsAr: [
          "فشل؛ صحة وجودة ثابتة شرط قبول أي تحسين",
          "نجاح لأن السرعة هدف",
          "نجاح جزئي ينشر فورًا",
          "تجاهل مجاميع في ضبط أداء",
        ],
        optionsEn: [
          "Failure; constant correctness and quality condition any improvement",
          "Success because speed is the goal",
          "Partial success to publish immediately",
          "Ignore sums in performance tuning",
        ],
        answer: 0,
        explanationAr: "أسرع بأرقام خاطئة أخطر من أبطأ بأرقام صحيحة.",
        explanationEn:
          "Faster with wrong numbers is more dangerous than slower with correct ones.",
      },
      {
        questionAr: "مجموع بنود معيار المشروع الصحيح؟",
        questionEn: "Correct total of capstone rubric items?",
        optionsAr: [
          "90 نقطة",
          "100 نقطة: 20+15+15+15+10+15+10",
          "120 نقطة",
          "بلا مجموع محدد",
        ],
        optionsEn: [
          "90 points",
          "100 points: 20+15+15+15+10+15+10",
          "120 points",
          "No defined total",
        ],
        answer: 1,
        explanationAr: "بنود سبعة موزعة بمئة نقطة قابلة فحص بدليل.",
        explanationEn:
          "Seven items distributed over 100 checkable evidenced points.",
      },
      {
        questionAr: "بند تقييم بلا دليل قابل فتح وفحص في تقييم ذاتي أمين؟",
        questionEn:
          "Rubric item without openable checkable evidence in honest self-grading?",
        optionsAr: [
          "درجة كاملة ثقة بالنفس",
          "حذف البند من مجموع",
          "نصف درجته كحد أقصى وثغرة معلنة بخطة علاج",
          "مضاعفة نقاط بند آخر تعويضًا",
        ],
        optionsEn: [
          "Full points by self-confidence",
          "Delete item from total",
          "At most half its points, declared gap with treatment plan",
          "Double another item as compensation",
        ],
        answer: 2,
        explanationAr: "دليل شرط درجة؛ غيابه ثغرة تعالج لا تجمّل.",
        explanationEn:
          "Evidence conditions the grade; its absence is a gap to treat, not decorate.",
      },
      {
        questionAr: "خطة نمو مشروع ناضجة تسأل أولًا؟",
        questionEn: "A mature project growth plan asks first?",
        optionsAr: [
          "أي أداة جديدة نجربها موضة؟",
          "متى نحذف اختبارات لتسريع بناء؟، لأن الإعداد الافتراضي وحده يكفي دائمًا بلا ضبط أو مراقبة",
          "كيف نخفي ثغرات تقييم؟",
          "أين يخنق عشرة أضعاف بيانات وكيف نعالج بترتيب أثر وكلفة؟",
        ],
        optionsEn: [
          "Which new tool do we try by fashion?",
          "When delete tests to speed building?, because the default setting alone always suffices without tuning or monitoring",
          "How hide grading gaps?",
          "Where does tenfold data choke and how treat by impact/cost order?",
        ],
        answer: 3,
        explanationAr: "نمو متوقع يعالج قبل حوادث بمالك وموعد مراجعة.",
        explanationEn:
          "Expected growth treated before incidents, with owner and review date.",
      },
    ],
  },
];
