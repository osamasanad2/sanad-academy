import type { CourseLesson } from "@/data/course-types";

export const businessIntelligenceUnit2Lessons: CourseLesson[] = [
  {
    slug: "analytical-sql-cte-window-reports",
    titleAr:
      "SQL التحليلي للتقارير (Analytical SQL): CTE ونوافذ وتجميعات بلا أخطاء صامتة",
    titleEn:
      "Analytical SQL for reports: CTEs, windows, and aggregations without silent errors",
    summaryAr:
      "استعلامات تقارير بCTE مقروءة ودوال نافذة ترتيب وجارٍ ومقارنة فترة، وفحص ربط يضاعف صفوفًا.",
    summaryEn:
      "Report queries with readable CTEs and window functions for ranking, running totals, and period comparison, plus checking joins that multiply rows.",
    duration: "100 دقيقة",
    source: "https://www.postgresql.org/docs/current/tutorial-window.html",
    prerequisitesAr: [
      "متطلب سابق: الدرس السابق «تصميم اللوحات وتجربة بصرية (Dashboard Design): صفحة تجيب في ثلاثين ثانية». لا تحتاج خلفية خارج هذا الكورس؛ كل مصطلح جديد يشرح عند أول ظهوره.",
      "موضع الدرس: ذكاء الأعمال ضمن تحليل وهندسة البيانات، الدرس 8 من 21 بترتيب من الأساس إلى الاحتراف.",
    ],
    prerequisitesEn: [
      "Prerequisite: previous lesson “Dashboard design and visual UX: a page answering in thirty seconds”. No background outside this course is needed; every new term is explained at first use.",
      "Placement: Business intelligence within data analysis and engineering, lesson 8 of 21, ordered from foundations to professional practice.",
    ],
    objectivesAr: [
      "كتابة CTE مراحل مقروءة لاستعلام تقرير.",
      "استخدام دوال نافذة ترتيب ومجموع جارٍ.",
      "مقارنة فترة سابقة بـLAG بترتيب زمني سليم.",
      "فحص ربط يضاعف صفوفًا قبل تجميع.",
      "التحقق من إجمالي تقرير مقابل مصدر.",
    ],
    objectivesEn: [
      "Write staged readable CTEs for a report query.",
      "Use window functions for ranking and running totals.",
      "Compare prior period with LAG in correct time order.",
      "Check joins multiplying rows before aggregation.",
      "Reconcile report total against source.",
    ],
    explanationAr: [
      "CTE تعبير جدول مشترك بـWITH يسمي مرحلة استعلام: طلبات مكتملة ثم تجميع مدينة ثم ترتيب. قراءة مراحل أيسر تدقيقًا من استعلام متداخل عملاق.",
      "دالة نافذة (Window Function) تحسب عبر صفوف مرتبطة دون طيها: ROW_NUMBER ترتيب داخل مجموعة، وSUM OVER مجموع جارٍ، وLAG قيمة صف سابق. PARTITION BY يقسم نافذة وORDER BY يرتب داخلها.",
      "ربط جدول بنود بجدول طلبات ثم جمع مبلغ طلب يضاعف مبلغًا بعدد بنود. افحص حبيبية كل جدول وعدد صفوف قبل ربط وبعده وإجماليًا مقابل مصدر.",
      "تقرير تحليلي يوثق تعريف مقياس وفترة وحالة طلبات مشمولة. SQL صحيح نحويًا قد يجيب سؤالًا غير مقصود باستثناء ملغي منسي.",
    ],
    explanationEn: [
      "A CTE with WITH names a query stage: completed orders, then city aggregation, then ranking. Reading stages is easier to audit than a giant nested query.",
      "A window function computes across related rows without collapsing them: ROW_NUMBER ranks within a group, SUM OVER running total, LAG previous row value. PARTITION BY divides the window and ORDER BY orders inside it.",
      "Joining order lines to orders then summing order amount multiplies it by line count. Check each table's grain, row counts before and after join, and total against source.",
      "An analytical report documents metric definition, period, and included order statuses. Syntactically correct SQL can answer an unintended question by forgetting to exclude cancelled orders.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا، سطرًا سطرًا",
          en: "Start here: an easy example first, line by line",
        },
        paragraphs: {
          ar: [
            "استعلام مرحلتين: تصفية مكتمل ثم تجميع بمدينة.",
            "شرح الأسطر بالترتيب: (1) WITH تبدأ CTE اسمها completed مرحلة أولى. (2) SELECT مدينة ومبلغ من طلبات. (3) WHERE تصفي مكتملًا فقط قبل تجميع. (4) قوس يغلق مرحلة أولى. (5) تجميع مبلغ بمدينة من مرحلة مصفاة. (6) GROUP BY مدينة وORDER BY مبيعات تنازليًا.",
            "انسخ المثال وشغّله كما هو، ثم غيّر قيمة واحدة فقط ولاحظ الفرق في المخرجات؛ هكذا تتحقق بنفسك أنك فهمت.",
          ],
          en: [
            "Two-stage query: filter completed, then aggregate by city.",
            "Line by line: (1) WITH starts a CTE named completed, first stage. (2) SELECT city and amount from orders. (3) WHERE filters completed only before aggregation. (4) Parenthesis closes first stage. (5) Aggregate amount by city from filtered stage. (6) GROUP BY city and ORDER BY sales descending.",
            "Copy and run it as-is, then change exactly one value and watch the output change; that is how you verify your understanding.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "WITH completed AS (\n  SELECT city, amount\n  FROM orders\n  WHERE status = 'completed'\n)\nSELECT city, SUM(amount) AS sales\nFROM completed\nGROUP BY city\nORDER BY sales DESC;",
          explanation: {
            ar: "مثال صغير كامل يعمل من أول مرة.",
            en: "A small complete example that works first time.",
          },
          expectedOutput: "city  | sales\nCairo | 270\nGiza  | 90",
        },
      },
      {
        title: {
          ar: "نوافذ ترتيب ومجموع جارٍ ومقارنة",
          en: "Windows for ranking, running total, comparison",
        },
        paragraphs: {
          ar: [
            "أعلى منتج بكل مدينة: ROW_NUMBER داخل PARTITION مدينة مرتبًا بمبيعات، ثم تصفية رقم واحد. مجموع جارٍ شهري SUM OVER مرتبًا بشهر يبين تراكم سنة.",
            "LAG مبيعات شهر سابق للمقارنة، مع بعد تاريخ كامل حتى شهر بلا مبيعات يظهر صفرًا لا يختفي فيقارن بشهر أبعد.",
          ],
          en: [
            "Top product per city: ROW_NUMBER inside city PARTITION ordered by sales, then filter rank one. Monthly running SUM OVER ordered by month shows year accumulation.",
            "LAG prior-month sales for comparison, with complete date dimension so a zero-sales month appears as zero rather than vanishing and comparing to a farther month.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "SELECT month, sales,\n       SUM(sales) OVER (ORDER BY month) AS running_sales,\n       LAG(sales) OVER (ORDER BY month) AS prior_month\nFROM monthly_sales\nORDER BY month;",
          explanation: {
            ar: "مجموع جارٍ ومقارنة شهر سابق بنوافذ.",
            en: "Running total and prior-month comparison with windows.",
          },
          expectedOutput:
            "month   | sales | running_sales | prior_month\n2026-10 | 300   | 300           | NULL\n2026-11 | 360   | 660           | 300\n2026-12 | 330   | 990           | 360",
        },
      },
      {
        title: {
          ar: "فحص ربط وتسوية تقرير",
          en: "Join checks and report reconciliation",
        },
        paragraphs: {
          ar: [
            "قبل تجميع بعد ربط: عد صفوف وإجمالي مبلغ قبل وبعد. قفزة غير مفسرة تعني مفتاحًا مكررًا أو حبيبية مختلفة؛ أوقف تقريرًا حتى تفسير.",
            "تسوية أخيرة: إجمالي تقرير يساوي إجمالي مصدر بنفس تعريف وفترة وحالة. فرق موثق باستثناء معلن مقبول، فرق صامت لا.",
          ],
          en: [
            "Before aggregating after a join: count rows and amount total before and after. Unexplained jump means duplicated key or different grain; stop the report until explained.",
            "Final reconciliation: report total equals source total under same definition, period, and status. Documented difference with declared exclusion is acceptable; silent difference is not.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "SELECT COUNT(*) AS rows_after_join, SUM(o.amount) AS total_after\nFROM orders o\nJOIN order_lines l ON l.order_id = o.id;",
          explanation: {
            ar: "فحص تضخيم ربط بنود بمبلغ طلب.",
            en: "Checking line-join inflation of order amount.",
          },
          expectedOutput:
            "rows_after_join | total_after\n-- compare with orders alone; jump means grain multiplication",
        },
        table: {
          title: {
            ar: "قرار: أداة SQL",
            en: "Decision: SQL tool",
          },
          headers: {
            ar: ["الحاجة", "الأداة", "لماذا"],
            en: ["Need", "Tool", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "مراحل استعلام مقروءة",
                "CTE بـWITH",
                "تدقيق مرحلة مرحلة",
              ],
              cellsEn: [
                "Readable query stages",
                "CTE with WITH",
                "Stage-by-stage audit",
              ],
            },
            {
              cellsAr: ["ترتيب داخل مجموعة", "ROW_NUMBER نافذة", "لا طي صفوف"],
              cellsEn: [
                "Rank within group",
                "ROW_NUMBER window",
                "No row collapsing",
              ],
            },
            {
              cellsAr: [
                "مقارنة فترة سابقة",
                "LAG ببعد تاريخ كامل",
                "شهر صفر لا يختفي",
              ],
              cellsEn: [
                "Prior-period comparison",
                "LAG with complete date dimension",
                "Zero month does not vanish",
              ],
            },
            {
              cellsAr: ["إجمالي بمدينة فقط", "GROUP BY", "طي مقصود لصف مدينة"],
              cellsEn: [
                "Total by city only",
                "GROUP BY",
                "Intentional collapse to city row",
              ],
            },
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "ربط بنود وجمع مبلغ طلب",
          en: "Joining lines and summing order amount",
        },
        body: {
          ar: "مبلغ يتضاعف بعدد بنود بصمت.",
          en: "Amount multiplies by line count silently.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "LAG بلا بعد تاريخ كامل",
          en: "LAG without complete date dimension",
        },
        body: {
          ar: "شهر غائب يقارن بأبعد منه كأنه سابق.",
          en: "Missing month compares to farther one as if prior.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "نسيان استثناء ملغي",
          en: "Forgetting cancelled exclusion",
        },
        body: {
          ar: "SQL صحيح يجيب سؤالًا غير مقصود.",
          en: "Correct SQL answers unintended question.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: CTE بسيط",
          en: "Exercise 1: simple CTE",
        },
        prompt: {
          ar: "اكتب CTE طلبات مكتملة ثم عدها.",
          en: "Write CTE of completed orders then count them.",
        },
        requirements: {
          ar: ["WITH وCOUNT."],
          en: ["WITH and COUNT."],
        },
        hint: {
          ar: "مرحلتان.",
          en: "Two stages.",
        },
        solution: {
          language: "sql",
          code: "WITH completed AS (\n  SELECT * FROM orders WHERE status = 'completed'\n)\nSELECT COUNT(*) AS completed_orders FROM completed;",
          explanation: {
            ar: "عد مكتمل بمرحلة مسماة.",
            en: "Completed count via named stage.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: مجموع جارٍ",
          en: "Exercise 2: running total",
        },
        prompt: {
          ar: "اكتب مجموعًا جاريًا لمبيعات شهرية مرتبة بشهر.",
          en: "Write running total of monthly sales ordered by month.",
        },
        requirements: {
          ar: ["SUM OVER وORDER BY."],
          en: ["SUM OVER and ORDER BY."],
        },
        hint: {
          ar: "نافذة مرتبة.",
          en: "Ordered window.",
        },
        solution: {
          language: "sql",
          code: "SELECT month, sales,\n       SUM(sales) OVER (ORDER BY month) AS running_sales\nFROM monthly_sales;",
          explanation: {
            ar: "تراكم بترتيب زمني.",
            en: "Accumulation in time order.",
          },
        },
      },
    ],
    takeawaysAr: [
      "CTE مراحل مقروءة قابلة تدقيق.",
      "نافذة تحسب دون طي صفوف.",
      "LAG يحتاج بعد تاريخ كاملًا.",
      "ربط يفحص حبيبية وصفوفًا وإجماليًا.",
      "تسوية مصدر شرط نشر تقرير.",
    ],
    takeawaysEn: [
      "CTEs are readable auditable stages.",
      "Windows compute without collapsing rows.",
      "LAG needs a complete date dimension.",
      "Joins are checked for grain, rows, and total.",
      "Source reconciliation is a report publishing condition.",
    ],
    glossary: [
      {
        term: "CTE",
        termAr: "تعبير جدول مشترك",
        definition: {
          ar: "مرحلة استعلام مسماة بـWITH.",
          en: "Named query stage with WITH.",
        },
      },
      {
        term: "Window function",
        termAr: "دالة نافذة",
        definition: {
          ar: "حساب عبر صفوف مرتبطة دون طيها.",
          en: "Calculation across related rows without collapsing.",
        },
      },
      {
        term: "PARTITION BY",
        termAr: "تقسيم نافذة",
        definition: {
          ar: "مجموعات داخلها تحسب نافذة.",
          en: "Groups inside which a window computes.",
        },
      },
      {
        term: "LAG",
        termAr: "قيمة سابقة",
        definition: {
          ar: "قيمة صف سابق بترتيب نافذة.",
          en: "Previous row value in window order.",
        },
      },
      {
        term: "Reconciliation",
        termAr: "تسوية",
        definition: {
          ar: "مطابقة تقرير بمصدر بنفس تعريف.",
          en: "Matching report to source under same definition.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "WITH completed AS (\n  SELECT city, amount\n  FROM orders\n  WHERE status = 'completed'\n)\nSELECT city, SUM(amount) AS sales\nFROM completed\nGROUP BY city\nORDER BY sales DESC;",
    quiz: [
      {
        questionAr: "جمعت مبلغ طلب بعد ربط بنوده فتضاعف إجمالي. السبب؟",
        questionEn:
          "Summed order amount after joining lines; total doubled. Cause?",
        optionsAr: [
          "CTE خاطئة",
          "ترتيب نافذة",
          "بعد تاريخ",
          "حبيبية بنود ضاعفت مبلغ طلب",
        ],
        optionsEn: [
          "Wrong CTE",
          "Window order",
          "Date dimension",
          "Line grain multiplied order amount",
        ],
        answer: 3,
        explanationAr: "صف لكل بند يكرر مبلغ طلب.",
        explanationEn: "Row per line repeats order amount.",
      },
      {
        questionAr: "شهر بلا مبيعات غائب وLAG قارن بشهرين سابقين. علاج؟",
        questionEn:
          "Zero-sales month absent and LAG compared two months back. Remedy?",
        optionsAr: [
          "بعد تاريخ كامل بصفر صريح",
          "حذف LAG",
          "فرز عشوائي",
          "تجميع مدينة",
        ],
        optionsEn: [
          "Complete date dimension with explicit zero",
          "Delete LAG",
          "Random sort",
          "Group by city",
        ],
        answer: 0,
        explanationAr: "زمن كامل بلا فجوات.",
        explanationEn: "Complete time without gaps.",
      },
      {
        questionAr: "أعلى منتج بكل مدينة دون طي صفوف. أداة؟",
        questionEn: "Top product per city without collapsing rows. Tool?",
        optionsAr: [
          "SUM فقط",
          "ROW_NUMBER بنافذة مقسمة بمدينة",
          "حذف مكرر",
          "مرشح لوحة",
        ],
        optionsEn: [
          "SUM only",
          "ROW_NUMBER window partitioned by city",
          "Remove duplicates",
          "Dashboard filter",
        ],
        answer: 1,
        explanationAr: "ترتيب داخل مجموعة نافذة.",
        explanationEn: "Ranking within group is a window.",
      },
      {
        questionAr: "إجمالي تقرير يختلف عن مصدر بلا تفسير. قرار نشر؟",
        questionEn:
          "Report total differs from source unexplained. Publish decision?",
        optionsAr: [
          "نشر بثقة",
          "إخفاء إجمالي",
          "إيقاف حتى تسوية وتفسير",
          "تغيير عنوان",
        ],
        optionsEn: [
          "Publish confidently",
          "Hide total",
          "Stop until reconciliation and explanation",
          "Change title",
        ],
        answer: 2,
        explanationAr: "فرق صامت يوقف نشرًا.",
        explanationEn: "Silent difference stops publishing.",
      },
    ],
  },
  {
    slug: "data-warehouse-lakehouse-medallion-layers",
    titleAr:
      "مستودع البيانات وطبقاته (Warehouse & Medallion): خام ونظيف وذهبي بثقة متدرجة",
    titleEn:
      "Data warehouse and medallion layers: raw, clean, and gold with graded trust",
    summaryAr:
      "OLTP مقابل OLAP، مستودع وبحيرة وLakehouse، طبقات برونزية وفضية وذهبية، وتحميل تزايدي وتاريخ أبعاد.",
    summaryEn:
      "OLTP versus OLAP, warehouse, lake, and lakehouse, bronze, silver, and gold layers, incremental loading, and dimension history.",
    duration: "95 دقيقة",
    source:
      "https://learn.microsoft.com/en-us/azure/databricks/lakehouse/medallion",
    prerequisitesAr: [
      "متطلب سابق: الدرس السابق «SQL التحليلي للتقارير (Analytical SQL): CTE ونوافذ وتجميعات بلا أخطاء صامتة». لا تحتاج خلفية خارج هذا الكورس؛ كل مصطلح جديد يشرح عند أول ظهوره.",
      "موضع الدرس: ذكاء الأعمال ضمن تحليل وهندسة البيانات، الدرس 9 من 21 بترتيب من الأساس إلى الاحتراف.",
    ],
    prerequisitesEn: [
      "Prerequisite: previous lesson “Analytical SQL for reports: CTEs, windows, and aggregations without silent errors”. No background outside this course is needed; every new term is explained at first use.",
      "Placement: Business intelligence within data analysis and engineering, lesson 9 of 21, ordered from foundations to professional practice.",
    ],
    objectivesAr: [
      "التمييز بين OLTP تشغيلي وOLAP تحليلي.",
      "شرح مستودع وبحيرة وLakehouse باختيار.",
      "تصميم طبقات برونزية وفضية وذهبية بمسؤوليات.",
      "تحميل تزايدي بمفتاح وتاريخ تحديث.",
      "تتبع تاريخ بعد متغير ببطء عند حاجة.",
    ],
    objectivesEn: [
      "Distinguish operational OLTP from analytical OLAP.",
      "Explain warehouse, lake, and lakehouse by choice.",
      "Design bronze, silver, and gold layers with responsibilities.",
      "Incremental loading by key and update timestamp.",
      "Track slowly changing dimension history when needed.",
    ],
    explanationAr: [
      "OLTP معالجة معاملات تشغيلية: طلبات ودفع بصفوف مفردة سريعة واتساق صارم. OLAP معالجة تحليلية: تجميعات تاريخية واسعة للتقارير. خلطهما على قاعدة واحدة يبطئ تشغيلًا ويعقد تحليلًا.",
      "مستودع بيانات (Warehouse) جداول منظمة للتحليل، وبحيرة (Lake) ملفات خام متنوعة رخيصة، وLakehouse يجمع ملفات مفتوحة بحوكمة جداول ومعاملات. اختيار بحجم وتنوع ومهارات فريق لا موضة.",
      "طبقات ميدالية: برونزية خام كما وصل، وفضية نظيفة موحدة بأنواع ومفاتيح، وذهبية مجمعة جاهزة لوحات بتعريفات مقاييس. كل طبقة مسؤولية واختبارات؛ لوحة تقرأ ذهبية لا خامًا.",
      "تحميل تزايدي (Incremental Load) يجلب جديدًا ومتغيرًا فقط بمفتاح ووقت تحديث، فيوفر وقتًا وكلفة. بعد متغير ببطء (SCD) يحفظ تاريخ مدينة عميل عند انتقاله إن احتاج تقرير تاريخيًا أمينًا.",
    ],
    explanationEn: [
      "OLTP is operational transaction processing: orders and payments, single rows, fast, strict consistency. OLAP is analytical processing: broad historical aggregations for reports. Mixing them on one database slows operations and complicates analysis.",
      "A warehouse is organised tables for analysis; a lake is cheap diverse raw files; a lakehouse combines open files with table governance and transactions. Choice by volume, variety, and team skills, not fashion.",
      "Medallion layers: bronze raw as arrived, silver clean and unified with types and keys, gold aggregated dashboard-ready with metric definitions. Each layer has responsibilities and tests; dashboards read gold, not raw.",
      "Incremental loading fetches only new and changed rows by key and update time, saving time and cost. A slowly changing dimension preserves customer city history on moves if historically faithful reporting needs it.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا، سطرًا سطرًا",
          en: "Start here: an easy example first, line by line",
        },
        paragraphs: {
          ar: [
            "ثلاث طبقات من خام لذهبي ولوحة تقرأ أخيرة فقط.",
            "شرح الأسطر بالترتيب: (1) برونزية خام كما وصل بلا تعديل مرجعًا. (2) فضية نظيفة بأنواع ومكرر مزال وصفوف مسواة. (3) ذهبية مجمعة بتعريف مقياس جاهزة لوحة. (4) لوحة تقرأ ذهبية فلا تعيد تنظيفًا بكل تقرير.",
            "انسخ المثال وشغّله كما هو، ثم غيّر قيمة واحدة فقط ولاحظ الفرق في المخرجات؛ هكذا تتحقق بنفسك أنك فهمت.",
          ],
          en: [
            "Three layers from raw to gold; dashboard reads last only.",
            "Line by line: (1) Bronze raw as received, unmodified reference. (2) Silver clean with types, duplicates removed, rows reconciled. (3) Gold aggregated with metric definition, dashboard-ready. (4) Dashboard reads gold, not re-cleaning in every report.",
            "Copy and run it as-is, then change exactly one value and watch the output change; that is how you verify your understanding.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Bronze: orders_raw (as received, 1,050 rows)\nSilver: orders_clean (typed, deduped, 1,000 rows)\nGold: sales_by_city_day (aggregated, metric-defined)\nDashboard reads: Gold only",
          explanation: {
            ar: "مثال صغير كامل يعمل من أول مرة.",
            en: "A small complete example that works first time.",
          },
          expectedOutput: "Raw -> clean -> gold, dashboard reads gold",
        },
      },
      {
        title: {
          ar: "تزايدي وتاريخ أبعاد",
          en: "Incremental loads and dimension history",
        },
        paragraphs: {
          ar: [
            "علامة مائية (Watermark) آخر وقت تحديث معالج؛ تحميل تالٍ يجلب أحدث منه مع هامش تأخر، ودمج بمفتاح يحدث أو يدخل. حذف مصدر يحتاج إشارة حذف صريحة وإلا يبقى شبحًا.",
            "عميل انتقل مدينة: تقرير تاريخي بمبيعات مدينة وقت شراء يحتاج نسخ بعد بتاريخ سريان، وتقرير حالي قد يعيد تصنيف ماضٍ بمدينة حالية. قرار تعريف يوثق.",
          ],
          en: [
            "A watermark is the last processed update time; next load fetches newer with a lateness margin, merging by key to update or insert. Source deletions need explicit delete signals or ghosts remain.",
            "A customer moved city: historical sales by city at purchase time needs dimension versions with effective dates; current reporting may reclassify past by current city. A definition decision, documented.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "MERGE INTO silver_orders AS target\nUSING bronze_orders_new AS source\nON target.order_id = source.order_id\nWHEN MATCHED THEN UPDATE SET amount = source.amount\nWHEN NOT MATCHED THEN INSERT (order_id, amount)\nVALUES (source.order_id, source.amount);",
          explanation: {
            ar: "دمج تزايدي بمفتاح طلب تحديثًا وإدخالًا.",
            en: "Incremental merge by order key, update and insert.",
          },
          expectedOutput:
            "Changed rows updated, new rows inserted, unchanged untouched",
        },
      },
      {
        title: {
          ar: "حوكمة طبقات واختبارات",
          en: "Layer governance and tests",
        },
        paragraphs: {
          ar: [
            "كل طبقة بمالك واختبارات: برونزية عدد ملفات وصفوف، وفضية أنواع ومفاتيح ومفقود، وذهبية تسوية مقاييس بمصدر. فشل اختبار يوقف ترقية طبقة تالية بصوت عالٍ.",
            "صلاحيات متدرجة: خام حساس لأقل فريق، وذهبية مجمعة أوسع نشرًا. طبقة ليست مجلدًا بل عقد ثقة.",
          ],
          en: [
            "Each layer has owner and tests: bronze file and row counts, silver types, keys, missing, gold metric reconciliation to source. Test failure stops promotion to next layer loudly.",
            "Graded permissions: sensitive raw for smallest team, aggregated gold wider publishing. A layer is not a folder but a trust contract.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'layers = {"bronze": 1050, "silver": 1000, "rejected": 50}\nprint(layers["silver"] + layers["rejected"] == layers["bronze"])',
          explanation: {
            ar: "تسوية فضية ومرفوض ببرونزية خام.",
            en: "Reconciling silver and rejected to bronze raw.",
          },
          expectedOutput: "True",
        },
        table: {
          title: {
            ar: "قرار: طبقة قراءة",
            en: "Decision: reading layer",
          },
          headers: {
            ar: ["المستهلك", "الطبقة", "لماذا"],
            en: ["Consumer", "Layer", "Why"],
          },
          rows: [
            {
              cellsAr: ["لوحة إدارة", "ذهبية", "مقاييس معرفة مجمعة"],
              cellsEn: [
                "Management dashboard",
                "Gold",
                "Defined aggregated metrics",
              ],
            },
            {
              cellsAr: [
                "تحليل استكشافي عالم بيانات",
                "فضية",
                "نظيف مرن بلا تجميع مسبق",
              ],
              cellsEn: [
                "Data scientist exploration",
                "Silver",
                "Clean flexible, not pre-aggregated",
              ],
            },
            {
              cellsAr: [
                "تدقيق مصدر وإعادة تشغيل",
                "برونزية",
                "خام مرجع كما وصل",
              ],
              cellsEn: [
                "Source audit and replay",
                "Bronze",
                "Raw reference as received",
              ],
            },
            {
              cellsAr: [
                "تقرير تاريخي بمدينة وقت شراء",
                "فضية وذهبية بتاريخ بعد",
                "أمانة زمنية",
              ],
              cellsEn: [
                "Historical report by city at purchase",
                "Silver/gold with dimension history",
                "Time faithfulness",
              ],
            },
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "لوحة تقرأ خامًا مباشرة",
          en: "Dashboard reading raw directly",
        },
        body: {
          ar: "كل تقرير يعيد تنظيفًا بأخطاء مختلفة.",
          en: "Every report re-cleans with different errors.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "تزايدي بلا إشارة حذف",
          en: "Incremental without delete signal",
        },
        body: {
          ar: "محذوف مصدر يبقى شبحًا بتقارير.",
          en: "Source-deleted rows remain ghosts in reports.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "تاريخ بعد يمحى بتحديث حالي",
          en: "Dimension history erased by current update",
        },
        body: {
          ar: "ماضٍ يعاد تصنيفه بلا قرار موثق.",
          en: "Past reclassified without documented decision.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: طبقة مناسبة",
          en: "Exercise 1: right layer",
        },
        prompt: {
          ar: "لوحة تنفيذية مبيعات بمدينة: أي طبقة تقرأ ولماذا؟",
          en: "Executive sales-by-city dashboard: which layer and why?",
        },
        requirements: {
          ar: ["ذهبية بمقاييس معرفة."],
          en: ["Gold with defined metrics."],
        },
        hint: {
          ar: "مجمع جاهز.",
          en: "Aggregated ready.",
        },
        solution: {
          language: "text",
          code: "تقرأ الذهبية لأنها مجمعة بتعريف مقياس موحد ومختبرة تسوية.",
          explanation: {
            ar: "ثقة متدرجة بطبقات.",
            en: "Graded trust by layers.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: علامة مائية",
          en: "Exercise 2: watermark",
        },
        prompt: {
          ar: "آخر تحديث معالج 08:00 وصفوف جديدة 07:30 متأخرة: خطر تحميل؟",
          en: "Last processed update 08:00, late new rows 07:30: load risk?",
        },
        requirements: {
          ar: ["هامش تأخر."],
          en: ["Lateness margin."],
        },
        hint: {
          ar: "قد تفوت متأخرة.",
          en: "Late rows may be missed.",
        },
        solution: {
          language: "text",
          code: "قد تفوت صفوف متأخرة قبل العلامة؛ استخدم هامش تأخر ودمجًا بمفتاح.",
          explanation: {
            ar: "تزايدي يحتاج هامشًا.",
            en: "Incremental needs a margin.",
          },
        },
      },
    ],
    takeawaysAr: [
      "OLTP تشغيل وOLAP تحليل يفصلان.",
      "برونزية خام وفضية نظيفة وذهبية مقاييس.",
      "لوحة تقرأ ذهبية لا خامًا.",
      "تزايدي بمفتاح وعلامة وهامش تأخر وحذف صريح.",
      "تاريخ بعد قرار تعريف تاريخي موثق.",
    ],
    takeawaysEn: [
      "OLTP operations and OLAP analysis are separated.",
      "Bronze raw, silver clean, gold metrics.",
      "Dashboard reads gold, not raw.",
      "Incremental by key, watermark, lateness margin, explicit deletes.",
      "Dimension history is a documented historical definition decision.",
    ],
    glossary: [
      {
        term: "OLTP",
        termAr: "معالجة معاملات تشغيلية",
        definition: {
          ar: "طلبات ودفع بصفوف مفردة سريعة.",
          en: "Orders and payments, single rows, fast.",
        },
      },
      {
        term: "OLAP",
        termAr: "معالجة تحليلية",
        definition: {
          ar: "تجميعات تاريخية واسعة لتقارير.",
          en: "Broad historical aggregations for reports.",
        },
      },
      {
        term: "Medallion layers",
        termAr: "طبقات ميدالية",
        definition: {
          ar: "برونزية خام وفضية نظيفة وذهبية جاهزة.",
          en: "Bronze raw, silver clean, gold ready.",
        },
      },
      {
        term: "Incremental load",
        termAr: "تحميل تزايدي",
        definition: {
          ar: "جلب جديد ومتغير فقط بمفتاح ووقت.",
          en: "Fetching only new and changed by key and time.",
        },
      },
      {
        term: "Slowly changing dimension",
        termAr: "بعد متغير ببطء",
        definition: {
          ar: "حفظ نسخ تاريخية لصفة بعد متغيرة.",
          en: "Preserving historical versions of a changing dimension attribute.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# Sanad Academy — medallion reconciliation\nlayers = {"bronze": 1050, "silver": 1000, "rejected": 50}\nprint(layers["silver"] + layers["rejected"] == layers["bronze"])',
    quiz: [
      {
        questionAr: "لوحات تقرأ خامًا وكل تقرير ينظف بطريقته. علاج معماري؟",
        questionEn:
          "Dashboards read raw and each report cleans its own way. Architectural remedy?",
        optionsAr: [
          "طبقات فضية وذهبية موحدة مختبرة",
          "رسوم أكثر",
          "ملفات أكثر",
          "مرشحات أخفى",
        ],
        optionsEn: [
          "Unified tested silver and gold layers",
          "More charts",
          "More files",
          "More hidden filters",
        ],
        answer: 0,
        explanationAr: "تنظيف مرة بطبقة ثقة.",
        explanationEn: "Clean once in a trust layer.",
      },
      {
        questionAr: "صف حذف من مصدر وبقي بتقرير تزايدي. نقص؟",
        questionEn:
          "Row deleted at source remains in incremental report. Missing?",
        optionsAr: [
          "علامة مائية أسرع",
          "إشارة حذف صريحة بتحميل",
          "بعد تاريخ",
          "لون لوحة",
        ],
        optionsEn: [
          "Faster watermark",
          "Explicit delete signal in load",
          "Date dimension",
          "Dashboard colour",
        ],
        answer: 1,
        explanationAr: "حذف يحتاج إشارة لا غيابًا.",
        explanationEn: "Deletion needs a signal, not absence.",
      },
      {
        questionAr: "عميل انتقل مدينة وتقرير تاريخي تغير ماضيه. قرار ناقص؟",
        questionEn:
          "Customer moved city and historical report past changed. Missing decision?",
        optionsAr: [
          "مقياس جديد",
          "مرشح مدينة",
          "تاريخ بعد بسريان أو إعادة تصنيف موثقة",
          "تحديث أسرع",
        ],
        optionsEn: [
          "New metric",
          "City filter",
          "Dimension history with effective dates or documented reclassification",
          "Faster refresh",
        ],
        answer: 2,
        explanationAr: "أمانة زمنية تعريف يوثق.",
        explanationEn: "Time faithfulness is a documented definition.",
      },
      {
        questionAr: "قاعدة طلبات تشغيلية تبطئ بلوحات تجميعية واسعة. فصل؟",
        questionEn:
          "Operational orders database slowed by broad aggregating dashboards. Separation?",
        optionsAr: [
          "مزيد لوحات عليها",
          "حذف فهارس تشغيل",
          "نشر عام",
          "مستودع أو نسخة تحليلية OLAP",
        ],
        optionsEn: [
          "More dashboards on it",
          "Delete operational indexes",
          "Public publish",
          "Warehouse or analytical OLAP replica",
        ],
        answer: 3,
        explanationAr: "تشغيل وتحليل يفصلان.",
        explanationEn: "Operations and analysis separate.",
      },
    ],
  },
  {
    slug: "data-quality-lineage-documentation",
    titleAr:
      "جودة البيانات والنسب والتوثيق (Data Quality & Lineage): ثقة تقاس لا تدعى",
    titleEn:
      "Data quality, lineage, and documentation: trust measured, not claimed",
    summaryAr:
      "اختبارات جودة آلية بأبعاد اكتمال ودقة وحداثة، نسب من مصدر للوحة، قاموس بيانات ومالك واتفاق مستوى خدمة.",
    summaryEn:
      "Automated quality tests across completeness, accuracy, and freshness, lineage from source to dashboard, data dictionary, owner, and service-level agreement.",
    duration: "90 دقيقة",
    source:
      "https://learn.microsoft.com/en-us/azure/purview/data-governance-overview",
    prerequisitesAr: [
      "متطلب سابق: الدرس السابق «مستودع البيانات وطبقاته (Warehouse & Medallion): خام ونظيف وذهبي بثقة متدرجة». لا تحتاج خلفية خارج هذا الكورس؛ كل مصطلح جديد يشرح عند أول ظهوره.",
      "موضع الدرس: ذكاء الأعمال ضمن تحليل وهندسة البيانات، الدرس 10 من 21 بترتيب من الأساس إلى الاحتراف.",
    ],
    prerequisitesEn: [
      "Prerequisite: previous lesson “Data warehouse and medallion layers: raw, clean, and gold with graded trust”. No background outside this course is needed; every new term is explained at first use.",
      "Placement: Business intelligence within data analysis and engineering, lesson 10 of 21, ordered from foundations to professional practice.",
    ],
    objectivesAr: [
      "قياس جودة بأبعاد اكتمال وصحة وحداثة واتساق.",
      "كتابة اختبارات بيانات آلية بعتبات وإنذارات.",
      "تتبع نسب مقياس من مصدر لتحويل للوحة.",
      "بناء قاموس بيانات بتعريفات ومالكين.",
      "اتفاق مستوى خدمة تحديث وجودة مع مستهلكين.",
    ],
    objectivesEn: [
      "Measure quality across completeness, validity, freshness, and consistency.",
      "Write automated data tests with thresholds and alerts.",
      "Trace metric lineage from source through transformation to dashboard.",
      "Build a data dictionary with definitions and owners.",
      "Agree a refresh and quality service level with consumers.",
    ],
    explanationAr: [
      "جودة بيانات (Data Quality) أبعاد: اكتمال لا مفقود مهم، وصحة قيم ضمن قواعد، واتساق بين مصادر، وحداثة تحديث، وفرادة مفاتيح. رقم جودة واحد يخفي أي بعد انكسر؛ قس كل بعد.",
      "اختبار بيانات (Data Test) قاعدة آلية تفشل بصوت: مبلغ لا سالب بطلب مكتمل، ومفتاح فريد، وصفوف اليوم ضمن نطاق متوقع. فشل يوقف نشرًا أو ينذر مالكًا قبل إدارة ترى رقمًا فاسدًا.",
      "نسب بيانات (Lineage) خريطة من مصدر عبر تحويلات ومقاييس إلى لوحات مستهلكة. عند كسر مصدر تعرف أي لوحات تأثرت ومن تنذر، وعند رقم مشكوك تتبع أصله خطوة خطوة.",
      "قاموس بيانات (Data Dictionary) تعريف كل جدول وعمود ومقياس بمالك وحساسية ومثال. توثيق بلا مالك وتحديث يتحول أرشيفًا كاذبًا؛ راجعه مع كل تغيير مخطط.",
    ],
    explanationEn: [
      "Data quality dimensions: completeness with no important missing, validity within rules, consistency across sources, freshness of refresh, and key uniqueness. One quality score hides which dimension broke; measure each.",
      "A data test is an automated rule failing loudly: amount not negative on completed orders, key unique, today's rows within expected range. Failure stops publishing or alerts owner before management sees a corrupt number.",
      "Lineage maps source through transformations and measures to consuming dashboards. When a source breaks you know affected dashboards and whom to alert; when a number is doubted you trace its origin step by step.",
      "A data dictionary defines every table, column, and measure with owner, sensitivity, and example. Documentation without owner and updates becomes a false archive; review it with every schema change.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا، سطرًا سطرًا",
          en: "Start here: an easy example first, line by line",
        },
        paragraphs: {
          ar: [
            "اختبارا جودة صغيران: فرادة مفتاح ومبلغ لا سالب.",
            "شرح الأسطر بالترتيب: (1) ثلاثة صفوف فيها معرف مكرر ومبلغ سالب. (2) معرفات قائمة وset فريدة تكشف تكرارًا. (3) نعرض عدد صفوف وفريدة: 3 مقابل 2. (4) تصفية مبلغ سالب تعرض صفًا مخالف قاعدة.",
            "انسخ المثال وشغّله كما هو، ثم غيّر قيمة واحدة فقط ولاحظ الفرق في المخرجات؛ هكذا تتحقق بنفسك أنك فهمت.",
          ],
          en: [
            "Two small quality tests: key uniqueness and non-negative amount.",
            "Line by line: (1) Three rows with duplicated id and negative amount. (2) Ids list and unique set reveal duplication. (3) Print row and unique counts: 3 versus 2. (4) Filtering negative amount shows rule-violating row.",
            "Copy and run it as-is, then change exactly one value and watch the output change; that is how you verify your understanding.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'rows = [{"id": 1, "amount": 120}, {"id": 2, "amount": -5}, {"id": 2, "amount": 90}]\nids = [r["id"] for r in rows]\nprint(len(ids), len(set(ids)))\nprint([r for r in rows if r["amount"] < 0])',
          explanation: {
            ar: "مثال صغير كامل يعمل من أول مرة.",
            en: "A small complete example that works first time.",
          },
          expectedOutput: "3 2\n[{'id': 2, 'amount': -5}]",
        },
      },
      {
        title: {
          ar: "اختبارات بعتبات وإنذار مالك",
          en: "Tests with thresholds and owner alerts",
        },
        paragraphs: {
          ar: [
            "اختبار حداثة: آخر تحديث قبل أكثر من ساعتين بموعد لوحة صباحية إنذار. اختبار حجم: صفوف يوم خارج نطاق تاريخي معتاد تحقيق قبل نشر.",
            "كل اختبار بمالك وخطوة إصلاح وخطورة: موقف نشر لفساد مقياس رئيسي، ومنذر لانحراف خفيف. إنذارات بلا مالك ضجيج يتجاهل.",
          ],
          en: [
            "Freshness test: last refresh over two hours before morning dashboard alerts. Volume test: today's rows outside usual historical range investigates before publishing.",
            "Every test has owner, fix step, and severity: publish-blocking for core metric corruption, warning for mild drift. Alerts without owners are ignored noise.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "expected = (4000, 6000)\ntoday_rows = 300\nprint(expected[0] <= today_rows <= expected[1])",
          explanation: {
            ar: "حجم صفوف اليوم خارج نطاق متوقع يفشل اختبارًا.",
            en: "Today's row volume outside expected range fails test.",
          },
          expectedOutput: "False",
        },
      },
      {
        title: {
          ar: "نسب وقاموس واتفاق خدمة",
          en: "Lineage, dictionary, and service agreement",
        },
        paragraphs: {
          ar: [
            "نسب مقياس مبيعات: نظام طلبات إلى برونزية إلى فضية تنظيف إلى ذهبية تجميع إلى لوحة إدارة. كسر بفضية ينذر مالكي لوحات ذهبية مستهلكة فورًا.",
            "اتفاق مستوى خدمة: تحديث يومي 08:00 واكتمال 99% وإصلاح كسر رئيسي بأربع ساعات. وعد معلن يقاس لا أمنية فريق.",
          ],
          en: [
            "Sales metric lineage: orders system to bronze to silver cleaning to gold aggregation to management dashboard. A silver break alerts owners of consuming gold dashboards immediately.",
            "Service-level agreement: daily 08:00 refresh, 99% completeness, core break fixed in four hours. A declared promise measured, not a team wish.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Lineage: Orders DB -> Bronze -> Silver clean -> Gold sales_by_city -> Exec dashboard\nOwner: BI team | SLA: daily 08:00, completeness >= 99%",
          explanation: {
            ar: "نسب مقياس ومالك واتفاق خدمة بسطرين.",
            en: "Metric lineage, owner, and SLA in two lines.",
          },
          expectedOutput:
            "Impact of a source break is traceable to dashboards and owners",
        },
        table: {
          title: {
            ar: "قرار: بعد جودة",
            en: "Decision: quality dimension",
          },
          headers: {
            ar: ["العرض", "البعد", "اختبار"],
            en: ["Symptom", "Dimension", "Test"],
          },
          rows: [
            {
              cellsAr: ["مدينة فارغة بكثرة", "اكتمال", "نسبة مفقود بعتبة"],
              cellsEn: [
                "City often blank",
                "Completeness",
                "Missing-rate threshold",
              ],
            },
            {
              cellsAr: ["مبلغ سالب مكتمل", "صحة", "قاعدة مبلغ لا سالب"],
              cellsEn: [
                "Negative completed amount",
                "Validity",
                "Non-negative amount rule",
              ],
            },
            {
              cellsAr: ["لوحة أمس لم تحدث", "حداثة", "آخر تحديث مقابل موعد"],
              cellsEn: [
                "Dashboard not refreshed",
                "Freshness",
                "Last refresh versus schedule",
              ],
            },
            {
              cellsAr: ["معرف طلب مكرر", "فرادة", "عد مميز يساوي صفوفًا"],
              cellsEn: [
                "Duplicated order id",
                "Uniqueness",
                "Distinct count equals rows",
              ],
            },
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "رقم جودة واحد يخفي بعدًا مكسورًا",
          en: "One quality score hiding broken dimension",
        },
        body: {
          ar: "قس اكتمالًا وصحة وحداثة منفصلة.",
          en: "Measure completeness, validity, freshness separately.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "إنذار بلا مالك وإصلاح",
          en: "Alert without owner and fix",
        },
        body: {
          ar: "ضجيج يتجاهل حتى كارثة رقم.",
          en: "Noise ignored until a number disaster.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "توثيق لا يحدث مع مخطط",
          en: "Documentation not updated with schema",
        },
        body: {
          ar: "قاموس كاذب أخطر من غيابه.",
          en: "False dictionary is more dangerous than none.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: اختبار فرادة",
          en: "Exercise 1: uniqueness test",
        },
        prompt: {
          ar: "معرفات [1,2,2,3]: هل فريدة؟",
          en: "Ids [1,2,2,3]: unique?",
        },
        requirements: {
          ar: ["مقارنة عد وفريد."],
          en: ["Compare count and distinct."],
        },
        hint: {
          ar: "4 مقابل 3.",
          en: "4 versus 3.",
        },
        solution: {
          language: "python",
          code: "ids = [1, 2, 2, 3]\nprint(len(ids) == len(set(ids)))",
          explanation: {
            ar: "ليست فريدة.",
            en: "Not unique.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: نسب مقياس",
          en: "Exercise 2: metric lineage",
        },
        prompt: {
          ar: "اكتب نسب مقياس هامش من مصدر للوحة بأربع خطوات.",
          en: "Write margin metric lineage source to dashboard in four steps.",
        },
        requirements: {
          ar: ["مصدر وتحويل وتجميع ولوحة."],
          en: ["Source, transform, aggregate, dashboard."],
        },
        hint: {
          ar: "سلسلة أسهم.",
          en: "Arrow chain.",
        },
        solution: {
          language: "text",
          code: "نظام طلبات -> فضية نظيفة -> ذهبية هامش بمدينة -> لوحة إدارة",
          explanation: {
            ar: "أصل مقياس قابل تتبع.",
            en: "Traceable metric origin.",
          },
        },
      },
    ],
    takeawaysAr: [
      "جودة أبعاد تقاس منفصلة لا رقمًا واحدًا.",
      "اختبار آلي يفشل بصوت قبل إدارة.",
      "نسب يربط كسر مصدر بلوحات متأثرة.",
      "قاموس بمالك يحدث مع مخطط.",
      "اتفاق خدمة وعد تحديث وجودة يقاس.",
    ],
    takeawaysEn: [
      "Quality dimensions measured separately, not one score.",
      "Automated test fails loudly before management.",
      "Lineage links source break to affected dashboards.",
      "Dictionary with owner updates with schema.",
      "SLA is a measured refresh and quality promise.",
    ],
    glossary: [
      {
        term: "Completeness",
        termAr: "اكتمال",
        definition: {
          ar: "غياب مفقود مهم ضمن عتبة.",
          en: "No important missing within threshold.",
        },
      },
      {
        term: "Freshness",
        termAr: "حداثة",
        definition: {
          ar: "قرب آخر تحديث من موعد معلن.",
          en: "Closeness of last refresh to declared schedule.",
        },
      },
      {
        term: "Data test",
        termAr: "اختبار بيانات",
        definition: {
          ar: "قاعدة آلية تفشل عند كسر جودة.",
          en: "Automated rule failing on quality break.",
        },
      },
      {
        term: "Lineage",
        termAr: "نسب بيانات",
        definition: {
          ar: "خريطة مصدر لتحويل لمقياس للوحة.",
          en: "Map of source to transform to measure to dashboard.",
        },
      },
      {
        term: "Data dictionary",
        termAr: "قاموس بيانات",
        definition: {
          ar: "تعريفات جداول وأعمدة ومقاييس بمالكين.",
          en: "Definitions of tables, columns, measures with owners.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# Sanad Academy — quality tests: uniqueness and validity\nrows = [{"id": 1, "amount": 120}, {"id": 2, "amount": -5}, {"id": 2, "amount": 90}]\nids = [r["id"] for r in rows]\nprint(len(ids), len(set(ids)))\nprint([r for r in rows if r["amount"] < 0])',
    quiz: [
      {
        questionAr: "لوحة صباحية ببيانات أمس ولم ينذر أحد. بعد جودة ناقص؟",
        questionEn:
          "Morning dashboard with yesterday's data, nobody alerted. Missing quality dimension?",
        optionsAr: [
          "اكتمال مدينة",
          "حداثة واختبار موعد تحديث",
          "فرادة مفتاح",
          "لون رسم",
        ],
        optionsEn: [
          "City completeness",
          "Freshness and refresh-schedule test",
          "Key uniqueness",
          "Chart colour",
        ],
        answer: 1,
        explanationAr: "موعد تحديث يقاس وينذر.",
        explanationEn: "Refresh schedule is measured and alerts.",
      },
      {
        questionAr: "مصدر كسر ولا تعرف لوحات متأثرة. نقص؟",
        questionEn: "Source broke and affected dashboards unknown. Missing?",
        optionsAr: [
          "مقياس جديد",
          "مرشح أسرع",
          "نسب بيانات من مصدر للوحات",
          "بطاقة أكبر",
        ],
        optionsEn: [
          "New metric",
          "Faster filter",
          "Lineage from source to dashboards",
          "Bigger card",
        ],
        answer: 2,
        explanationAr: "خريطة أثر تحدد مستهلكين.",
        explanationEn: "Impact map identifies consumers.",
      },
      {
        questionAr: "رقم جودة 98% وحداثة منهارة. مشكلة قياس؟",
        questionEn:
          "Quality score 98% while freshness collapsed. Measurement problem?",
        optionsAr: [
          "جودة ممتازة",
          "اكتمال عالٍ",
          "لا مشكلة",
          "رقم واحد يخفي بعدًا مكسورًا",
        ],
        optionsEn: [
          "Excellent quality",
          "High completeness",
          "No problem",
          "One score hides broken dimension",
        ],
        answer: 3,
        explanationAr: "أبعاد منفصلة أصدق.",
        explanationEn: "Separate dimensions are honester.",
      },
      {
        questionAr: "إنذارات جودة بلا مالك تتجاهل يوميًا. علاج؟",
        questionEn: "Quality alerts without owner ignored daily. Remedy?",
        optionsAr: [
          "مالك وخطورة وخطوة إصلاح لكل اختبار",
          "إنذارات أكثر",
          "حذف اختبارات",
          "لوحة أجمل",
        ],
        optionsEn: [
          "Owner, severity, and fix step per test",
          "More alerts",
          "Delete tests",
          "Prettier dashboard",
        ],
        answer: 0,
        explanationAr: "إنذار بلا مسؤول ضجيج.",
        explanationEn: "Alert without accountable owner is noise.",
      },
    ],
  },
  {
    slug: "row-level-security-governance-bi",
    titleAr:
      "أمن الصفوف والحوكمة (RLS & Governance): من يرى ماذا ولماذا وبأي دليل",
    titleEn:
      "Row-level security and governance: who sees what, why, and with what evidence",
    summaryAr:
      "صلاحيات مساحة عمل ولوحة وصف، أمن صفوف بمدينة وفريق، بيانات حساسة وإخفاء، وتدقيق وصول ومراجعة دورية.",
    summaryEn:
      "Workspace, dashboard, and row permissions, row-level security by city and team, sensitive data and masking, and access auditing with periodic review.",
    duration: "95 دقيقة",
    source:
      "https://learn.microsoft.com/en-us/power-bi/enterprise/service-admin-rls",
    prerequisitesAr: [
      "متطلب سابق: الدرس السابق «جودة البيانات والنسب والتوثيق (Data Quality & Lineage): ثقة تقاس لا تدعى». لا تحتاج خلفية خارج هذا الكورس؛ كل مصطلح جديد يشرح عند أول ظهوره.",
      "موضع الدرس: ذكاء الأعمال ضمن تحليل وهندسة البيانات، الدرس 11 من 21 بترتيب من الأساس إلى الاحتراف.",
    ],
    prerequisitesEn: [
      "Prerequisite: previous lesson “Data quality, lineage, and documentation: trust measured, not claimed”. No background outside this course is needed; every new term is explained at first use.",
      "Placement: Business intelligence within data analysis and engineering, lesson 11 of 21, ordered from foundations to professional practice.",
    ],
    objectivesAr: [
      "تمييز صلاحيات مساحة ولوحة ونموذج وصف.",
      "بناء أمن صفوف بمدينة أو فريق واختباره كمستخدم.",
      "تصنيف حساسية بيانات وإخفاء معرفات.",
      "تدقيق وصول ومراجعة صلاحيات دورية.",
      "أقل امتياز بلا كسر عمل مشروع.",
    ],
    objectivesEn: [
      "Distinguish workspace, dashboard, model, and row permissions.",
      "Build row-level security by city or team and test as user.",
      "Classify data sensitivity and mask identifiers.",
      "Audit access and review permissions periodically.",
      "Least privilege without breaking legitimate work.",
    ],
    explanationAr: [
      "أمن صفوف (Row-Level Security) مرشح صلاحية يرى به مدير مدينة صفوف مدينته فقط رغم لوحة واحدة للجميع. يعرف بأدوار وقواعد على أبعاد ويختبر بعرض كمستخدم لا بثقة مصمم.",
      "طبقات صلاحية: مساحة عمل نشر، وتقرير عرض، ونموذج بيانات بناء، وصف رؤية. منح تحرير نموذج لمن يحتاج عرضًا فقط امتياز زائد يخاطر بمقاييس ومصادر.",
      "حساسية بيانات: عام وداخلي وسري وشخصي. معرف عميل وبريد وهاتف لا تحتاجها لوحة مبيعات بمدينة؛ إخفاء (Masking) أو تجميع يقلل خطر تسرب بلا فقد قرار.",
      "حوكمة (Governance) مالكون وسياسات وتدقيق ومراجعة دورية: من وصل لماذا ومتى، ومن غادر فريقًا تزال صلاحيته. صلاحية قديمة منسية باب تسرب صامت.",
    ],
    explanationEn: [
      "Row-level security is a permission filter letting a city manager see only their city's rows despite one dashboard for all. It is defined by roles and rules on dimensions and tested by viewing as user, not designer confidence.",
      "Permission layers: workspace publishing, report viewing, data-model building, and row visibility. Granting model edit to someone needing only viewing is excess privilege risking measures and sources.",
      "Data sensitivity: public, internal, confidential, personal. Customer id, email, and phone are not needed by a city sales dashboard; masking or aggregation reduces leak risk without losing decision value.",
      "Governance is owners, policies, auditing, and periodic review: who accessed what and when, and leavers' permissions removed. Forgotten old permission is a silent leak door.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا، سطرًا سطرًا",
          en: "Start here: an easy example first, line by line",
        },
        paragraphs: {
          ar: [
            "محاكاة أمن صفوف: مدير قاهرة يرى صف مدينته فقط.",
            "شرح الأسطر بالترتيب: (1) مدينة مستخدم حالي من هويته لا اختيار لوحة. (2) صفا مبيعات مدينتين في نموذج واحد. (3) تصفية صلاحية تبقي صف مدينة مستخدم فقط. (4) نعرض مرئيًا واحدًا رغم وجود صف آخر مخفي.",
            "انسخ المثال وشغّله كما هو، ثم غيّر قيمة واحدة فقط ولاحظ الفرق في المخرجات؛ هكذا تتحقق بنفسك أنك فهمت.",
          ],
          en: [
            "Row-security simulation: Cairo manager sees only their city row.",
            "Line by line: (1) Current user's city from identity, not dashboard choice. (2) Two city sales rows in one model. (3) Permission filter keeps only user's city row. (4) Print one visible row despite another hidden row.",
            "Copy and run it as-is, then change exactly one value and watch the output change; that is how you verify your understanding.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'user_city = "Cairo"\nrows = [{"city": "Cairo", "sales": 270}, {"city": "Giza", "sales": 90}]\nvisible = [r for r in rows if r["city"] == user_city]\nprint(visible)',
          explanation: {
            ar: "مثال صغير كامل يعمل من أول مرة.",
            en: "A small complete example that works first time.",
          },
          expectedOutput: "[{'city': 'Cairo', 'sales': 270}]",
        },
      },
      {
        title: {
          ar: "أدوار واختبار كمستخدم",
          en: "Roles and testing as user",
        },
        paragraphs: {
          ar: [
            "دور مدير مدينة بقاعدة مدينة تساوي مدينة مستخدم من جدول صلاحيات، ودور إدارة عامة بلا مرشح صف. مستخدم بلا دور معين يجب أن يرى لا شيء لا كل شيء افتراضيًا آمنًا.",
            "اختبر بعرض كمستخدم لكل دور وحالة حدية: مدير بمدينتين، ومغادر فريق، ومستخدم جديد بلا تعيين. أمن لا يختبر ادعاء.",
          ],
          en: [
            "City-manager role with rule city equals user city from a permissions table, and general-management role with no row filter. A user with no assigned role should see nothing, not everything, as safe default.",
            "Test view-as-user for every role and edge case: manager of two cities, team leaver, new unassigned user. Untested security is a claim.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Role: CityManager\nRule: DimCity[city] = USERCITY()\nTest as cairo.manager: sees Cairo only\nTest as unassigned user: sees no rows",
          explanation: {
            ar: "دور أمن صفوف واختبارا مستخدم حديان.",
            en: "Row-security role and two edge-case user tests.",
          },
          expectedOutput: "RLS verified as user, safe default denies",
        },
      },
      {
        title: {
          ar: "حساسية وإخفاء وتدقيق",
          en: "Sensitivity, masking, and audit",
        },
        paragraphs: {
          ar: [
            "لوحة مبيعات بمدينة تجمع بلا معرف عميل؛ تحقيق شكوى فردية بصلاحية أضيق وغرض موثق. أقل بيانات لازمة يطبق على أعمدة وصفوف معًا.",
            "سجل تدقيق وصول وتصدير يراجع دوريًا، وصلاحيات تراجع ربعيًا مع مالك بيانات. تصدير جماعي لبيانات سرية ينذر لا يمر صامتًا.",
          ],
          en: [
            "City sales dashboard aggregates without customer id; individual complaint investigation uses narrower permission and documented purpose. Minimum necessary data applies to columns and rows together.",
            "Access and export audit logs are reviewed periodically, permissions quarterly with data owner. Bulk export of confidential data alerts, not passes silently.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'email = "sara@example.com"\nmasked = email[0] + "***@" + email.split("@")[1]\nprint(masked)',
          explanation: {
            ar: "إخفاء بريد مع بقاء نطاق للتحليل العام.",
            en: "Masking email while keeping domain for general analysis.",
          },
          expectedOutput: "s***@example.com",
        },
        table: {
          title: {
            ar: "قرار: صلاحية",
            en: "Decision: permission",
          },
          headers: {
            ar: ["الحاجة", "المنح", "لماذا"],
            en: ["Need", "Grant", "Why"],
          },
          rows: [
            {
              cellsAr: ["عرض لوحة فقط", "مشاهد تقرير بدور صف", "أقل امتياز"],
              cellsEn: [
                "View dashboard only",
                "Report viewer with row role",
                "Least privilege",
              ],
            },
            {
              cellsAr: [
                "بناء مقاييس نموذج",
                "محرر نموذج محدود مساحة",
                "عمل مشروع بلا نشر عام",
              ],
              cellsEn: [
                "Build model measures",
                "Model editor in limited workspace",
                "Legitimate work without broad publishing",
              ],
            },
            {
              cellsAr: ["مدير مدينة", "أمن صفوف بمدينته", "رؤية نطاق مسؤولية"],
              cellsEn: [
                "City manager",
                "Row security by their city",
                "Responsibility scope visibility",
              ],
            },
            {
              cellsAr: [
                "تحقيق فردي حساس",
                "صلاحية مؤقتة موثقة غرض",
                "حاجة استثنائية تنتهي",
              ],
              cellsEn: [
                "Sensitive individual investigation",
                "Temporary documented-purpose permission",
                "Exceptional need expires",
              ],
            },
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "افتراضي يرى كل شيء بلا دور",
          en: "Default seeing everything without role",
        },
        body: {
          ar: "نسيان تعيين يصبح تسربًا؛ امنع افتراضيًا.",
          en: "Forgotten assignment becomes leak; deny by default.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "أمن صفوف بلا اختبار كمستخدم",
          en: "Row security without view-as-user test",
        },
        body: {
          ar: "قاعدة خاطئة ترى مدنًا أخرى بصمت.",
          en: "Wrong rule sees other cities silently.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "صلاحيات مغادرين منسية",
          en: "Forgotten leaver permissions",
        },
        body: {
          ar: "باب قديم مفتوح لبيانات سرية.",
          en: "Old door open to confidential data.",
        },
      },
      {
        "kind": "security",
        "title": {
          "ar": "أمن وخصوصية: إخفاء صفحة لا يساوي أمن الصفوف",
          "en": "Security and privacy: hiding a page is not row-level security"
        },
        "body": {
          "ar": "إخفاء زر أو صفحة عن مستخدم لا يمنعه من الوصول للبيانات بطرق أخرى؛ الحماية الحقيقية تُفرض عند مصدر البيانات نفسه بقواعد أمن على مستوى الصف تربط كل مستخدم بمنطقته أو قسمه. اختبر دائمًا بحساب مستخدم عادي لا بحسابك المسؤول، فما تراه أنت ليس ما يجب أن يراه غيرك، والخطأ هنا يعرّض رواتب أو مبيعات فروع كاملة.",
          "en": "Hiding a button or page from a user does not stop them reaching the data other ways; real protection is enforced at the data source itself with row-level security rules binding each user to their region or department. Always test with an ordinary user account, not your admin account, because what you see is not what others should see, and a mistake here exposes salaries or whole branches' sales."
        }
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: مرئي مستخدم",
          en: "Exercise 1: user visibility",
        },
        prompt: {
          ar: "مدير جيزة وصفوف قاهرة وجيزة: ماذا يرى بأمن صفوف؟",
          en: "Giza manager, Cairo and Giza rows: what is visible under RLS?",
        },
        requirements: {
          ar: ["صف مدينته فقط."],
          en: ["Only their city row."],
        },
        hint: {
          ar: "جيزة فقط.",
          en: "Giza only.",
        },
        solution: {
          language: "text",
          code: "يرى صف الجيزة فقط، وصف القاهرة مخفي بقاعدة دور مدير مدينة.",
          explanation: {
            ar: "أمن صفوف بنطاق مسؤولية.",
            en: "Row security by responsibility scope.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: إخفاء هاتف",
          en: "Exercise 2: mask phone",
        },
        prompt: {
          ar: "اخفِ هاتفًا بإبقاء آخر رقمين فقط كمثال.",
          en: "Mask a phone keeping only last two digits as example.",
        },
        requirements: {
          ar: ["نجوم وآخر رقمين."],
          en: ["Stars and last two digits."],
        },
        hint: {
          ar: "***78.",
          en: "***78.",
        },
        solution: {
          language: "python",
          code: 'phone = "01001234578"\nprint("***" + phone[-2:])',
          explanation: {
            ar: "إخفاء يقلل حساسية.",
            en: "Masking reduces sensitivity.",
          },
        },
      },
    ],
    takeawaysAr: [
      "أمن صفوف لوحة واحدة ورؤية بنطاق دور.",
      "امنع افتراضيًا واختبر كمستخدم.",
      "أقل امتياز وبيانات لازمة أعمدة وصفوفًا.",
      "حساسية وإخفاء قبل نشر واسع.",
      "تدقيق ومراجعة دورية يغلقان أبوابًا قديمة.",
    ],
    takeawaysEn: [
      "Row security: one dashboard, role-scoped visibility.",
      "Deny by default and test as user.",
      "Least privilege and necessary data in columns and rows.",
      "Sensitivity and masking before broad publishing.",
      "Audit and periodic review close old doors.",
    ],
    glossary: [
      {
        term: "Row-level security",
        termAr: "أمن صفوف",
        definition: {
          ar: "مرشح صلاحية يحدد صفوفًا مرئية بدور.",
          en: "Permission filter limiting visible rows by role.",
        },
      },
      {
        term: "Least privilege",
        termAr: "أقل امتياز",
        definition: {
          ar: "منح أدنى صلاحية لعمل مشروع فقط.",
          en: "Granting minimum permission for legitimate work only.",
        },
      },
      {
        term: "Masking",
        termAr: "إخفاء بيانات",
        definition: {
          ar: "استبدال حساس بنجوم أو تجميع.",
          en: "Replacing sensitive values with stars or aggregation.",
        },
      },
      {
        term: "Governance",
        termAr: "حوكمة بيانات",
        definition: {
          ar: "مالكون وسياسات وتدقيق ومراجعة صلاحيات.",
          en: "Owners, policies, audit, and permission review.",
        },
      },
      {
        term: "Audit log",
        termAr: "سجل تدقيق",
        definition: {
          ar: "سجل من وصل وصدّر ماذا ومتى.",
          en: "Record of who accessed and exported what and when.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# Sanad Academy — row-level security simulation\nuser_city = "Cairo"\nrows = [{"city": "Cairo", "sales": 270}, {"city": "Giza", "sales": 90}]\nvisible = [r for r in rows if r["city"] == user_city]\nprint(visible)',
    quiz: [
      {
        questionAr: "مستخدم جديد بلا دور يرى كل المدن. خلل أمني؟",
        questionEn: "New user with no role sees all cities. Security flaw?",
        optionsAr: [
          "أمن صفوف قوي",
          "اختبار كمستخدم",
          "افتراضي سماح بدل منع",
          "أقل امتياز",
        ],
        optionsEn: [
          "Strong RLS",
          "View-as-user test",
          "Default allow instead of deny",
          "Least privilege",
        ],
        answer: 2,
        explanationAr: "امنع افتراضيًا آمنًا.",
        explanationEn: "Deny by default safely.",
      },
      {
        questionAr: "لوحة مبيعات بمدينة تحمل بريد كل عميل. مبدأ منتهك؟",
        questionEn:
          "City sales dashboard carries every customer email. Violated principle?",
        optionsAr: [
          "سياق تصفية",
          "حبيبية",
          "حداثة",
          "أقل بيانات لازمة وحساسية",
        ],
        optionsEn: [
          "Filter context",
          "Grain",
          "Freshness",
          "Minimum necessary data and sensitivity",
        ],
        answer: 3,
        explanationAr: "تجميع بلا معرفات يكفي قرارًا.",
        explanationEn: "Aggregation without identifiers suffices for decision.",
      },
      {
        questionAr: "مدير مدينة رأى مدينة أخرى ولم يختبر دور. درس؟",
        questionEn: "City manager saw another city; role was untested. Lesson?",
        optionsAr: [
          "أمن يختبر بعرض كمستخدم وحالات حدية",
          "لوحة أجمل",
          "مقياس جديد",
          "مرشح أخفى",
        ],
        optionsEn: [
          "Security is tested view-as-user with edge cases",
          "Prettier dashboard",
          "New measure",
          "More hidden filter",
        ],
        answer: 0,
        explanationAr: "أمن غير مختبر ادعاء.",
        explanationEn: "Untested security is a claim.",
      },
      {
        questionAr: "صلاحية موظف غادر منذ سنة ما تزال فعالة. حوكمة ناقصة؟",
        questionEn:
          "Leaver permission from a year ago still active. Missing governance?",
        optionsAr: [
          "بعد تاريخ",
          "مراجعة دورية وإزالة مغادرين",
          "ترميز أحادي",
          "تجميع ذهبي",
        ],
        optionsEn: [
          "Date dimension",
          "Periodic review and leaver removal",
          "One-hot encoding",
          "Gold aggregation",
        ],
        answer: 1,
        explanationAr: "باب قديم مفتوح بصمت.",
        explanationEn: "Old door silently open.",
      },
    ],
  },
  {
    slug: "bi-performance-aggregations-incremental-refresh",
    titleAr: "أداء BI والتجميعات (Performance): لوحة سريعة بلا مقاييس خاطئة",
    titleEn:
      "BI performance and aggregations: a fast dashboard without wrong measures",
    summaryAr:
      "تشخيص بطء لوحة، تقليل أعمدة وصفوف، جداول تجميع، تحديث تزايدي وتقسيم، وذاكرة مؤقتة بحداثة معلنة.",
    summaryEn:
      "Diagnosing dashboard slowness, reducing columns and rows, aggregation tables, incremental refresh and partitioning, and caching with declared freshness.",
    duration: "95 دقيقة",
    source:
      "https://learn.microsoft.com/en-us/power-bi/guidance/power-bi-optimization",
    prerequisitesAr: [
      "متطلب سابق: الدرس السابق «أمن الصفوف والحوكمة (RLS & Governance): من يرى ماذا ولماذا وبأي دليل». لا تحتاج خلفية خارج هذا الكورس؛ كل مصطلح جديد يشرح عند أول ظهوره.",
      "موضع الدرس: ذكاء الأعمال ضمن تحليل وهندسة البيانات، الدرس 12 من 21 بترتيب من الأساس إلى الاحتراف.",
    ],
    prerequisitesEn: [
      "Prerequisite: previous lesson “Row-level security and governance: who sees what, why, and with what evidence”. No background outside this course is needed; every new term is explained at first use.",
      "Placement: Business intelligence within data analysis and engineering, lesson 12 of 21, ordered from foundations to professional practice.",
    ],
    objectivesAr: [
      "تشخيص بطء بمقياس واستعلام ونموذج وعرض.",
      "تقليل نموذج بأعمدة وصفوف وحبيبية مناسبة.",
      "بناء جدول تجميع لمقاييس متكررة بلا كسر تفاصيل.",
      "تحديث تزايدي وتقسيم تاريخي بحدود واضحة.",
      "موازنة ذاكرة مؤقتة وحداثة معلنة لقارئ.",
    ],
    objectivesEn: [
      "Diagnose slowness across measure, query, model, and visual.",
      "Shrink model with suitable columns, rows, and grain.",
      "Build aggregation table for repeated measures without breaking details.",
      "Incremental refresh and historical partitioning with clear bounds.",
      "Balance caching and declared freshness for readers.",
    ],
    explanationAr: [
      "بطء لوحة أسبابه مقياس معقد، أو نموذج ضخم بأعمدة نصية عالية فرادة، أو استعلام مصدر ثقيل، أو رسوم كثيرة بنقاط ضخمة. قس قبل علاج: زمن تحديث وزمن استعلام وزمن عرض منفصلة.",
      "أعمدة عالية فرادة كمعرف طلب ونص حر تضخم نموذجًا وتبطئ ضغطًا. احذف غير لازم، وافصل تفاصيل نادرة بجدول تنقيب، واجمع تاريخيًا قديمًا بحبيبية شهر إن لم تحتج يومًا.",
      "جدول تجميع (Aggregation Table) ملخص مسبق بمبيعات مدينة وشهر يجيب أسئلة متكررة سريعًا، مع رجوع لتفاصيل عند سؤال أدق. تجميع يخالف تعريف مقياس يسرع خطأً؛ تسوية شرط.",
      "تحديث تزايدي يقسم تاريخًا أجزاء ويحدث حديثًا فقط، وتقسيم (Partitioning) يعالج جزءًا لا كل تاريخ. حداثة معلنة بوقت آخر تحديث حتى لا يقرأ مخزن مؤقت قديم كحي.",
    ],
    explanationEn: [
      "Dashboard slowness causes: complex measure, huge model with high-cardinality text columns, heavy source query, or many visuals with huge points. Measure before treating: refresh, query, and render times separately.",
      "High-cardinality columns such as order id and free text bloat models and slow compression. Remove unneeded, separate rare details into drillthrough table, aggregate old history monthly if daily is not needed.",
      "An aggregation table is a precomputed city-month sales summary answering repeated questions fast, falling back to details for finer questions. Aggregation violating metric definition speeds up error; reconciliation is required.",
      "Incremental refresh partitions history and refreshes only recent parts; partitioning processes a part, not all history. Declared freshness with last-refresh time prevents stale cache being read as live.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا، سطرًا سطرًا",
          en: "Start here: an easy example first, line by line",
        },
        paragraphs: {
          ar: [
            "تقليل أعمدة نموذج من أربعين لاثني عشر لازمًا كنسبة.",
            "شرح الأسطر بالترتيب: (1) عشرة ملايين صف نموذج كبير. (2) أربعون عمودًا كثير منها غير لازم لوحة. (3) اثنا عشر عمودًا لازمًا فقط يبقى. (4) نسبة بقاء 30% تعني حذف 70% أعمدة. (5) صفوف بالألف للعرض المختصر.",
            "انسخ المثال وشغّله كما هو، ثم غيّر قيمة واحدة فقط ولاحظ الفرق في المخرجات؛ هكذا تتحقق بنفسك أنك فهمت.",
          ],
          en: [
            "Reducing model columns from forty to twelve needed as percentage.",
            "Line by line: (1) Ten million rows, a large model. (2) Forty columns, many unneeded by dashboard. (3) Only twelve needed columns remain. (4) 30% remaining means removing 70% of columns. (5) Rows in thousands for compact display.",
            "Copy and run it as-is, then change exactly one value and watch the output change; that is how you verify your understanding.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "rows = 10_000_000\ncolumns = 40\nneeded_columns = 12\nprint(round(needed_columns / columns * 100))\nprint(rows // 1000)",
          explanation: {
            ar: "مثال صغير كامل يعمل من أول مرة.",
            en: "A small complete example that works first time.",
          },
          expectedOutput: "30\n10000",
        },
      },
      {
        title: {
          ar: "جدول تجميع بتسوية تعريف",
          en: "Aggregation table with definition reconciliation",
        },
        paragraphs: {
          ar: [
            "تجميع مدينة وشهر يجيب لوحة تنفيذية بمللي ثانية، وسؤال منتج يومي يرجع تفاصيل. محرك يختار طبقة بحسب سؤال إن صمم تجميعًا صحيحًا.",
            "تسوية تجميع بمجموع تفاصيل بنفس تعريف وفترة قبل اعتماد؛ فرق يعني تعريفًا مختلفًا أو صفوفًا مفقودة لا سرعة مقبولة.",
          ],
          en: [
            "City-month aggregation answers executive dashboard in milliseconds; daily product question falls back to details. Engine chooses layer by question if aggregation is designed correctly.",
            "Reconcile aggregation to detail total under same definition and period before adoption; difference means different definition or missing rows, not acceptable speed.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "detail_total = 360\nagg_total = 270 + 90\nprint(detail_total == agg_total)",
          explanation: {
            ar: "تسوية تجميع مدينة بإجمالي تفاصيل.",
            en: "Reconciling city aggregation to detail total.",
          },
          expectedOutput: "True",
        },
      },
      {
        title: {
          ar: "تحديث تزايدي وحداثة معلنة",
          en: "Incremental refresh and declared freshness",
        },
        paragraphs: {
          ar: [
            "تاريخ خمس سنوات يثبت أجزاء قديمة ويحدث آخر شهر يوميًا؛ كسر مصدر حديث لا يعيد معالجة كل تاريخ. حدود أجزاء وتداخل هامش تأخر توثق.",
            "بطاقة آخر تحديث على لوحة بوقت ومنطقة زمنية. سرعة بذاكرة قديمة بلا إعلان حداثة خداع تشغيلي.",
          ],
          en: [
            "Five-year history freezes old partitions and refreshes last month daily; a recent source break does not reprocess all history. Partition bounds and lateness overlap are documented.",
            "Last-refresh card on dashboard with time and timezone. Speed from stale cache without freshness declaration is operational deception.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Partitions: 2022-2025 frozen | Last 30 days refresh daily\nDashboard badge: Refreshed 2026-12-28 08:00 Africa/Cairo",
          explanation: {
            ar: "تقسيم تاريخي وشارة حداثة معلنة.",
            en: "Historical partitioning and declared freshness badge.",
          },
          expectedOutput: "Fast and honestly dated",
        },
        table: {
          title: {
            ar: "قرار: علاج بطء",
            en: "Decision: slowness remedy",
          },
          headers: {
            ar: ["التشخيص", "العلاج", "لماذا"],
            en: ["Diagnosis", "Remedy", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "أعمدة نصية عالية فرادة",
                "حذف أو فصل تفاصيل",
                "نموذج أصغر وضغط أسرع",
              ],
              cellsEn: [
                "High-cardinality text columns",
                "Remove or separate details",
                "Smaller model, faster compression",
              ],
            },
            {
              cellsAr: [
                "أسئلة مدينة وشهر متكررة",
                "جدول تجميع مسوّى",
                "إجابة مسبقة سريعة",
              ],
              cellsEn: [
                "Repeated city-month questions",
                "Reconciled aggregation table",
                "Fast precomputed answer",
              ],
            },
            {
              cellsAr: [
                "تحديث تاريخ كامل يوميًا",
                "تزايدي بأجزاء",
                "حديث فقط يعاد",
              ],
              cellsEn: [
                "Full history refresh daily",
                "Incremental partitions",
                "Only recent reprocessed",
              ],
            },
            {
              cellsAr: [
                "رسوم نقاط ضخمة كثيرة",
                "تقليل رسوم وتجميع عرض",
                "عرض أخف بلا فقد رسالة",
              ],
              cellsEn: [
                "Many huge-point visuals",
                "Fewer visuals, display aggregation",
                "Lighter render without losing message",
              ],
            },
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "تجميع مخالف تعريف مقياس",
          en: "Aggregation violating metric definition",
        },
        body: {
          ar: "سرعة خطأ أخطر من بطء صحيح.",
          en: "Fast error is more dangerous than correct slowness.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "ذاكرة قديمة بلا شارة حداثة",
          en: "Stale cache without freshness badge",
        },
        body: {
          ar: "قارئ يقرأ أمس كاليوم فيقرر خطأ.",
          en: "Reader reads yesterday as today and decides wrongly.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "علاج بطء بلا قياس سبب",
          en: "Treating slowness without measuring cause",
        },
        body: {
          ar: "قد تعالج عرضًا ومشكلة استعلام مصدر.",
          en: "You may treat rendering while problem is source query.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: تقليل أعمدة",
          en: "Exercise 1: column reduction",
        },
        prompt: {
          ar: "نموذج 50 عمودًا لازم منها 10: نسبة حذف؟",
          en: "Model 50 columns, 10 needed: removal percentage?",
        },
        requirements: {
          ar: ["محذوف على كل."],
          en: ["Removed over total."],
        },
        hint: {
          ar: "40 على 50.",
          en: "40 over 50.",
        },
        solution: {
          language: "python",
          code: "print(round((50 - 10) / 50 * 100))",
          explanation: {
            ar: "حذف 80%.",
            en: "80% removed.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: تسوية تجميع",
          en: "Exercise 2: aggregation reconciliation",
        },
        prompt: {
          ar: "تفاصيل 1000 وتجميع 980: قرار اعتماد؟",
          en: "Details 1000, aggregation 980: adoption decision?",
        },
        requirements: {
          ar: ["فرق غير مفسر يوقف."],
          en: ["Unexplained difference stops."],
        },
        hint: {
          ar: "تسوية أولًا.",
          en: "Reconcile first.",
        },
        solution: {
          language: "text",
          code: "لا يعتمد حتى تفسير فرق 20 وتسوية تعريف وفترة وصفوف.",
          explanation: {
            ar: "سرعة لا تبرر فرقًا صامتًا.",
            en: "Speed does not justify silent difference.",
          },
        },
      },
    ],
    takeawaysAr: [
      "قس بطء تحديث واستعلام وعرض منفصلة.",
      "أعمدة لازمة وحبيبية مناسبة تصغر نموذجًا.",
      "تجميع مسوّى يسرع أسئلة متكررة.",
      "تزايدي بأجزاء يحدث حديثًا فقط.",
      "حداثة معلنة شرط سرعة أمينة.",
    ],
    takeawaysEn: [
      "Measure refresh, query, and render slowness separately.",
      "Needed columns and suitable grain shrink model.",
      "Reconciled aggregation speeds repeated questions.",
      "Incremental partitions refresh recent only.",
      "Declared freshness is honest speed condition.",
    ],
    glossary: [
      {
        term: "Cardinality",
        termAr: "فرادة قيم",
        definition: {
          ar: "عدد قيم مميزة بعمود يؤثر حجمًا وضغطًا.",
          en: "Distinct values in a column affecting size and compression.",
        },
      },
      {
        term: "Aggregation table",
        termAr: "جدول تجميع",
        definition: {
          ar: "ملخص مسبق يجيب أسئلة متكررة سريعًا.",
          en: "Precomputed summary answering repeated questions fast.",
        },
      },
      {
        term: "Incremental refresh",
        termAr: "تحديث تزايدي",
        definition: {
          ar: "تحديث أجزاء حديثة لا كل تاريخ.",
          en: "Refreshing recent partitions, not all history.",
        },
      },
      {
        term: "Partitioning",
        termAr: "تقسيم بيانات",
        definition: {
          ar: "أجزاء تاريخية تعالج وتحدث منفصلة.",
          en: "Historical parts processed and refreshed separately.",
        },
      },
      {
        term: "Cache",
        termAr: "ذاكرة مؤقتة",
        definition: {
          ar: "نتيجة محفوظة لسرعة بحداثة معلنة.",
          en: "Stored result for speed with declared freshness.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — column reduction ratio\nrows = 10_000_000\ncolumns = 40\nneeded_columns = 12\nprint(round(needed_columns / columns * 100))\nprint(rows // 1000)",
    quiz: [
      {
        questionAr: "تجميع أسرع لكن إجماليه أقل من تفاصيل بلا تفسير. اعتماد؟",
        questionEn:
          "Aggregation faster but total below details unexplained. Adopt?",
        optionsAr: [
          "نعم لسرعة",
          "إخفاء فرق",
          "حذف تفاصيل",
          "لا حتى تسوية تعريف وصفوف",
        ],
        optionsEn: [
          "Yes for speed",
          "Hide difference",
          "Delete details",
          "No until definition and row reconciliation",
        ],
        answer: 3,
        explanationAr: "سرعة خطأ مرفوضة.",
        explanationEn: "Fast error is rejected.",
      },
      {
        questionAr: "لوحة سريعة ببيانات أمس بلا شارة تحديث. خطر؟",
        questionEn:
          "Fast dashboard with yesterday's data, no refresh badge. Risk?",
        optionsAr: [
          "قديم يقرأ حيًا فيضلل قرارًا",
          "أداء ممتاز فقط",
          "حبيبية صحيحة",
          "أمن صفوف",
        ],
        optionsEn: [
          "Stale read as live, misleading decision",
          "Excellent performance only",
          "Correct grain",
          "Row security",
        ],
        answer: 0,
        explanationAr: "حداثة تعلن دائمًا.",
        explanationEn: "Freshness always declared.",
      },
      {
        questionAr: "نموذج ضخم بمعرف طلب ونص حر غير لازمين. علاج أول؟",
        questionEn:
          "Huge model with unneeded order id and free text. First remedy?",
        optionsAr: [
          "رسوم أكثر",
          "حذف أو فصل تفاصيل عالية فرادة",
          "مرشحات أخفى",
          "تحديث أبطأ",
        ],
        optionsEn: [
          "More visuals",
          "Remove or separate high-cardinality details",
          "More hidden filters",
          "Slower refresh",
        ],
        answer: 1,
        explanationAr: "أعمدة لازمة تصغر نموذجًا.",
        explanationEn: "Needed columns shrink model.",
      },
      {
        questionAr: "تحديث خمس سنوات كاملة يوميًا لبطء شديد. حل؟",
        questionEn: "Refreshing full five years daily, very slow. Solution?",
        optionsAr: [
          "حذف تاريخ كله",
          "لوحة بلا تحديث",
          "تزايدي بأجزاء حديثة فقط",
          "تجميع مخالف",
        ],
        optionsEn: [
          "Delete all history",
          "Dashboard without refresh",
          "Incremental recent partitions only",
          "Violating aggregation",
        ],
        answer: 2,
        explanationAr: "حديث يعاد وقديم يثبت.",
        explanationEn: "Recent reprocessed, old frozen.",
      },
    ],
  },
  {
    slug: "sales-marketing-analytics-funnel-cohort-retention",
    titleAr:
      "تحليلات مبيعات وتسويق (Funnel & Cohort): قمع وتحويل واحتفاظ بلا أرقام وهمية",
    titleEn:
      "Sales and marketing analytics: funnel, conversion, and retention without vanity numbers",
    summaryAr:
      "قمع شراء بمراحل وتسرب، معدل تحويل وتكلفة اكتساب وقيمة عميل، وأفواج احتفاظ تقارن عدلًا.",
    summaryEn:
      "Purchase funnel stages and leakage, conversion rate, acquisition cost, and customer value, and retention cohorts compared fairly.",
    duration: "95 دقيقة",
    source:
      "https://learn.microsoft.com/en-us/power-bi/create-reports/service-reports-funnel-charts",
    prerequisitesAr: [
      "متطلب سابق: الدرس السابق «أداء BI والتجميعات (Performance): لوحة سريعة بلا مقاييس خاطئة». لا تحتاج خلفية خارج هذا الكورس؛ كل مصطلح جديد يشرح عند أول ظهوره.",
      "موضع الدرس: ذكاء الأعمال ضمن تحليل وهندسة البيانات، الدرس 13 من 21 بترتيب من الأساس إلى الاحتراف.",
    ],
    prerequisitesEn: [
      "Prerequisite: previous lesson “BI performance and aggregations: a fast dashboard without wrong measures”. No background outside this course is needed; every new term is explained at first use.",
      "Placement: Business intelligence within data analysis and engineering, lesson 13 of 21, ordered from foundations to professional practice.",
    ],
    objectivesAr: [
      "بناء قمع مراحل بتعريف دخول وخروج كل مرحلة.",
      "حساب تحويل مرحلة وكلي وتسرب أكبر.",
      "حساب تكلفة اكتساب وقيمة عميل بفترة معلنة.",
      "بناء أفواج احتفاظ وقراءتها بلا خلط أعمار.",
      "ربط قناة تسويق بإيراد لا زيارات وهمية.",
    ],
    objectivesEn: [
      "Build funnel stages defining entry and exit of each stage.",
      "Compute stage and overall conversion and biggest leakage.",
      "Compute acquisition cost and customer value with declared period.",
      "Build retention cohorts and read them without mixing ages.",
      "Link marketing channel to revenue, not vanity visits.",
    ],
    explanationAr: [
      "قمع (Funnel) مراحل متسلسلة: زيارة ثم منتج ثم سلة ثم دفع ثم شراء. تحويل مرحلة نسبة منتقلين للتالية، وتسرب أكبر مرحلة أولوية تحسين لا كل مراحل معًا.",
      "تكلفة اكتساب عميل CAC إنفاق تسويق ومبيعات على عملاء جدد بفترة، وقيمة عميل مدى حياة LTV إيراد أو هامش متوقع بفترة معلنة. مقارنة LTV بـCAC بتعريفات مختلفة لعبة أرقام.",
      "فوج (Cohort) مجموعة بدأت بفترة واحدة كعملاء يناير، يتتبع احتفاظهم شهرًا بعد شهر. مقارنة فوج عمره شهر بآخر عمره سنة بلا محاذاة عمر ظلم تحليلي.",
      "قناة تسويق تقيم بإيراد وهامش عملاء جلبتهم واحتفاظهم لا نقرات وزيارات فقط. إسناد (Attribution) توزيع فضل شراء على لمسات، ونموذجه يعلن لأنه يغير فائز قنوات.",
    ],
    explanationEn: [
      "A funnel is sequential stages: visit, product, cart, checkout, purchase. Stage conversion is share moving to next; biggest leakage stage is improvement priority, not all stages at once.",
      "Customer acquisition cost is marketing and sales spend over new customers in a period; lifetime value is expected revenue or margin over a declared period. Comparing LTV with CAC under different definitions is a numbers game.",
      "A cohort is a group starting in one period, such as January customers, tracked for retention month by month. Comparing a one-month-old cohort with a year-old one without age alignment is analytical injustice.",
      "A marketing channel is judged by revenue, margin, and retention of customers it brought, not clicks and visits only. Attribution distributes purchase credit across touches; its model is declared because it changes channel winners.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا، سطرًا سطرًا",
          en: "Start here: an easy example first, line by line",
        },
        paragraphs: {
          ar: [
            "قمع شراء من زيارة لشراء وتحويل مرحلة سلة.",
            "شرح الأسطر بالترتيب: (1) مراحل قمع بأعداد متناقصة من زيارة لشراء. (2) تحويل كلي شراء على زيارة يساوي 3%. (3) تحويل منتج لسلة 25% مرحلة تسرب كبيرة.",
            "انسخ المثال وشغّله كما هو، ثم غيّر قيمة واحدة فقط ولاحظ الفرق في المخرجات؛ هكذا تتحقق بنفسك أنك فهمت.",
          ],
          en: [
            "Purchase funnel from visit to purchase and cart-stage conversion.",
            "Line by line: (1) Funnel stages with decreasing counts visit to purchase. (2) Overall conversion purchase over visit is 3%. (3) Product-to-cart conversion 25%, a large leakage stage.",
            "Copy and run it as-is, then change exactly one value and watch the output change; that is how you verify your understanding.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'stages = {"visit": 10000, "product": 4000, "cart": 1000, "purchase": 300}\nprint(round(stages["purchase"] / stages["visit"] * 100, 1))\nprint(round(stages["cart"] / stages["product"] * 100, 1))',
          explanation: {
            ar: "مثال صغير كامل يعمل من أول مرة.",
            en: "A small complete example that works first time.",
          },
          expectedOutput: "3.0\n25.0",
        },
      },
      {
        title: {
          ar: "CAC وLTV بتعريفات معلنة",
          en: "CAC and LTV with declared definitions",
        },
        paragraphs: {
          ar: [
            "إنفاق 60000 جلب 300 عميل جديد فتكلفة اكتساب 200. هامش عميل سنوي 500 واحتفاظ متوقع سنتين فقيمة تقريبية 1000 قبل خصم وتكلفة خدمة؛ أعلن افتراضات.",
            "نسبة LTV إلى CAC بلا فترة وهامش أو إيراد مضللة. لوحة تعلن تعريفين ومالكًا وتحديثًا.",
          ],
          en: [
            "Spend 60,000 brought 300 new customers, so acquisition cost is 200. Annual customer margin 500 and expected two-year retention give approximate value 1000 before discount and service cost; declare assumptions.",
            "LTV-to-CAC ratio without period and margin-or-revenue basis misleads. Dashboard declares both definitions, owner, and refresh.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "spend, new_customers = 60000, 300\ncac = spend / new_customers\nltv = 500 * 2\nprint(int(cac), ltv, round(ltv / cac, 1))",
          explanation: {
            ar: "تكلفة اكتساب وقيمة عميل ونسبتهما.",
            en: "Acquisition cost, customer value, and ratio.",
          },
          expectedOutput: "200 1000 5.0",
        },
      },
      {
        title: {
          ar: "أفواج احتفاظ بمحاذاة عمر",
          en: "Retention cohorts with age alignment",
        },
        paragraphs: {
          ar: [
            "فوج يناير 1000 عميل بقي منهم 600 بعد شهر و450 بعد ثلاثة. فوج فبراير يقارن عند عمر شهر وثلاثة لا بتقويم واحد يخلط أعمارًا.",
            "احتفاظ يتحسن بأفواج أحدث عند نفس عمر إشارة جودة اكتساب أو منتج؛ احتفاظ إجمالي قد يتحسن لمجرد عملاء جدد كثيرين.",
          ],
          en: [
            "January cohort of 1000 customers retained 600 after one month and 450 after three. February cohort compares at ages one and three months, not one calendar mixing ages.",
            "Retention improving in newer cohorts at same age signals acquisition or product quality; overall retention can improve merely from many new customers.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "cohort = 1000\nretained = [1000, 600, 520, 450]\nprint([round(r / cohort * 100) for r in retained])",
          explanation: {
            ar: "احتفاظ فوج كنسب من حجمه الأول.",
            en: "Cohort retention as percentages of initial size.",
          },
          expectedOutput: "[100, 60, 52, 45]",
        },
        table: {
          title: {
            ar: "قرار: أولوية قمع",
            en: "Decision: funnel priority",
          },
          headers: {
            ar: ["العرض", "الأولوية", "لماذا"],
            en: ["Symptom", "Priority", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "تسرب منتج لسلة أكبر",
                "تجربة منتج وسعر وشحن واضح",
                "مرحلة خسارة قصوى",
              ],
              cellsEn: [
                "Product-to-cart leakage biggest",
                "Product experience, price, clear shipping",
                "Maximum-loss stage",
              ],
            },
            {
              cellsAr: [
                "زيارات كثيرة وتحويل منخفض",
                "جودة قناة وصفحة هبوط",
                "حركة وهمية لا تشتري",
              ],
              cellsEn: [
                "Many visits, low conversion",
                "Channel quality and landing page",
                "Vanity traffic not buying",
              ],
            },
            {
              cellsAr: [
                "CAC يفوق هامش سنة أولى",
                "احتفاظ أو قناة أرخص",
                "اقتصاد عميل مكسور",
              ],
              cellsEn: [
                "CAC exceeds first-year margin",
                "Retention or cheaper channel",
                "Broken customer economics",
              ],
            },
            {
              cellsAr: [
                "احتفاظ فوج جديد أفضل بعمر مماثل",
                "توسيع قناة أو منتج سبب",
                "إشارة جودة حقيقية",
              ],
              cellsEn: [
                "New cohort retention better at same age",
                "Scale channel or product cause",
                "Real quality signal",
              ],
            },
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "زيارات وهمية بلا إيراد قناة",
          en: "Vanity visits without channel revenue",
        },
        body: {
          ar: "حركة تكبر وشراء لا يتحرك.",
          en: "Traffic grows, purchases do not.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "LTV وCAC بتعريفات مختلفة",
          en: "LTV and CAC under different definitions",
        },
        body: {
          ar: "نسبة جميلة بلا معنى مقارن.",
          en: "Pretty ratio with no comparative meaning.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "أفواج بلا محاذاة عمر",
          en: "Cohorts without age alignment",
        },
        body: {
          ar: "جديد يقارن بقديم فيظلم أو يمدح زورًا.",
          en: "New compared with old, unfairly blamed or praised.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: تحويل قمع",
          en: "Exercise 1: funnel conversion",
        },
        prompt: {
          ar: "زيارات 5000 وشراء 250: تحويل كلي؟",
          en: "Visits 5000, purchases 250: overall conversion?",
        },
        requirements: {
          ar: ["شراء على زيارة."],
          en: ["Purchases over visits."],
        },
        hint: {
          ar: "250 على 5000.",
          en: "250 over 5000.",
        },
        solution: {
          language: "python",
          code: "print(round(250 / 5000 * 100, 1))",
          explanation: {
            ar: "تحويل 5%.",
            en: "5% conversion.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: احتفاظ فوج",
          en: "Exercise 2: cohort retention",
        },
        prompt: {
          ar: "فوج 800 بقي 480 بعد شهر: احتفاظ؟",
          en: "Cohort 800, retained 480 after a month: retention?",
        },
        requirements: {
          ar: ["باقٍ على أولي."],
          en: ["Retained over initial."],
        },
        hint: {
          ar: "480 على 800.",
          en: "480 over 800.",
        },
        solution: {
          language: "python",
          code: "print(round(480 / 800 * 100))",
          explanation: {
            ar: "احتفاظ 60%.",
            en: "60% retention.",
          },
        },
      },
    ],
    takeawaysAr: [
      "قمع مراحل وتسرب أكبر أولوية تحسين.",
      "تحويل مرحلة وكلي بتعريف دخول وخروج.",
      "CAC وLTV بفترة وهامش معلنين.",
      "أفواج تقارن بعمر مماثل لا تقويم مختلط.",
      "قناة بإيراد واحتفاظ لا زيارات وهمية.",
    ],
    takeawaysEn: [
      "Funnel stages; biggest leakage is improvement priority.",
      "Stage and overall conversion with entry-exit definitions.",
      "CAC and LTV with declared period and margin.",
      "Cohorts compare at same age, not mixed calendar.",
      "Channel by revenue and retention, not vanity visits.",
    ],
    glossary: [
      {
        term: "Funnel",
        termAr: "قمع",
        definition: {
          ar: "مراحل متسلسلة من زيارة لشراء.",
          en: "Sequential stages from visit to purchase.",
        },
      },
      {
        term: "Conversion rate",
        termAr: "معدل تحويل",
        definition: {
          ar: "نسبة منتقلين لمرحلة أو شراء.",
          en: "Share moving to a stage or purchase.",
        },
      },
      {
        term: "CAC",
        termAr: "تكلفة اكتساب عميل",
        definition: {
          ar: "إنفاق تسويق ومبيعات على عملاء جدد.",
          en: "Marketing and sales spend per new customer.",
        },
      },
      {
        term: "LTV",
        termAr: "قيمة عميل مدى حياة",
        definition: {
          ar: "هامش متوقع عميل بفترة معلنة.",
          en: "Expected customer margin over declared period.",
        },
      },
      {
        term: "Cohort",
        termAr: "فوج",
        definition: {
          ar: "مجموعة بدأت بفترة واحدة تتتبع معًا.",
          en: "Group starting in one period tracked together.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# Sanad Academy — funnel conversion\nstages = {"visit": 10000, "product": 4000, "cart": 1000, "purchase": 300}\nprint(round(stages["purchase"] / stages["visit"] * 100, 1))\nprint(round(stages["cart"] / stages["product"] * 100, 1))',
    quiz: [
      {
        questionAr: "زيارات قناة تضاعفت وإيراد عملائها ثابت. حكم قناة؟",
        questionEn:
          "Channel visits doubled, its customer revenue flat. Channel verdict?",
        optionsAr: [
          "حركة وهمية لا قيمة شراء",
          "قناة ممتازة",
          "احتفاظ تحسن",
          "CAC انخفض حتمًا",
        ],
        optionsEn: [
          "Vanity traffic with no purchase value",
          "Excellent channel",
          "Retention improved",
          "CAC certainly fell",
        ],
        answer: 0,
        explanationAr: "قناة بإيراد لا نقرات.",
        explanationEn: "Channel by revenue, not clicks.",
      },
      {
        questionAr:
          "فوج جديد احتفاظ شهره 60% وفوج قديم احتفاظ سنته 45% مقارنة مباشرة. الخلل؟",
        questionEn:
          "New cohort one-month retention 60% directly compared with old cohort one-year 45%. Flaw?",
        optionsAr: ["فوج صغير", "أعمار غير محاذاة", "تحويل قمع", "إسناد"],
        optionsEn: [
          "Small cohort",
          "Ages not aligned",
          "Funnel conversion",
          "Attribution",
        ],
        answer: 1,
        explanationAr: "قارن عند عمر مماثل.",
        explanationEn: "Compare at same age.",
      },
      {
        questionAr: "LTV إيراد خمس سنوات وCAC إنفاق شهر بلا تعريف. نسبة؟",
        questionEn:
          "LTV five-year revenue, CAC one-month spend, undefined. Ratio?",
        optionsAr: ["دقيقة", "محافظة", "مضللة بتعريفات وفترات مختلفة", "حارسة"],
        optionsEn: [
          "Precise",
          "Conservative",
          "Misleading under different definitions and periods",
          "Guardrail",
        ],
        answer: 2,
        explanationAr: "تعريفان يعلنان قبل نسبة.",
        explanationEn: "Both definitions declared before ratio.",
      },
      {
        questionAr: "تسرب منتج لسلة أكبر مرحلة بقمع. أولوية؟",
        questionEn:
          "Product-to-cart leakage is funnel's biggest stage. Priority?",
        optionsAr: [
          "مزيد زيارات فقط",
          "لوحة أجمل",
          "حذف قمع",
          "تجربة منتج وسعر وشحن بتلك مرحلة",
        ],
        optionsEn: [
          "More visits only",
          "Prettier dashboard",
          "Delete funnel",
          "Product experience, price, shipping at that stage",
        ],
        answer: 3,
        explanationAr: "أكبر تسرب أول تحسين.",
        explanationEn: "Biggest leakage first improvement.",
      },
    ],
  },
  {
    slug: "finance-operations-analytics-margin-inventory",
    titleAr:
      "تحليلات مالية وعمليات (Finance & Operations): هامش ومخزون وسلسلة إمداد",
    titleEn:
      "Finance and operations analytics: margin, inventory, and supply chain",
    summaryAr:
      "إيراد وهامش إجمالي وصافي بتعريفات، دوران مخزون وأيام تغطية ونفاد، ومؤشرات عمليات تقود فعلًا لا تقارير محاسبية فقط.",
    summaryEn:
      "Revenue, gross and net margin with definitions, inventory turnover, days of cover and stockouts, and operations indicators driving action, not only accounting reports.",
    duration: "95 دقيقة",
    source:
      "https://learn.microsoft.com/en-us/dynamics365/business-central/finance-analytics",
    prerequisitesAr: [
      "متطلب سابق: الدرس السابق «تحليلات مبيعات وتسويق (Funnel & Cohort): قمع وتحويل واحتفاظ بلا أرقام وهمية». لا تحتاج خلفية خارج هذا الكورس؛ كل مصطلح جديد يشرح عند أول ظهوره.",
      "موضع الدرس: ذكاء الأعمال ضمن تحليل وهندسة البيانات، الدرس 14 من 21 بترتيب من الأساس إلى الاحتراف.",
    ],
    prerequisitesEn: [
      "Prerequisite: previous lesson “Sales and marketing analytics: funnel, conversion, and retention without vanity numbers”. No background outside this course is needed; every new term is explained at first use.",
      "Placement: Business intelligence within data analysis and engineering, lesson 14 of 21, ordered from foundations to professional practice.",
    ],
    objectivesAr: [
      "حساب هامش إجمالي وصافي بتعريف تكاليف.",
      "قياس دوران مخزون وأيام تغطية ونفاد.",
      "ربط مبيعات ومخزون بطلب إعادة توريد.",
      "مؤشرات عمليات زمن تنفيذ وجودة وتسليم.",
      "تنبيه هامش سالب أو مخزون راكد بفعل مالك.",
    ],
    objectivesEn: [
      "Compute gross and net margin with cost definitions.",
      "Measure inventory turnover, days of cover, and stockouts.",
      "Link sales and inventory to reorder decisions.",
      "Operations indicators for lead time, quality, and delivery.",
      "Alert negative margin or stagnant stock with owner action.",
    ],
    explanationAr: [
      "هامش إجمالي (Gross Margin) إيراد ناقص تكلفة بضاعة مباعة على إيراد، وصافي بعد مصاريف تشغيل وفوائد وضرائب بحسب تعريف. منتج مبيعاته عالية وهامشه سالب بعد شحن ومرتجعات نزيف مقنع بنمو.",
      "دوران مخزون (Inventory Turnover) تكلفة بضاعة مباعة على متوسط مخزون بفترة، وأيام تغطية مخزون حالي على مبيعات يومية. دوران منخفض رأس مال نائم، ونفاد متكرر مبيعات ضائعة؛ توازن بطلب.",
      "نقطة إعادة طلب (Reorder Point) مبيعات يومية في زمن توريد زائد مخزون أمان. تنبيه قبل نفاد بزمن توريد لا عند صفر؛ لوحة عمليات تنذر بفعل شراء أو نقل بين فروع.",
      "مؤشرات عمليات: زمن تنفيذ طلب، ونسبة تسليم بموعد، وعيوب ومرتجعات، واستغلال طاقة. كل مؤشر بمالك وعتبة وفعل، وإلا تقرير محاسبي متأخر لا تشغيل يومي.",
    ],
    explanationEn: [
      "Gross margin is revenue minus cost of goods sold over revenue; net margin after operating expenses, interest, and tax by definition. A high-sales product with negative margin after shipping and returns is bleeding disguised as growth.",
      "Inventory turnover is cost of goods sold over average inventory in a period; days of cover is current stock over daily sales. Low turnover is sleeping capital; repeated stockouts are lost sales; balance by demand.",
      "Reorder point is daily sales times lead time plus safety stock. Alert before stockout by lead time, not at zero; operations dashboard warns for purchasing or branch-transfer action.",
      "Operations indicators: order lead time, on-time delivery rate, defects and returns, capacity utilisation. Each with owner, threshold, and action, otherwise a late accounting report, not daily operations.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا، سطرًا سطرًا",
          en: "Start here: an easy example first, line by line",
        },
        paragraphs: {
          ar: [
            "هامش إجمالي وأيام تغطية مخزون برقمين قرار.",
            "شرح الأسطر بالترتيب: (1) إيراد ألف وتكلفة بضاعة 650. (2) هامش ربح إجمالي على إيراد يساوي 35%. (3) مخزون 300 ومبيعات يومية 25 وحدة. (4) نعرض هامشًا ثم أيام تغطية 12 يومًا.",
            "انسخ المثال وشغّله كما هو، ثم غيّر قيمة واحدة فقط ولاحظ الفرق في المخرجات؛ هكذا تتحقق بنفسك أنك فهمت.",
          ],
          en: [
            "Gross margin and inventory days of cover in two decision numbers.",
            "Line by line: (1) Revenue 1000 and goods cost 650. (2) Gross profit margin over revenue is 35%. (3) Stock 300 and daily sales 25 units. (4) Print margin then 12 days of cover.",
            "Copy and run it as-is, then change exactly one value and watch the output change; that is how you verify your understanding.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "revenue, cogs = 1000, 650\nmargin = (revenue - cogs) / revenue\nstock, daily_sales = 300, 25\nprint(round(margin * 100))\nprint(stock / daily_sales)",
          explanation: {
            ar: "مثال صغير كامل يعمل من أول مرة.",
            en: "A small complete example that works first time.",
          },
          expectedOutput: "35\n12.0",
        },
      },
      {
        title: {
          ar: "هامش بعد شحن ومرتجعات",
          en: "Margin after shipping and returns",
        },
        paragraphs: {
          ar: [
            "هامش منتج قبل شحن ومرتجعات ورسوم دفع قد ينقلب سالبًا بعدها. لوحة قرار تسعير تعلن تكاليف مشمولة وتقارن منتجات بنفس تعريف.",
            "خصومات ترفع مبيعات وتهبط هامشًا؛ قارن ربحًا كليًا لا إيرادًا فقط عند تقييم حملة.",
          ],
          en: [
            "Product margin before shipping, returns, and payment fees can turn negative after them. Pricing-decision dashboard declares included costs and compares products under same definition.",
            "Discounts raise sales and lower margin; compare total profit, not revenue only, when judging a campaign.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "revenue, cogs, shipping, returns = 1000, 650, 200, 180\nprofit = revenue - cogs - shipping - returns\nprint(profit)",
          explanation: {
            ar: "ربح بعد شحن ومرتجعات ينقلب سالبًا.",
            en: "Profit after shipping and returns turns negative.",
          },
          expectedOutput: "-30",
        },
      },
      {
        title: {
          ar: "مخزون راكد ونفاد وطلب",
          en: "Stagnant stock, stockout, and reorder",
        },
        paragraphs: {
          ar: [
            "منتج تغطيته 180 يومًا رأس مال نائم وتقادم، وآخر تغطيته يومان بزمن توريد أسبوع نفاد قادم. تنبيهان متعاكسان بفعلين مختلفين: تصفية أو نقل، وطلب عاجل.",
            "موسمية طلب تجعل متوسط مبيعات يومية مضللًا قبل موسم؛ نقطة طلب بطلب متوقع فترة توريد لا ماضٍ فقط.",
          ],
          en: [
            "A product with 180 days cover is sleeping capital and obsolescence; another with two days cover and week lead time faces coming stockout. Opposite alerts with different actions: clearance or transfer, and urgent reorder.",
            "Demand seasonality makes average daily sales misleading before a season; reorder point uses expected demand over lead time, not past only.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "daily_sales, lead_days, safety = 25, 7, 50\nreorder_point = daily_sales * lead_days + safety\nprint(reorder_point)",
          explanation: {
            ar: "نقطة إعادة طلب بزمن توريد ومخزون أمان.",
            en: "Reorder point with lead time and safety stock.",
          },
          expectedOutput: "225",
        },
        table: {
          title: {
            ar: "قرار: مؤشر عمليات",
            en: "Decision: operations indicator",
          },
          headers: {
            ar: ["العرض", "المؤشر والفعل", "لماذا"],
            en: ["Symptom", "Indicator and action", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "مبيعات عالية وهامش سالب",
                "هامش بعد شحن ومرتجعات وتسعير",
                "نزيف مقنع بنمو",
              ],
              cellsEn: [
                "High sales, negative margin",
                "Margin after shipping/returns and pricing",
                "Bleeding disguised as growth",
              ],
            },
            {
              cellsAr: [
                "تغطية مخزون 180 يومًا",
                "راكد وتصفية أو نقل",
                "رأس مال نائم",
              ],
              cellsEn: [
                "180 days stock cover",
                "Stagnant: clearance or transfer",
                "Sleeping capital",
              ],
            },
            {
              cellsAr: [
                "تغطية يومين وتوريد أسبوع",
                "نقطة طلب وطلب عاجل",
                "نفاد قادم",
              ],
              cellsEn: [
                "Two days cover, week lead time",
                "Reorder point and urgent order",
                "Coming stockout",
              ],
            },
            {
              cellsAr: [
                "تسليم متأخر متكرر",
                "نسبة بموعد وزمن تنفيذ بمالك",
                "تشغيل يومي لا محاسبة متأخرة",
              ],
              cellsEn: [
                "Repeated late delivery",
                "On-time rate and lead time with owner",
                "Daily operations, not late accounting",
              ],
            },
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "إيراد بلا هامش بعد تكاليف كاملة",
          en: "Revenue without full-cost margin",
        },
        body: {
          ar: "نمو نزيف يبدو نجاحًا حتى نفاد نقد.",
          en: "Bleeding growth looks like success until cash runs out.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "تنبيه نفاد عند صفر مخزون",
          en: "Stockout alert at zero stock",
        },
        body: {
          ar: "زمن توريد يجعل فعلًا متأخرًا أسبوعًا.",
          en: "Lead time makes action a week late.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "متوسط طلب ماضٍ قبل موسم",
          en: "Past average demand before season",
        },
        body: {
          ar: "نقطة طلب منخفضة تنفد بذروة.",
          en: "Low reorder point stocks out at peak.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: هامش إجمالي",
          en: "Exercise 1: gross margin",
        },
        prompt: {
          ar: "إيراد 800 وتكلفة بضاعة 560: هامش؟",
          en: "Revenue 800, goods cost 560: margin?",
        },
        requirements: {
          ar: ["ربح على إيراد."],
          en: ["Profit over revenue."],
        },
        hint: {
          ar: "240 على 800.",
          en: "240 over 800.",
        },
        solution: {
          language: "python",
          code: "print(round((800 - 560) / 800 * 100))",
          explanation: {
            ar: "هامش 30%.",
            en: "30% margin.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: أيام تغطية",
          en: "Exercise 2: days of cover",
        },
        prompt: {
          ar: "مخزون 450 ومبيعات يومية 30: تغطية؟",
          en: "Stock 450, daily sales 30: cover?",
        },
        requirements: {
          ar: ["مخزون على يومي."],
          en: ["Stock over daily."],
        },
        hint: {
          ar: "450 على 30.",
          en: "450 over 30.",
        },
        solution: {
          language: "python",
          code: "print(450 / 30)",
          explanation: {
            ar: "تغطية 15 يومًا.",
            en: "15 days cover.",
          },
        },
      },
    ],
    takeawaysAr: [
      "هامش بتعريف تكاليف مشمولة معلن.",
      "دوران وتغطية يوازنان ركودًا ونفادًا.",
      "نقطة طلب بزمن توريد ومخزون أمان.",
      "عمليات بمؤشر ومالك وعتبة وفعل.",
      "ربح كلي لا إيراد فقط يقيم حملة.",
    ],
    takeawaysEn: [
      "Margin with declared included costs.",
      "Turnover and cover balance stagnation and stockout.",
      "Reorder point with lead time and safety stock.",
      "Operations with indicator, owner, threshold, action.",
      "Total profit, not revenue only, judges a campaign.",
    ],
    glossary: [
      {
        term: "Gross margin",
        termAr: "هامش إجمالي",
        definition: {
          ar: "إيراد ناقص تكلفة بضاعة على إيراد.",
          en: "Revenue minus goods cost over revenue.",
        },
      },
      {
        term: "Inventory turnover",
        termAr: "دوران مخزون",
        definition: {
          ar: "تكلفة مباعة على متوسط مخزون بفترة.",
          en: "Goods cost over average inventory in period.",
        },
      },
      {
        term: "Days of cover",
        termAr: "أيام تغطية",
        definition: {
          ar: "مخزون حالي على مبيعات يومية.",
          en: "Current stock over daily sales.",
        },
      },
      {
        term: "Reorder point",
        termAr: "نقطة إعادة طلب",
        definition: {
          ar: "طلب زمن توريد زائد مخزون أمان.",
          en: "Lead-time demand plus safety stock.",
        },
      },
      {
        term: "Lead time",
        termAr: "زمن توريد",
        definition: {
          ar: "مدة من طلب مورد لتسليم جاهز.",
          en: "Duration from supplier order to ready delivery.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — gross margin and days of cover\nrevenue, cogs = 1000, 650\nmargin = (revenue - cogs) / revenue\nstock, daily_sales = 300, 25\nprint(round(margin * 100))\nprint(stock / daily_sales)",
    quiz: [
      {
        questionAr: "منتج مبيعاته الأعلى وهامشه سالب بعد شحن ومرتجعات. حكم؟",
        questionEn:
          "Top-sales product, negative margin after shipping and returns. Verdict?",
        optionsAr: [
          "نجاح مؤكد",
          "نزيف مقنع بنمو يحتاج تسعيرًا أو إيقافًا",
          "مخزون راكد",
          "تحويل قمع",
        ],
        optionsEn: [
          "Certain success",
          "Bleeding disguised as growth needing pricing or stop",
          "Stagnant stock",
          "Funnel conversion",
        ],
        answer: 1,
        explanationAr: "ربح كلي لا إيراد يقرر.",
        explanationEn: "Total profit, not revenue, decides.",
      },
      {
        questionAr: "تغطية مخزون يومان وزمن توريد أسبوع بلا تنبيه. خطر؟",
        questionEn: "Two days cover, week lead time, no alert. Risk?",
        optionsAr: [
          "ركود رأس مال",
          "هامش عالٍ",
          "نفاد قادم وفعل متأخر",
          "جودة بيانات",
        ],
        optionsEn: [
          "Sleeping capital",
          "High margin",
          "Coming stockout and late action",
          "Data quality",
        ],
        answer: 2,
        explanationAr: "نقطة طلب قبل صفر بزمن توريد.",
        explanationEn: "Reorder point before zero by lead time.",
      },
      {
        questionAr: "خصم ضاعف إيرادًا وخفض ربحًا كليًا. تقييم حملة؟",
        questionEn:
          "Discount doubled revenue and lowered total profit. Campaign verdict?",
        optionsAr: [
          "ناجحة بإيراد",
          "احتفاظ تحسن",
          "مخزون دار",
          "فاشلة ربحيًا رغم نمو إيراد",
        ],
        optionsEn: [
          "Successful by revenue",
          "Retention improved",
          "Inventory turned",
          "Profitably failed despite revenue growth",
        ],
        answer: 3,
        explanationAr: "ربح كلي معيار حملة.",
        explanationEn: "Total profit is campaign criterion.",
      },
      {
        questionAr: "تغطية منتج 180 يومًا بلا مبيعات موسم قادم. فعل؟",
        questionEn: "Product cover 180 days, no coming season sales. Action?",
        optionsAr: [
          "تصفية أو نقل وتحرير رأس مال",
          "طلب مزيد",
          "رفع سعر فقط",
          "حذف مؤشر",
        ],
        optionsEn: [
          "Clearance or transfer, freeing capital",
          "Order more",
          "Raise price only",
          "Delete indicator",
        ],
        answer: 0,
        explanationAr: "ركود رأس مال نائم.",
        explanationEn: "Stagnation is sleeping capital.",
      },
    ],
  },
];
