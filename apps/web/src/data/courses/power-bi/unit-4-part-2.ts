import type { CourseLesson } from "@/data/course-types";

export const powerBiUnit4Part2Lessons: CourseLesson[] = [
  {
    slug: "model-performance-optimization",
    titleAr:
      "تحسين أداء النموذج (Model Performance Optimization): حجم وسرعة وذاكرة",
    titleEn: "Model performance optimization: size, speed, and memory",
    summaryAr:
      "محرك VertiPaq العمودي وضغط أعمدة، وتقليل أعمدة وصفوف وحبة مناسبة، وأنواع بيانات ومفاتيح، وعلاقات نظيفة، وأدوات VertiPaq Analyzer وDAX Studio بمدخل، وقياس قبل/بعد لا تخمين.",
    summaryEn:
      "The VertiPaq columnar engine and column compression, reducing columns/rows with suitable grain, data types and keys, clean relationships, VertiPaq Analyzer and DAX Studio intro, and before/after measurement not guessing.",
    duration: "85 دقيقة",
    source:
      "https://learn.microsoft.com/en-us/power-bi/guidance/power-bi-optimization",
    objectivesAr: [
      "شرح ضغط VertiPaq العمودي وأثر تكرار قيم.",
      "تقليل أعمدة وصفوف وحبة بلا فقد سؤال عمل.",
      "اختيار أنواع ومفاتيح رقمية صغيرة الحجم.",
      "قياس حجم نموذج وزمن استعلام قبل وبعد تغيير.",
      "استخدام أدوات تحليل نموذج بمدخل مسؤول.",
    ],
    objectivesEn: [
      "Explain VertiPaq columnar compression and value-repetition effect.",
      "Reduce columns, rows, and grain without losing business questions.",
      "Choose small data types and numeric keys.",
      "Measure model size and query time before/after a change.",
      "Use model-analysis tools with a responsible intro.",
    ],
    explanationAr: [
      "VertiPaq يخزن كل عمود منفصلًا مضغوطًا بقاموس قيم مميزة؛ عمود Region بقيمتين يتكرران ملايين مرات يضغط بشدة، وعمود نص حر فريد لكل صف (تعليق/معرف عشوائي) ينتفخ. أداء نموذج يبدأ من تقليل أعمدة عالية التميز (High Cardinality) لا يحتاجها تحليل.",
      "روافع حجم مرتبة أثرًا: احذف أعمدة لا تستعمل، قلّص صفوف بتاريخ/حبة تجميع إن سمح سؤال، افصل تاريخ ووقت، مفاتيح رقمية بدل نصية، أنواع أصغر (عدد صحيح بدل عشري حيث يكفي)، أبعاد مسطحة نجمة، وعلاقات Single. عمود محسوب رقمي ضخم قد يستبدل بمقياس أو Power Query أخف ضغطًا.",
      "قياس لا تخمين: حجم ‎.pbix‎/نموذج، زمن تحديث، زمن رسم بطيء بـPerformance Analyzer في Desktop، وتحليل أعمدة بـVertiPaq Analyzer/DAX Studio خارجيًا بمدخل. غيّر عاملًا واحدًا وقارن قبل/بعد بأرقام قبول ثابتة 300/210/90 حتى لا تحسّن سرعة وتكسر صحة.",
    ],
    explanationEn: [
      "VertiPaq stores each column separately compressed with a distinct-value dictionary; a Region column with two values repeated millions of times compresses heavily, while a unique free-text column per row (comment/random ID) bloats. Model performance starts by reducing high-cardinality columns analysis does not need.",
      "Size levers by impact: remove unused columns, reduce rows by date/aggregation grain if the question allows, split date and time, numeric keys instead of text, smaller types (whole number instead of decimal where enough), flat star dimensions, Single relationships. A huge numeric calculated column may be replaced by a measure or better-compressing Power Query column.",
      "Measure, do not guess: .pbix/model size, refresh time, slow visual time via Performance Analyzer in Desktop, and column analysis with VertiPaq Analyzer/DAX Studio externally as intro. Change one factor and compare before/after with fixed acceptance numbers 300/210/90 so you do not improve speed and break correctness.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — عمودان وضغطهما",
          en: "Start here: easy example first—two columns and their compression",
        },
        paragraphs: {
          ar: [
            "Region قيمتان (North/South) على 6 صفوف ومليون صف يبقى قاموسه صغيرًا؛ OrderComment نص فريد لكل صف قاموسه بعدد صفوفه. حذف تعليق لا يستعمل من نموذج تحليلي (يبقى بمصدر للتدقيق) يصغّر ويسرّع بلا فقد سؤال مبيعات. مثالنا صغير تعليميًا لكن مبدأ التميز يتسع للإنتاج.",
            "افحص كل عمود: هل يفلتر أو يقسم أو يقيس أو يربط؟ لا لأربعتها يعني احذفه من نموذج أو عطّل تحميله.",
          ],
          en: [
            "Region has two values over 6 rows and over a million rows its dictionary stays small; OrderComment unique text per row has a dictionary as large as its rows. Removing an unused comment from an analytical model (kept in source for audit) shrinks and speeds without losing a sales question. Our example is educationally small but the cardinality principle scales to production.",
            "Inspect every column: does it filter, slice, measure, or relate? No to all four means remove it from the model or disable its load.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Region: 2 distinct values -> tiny dictionary, strong compression\nOrderComment: unique per row -> huge dictionary, weak compression\nRule: unused high-cardinality column out of analytical model",
          explanation: {
            ar: "تميز قيم يحكم ضغط عمود VertiPaq.",
            en: "Value cardinality governs VertiPaq column compression.",
          },
          expectedOutput: "Low cardinality compresses",
        },
      },
      {
        title: {
          ar: "حبة وصفوف وأنواع ومفاتيح",
          en: "Grain, rows, types, and keys",
        },
        paragraphs: {
          ar: [
            "حبة بند طلب لازمة لتحليل منتج/عميل؛ تجميع يومي-منتج يصغّر لكنه يفقد عميلًا. لا تجمّع قبل معرفة أسئلة. تاريخ بلا وقت ووقت منفصل يقللان تميزًا، ومفتاح رقمي CustomerKey أخف من بريد نصي مفتاحًا، وسعر عشري بمنزلتين لا عشريات زائدة.",
            "تحديث تزايدي (Incremental Refresh) لنماذج Import ضخمة يحدّث أقسامًا حديثة فقط بسياسة أرشفة/تحديث موثقة وترخيص مناسب؛ تعقيد يقاس بحجم وفائدة لا موضة.",
          ],
          en: [
            "Order-line grain is needed for product/customer analysis; daily-product aggregation shrinks but loses customer. Do not aggregate before knowing questions. Date without time and separate time reduce cardinality, numeric CustomerKey is lighter than email text as key, and price decimal with two places not excess decimals.",
            "Incremental refresh for huge Import models refreshes only recent partitions with documented archive/refresh policy and suitable licensing; complexity justified by size and benefit, not fashion.",
          ],
        },
        table: {
          title: {
            ar: "قرار: رافعة أداء نموذج",
            en: "Decision: model performance lever",
          },
          headers: {
            ar: ["المشكلة", "الرافعة", "فحص"],
            en: ["Problem", "Lever", "Check"],
          },
          rows: [
            {
              cellsAr: [
                "أعمدة نص فريدة ضخمة",
                "حذف/تعطيل تحميل غير مستعمل",
                "حجم قبل/بعد",
              ],
              cellsEn: [
                "Huge unique text columns",
                "Remove/disable unused load",
                "Size before/after",
              ],
            },
            {
              cellsAr: [
                "صفوف تاريخية لا تسأل",
                "حبة/نطاق تاريخ أو تزايدي",
                "أسئلة محفوظة؟",
              ],
              cellsEn: [
                "Unasked historical rows",
                "Grain/date range or incremental",
                "Questions preserved?",
              ],
            },
            {
              cellsAr: [
                "مفاتيح نصية طويلة",
                "مفاتيح رقمية بديلة",
                "علاقات وأرقام قبول",
              ],
              cellsEn: [
                "Long text keys",
                "Numeric surrogate keys",
                "Relationships and acceptance numbers",
              ],
            },
            {
              cellsAr: ["علاقات Both كثيرة", "نجمة Single", "فلترة متوقعة"],
              cellsEn: [
                "Many Both relationships",
                "Single star",
                "Predictable filtering",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "قياس أداء منهجي",
          en: "Systematic performance measurement",
        },
        paragraphs: {
          ar: [
            "Performance Analyzer (View في Desktop) يسجل زمن كل رسم واستعلام DAX وعرض؛ رسم بطيء قد يكون مقياسًا معقدًا أو عناصر كثيرة أو نموذجًا منتفخًا. انسخ استعلامًا بطيئًا لتحليل أعمق بأدوات خارجية عند الحاجة وبإذن بيئة عمل.",
            "هدف أداء معلن: صفحة تنفيذية تفتح وتتفاعل بثوانٍ قليلة على جهاز مستهلك وشبكته، لا على جهاز مطور قوي فقط. اختبر ببيانات حجم إنتاج أو قريبة.",
          ],
          en: [
            "Performance Analyzer (View in Desktop) records each visual's DAX query and render time; a slow visual may be a complex measure, too many elements, or a bloated model. Copy a slow query for deeper analysis with external tools when needed and with work-environment permission.",
            "Declared performance target: executive page opens and interacts within a few seconds on a consumer's device and network, not only a powerful developer machine. Test with production-scale or near data.",
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تنبيه: تحسين يكسر أرقامًا ليس تحسينًا",
            en: "Warning: optimization breaking numbers is not optimization",
          },
          body: {
            ar: "كل تغيير أداء يعيد فحص قبول 300/210/90 وRLS قبل إعلان نجاح؛ سرعة خاطئة أسوأ من بطء صحيح.",
            en: "Every performance change rechecks acceptance 300/210/90 and RLS before declaring success; fast wrong is worse than slow correct.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: تحميل كل أعمدة مصدر احتياطًا",
          en: "Mistake: loading all source columns just in case",
        },
        body: {
          ar: "حجم وبطء وبيانات حساسة؛ ما يحتاجه سؤال فقط.",
          en: "Size, slowness, sensitive data; only what questions need.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تجميع حبة قبل معرفة أسئلة",
          en: "Mistake: aggregating grain before knowing questions",
        },
        body: {
          ar: "تفاصيل تضيع لا تعود؛ أسئلة أولًا ثم حبة.",
          en: "Detail lost cannot return; questions first, then grain.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تحسين بلا قياس قبل/بعد",
          en: "Mistake: optimizing without before/after measurement",
        },
        body: {
          ar: "تخمين قد يبطئ؛ عامل واحد وقياس وأرقام قبول.",
          en: "Guessing may slow; one factor, measurement, acceptance numbers.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: أعمدة حذف",
          en: "Exercise: columns to remove",
        },
        prompt: {
          ar: "أعمدة: Region وOrderComment فريد وCustomerKey وInternalNote. ما يبقى بنموذج مبيعات ولماذا؟",
          en: "Columns: Region, unique OrderComment, CustomerKey, InternalNote. What stays in sales model and why?",
        },
        requirements: {
          ar: ["فلتر/ربط مقابل نص حر."],
          en: ["Filter/relate versus free text."],
        },
        hint: {
          ar: "Region وCustomerKey يبقيان.",
          en: "Region and CustomerKey stay.",
        },
        solution: {
          language: "text",
          code: "Keep: Region (filter, 2 values), CustomerKey (relationship)\nRemove/disable: OrderComment, InternalNote (unique text, unused; keep in source)",
          explanation: {
            ar: "تميز عالٍ غير مستعمل خارج نموذج تحليلي.",
            en: "Unused high cardinality out of analytical model.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: قياس قبل/بعد",
          en: "Exercise: before/after measurement",
        },
        prompt: {
          ar: "حذفت عمود تعليق فصار نموذج 80MB بدل 120MB وزمن رسم 1.2 بدل 2.0 ثانية وأرقام قبول ثابتة. احسب تحسن حجم وزمن.",
          en: "Removed comment column: model 80MB from 120MB, visual 1.2s from 2.0s, acceptance fixed. Compute size/time improvement.",
        },
        requirements: {
          ar: ["نسب انخفاض."],
          en: ["Reduction percents."],
        },
        hint: {
          ar: "40/120 و0.8/2.",
          en: "40/120 and 0.8/2.",
        },
        solution: {
          language: "text",
          code: "Size reduction = 40/120 = 33.33%\nVisual time reduction = 0.8/2.0 = 40.00%\nAcceptance numbers unchanged: publishable improvement",
          explanation: {
            ar: "تحسن مقاس بلا كسر صحة.",
            en: "Measured improvement without breaking correctness.",
          },
        },
      },
    ],
    takeawaysAr: [
      "VertiPaq يضغط قليل التميز ويعاني فريدًا لكل صف.",
      "احذف غير مستعمل وقلّص حبة بأسئلة معروفة.",
      "مفاتيح رقمية وأنواع صغيرة ونجمة Single.",
      "قياس قبل/بعد بعامل واحد وأرقام قبول.",
      "هدف أداء على جهاز مستهلك لا مطور فقط.",
    ],
    takeawaysEn: [
      "VertiPaq compresses low cardinality and suffers unique-per-row.",
      "Remove unused; shrink grain with known questions.",
      "Numeric keys, small types, Single star.",
      "Before/after measurement, one factor, acceptance numbers.",
      "Performance target on consumer device, not only developer.",
    ],
    glossary: [
      {
        term: "VertiPaq",
        definition: {
          ar: "محرك تخزين عمودي مضغوط بنموذج.",
          en: "Compressed columnar storage engine in model.",
        },
      },
      {
        term: "Cardinality",
        definition: {
          ar: "عدد قيم مميزة في عمود.",
          en: "Number of distinct values in a column.",
        },
      },
      {
        term: "Performance Analyzer",
        definition: {
          ar: "أداة Desktop لزمن رسوم واستعلامات.",
          en: "Desktop tool for visual/query timing.",
        },
      },
      {
        term: "Incremental refresh",
        definition: {
          ar: "تحديث أقسام حديثة فقط بنموذج كبير.",
          en: "Refreshing only recent partitions in a large model.",
        },
      },
      {
        term: "Surrogate key",
        definition: {
          ar: "مفتاح رقمي بديل ثابت للربط.",
          en: "Stable numeric substitute key for relating.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "-- Sanad Academy — Power BI demo: model performance\n-- Low-cardinality Region compresses; unique comment bloats\n-- Measure before/after; acceptance 300/210/90 unchanged",
    quiz: [
      {
        questionAr: "عمود ينتفخ VertiPaq غالبًا؟",
        questionEn: "Column usually bloating VertiPaq?",
        optionsAr: [
          "Region بقيمتين",
          "نص فريد لكل صف غير مستعمل",
          "مفتاح رقمي",
          "شهر برقم",
        ],
        optionsEn: [
          "Region with two values",
          "Unused unique text per row",
          "Numeric key",
          "Month number",
        ],
        answer: 1,
        explanationAr: "تميز عالٍ قاموس ضخم.",
        explanationEn: "High cardinality means huge dictionary.",
      },
      {
        questionAr: "تجميع حبة يومي يفقد عميلًا وسؤال عميل مهم. الحكم؟",
        questionEn:
          "Daily grain loses customer while customer question matters. Verdict?",
        optionsAr: [
          "جمّع دائمًا",
          "احذف عميلًا",
          "لا تجمّع؛ أسئلة تحكم حبة",
          "Both يحلها",
        ],
        optionsEn: [
          "Always aggregate",
          "Delete customer",
          "Do not aggregate; questions govern grain",
          "Both solves it",
        ],
        answer: 2,
        explanationAr: "تفاصيل لازمة لا تضحى لحجم.",
        explanationEn: "Needed detail is not sacrificed for size.",
      },
      {
        questionAr: "تحسين سرعة غيّر إجمالي 300 إلى 290. الحكم؟",
        questionEn: "Speed optimization changed total 300 to 290. Verdict?",
        optionsAr: [
          "مقبول إن أسرع",
          "تقريب مقبول دائمًا",
          "انشر فورًا",
          "مرفوض؛ صحة قبل سرعة",
        ],
        optionsEn: [
          "Accepted if faster",
          "Always acceptable rounding",
          "Publish immediately",
          "Rejected; correctness before speed",
        ],
        answer: 3,
        explanationAr: "أرقام قبول بوابة تحسين.",
        explanationEn: "Acceptance numbers gate optimization.",
      },
      {
        questionAr: "حجم من 120 إلى 80MB انخفاضه؟",
        questionEn: "Size 120 to 80MB reduction?",
        optionsAr: ["33.33%", "40%", "66.67%", "20%"],
        optionsEn: ["33.33%", "40%", "66.67%", "20%"],
        answer: 0,
        explanationAr: "40÷120=33.33%.",
        explanationEn: "40/120=33.33%.",
      },
    ],
  },
  {
    slug: "report-dax-performance-governance",
    titleAr:
      "أداء التقارير وDAX والحوكمة (Report and DAX Performance, Governance): نظام يدوم",
    titleEn: "Report and DAX performance and governance: a system that lasts",
    summaryAr:
      "رسوم كثيرة ومقاييس مكرّرة ثقيلة وFILTER على حقائق، وتبسيط DAX بمتغيرات وتجميع بسيط، وحوكمة: مالك نموذج ووصف مقاييس وتصديق وخطوط نشر ومراجعة صلاحيات، قبل مشروع ختامي.",
    summaryEn:
      "Too many visuals, heavy iterator measures, FILTER over facts, simplifying DAX with variables and simple aggregation, and governance: model owner, measure descriptions, certification, deployment pipelines, and permission review—before the capstone.",
    duration: "85 دقيقة",
    source:
      "https://learn.microsoft.com/en-us/power-bi/guidance/report-performance-tips",
    objectivesAr: [
      "تشخيص رسم بطيء بـPerformance Analyzer وسبب محتمل.",
      "تبسيط مقياس ثقيل بتجميع بسيط ومتغيرات وفلتر بولياني.",
      "تقليل عناصر صفحة وتفاعلات مكلفة.",
      "وضع حوكمة مالك ووصف وتصديق ومراجعة صلاحيات.",
      "توثيق مقياس بتعريف ومصدر ومالك وتاريخ تغيير.",
    ],
    objectivesEn: [
      "Diagnose a slow visual with Performance Analyzer and likely cause.",
      "Simplify a heavy measure with simple aggregation, variables, Boolean filters.",
      "Reduce page elements and costly interactions.",
      "Set governance: owner, descriptions, certification, permission review.",
      "Document a measure with definition, source, owner, change date.",
    ],
    explanationAr: [
      "بطء تقرير أسبابه غالبًا: رسوم كثيرة بصفحة (كل رسم استعلام)، مقاييس مكرّرة على حقائق ضخمة، FILTER جدول كامل لشرط بسيط، علاقات Both وكثير-لكثير، نموذج منتفخ. Performance Analyzer يفصل زمن استعلام DAX عن عرض بصري فيوجه إصلاحًا لسبب لا لعرض.",
      "تبسيط DAX: SUM عمود مخزن بدل SUMX تعبير متكرر، فلتر بولياني بدل FILTER حقائق، متغيرات لتجنب إعادة حساب، تجنب مكرّرات متداخلة على أبعاد ضخمة، وحساب مبكر Power Query لثابت صفّي. كل تبسيط يثبت بأرقام قبول قبل/بعد.",
      "حوكمة تدوم: مالك نموذج مسؤول، وصف كل مقياس (تعريف ومصدر ومالك)، Dataset مصدق لمصدر موثوق، خطوط نشر Dev/Test/Prod، مراجعة صلاحيات وRLS دورية، ووسوم حساسية. بلا حوكمة تتكاثر نسخ تقارير متناقضة ويفقد مستهلك ثقة بأي رقم.",
    ],
    explanationEn: [
      "Report slowness causes usually: many visuals per page (each a query), iterator measures over huge facts, full-table FILTER for a simple condition, Both and many-to-many relationships, bloated model. Performance Analyzer separates DAX query time from visual render, directing repair to cause not symptom.",
      "DAX simplification: SUM stored column instead of repeated SUMX expression, Boolean filter instead of fact FILTER, variables to avoid recomputation, avoid nested iterators over huge dimensions, early Power Query calculation for row-fixed values. Every simplification proven with before/after acceptance numbers.",
      "Lasting governance: responsible model owner, every measure described (definition, source, owner), certified dataset for trusted source, Dev/Test/Prod deployment pipelines, periodic permission and RLS review, sensitivity labels. Without governance, contradictory report copies multiply and consumers lose trust in any number.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — تبسيط مقياس بلا تغيير رقم",
          en: "Start here: easy example first—simplifying a measure, number unchanged",
        },
        paragraphs: {
          ar: [
            "مقياس ثقيل: CALCULATE(SUMX(Sales, Qty*Price), FILTER(Sales, Sales[Qty]>=2)) يعطي 190. أبسط إن وجد عمود Revenue وفئة QtyBand أو فلتر بولياني مناسب بحسب نموذج، أو متغيرات توثق قصدًا. عندنا صغير الحجم فالأداء تعليمي؛ المبدأ يقاس على إنتاج بملايين صفوف وبأرقام قبول 190 ثابتة.",
            "لا تبسّط بتغيير معنى: شرط Qty>=2 صفوفه 1 و2 و6 إيرادها 190؛ أي صيغة بديلة يجب أن تعيد 190 وصفوفًا نفسها.",
          ],
          en: [
            "Heavy measure: CALCULATE(SUMX(Sales, Qty*Price), FILTER(Sales, Sales[Qty]>=2)) gives 190. Simpler with a Revenue column and QtyBand category or suitable Boolean filter per model, or variables documenting intent. Our size is educational; the principle is measured on production millions of rows with acceptance 190 fixed.",
            "Do not simplify by changing meaning: Qty>=2 rows are 1, 2, 6 revenue 190; any alternative formula must return 190 and same rows.",
          ],
        },
        code: {
          language: "dax",
          snippet:
            "// Heavy: FILTER over facts + SUMX\nBulk Revenue =\nCALCULATE ( SUMX ( Sales, Sales[Qty] * Sales[UnitPrice] ), FILTER ( Sales, Sales[Qty] >= 2 ) )\n// Result: 190 (rows 1, 2, 6) | Simplify only if 190 preserved",
          explanation: {
            ar: "مقياس ثقيل تعليمي ونتيجة قبول ثابتة.",
            en: "Educational heavy measure with fixed acceptance result.",
          },
          expectedOutput: "190",
        },
      },
      {
        title: {
          ar: "صفحة خفيفة وتفاعلات مقصودة",
          en: "Light page and intentional interactions",
        },
        paragraphs: {
          ar: [
            "قلل رسوم صفحة تنفيذية لعناصر قرار، وانقل تفاصيل لصفحة Drill-through، وعطّل تفاعلات لا معنى لها، وحدّد نقاط رسم بفلتر Top N عند فئات كثيرة بدل رسم ألف عمود. صورة خلفية ضخمة وخطوط غريبة تبطئ وتشتت.",
            "اختبار أداء بجهاز وشبكة مستهلك وحجم بيانات إنتاجي؛ صفحة سريعة عند مطور قد تكون بطيئة عند مدير فرع بشبكة ضعيفة.",
          ],
          en: [
            "Reduce executive page visuals to decision elements, move detail to drill-through page, disable meaningless interactions, limit chart points with Top N filter for many categories instead of a thousand columns. Huge background images and exotic fonts slow and distract.",
            "Test performance on consumer device/network with production data size; a page fast for a developer may be slow for a branch manager on weak network.",
          ],
        },
        table: {
          title: {
            ar: "قرار: إصلاح بطء تقرير",
            en: "Decision: fixing report slowness",
          },
          headers: {
            ar: ["العرَض", "سبب محتمل", "إصلاح"],
            en: ["Symptom", "Likely cause", "Fix"],
          },
          rows: [
            {
              cellsAr: [
                "كل رسوم بطيئة",
                "نموذج منتفخ/علاقات",
                "تقليل أعمدة ونجمة Single",
              ],
              cellsEn: [
                "All visuals slow",
                "Bloated model/relationships",
                "Reduce columns, Single star",
              ],
            },
            {
              cellsAr: ["رسم واحد بطيء", "مقياس مكرّر ثقيل", "تبسيط DAX وقياس"],
              cellsEn: [
                "One visual slow",
                "Heavy iterator measure",
                "Simplify DAX and measure",
              ],
            },
            {
              cellsAr: ["صفحة تفتح ببطء", "عناصر كثيرة", "تقليل ونقل تفاصيل"],
              cellsEn: [
                "Page opens slowly",
                "Too many elements",
                "Reduce, move detail",
              ],
            },
            {
              cellsAr: [
                "أرقام متناقضة بنسخ",
                "لا حوكمة/مصدر موثوق",
                "Dataset مصدق ومالك",
              ],
              cellsEn: [
                "Contradictory numbers in copies",
                "No governance/trusted source",
                "Certified dataset and owner",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "حوكمة مقاييس وصلاحيات ومراجعة",
          en: "Measure and permission governance and review",
        },
        paragraphs: {
          ar: [
            "سجل مقاييس: اسم وتعريف عمل وصيغة ومصدر ومالك وتاريخ تغيير وأرقام قبول. تغيير تعريف هامش يعلن لمستهلكين قبل نشر ويرقّم إصدارًا؛ رقم يتغير بصمت يدمر ثقة أكثر من رقم خاطئ معلن.",
            "مراجعة ربع سنوية: أعضاء Workspace وأدوار RLS وجدول صلاحيات ومصادر اعتماد وDatasets يتيمة بلا مالك. حذف/أرشفة محتوى ميت بمالك وقرار لا تراكم أبدي.",
          ],
          en: [
            "Measure registry: name, business definition, formula, source, owner, change date, acceptance numbers. Changing margin definition is announced to consumers before publishing and versioned; a silently changing number destroys trust more than an announced wrong one.",
            "Quarterly review: workspace members, RLS roles, permissions table, credential sources, orphan datasets without owner. Delete/archive dead content by owner decision, not eternal accumulation.",
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: مصدر موثوق واحد موسوم",
            en: "Tip: one labeled trusted source",
          },
          body: {
            ar: "Dataset مصدق وموصوف يعرف مستهلكه أنه مرجع؛ نسخ تجريبية موسومة تجريبية لا تنافسه بصمت.",
            en: "A certified described dataset tells consumers it is the reference; experimental copies labeled experimental do not silently compete.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: FILTER حقائق لشرط عمود بسيط",
          en: "Mistake: fact FILTER for simple column condition",
        },
        body: {
          ar: "مسح كامل مكلف؛ بولياني/فئة/تجميع بسيط أولًا.",
          en: "Costly full scan; Boolean/category/simple aggregation first.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: صفحة بعشرين رسمًا تنفيذيًا",
          en: "Mistake: executive page with twenty visuals",
        },
        body: {
          ar: "استعلامات كثيرة وقراءة ضائعة؛ قرار أعلى وتفاصيل منفصلة.",
          en: "Many queries and lost reading; decision on top, detail separate.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تغيير تعريف مقياس بصمت",
          en: "Mistake: silently changing measure definition",
        },
        body: {
          ar: "ثقة تنهار؛ إعلان وإصدار وأرقام قبول.",
          en: "Trust collapses; announce, version, acceptance numbers.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: تشخيص بطء",
          en: "Exercise: slowness diagnosis",
        },
        prompt: {
          ar: "رسم واحد 8 ثوانٍ وبقية صفحة سريعة ومقياسه FILTER حقائق متداخل. سبب وإصلاح وفحص قبول؟",
          en: "One visual 8 seconds, rest fast, its measure nested fact FILTER. Cause, fix, acceptance check?",
        },
        requirements: {
          ar: ["مقياس لا نموذج كامل."],
          en: ["Measure, not whole model."],
        },
        hint: {
          ar: "بسّط وقارن رقمًا قبل/بعد.",
          en: "Simplify and compare number before/after.",
        },
        solution: {
          language: "text",
          code: "Cause: heavy iterator/FILTER measure\nFix: Boolean/category/simple aggregation + variables\nCheck: same acceptance value, lower Performance Analyzer DAX time",
          explanation: {
            ar: "إصلاح سبب مقاس لا تخمين.",
            en: "Measured cause repair, not guessing.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: وصف مقياس",
          en: "Exercise: measure description",
        },
        prompt: {
          ar: "اكتب وصف Margin %: تعريف ومصدر ومالك وقبول.",
          en: "Write Margin % description: definition, source, owner, acceptance.",
        },
        requirements: {
          ar: ["ربح/إيراد و36%."],
          en: ["Profit/revenue and 36%."],
        },
        hint: {
          ar: "مالك تسعير/تكلفة.",
          en: "Pricing/cost owner.",
        },
        solution: {
          language: "text",
          code: "Margin % = Total Profit / Total Revenue. Source: Sales Qty, UnitPrice, UnitCost.\nOwner: pricing/cost. Acceptance: overall 36.00%, North 37.14%, South 33.33%.",
          explanation: {
            ar: "وصف يجيب من أين جاء الرقم.",
            en: "Description answering where the number came from.",
          },
        },
      },
    ],
    takeawaysAr: [
      "بطء يفصل استعلامًا عن عرض بـPerformance Analyzer.",
      "تبسيط DAX يثبت برقم قبول ثابت.",
      "صفحة خفيفة عناصر قرار وتفاصيل منفصلة.",
      "حوكمة مالك ووصف وتصديق ومراجعة صلاحيات.",
      "تغيير تعريف يعلن ويرقّم لا يصمت.",
    ],
    takeawaysEn: [
      "Slowness separates query from render via Performance Analyzer.",
      "DAX simplification proven by fixed acceptance number.",
      "Light page: decision elements, detail separate.",
      "Governance: owner, description, certification, permission review.",
      "Definition change announced and versioned, never silent.",
    ],
    glossary: [
      {
        term: "Certified dataset",
        definition: {
          ar: "نموذج موثوق مصدق مؤسسيًا للاستهلاك.",
          en: "Organizationally certified trusted model for consumption.",
        },
      },
      {
        term: "Measure registry",
        definition: {
          ar: "سجل تعريفات مقاييس ومالكيها وقبولها.",
          en: "Registry of measure definitions, owners, acceptance.",
        },
      },
      {
        term: "Governance",
        definition: {
          ar: "حوكمة مالك وصلاحيات ومراجعة محتوى.",
          en: "Governance of owner, permissions, content review.",
        },
      },
      {
        term: "Render time",
        definition: {
          ar: "زمن عرض رسم بعد استعلامه.",
          en: "Visual display time after its query.",
        },
      },
      {
        term: "Orphan dataset",
        definition: {
          ar: "نموذج بلا مالك مسؤول معروف.",
          en: "Model with no known responsible owner.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "-- Sanad Academy — Power BI demo: report performance + governance\n-- Simplify heavy FILTER/SUMX only if acceptance 190 preserved\n-- Owner + measure descriptions + certified dataset + quarterly review",
    quiz: [
      {
        questionAr: "رسم واحد بطيء وبقية سريعة. أول مشتبه؟",
        questionEn: "One visual slow, rest fast. First suspect?",
        optionsAr: [
          "كل النموذج حتمًا",
          "لون صفحة",
          "مقياسه الثقيل المكرّر/FILTER",
          "ترخيص مستهلك",
        ],
        optionsEn: [
          "Whole model certainly",
          "Page color",
          "Its heavy iterator/FILTER measure",
          "Consumer license",
        ],
        answer: 2,
        explanationAr: "Performance Analyzer يفصل سببًا.",
        explanationEn: "Performance Analyzer separates cause.",
      },
      {
        questionAr: "تبسيط مقياس غيّر 190 إلى 180. الحكم؟",
        questionEn: "Simplifying measure changed 190 to 180. Verdict?",
        optionsAr: [
          "مقبول إن أسرع",
          "انشر بصمت",
          "احذف قبولًا",
          "مرفوض؛ معنى تغير",
        ],
        optionsEn: [
          "Accepted if faster",
          "Publish silently",
          "Delete acceptance",
          "Rejected; meaning changed",
        ],
        answer: 3,
        explanationAr: "رقم قبول ثابت شرط تبسيط.",
        explanationEn: "Fixed acceptance number conditions simplification.",
      },
      {
        questionAr: "نسخ تقارير متناقضة بلا مالك. علاج حوكمة؟",
        questionEn:
          "Contradictory report copies without owner. Governance cure?",
        optionsAr: [
          "Dataset مصدق ومالك وسجل مقاييس",
          "نسخ أكثر",
          "ألوان أكثر",
          "Both direction",
        ],
        optionsEn: [
          "Certified dataset, owner, measure registry",
          "More copies",
          "More colors",
          "Both direction",
        ],
        answer: 0,
        explanationAr: "مصدر موثوق واحد موسوم.",
        explanationEn: "One labeled trusted source.",
      },
      {
        questionAr: "تغيير تعريف هامش قبل نشر يجب؟",
        questionEn: "Changing margin definition before publishing must?",
        optionsAr: [
          "صمت تام",
          "إعلان وإصدار وأرقام قبول",
          "حذف وصف",
          "تغيير لون فقط",
        ],
        optionsEn: [
          "Total silence",
          "Announce, version, acceptance numbers",
          "Delete description",
          "Only change color",
        ],
        answer: 1,
        explanationAr: "ثقة أرقام بإعلان تغيير.",
        explanationEn: "Number trust via announced change.",
      },
    ],
  },
  {
    slug: "capstone-executive-dashboard-rubric",
    titleAr:
      "مشروع ختامي: لوحة تنفيذية كاملة (Capstone Executive Dashboard) بسلّم تقييم 100 نقطة",
    titleEn: "Capstone: complete executive dashboard with a 100-point rubric",
    summaryAr:
      "بناء من مصدر خام إلى لوحة تنفيذية منشورة مؤمنة: تنظيف ونموذج نجمي وDAX وتصورات وRLS وتحديث وحوكمة، على بيانات مثالنا أو بيانات متجر أوسع موثقة، بسلّم تقييم 100 نقطة وعرض قرار وتوصية.",
    summaryEn:
      "Building from raw source to a published secured executive dashboard: cleaning, star model, DAX, visuals, RLS, refresh, and governance, on our example data or documented wider store data, with a 100-point rubric and decision presentation with recommendation.",
    duration: "180 دقيقة",
    source:
      "https://learn.microsoft.com/en-us/power-bi/guidance/power-bi-optimization",
    prerequisitesAr: [
      "إكمال وحدات الكورس الأربع وبواباتها 60% قبل المشروع.",
      "بيانات مثال الستة أو بيانات متجر أوسع بمصدر وحبة موثقين.",
    ],
    prerequisitesEn: [
      "Complete the course's four units and 60% gates before the project.",
      "Six-row example data or wider store data with documented source and grain.",
    ],
    objectivesAr: [
      "تنفيذ رحلة كاملة مصدر←تنظيف←نموذج←DAX←لوحة←نشر مؤمن.",
      "إثبات أرقام قبول وRLS وتحديث بفحوص موثقة.",
      "عرض نتيجة وخطر وتوصية تنفيذية بأرقام.",
      "توثيق تعريفات مقاييس ومصدر وحدود بيانات.",
      "تقييم ذاتي بسلّم 100 نقطة وخطة تحسين.",
    ],
    objectivesEn: [
      "Execute full journey source→cleaning→model→DAX→dashboard→secured publishing.",
      "Prove acceptance numbers, RLS, and refresh with documented checks.",
      "Present result, risk, and executive recommendation with numbers.",
      "Document measure definitions, source, and data limits.",
      "Self-assess with 100-point rubric and improvement plan.",
    ],
    explanationAr: [
      "مشروع ختامي ليس صفحة جميلة فقط: نظام قرار صغير كامل. سؤال عمل ومالك قرار، مصدر موثق وحبة، تنظيف قابل إعادة تشغيل، نموذج نجمي، مقاييس DAX موثقة، لوحة تنفيذية وتفاصيل Drill-through، RLS مختبر بحسابات محدودة، تحديث مجدول أو خطة تحديث صادقة، وحوكمة مالك ومراجعة.",
      "على بيانات مثالنا أرقام قبول إلزامية: إجمالي 300، North ‏210، South ‏90، Keyboard ‏190، Mouse ‏110، ربح 108، هامش 36%، YTD فبراير 2025 ‏230، نمو سنوي 228.57%، تركيز أعلى عميلين 83.33%، RLS شمال 210 وجنوب 90. بيانات أوسع تستبدلها بأرقام قبول محسوبة مستقلًا وموثقة قبل بناء.",
      "سلّم 100: سؤال ومصدر وحبة 10، تنظيف وتشكيل 15، نموذج وعلاقات وتواريخ 15، DAX وذكاء وقت 20، تصورات ولوحة وتفاعل 15، RLS وصلاحيات 10، نشر وتحديث وحوكمة 10، عرض وتوصية وتوثيق 5. نجاح بوابة مشروع 60% وإتقان 85% فأعلى بحسب معيار منصة.",
    ],
    explanationEn: [
      "The capstone is not just a pretty page: a complete small decision system. Business question and decision owner, documented source and grain, re-runnable cleaning, star model, documented DAX measures, executive dashboard with drill-through detail, RLS tested with limited accounts, scheduled refresh or honest refresh plan, and owner/review governance.",
      "On our example data mandatory acceptance numbers: total 300, North 210, South 90, Keyboard 190, Mouse 110, profit 108, margin 36%, Feb 2025 YTD 230, YoY 228.57%, top-two concentration 83.33%, RLS North 210 and South 90. Wider data replaces them with independently computed documented acceptance numbers before building.",
      "Rubric 100: question/source/grain 10, cleaning/shaping 15, model/relationships/dates 15, DAX/time intelligence 20, visuals/dashboard/interaction 15, RLS/permissions 10, publishing/refresh/governance 10, presentation/recommendation/documentation 5. Project gate pass 60%, mastery 85%+ per platform standard.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — موجز قرار قبل بناء",
          en: "Start here: easy example first—decision brief before building",
        },
        paragraphs: {
          ar: [
            "اكتب موجزًا من خمسة أسطر قبل فتح Desktop: قرار (تنويع عملاء وتسعير)، جمهور (مدير متجر)، أسئلة (إيراد وهامش ونمو وتركيز)، مصدر وحبة (طلبات، صف لكل بند)، أرقام قبول (300 و210 و90 و36%). موجز يمنع لوحة تجيب أسئلة لم يسألها أحد.",
            "حدد ما لن يجيبه المشروع: موسمية من شهرين، تنبؤ مستقبلي، سببية سعر. حدود صريحة جزء احتراف لا ضعف.",
          ],
          en: [
            "Write a five-line brief before opening Desktop: decision (customer diversification and pricing), audience (store manager), questions (revenue, margin, growth, concentration), source and grain (orders, row per line), acceptance numbers (300, 210, 90, 36%). A brief prevents a dashboard answering questions nobody asked.",
            "State what the project will not answer: seasonality from two months, future forecast, price causality. Explicit limits are professionalism, not weakness.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Decision brief: diversification + pricing | Audience: store manager\nQuestions: revenue, margin, YoY, concentration\nGrain: one row per order line | Acceptance: 300, 210, 90, 36.00%",
          explanation: {
            ar: "موجز قرار ومصدر وحبة وقبول قبل بناء.",
            en: "Decision brief, source, grain, acceptance before building.",
          },
          expectedOutput: "Brief complete",
        },
      },
      {
        title: {
          ar: "بناء وتسليم بمراحل قبول",
          en: "Building and delivering in acceptance stages",
        },
        paragraphs: {
          ar: [
            "مراحل: (1) اتصال وتنظيف وعد صفوف قبل/بعد. (2) نجمة وDimDate وعلاقات Single وقبول تقسيمات. (3) مقاييس إيراد/ربح/هامش/YTD/YoY/تركيز موثقة. (4) صفحة تنفيذية وتفاصيل Drill-through وTooltip وBookmarks عند حاجة. (5) RLS واختبار حسابات محدودة. (6) نشر Dev/Test/Prod أو خطة نشر صادقة إن غاب ترخيص/حساب عمل، مع تحديث وحوكمة.",
            "إن غاب Windows أو حساب عمل/ترخيص فلا تختلق نشرًا: سلّم ‎.pbix‎ محليًا وخطة نشر وترخيص وRLS مصممة ومختبرة View as Role، وصرّح بحد لم يُتحقق منه. صدق تسليم جزء من تقييم.",
          ],
          en: [
            "Stages: (1) connect, clean, row counts before/after. (2) star, DimDate, Single relationships, split acceptance. (3) documented revenue/profit/margin/YTD/YoY/concentration measures. (4) executive page, drill-through detail, tooltip/bookmarks as needed. (5) RLS tested with limited accounts. (6) Dev/Test/Prod publishing or an honest publishing plan if license/work account is absent, with refresh and governance.",
            "If Windows or work account/license is absent, do not fabricate publishing: deliver local .pbix with publishing/licensing plan and RLS designed and View-as-Role tested, declaring the unverified limit. Delivery honesty is part of assessment.",
          ],
        },
        table: {
          title: {
            ar: "سلّم تقييم المشروع 100 نقطة",
            en: "Capstone rubric 100 points",
          },
          headers: {
            ar: ["المحور", "النقاط", "دليل نجاح"],
            en: ["Axis", "Points", "Success evidence"],
          },
          rows: [
            {
              cellsAr: ["سؤال ومصدر وحبة وحدود", "10", "موجز قرار موثق"],
              cellsEn: [
                "Question, source, grain, limits",
                "10",
                "Documented decision brief",
              ],
            },
            {
              cellsAr: [
                "تنظيف وتشكيل Power Query",
                "15",
                "خطوات قابلة إعادة وعد صفوف",
              ],
              cellsEn: [
                "Power Query cleaning/shaping",
                "15",
                "Re-runnable steps, row counts",
              ],
            },
            {
              cellsAr: [
                "نموذج نجمي وعلاقات وDimDate",
                "15",
                "Single وقبول تقسيمات",
              ],
              cellsEn: [
                "Star model, relationships, DimDate",
                "15",
                "Single and split acceptance",
              ],
            },
            {
              cellsAr: [
                "DAX وذكاء وقت وترتيب",
                "20",
                "مقاييس موثقة وأرقام حرفية",
              ],
              cellsEn: [
                "DAX, time intelligence, ranking",
                "20",
                "Documented measures, literal numbers",
              ],
            },
            {
              cellsAr: [
                "تصورات ولوحة وتفاعل ووصول",
                "15",
                "اختبار دقيقة وAlt text",
              ],
              cellsEn: [
                "Visuals, dashboard, interaction, access",
                "15",
                "One-minute test and alt text",
              ],
            },
            {
              cellsAr: ["RLS وصلاحيات", "10", "حسابات محدودة 210/90"],
              cellsEn: ["RLS and permissions", "10", "Limited accounts 210/90"],
            },
            {
              cellsAr: ["نشر وتحديث وحوكمة", "10", "بيئات ومالك ومراجعة"],
              cellsEn: [
                "Publishing, refresh, governance",
                "10",
                "Environments, owner, review",
              ],
            },
            {
              cellsAr: ["عرض وتوصية وتوثيق", "5", "نتيجة وخطر وتوصية بأرقام"],
              cellsEn: [
                "Presentation, recommendation, docs",
                "5",
                "Result, risk, recommendation with numbers",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "عرض قرار وخطة تحسين",
          en: "Decision presentation and improvement plan",
        },
        paragraphs: {
          ar: [
            "عرض خمس دقائق: نتيجة (نمو 228.57% وهامش 36% فوق هدف)، خطر (تركيز 83.33% وشهرا بيانات فقط)، توصية (تنويع عملاء وتوسيع بيانات قبل قرار توسع)، حدود (لا موسمية/تنبؤ/سببية)، خطوة تالية بمالك وموعد. أسئلة جمهور تجاب من Drill-through وتفاصيل لا من ذاكرة.",
            "خطة تحسين مرتبة أثرًا: بيانات أوسع، مصدر محكوم وتحديث، RLS ديناميكي عند نمو مناطق، أداء على حجم إنتاج، تدريب مستهلكين. مشروع ينتهي بخطة لا بادعاء كمال.",
          ],
          en: [
            "Five-minute presentation: result (growth 228.57%, margin 36% above target), risk (83.33% concentration, only two months data), recommendation (diversify customers and expand data before expansion decision), limits (no seasonality/forecast/causality), next step with owner and date. Audience questions answered from drill-through and detail, not memory.",
            "Improvement plan ordered by impact: wider data, governed source and refresh, dynamic RLS as regions grow, production-scale performance, consumer training. A project ends with a plan, not a claim of perfection.",
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: سلّم دليل قبول مع لوحة",
            en: "Tip: deliver acceptance evidence with dashboard",
          },
          body: {
            ar: "صفحة QA مخفية وقائمة أرقام وRLS وتحديث موثقة تجعل مراجعًا يثق ويعيد فحصًا بلا سؤالك.",
            en: "Hidden QA page and documented numbers/RLS/refresh list let a reviewer trust and recheck without asking you.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: لوحة جميلة بلا أرقام قبول",
          en: "Mistake: pretty dashboard without acceptance numbers",
        },
        body: {
          ar: "جمال يخفي خطأ؛ قبول حرفي قبل عرض.",
          en: "Beauty hides error; literal acceptance before presentation.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: ادعاء نشر/RLS لم يختبر بحساب محدود",
          en: "Mistake: claiming publishing/RLS untested with limited account",
        },
        body: {
          ar: "صرّح بما لم يتحقق وخطة إكماله؛ صدق جزء تقييم.",
          en: "Declare unverified parts and completion plan; honesty is assessed.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: توصية بلا خطر وحدود بيانات",
          en: "Mistake: recommendation without risk and data limits",
        },
        body: {
          ar: "نمو بلا تركيز وشهرين تضليل؛ نتيجة وخطر وحد معًا.",
          en: "Growth without concentration and two-month limit misleads; result, risk, limit together.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: تقييم ذاتي بسلّم",
          en: "Exercise: rubric self-assessment",
        },
        prompt: {
          ar: "قيّم مشروعًا: تنظيف 12/15 ونموذج 14/15 وDAX ‏17/20 وRLS ‏6/10 وبقية محاور كاملة تقريبًا مجموعها 42/45. المجموع وحكم بوابة/إتقان؟",
          en: "Assess project: cleaning 12/15, model 14/15, DAX 17/20, RLS 6/10, remaining axes 42/45. Total and gate/mastery verdict?",
        },
        requirements: {
          ar: ["اجمع المحاور."],
          en: ["Sum axes."],
        },
        hint: {
          ar: "12+14+17+6+42.",
          en: "12+14+17+6+42.",
        },
        solution: {
          language: "text",
          code: "Total = 12 + 14 + 17 + 6 + 42 = 91/100\nVerdict: pass gate (>=60) and mastery (>=85); improve RLS first",
          explanation: {
            ar: "إتقان مع أولوية تحسين أضعف محور.",
            en: "Mastery with weakest-axis improvement priority.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: عرض دقيقة",
          en: "Exercise: one-minute presentation",
        },
        prompt: {
          ar: "اكتب نتيجة وخطرًا وتوصية من أرقام مثالنا في ثلاث جمل.",
          en: "Write result, risk, recommendation from our numbers in three sentences.",
        },
        requirements: {
          ar: ["نمو وهامش وتركيز."],
          en: ["Growth, margin, concentration."],
        },
        hint: {
          ar: "228.57 و36 و83.33.",
          en: "228.57, 36, 83.33.",
        },
        solution: {
          language: "text",
          code: "Result: 2025 revenue grew +228.57% and margin 36.00% beats 35% target.\nRisk: top-2 customers concentrate 83.33% of revenue; data spans two months only.\nRecommendation: diversify customers and expand data before scaling decisions.",
          explanation: {
            ar: "عرض قرار كامل بأرقام وحدود.",
            en: "Complete decision presentation with numbers and limits.",
          },
        },
      },
    ],
    takeawaysAr: [
      "مشروع نظام قرار كامل لا صفحة جميلة فقط.",
      "قبول حرفي: 300 و210 و90 و36% و83.33%.",
      "سلّم 100 بوابة 60 وإتقان 85.",
      "صدق ما لم يتحقق جزء تقييم مهني.",
      "نتيجة وخطر وتوصية وحدود في عرض واحد.",
    ],
    takeawaysEn: [
      "Capstone is a complete decision system, not just a pretty page.",
      "Literal acceptance: 300, 210, 90, 36%, 83.33%.",
      "Rubric 100, gate 60, mastery 85.",
      "Honesty about unverified parts is professional assessment.",
      "Result, risk, recommendation, limits in one presentation.",
    ],
    glossary: [
      {
        term: "Capstone",
        definition: {
          ar: "مشروع ختامي يجمع مهارات كورس.",
          en: "Final project integrating course skills.",
        },
      },
      {
        term: "Rubric",
        definition: {
          ar: "سلّم تقييم بمحاور ونقاط ودليل.",
          en: "Assessment scale with axes, points, evidence.",
        },
      },
      {
        term: "Decision brief",
        definition: {
          ar: "موجز قرار وجمهور وأسئلة وقبول.",
          en: "Brief of decision, audience, questions, acceptance.",
        },
      },
      {
        term: "Acceptance evidence",
        definition: {
          ar: "دليل فحوص أرقام وRLS وتحديث.",
          en: "Evidence of number, RLS, refresh checks.",
        },
      },
      {
        term: "Mastery",
        definition: {
          ar: "إتقان بدرجة عالية فوق بوابة نجاح.",
          en: "High achievement above pass gate.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "-- Sanad Academy — Power BI capstone acceptance\n-- Total 300 | North 210 | South 90 | Margin 36.00% | YoY +228.57%\n-- Top-2 concentration 83.33% | RLS North 210 South 90 | Rubric /100",
    quiz: [
      {
        questionAr: "مشروع 91/100 بسلّم الكورس حكمه؟",
        questionEn: "Project 91/100 by course rubric verdict?",
        optionsAr: [
          "رسوب",
          "نجاح بلا إتقان",
          "يعاد حتمًا",
          "نجاح وإتقان فوق 85",
        ],
        optionsEn: [
          "Fail",
          "Pass without mastery",
          "Must redo certainly",
          "Pass and mastery above 85",
        ],
        answer: 3,
        explanationAr: "بوابة 60 وإتقان 85 فأعلى.",
        explanationEn: "Gate 60, mastery 85+.",
      },
      {
        questionAr: "غياب ترخيص نشر عند تسليم. تصرف مهني؟",
        questionEn: "No publishing license at delivery. Professional action?",
        optionsAr: [
          "تسليم محلي وخطة نشر وتصريح بحد غير متحقق",
          "ادعاء نشر تم",
          "حذف RLS",
          "إرسال ملف حساس للجميع",
        ],
        optionsEn: [
          "Local delivery, publishing plan, declare unverified limit",
          "Claim publishing done",
          "Delete RLS",
          "Send sensitive file to everyone",
        ],
        answer: 0,
        explanationAr: "صدق تسليم جزء تقييم.",
        explanationEn: "Delivery honesty is assessed.",
      },
      {
        questionAr: "أهم خطر بعرض مثالنا؟",
        questionEn: "Top risk in our example presentation?",
        optionsAr: [
          "لون بطاقة",
          "تركيز أعلى عميلين 83.33% وبيانات شهرين",
          "اسم ملف",
          "عدد رسوم فقط",
        ],
        optionsEn: [
          "Card color",
          "Top-two concentration 83.33% and two-month data",
          "File name",
          "Visual count only",
        ],
        answer: 1,
        explanationAr: "مخاطر استمرارية وحد بيانات.",
        explanationEn: "Continuity risk and data limit.",
      },
      {
        questionAr: "دليل قبول مشروع يشمل؟",
        questionEn: "Capstone acceptance evidence includes?",
        optionsAr: [
          "صورة جميلة فقط",
          "عنوان فقط",
          "أرقام وRLS وتحديث وQA موثقة",
          "وعد شفهي",
        ],
        optionsEn: [
          "Pretty image only",
          "Title only",
          "Documented numbers, RLS, refresh, QA",
          "Verbal promise",
        ],
        answer: 2,
        explanationAr: "مراجع يعيد فحصًا بدليل.",
        explanationEn: "Reviewer rechecks with evidence.",
      },
    ],
  },
];
