import type { CourseLesson } from "@/data/course-types";

export const modernDataStackUnit1Part3Lessons: CourseLesson[] = [
  {
    slug: "warehouse-sql-partitioning-clustering-cost-shape",
    titleAr:
      "SQL التحليلي في المستودع: التقسيم والعنقدة وشكل الكلفة (Partitioning & Clustering)",
    titleEn:
      "Analytical SQL in the Warehouse: Partitioning, Clustering, and Cost Shape",
    summaryAr:
      "تكتب SQL تحليليًا يقرأ أقل ما يمكن: تصفية مبكرة، تجميع قبل الربط، دوال نوافذ (Window Functions)، وتفهم التقسيم (Partitioning) والعنقدة (Clustering) وكيف تقرأ خطة تنفيذ وتقدّر المسح قبل أن تدفع ثمنه.",
    summaryEn:
      "You write analytical SQL that reads as little as possible: early filters, aggregate before joining, window functions, and you understand partitioning and clustering and how to read an execution plan and estimate scanning before paying for it.",
    duration: "75 دقيقة",
    source: "https://duckdb.org/docs/stable/sql/query_syntax/select",
    prerequisitesAr: [
      "درس المستودع السحابي وOLTP مقابل OLAP.",
      "SQL أساسي: SELECT وWHERE وGROUP BY وJOIN.",
    ],
    prerequisitesEn: [
      "Cloud warehouse and OLTP vs OLAP lesson.",
      "Basic SQL: SELECT, WHERE, GROUP BY, JOIN.",
    ],
    objectivesAr: [
      "كتابة استعلام تحليلي بأعمدة مسماة وتصفية مبكرة وتجميع قبل ربط.",
      "استخدام دالة نافذة لترتيب أو مجموع جارٍ دون تجميع مدمر.",
      "شرح التقسيم والعنقدة واختيار مفتاحيهما من نمط الأسئلة.",
      "قراءة خطة تنفيذ مبسطة وتحديد أغلى خطوة فيها.",
      "تقدير شكل كلفة استعلام قبل تشغيله وتبرير إعادة كتابته.",
    ],
    objectivesEn: [
      "Write analytical SQL with named columns, early filters, aggregate-before-join.",
      "Use a window function for ranking or running total without destructive grouping.",
      "Explain partitioning and clustering and choose keys from question patterns.",
      "Read a simplified execution plan and spot its costliest step.",
      "Estimate a query's cost shape before running and justify a rewrite.",
    ],
    explanationAr: [
      "SQL التحليلي الجيد يقرأ أقل ما يمكن ليجيب بدقة. ثلاث عادات تصنع معظم الفرق. أولًا سمِّ الأعمدة: في تخزين عمودي كل عمود إضافي مسح إضافي. ثانيًا صفِّ مبكرًا خاصة بالتاريخ: التقسيم (Partitioning) ينظم الجدول بمجلدات أو أجزاء حسب تاريخ غالبًا، فتصفية نطاق تاريخي تتخطى الأجزاء خارجه دون قراءتها أصلًا — فرق بين مسح يوم ومسح ثلاث سنوات. ثالثًا جمّع قبل أن تربط (Aggregate Before Join): إن احتجت إيراد كل عميل ومدينته، جمّع الطلبات لكل عميل أولًا إلى صف واحد ثم اربط بجدول العملاء الصغير، بدل ربط ملايين الطلبات ثم التجميع. ترتيب العمليات في استعلامك قرار كلفة لا ذوق كتابة.",
      "العنقدة (Clustering) شقيقة التقسيم: داخل كل قسم تُرتَّب الصفوف فعليًا بمفتاح تصفية شائع كمعرّف عميل أو مدينة، فيتخطى المحرك كتلًا لا تطابق شرطك. اختيار المفتاحين يأتي من نمط أسئلتك الحقيقي لا من تخمين: إن كانت كل لوحاتك بالتاريخ والمدينة، فتقسيم بالتاريخ وعنقدة بالمدينة؛ مفتاح لا يُصفّى به أبدًا زخرفة مكلفة عند الكتابة. وانتبه لفخ التقسيم المفرط: أقسام صغيرة جدًا بأعداد هائلة تثقل الإدارة والاستعلام معًا. القاعدة: قسّم بما يُصفّى دائمًا وبقيم قليلة نسبيًا كالأيام، وعنقد بما يُصفّى غالبًا داخل القسم.",
      "دوال النوافذ (Window Functions) أداة المحلل الأقوى: تحسب عبر مجموعة صفوف مرتبطة دون دمجها في صف واحد. ROW_NUMBER رقّم نسخ الطلب في دروسنا، وSUM OVER يعطي مجموعًا جاريًا (Running Total) يبقي كل يوم صفًا مع تراكمه، وRANK يرتب العملاء بقيمتهم. فهم الفرق بين GROUP BY الذي يدمج وOVER الذي يضيف عمودًا محسوبًا يفتح أسئلة كانت تحتاج استعلامات ملتوية. وأخيرًا خطة التنفيذ (Execution Plan): المستودع يعرض خطواته وتقدير الصفوف والبيانات الممسوحة قبل أو بعد التشغيل؛ تعلّم قراءة أغلى خطوة — مسح ضخم بلا تصفية، ربط بلا مفتاح، فرز شامل — فهي غالبًا خطأ منطق قبل أن تكون مشكلة أداء.",
    ],
    explanationEn: [
      "Good analytical SQL reads as little as possible to answer precisely. Three habits make most of the difference. First, name columns: in columnar storage every extra column is extra scanning. Second, filter early, especially by date: partitioning organizes the table into parts usually by date, so a date-range filter skips parts outside it without reading them at all — the difference between scanning a day and scanning three years. Third, aggregate before joining: if you need each customer's revenue and city, aggregate orders per customer to one row first, then join the small customers table, instead of joining millions of orders then aggregating. Operation order in your query is a cost decision, not writing taste.",
      "Clustering is partitioning's sibling: within each partition rows are physically ordered by a common filter key such as customer id or city, so the engine skips blocks not matching your condition. Key choice comes from your real question patterns, not guessing: if every dashboard filters by date and city, partition by date and cluster by city; a key never filtered on is costly decoration at write time. Beware over-partitioning: vast numbers of tiny partitions burden management and querying alike. Rule: partition by what is always filtered with relatively few values like days; cluster by what is often filtered within the partition.",
      "Window functions are the analyst's strongest tool: computing across related rows without merging them into one. ROW_NUMBER ranked order copies in our lessons, SUM OVER gives a running total keeping each day a row with its accumulation, RANK orders customers by value. Understanding GROUP BY merging versus OVER adding a computed column unlocks questions that once needed convoluted queries. Finally the execution plan: the warehouse shows its steps and estimated rows and scanned data before or after running; learn to spot the costliest step — huge unfiltered scan, keyless join, full sort — as it is usually a logic error before a performance problem.",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر: مثال سهل أولًا — مجموع جارٍ للإيراد اليومي",
          en: "From zero: an easy example first — running total of daily revenue",
        },
        paragraphs: {
          ar: [
            "مثال سهل بدالة نافذة: إيراد كل يوم ومجموعه الجاري عبر الأيام. GROUP BY يعطي صفًا لكل يوم، ثم SUM OVER مرتبًا بالتاريخ يضيف عمود تراكم دون دمج الأيام. بيانات نور اليومية: 200 ثم 200، فيكون الجاري 200 ثم 400. هذا نمط لوحات النمو التراكمي الذي ستراه في كل شركة.",
            "جرّب ذهنيًا إضافة يوم ثالث بإيراد 150: يصبح الجاري 550 في صف اليوم الثالث وحده، وتبقى صفوف اليومين السابقين كما هي. بقاء الصفوف مع حساب عبرها هو جوهر النافذة، وبه تحسب أيضًا حصة كل مدينة من الكلي أو ترتيب كل منتج داخل فئته.",
          ],
          en: [
            "Easy window example: each day's revenue and its running total across days. GROUP BY gives one row per day, then SUM OVER ordered by date adds an accumulation column without merging days. Noor's daily revenue: 200 then 200, so running is 200 then 400. This is the cumulative-growth dashboard pattern you will see in every company.",
            "Mentally add a third day with revenue 150: running becomes 550 on day three's row alone, previous rows unchanged. Rows surviving with computation across them is the window essence; with it you also compute each city's share of total or each product's rank within category.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "-- إيراد يومي ومجموع جارٍ بدالة نافذة (محاكاة sqlite3)\nWITH daily AS (\n  SELECT ordered_at, SUM(amount) AS revenue\n  FROM (SELECT *, ROW_NUMBER() OVER (PARTITION BY order_id\n        ORDER BY _loaded_at DESC) AS rn FROM raw_orders)\n  WHERE rn = 1 AND status = 'completed'\n  GROUP BY ordered_at\n)\nSELECT ordered_at, revenue,\n       SUM(revenue) OVER (ORDER BY ordered_at) AS running_total\nFROM daily ORDER BY ordered_at;",
          explanation: {
            ar: "الخطوة daily تجمع كل يوم، والنافذة SUM OVER تراكم مرتبًا بالتاريخ. الناتج يومان: 200 بجاري 200، ثم 200 بجاري 400 يطابق إجمالي إيرادنا المعروف.",
            en: "The daily step aggregates each day; the SUM OVER window accumulates by date. Output two days: 200 running 200, then 200 running 400, matching our known total revenue.",
          },
          expectedOutput:
            "ordered_at | revenue | running_total\n2026-01-01 | 200.0   | 200.0\n2026-01-02 | 200.0   | 400.0",
        },
      },
      {
        title: {
          ar: "قراءة خطة تنفيذ وتقدير المسح",
          en: "Reading an execution plan and estimating scan",
        },
        paragraphs: {
          ar: [
            "قبل تشغيل استعلام على جدول ضخم اسأل المستودع عن خطته: كم بايتًا سيمسح؟ أي خطوة الأغلى؟ في BigQuery مثلًا يظهر تقدير بايتات المعالجة قبل التشغيل في الواجهة، وفي Snowflake تعرض خطة الاستعلام خطواتها وإحصاءاتها — التفاصيل في وثائق كل منتج وتتغير واجهاتها. عادة المحترف: تقدير أولًا، فإن فاجأك الرقم أعد الكتابة قبل الدفع لا بعده.",
            "الجدول التالي قرارات كتابة يومية بأثر كلفة مباشر. لاحظ أن معظمها لا يغير النتيجة إطلاقًا بل يغير ما يُقرأ للوصول إليها؛ الاستعلام الصحيح الرخيص والصحيح الغالي يعطيان الرقم نفسه وفاتورتين مختلفتين، والفرق مهارة لا حظ.",
          ],
          en: [
            "Before running a query on a huge table, ask the warehouse for its plan: how many bytes will it scan? Which step is costliest? BigQuery, for instance, shows estimated bytes processed before running in its interface, and Snowflake shows query plan steps and statistics — details live in each product's docs and interfaces change. The professional habit: estimate first; if the number surprises you, rewrite before paying, not after.",
            "The table below lists daily writing decisions with direct cost effect. Most change nothing about the result, only what is read to reach it; the correct cheap query and correct expensive query give the same number and two different bills, and the difference is skill, not luck.",
          ],
        },
        table: {
          title: {
            ar: "جدول قرار: قرارات SQL وأثرها في المسح",
            en: "Decision table: SQL decisions and their scan effect",
          },
          headers: {
            ar: ["العادة", "الأثر", "لماذا"],
            en: ["Habit", "Effect", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "أعمدة مسماة بدل SELECT *",
                "مسح أقل",
                "عمودي: كل عمود إضافي قراءة إضافية",
              ],
              cellsEn: [
                "Named columns instead of SELECT *",
                "Less scanning",
                "Columnar: each extra column is extra reading",
              ],
            },
            {
              cellsAr: [
                "تصفية تاريخ على مفتاح التقسيم",
                "تخطي أقسام كاملة",
                "أجزاء خارج النطاق لا تُقرأ أصلًا",
              ],
              cellsEn: [
                "Date filter on partition key",
                "Whole partitions skipped",
                "Out-of-range parts are never read",
              ],
            },
            {
              cellsAr: [
                "تجميع قبل الربط",
                "ربط أصغر وأسرع",
                "صف لكل عميل بدل ملايين الطلبات",
              ],
              cellsEn: [
                "Aggregate before joining",
                "Smaller, faster join",
                "One row per customer instead of millions of orders",
              ],
            },
            {
              cellsAr: [
                "تصفية على مفتاح العنقدة",
                "تخطي كتل داخل القسم",
                "الترتيب الفعلي يخدم شرطك الشائع",
              ],
              cellsEn: [
                "Filter on cluster key",
                "Blocks skipped within partition",
                "Physical order serves your common condition",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "تجميع قبل الربط عمليًا",
          en: "Aggregate before joining, in practice",
        },
        paragraphs: {
          ar: [
            "طبّق العادة الثالثة: إيراد كل عميل مع مدينته. جمّع الطلبات المكتملة بلا تكرار لكل عميل أولًا، ثم اربط بجدول عملاء صغير خيالي (10 القاهرة، 11 الرياض، 12 دبي). الناتج ثلاث صفوف مرتبة بالقيمة، وكل مدينة ظهرت مرة لأن التجميع سبق الربط فلم تتضاعف الصفوف.",
            "الفخ المقابل مشهور: ربط جدول بآخر فيه صفوف مكررة للمفتاح يضاعف الصفوف وينفخ المجاميع بصمت — انفجار الربط (Join Explosion). دفاعك اختبار عدد صفوف قبل الربط وبعده، وسؤال دائم: ما حبة (Grain) كل جدول، أي ماذا يمثل الصف الواحد؟ سؤال الحبة هذا سيحكم نمذجة dbt كلها في الوحدة الثانية.",
          ],
          en: [
            "Apply the third habit: each customer's revenue with their city. Aggregate completed deduped orders per customer first, then join a small fictional customers table (10 Cairo, 11 Riyadh, 12 Dubai). Output three rows sorted by value, each city once because aggregation preceded the join so rows never multiplied.",
            "The opposite trap is famous: joining to a table with duplicated keys multiplies rows and silently inflates sums — join explosion. Your defence is row-count checks before and after joining, and the constant question: what is each table's grain, what does one row represent? This grain question will govern all dbt modelling in unit two.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "-- تجميع لكل عميل ثم ربط بالمدينة (محاكاة sqlite3)\nWITH per_customer AS (\n  SELECT customer_id, SUM(amount) AS revenue\n  FROM (SELECT *, ROW_NUMBER() OVER (PARTITION BY order_id\n        ORDER BY _loaded_at DESC) AS rn FROM raw_orders)\n  WHERE rn = 1 AND status = 'completed'\n  GROUP BY customer_id\n)\nSELECT c.city, p.revenue\nFROM per_customer p\nJOIN raw_customers c ON c.customer_id = p.customer_id\nORDER BY p.revenue DESC;",
          explanation: {
            ar: "دبي 200 ثم القاهرة 120 ثم الرياض 80، مجموعها 400 المعروف. لو ظهر مجموع أكبر لشككت فورًا في انفجار ربط أو تكرار لم يُعالج.",
            en: "Dubai 200, Cairo 120, Riyadh 80, summing to the known 400. A larger total would immediately suggest join explosion or unhandled duplication.",
          },
          expectedOutput:
            "city   | revenue\nDubai  | 200.0\nCairo  | 120.0\nRiyadh | 80.0",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "سؤال الحبة قبل كل ربط",
            en: "The grain question before every join",
          },
          body: {
            ar: "قبل أي JOIN اكتب: صف الجدول الأيسر يمثل ماذا؟ والأيمن ماذا؟ إن لم تعرف، فأنت تقامر بالمجاميع لا تحسبها.",
            en: "Before any JOIN write: what does a left-table row represent? A right-table row? If you do not know, you are gambling with sums, not computing them.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: تقسيم بمفتاح لا يُصفّى به",
          en: "Mistake: partitioning by a never-filtered key",
        },
        body: {
          ar: "زخرفة مكلفة عند الكتابة بلا فائدة قراءة. المفتاح من نمط الأسئلة الحقيقي.",
          en: "Costly write-time decoration with no read benefit. Keys come from real question patterns.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: ربط قبل التجميع على جداول ضخمة",
          en: "Mistake: joining before aggregating huge tables",
        },
        body: {
          ar: "ربط ملايين الصفوف ثم تجميعها إهدار وفرصة انفجار. جمّع أولًا.",
          en: "Joining millions then aggregating wastes and risks explosion. Aggregate first.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تجاهل تقدير المسح قبل التشغيل",
          en: "Mistake: ignoring scan estimate before running",
        },
        body: {
          ar: "مفاجأة الفاتورة بعد التشغيل درس غالٍ. قدّر، فإن فاجأك أعد الكتابة.",
          en: "Bill surprise after running is an expensive lesson. Estimate; if surprised, rewrite.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: أعد كتابة استعلام غالٍ",
          en: "Exercise: rewrite an expensive query",
        },
        prompt: {
          ar: "أعد كتابة استعلام SELECT * يربط طلبات ضخمة بعملاء ثم يجمع، إلى أعمدة مسماة وتصفية تاريخ وتجميع قبل ربط.",
          en: "Rewrite a SELECT * query joining huge orders to customers then aggregating, into named columns, date filter, aggregate-before-join.",
        },
        requirements: {
          ar: ["ثلاث عادات مطبقة ومسماة.", "النتيجة نفسها منطقيًا مع مسح أقل."],
          en: [
            "Three habits applied and named.",
            "Logically same result with less scanning.",
          ],
        },
        hint: {
          ar: "رتّب: صفِّ، جمّع، اربط.",
          en: "Order: filter, aggregate, join.",
        },
        solution: {
          language: "sql",
          code: "-- إعادة كتابة رخيصة: تصفية وتجميع ثم ربط\nWITH per_customer AS (\n  SELECT customer_id, SUM(amount) AS revenue\n  FROM orders\n  WHERE status='completed' AND ordered_at >= DATE '2026-01-01'\n  GROUP BY customer_id\n)\nSELECT c.city, p.revenue FROM per_customer p\nJOIN customers c ON c.customer_id = p.customer_id;",
          explanation: {
            ar: "نفس الرقم بقراءة أقل: مهارة كلفة لا تغيير منطق.",
            en: "Same number with less reading: cost skill, not logic change.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: اختر مفتاحي تقسيم وعنقدة",
          en: "Exercise: choose partition and cluster keys",
        },
        prompt: {
          ar: "لوحات شركة تصفّى دائمًا بالتاريخ وغالبًا بالمدينة وأحيانًا بالمنتج. اختر مفتاحين وبرر واذكر فخًا تتجنبه.",
          en: "Dashboards always filter by date, often by city, sometimes by product. Choose two keys, justify, name a trap avoided.",
        },
        requirements: {
          ar: [
            "تقسيم وعنقدة مبرران بنمط الأسئلة.",
            "فخ تقسيم مفرط أو مفتاح ميت مذكور.",
          ],
          en: [
            "Partition and cluster justified by question pattern.",
            "Over-partitioning or dead-key trap named.",
          ],
        },
        hint: {
          ar: "دائمًا للتقسيم، غالبًا للعنقدة.",
          en: "Always-filtered for partition, often-filtered for cluster.",
        },
        solution: {
          language: "bash",
          code: "cat > keys.txt <<'EOF'\npartition: ordered_at (date) - always filtered, day granularity\ncluster: city - often filtered within date range\navoid: partitioning by product (too many tiny partitions)\nEOF\ncat keys.txt",
          explanation: {
            ar: "مفاتيح من نمط أسئلة حقيقي لا من حماس تصميم نظري.",
            en: "Keys from real question patterns, not theoretical design enthusiasm.",
          },
        },
      },
    ],
    takeawaysAr: [
      "سمِّ الأعمدة وصفِّ مبكرًا وجمّع قبل الربط: ثلاث عادات كلفة كبرى.",
      "التقسيم بالتاريخ يتخطى أجزاء كاملة، والعنقدة تتخطى كتلًا داخل القسم.",
      "دوال النوافذ تحسب عبر الصفوف دون دمجها: ترتيب ومجاميع جارية.",
      "خطة التنفيذ وتقدير المسح قبل التشغيل عادة محترف لا رفاهية.",
      "سؤال الحبة قبل كل ربط يحمي مجاميعك من الانفجار الصامت.",
    ],
    takeawaysEn: [
      "Name columns, filter early, aggregate before joining: three big cost habits.",
      "Date partitioning skips whole parts; clustering skips blocks within.",
      "Window functions compute across rows without merging: ranks, running totals.",
      "Execution plan and scan estimate before running is professional habit.",
      "The grain question before every join protects sums from silent explosion.",
    ],
    glossary: [
      {
        term: "التقسيم (Partitioning)",
        definition: {
          ar: "تنظيم الجدول بأجزاء حسب مفتاح كالتاريخ لتخطي الخارج عن السؤال.",
          en: "Organizing a table into parts by a key like date to skip out-of-scope data.",
        },
      },
      {
        term: "العنقدة (Clustering)",
        definition: {
          ar: "ترتيب الصفوف فعليًا بمفتاح تصفية شائع داخل القسم.",
          en: "Physically ordering rows by a common filter key within partitions.",
        },
      },
      {
        term: "دالة النافذة (Window Function)",
        definition: {
          ar: "حساب عبر صفوف مرتبطة دون دمجها في صف واحد.",
          en: "Computing across related rows without merging them into one.",
        },
      },
      {
        term: "الحبة (Grain)",
        definition: {
          ar: "ماذا يمثل الصف الواحد في الجدول بدقة.",
          en: "Exactly what one row in a table represents.",
        },
      },
      {
        term: "انفجار الربط (Join Explosion)",
        definition: {
          ar: "تضاعف الصفوف والمجاميع لربط بمفتاح مكرر.",
          en: "Row and sum multiplication from joining on duplicated keys.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "-- مجموع جارٍ يومي (محاكاة)\nSELECT ordered_at, revenue, SUM(revenue) OVER (ORDER BY ordered_at) running\nFROM daily_revenue; -- 200/200, 200/400",
    quiz: [
      {
        questionAr: "استعلام يمسح ثلاث سنوات لسؤال عن أمس. الإصلاح الأول؟",
        questionEn:
          "A query scans three years for a question about yesterday. First fix?",
        optionsAr: [
          "تصفية تاريخ على مفتاح التقسيم",
          "إضافة أعمدة أكثر إلى SELECT لتصبح النتيجة أغنى وأوضح للقارئ",
          "تشغيل الاستعلام ليلًا فقط حتى لا يلاحظ أحد بطأه أو كلفته العالية",
          "نسخ الجدول كله إلى جدول بيانات شخصي والعمل عليه محليًا دائمًا",
        ],
        optionsEn: [
          "Date filter on the partition key",
          "Add more columns to SELECT so the result looks richer to readers",
          "Run it only at night so nobody notices its slowness or high cost",
          "Copy the whole table to a personal spreadsheet and work there always",
        ],
        answer: 0,
        explanationAr:
          "التقسيم بالتاريخ يجعل تصفية النطاق تتخطى الأجزاء الخارجية أصلًا.",
        explanationEn:
          "Date partitioning lets range filters skip out-of-range parts entirely.",
      },
      {
        questionAr: "مجاميع تضاعفت بعد ربط بجدول عملاء فيه تكرار. التشخيص؟",
        questionEn:
          "Sums doubled after joining a customers table containing duplicates. Diagnosis?",
        optionsAr: [
          "المستودع قرر مضاعفة الأرقام تشجيعًا للفريق على أدائه الممتاز",
          "انفجار ربط بمفتاح مكرر",
          "العملاء اشتروا فجأة ضعف ما اشتروه أمس دون أي حملة تسويقية",
          "ألوان اللوحة جعلت الأرقام تبدو أكبر مما هي عليه في الحقيقة",
        ],
        optionsEn: [
          "The warehouse doubled numbers to encourage the team's excellent work",
          "Join explosion from duplicated keys",
          "Customers suddenly bought twice yesterday's amount with no campaign",
          "Dashboard colours made numbers look larger than they truly are",
        ],
        answer: 1,
        explanationAr: "كل صف أيسر تكرر بعدد نسخ مفتاحه يمينًا فنفخ المجموع.",
        explanationEn:
          "Each left row repeated per right-side key copy, inflating the sum.",
      },
      {
        questionAr: "تريد كل يوم صفًا مع تراكم الإيراد حتى ذلك اليوم. الأداة؟",
        questionEn:
          "You want each day a row with revenue accumulated to that day. Tool?",
        optionsAr: [
          "GROUP BY وحده لأنه يبقي كل الصفوف الأصلية كما هي تمامًا دائمًا",
          "حذف الأيام الأولى حتى يبدو التراكم أبسط في الرسم البياني النهائي",
          "SUM OVER مرتبًا بالتاريخ (نافذة)",
          "جمع يدوي في آلة حاسبة خارجية ثم كتابة النتائج في اللوحة مباشرة",
        ],
        optionsEn: [
          "GROUP BY alone because it always keeps all original rows intact",
          "Delete early days so accumulation looks simpler in the final chart",
          "SUM OVER ordered by date (window)",
          "Manual calculator sums typed directly into the dashboard",
        ],
        answer: 2,
        explanationAr: "النافذة تحسب عبر الصفوف دون دمجها، عكس التجميع.",
        explanationEn:
          "Windows compute across rows without merging them, unlike aggregation.",
      },
      {
        questionAr:
          "تقدير مسح استعلام فاجأك بضخامته قبل التشغيل. التصرف المحترف؟",
        questionEn:
          "A query's scan estimate surprises you with its size before running. Professional move?",
        optionsAr: [
          "تشغيله كما هو لأن التقديرات لا تتحقق أبدًا في الواقع العملي اليومي",
          "إلغاء السؤال نهائيًا وعدم تحليل هذا الجزء من العمل أبدًا بعد اليوم",
          "تقسيم الاستعلام على زملاء ليدفع كل منهم جزءًا من الفاتورة الشهرية",
          "إعادة كتابة قبل الدفع: تصفية وأعمدة وتجميع",
        ],
        optionsEn: [
          "Run it anyway because estimates never materialize in daily practice",
          "Cancel the question forever and never analyse this part of the business",
          "Split the query among colleagues so each pays part of the monthly bill",
          "Rewrite before paying: filters, columns, aggregation",
        ],
        answer: 3,
        explanationAr: "التقدير قبل التشغيل فرصة إصلاح مجانية؛ بعده فاتورة.",
        explanationEn:
          "Pre-run estimation is a free fix opportunity; afterwards it is a bill.",
      },
    ],
  },
  {
    slug: "data-contracts-schemas-lineage-catalog",
    titleAr:
      "عقود البيانات والمخططات والنسب والكتالوج (Data Contracts, Lineage & Catalog)",
    titleEn: "Data Contracts, Schemas, Lineage, and the Catalog",
    summaryAr:
      "كيف تمنع تغييرًا صامتًا في مصدر من كسر كل لوحاتك؟ تتعلم عقود البيانات (Data Contracts)، وإدارة تغير المخطط (Schema Evolution)، وتتبع النسب (Lineage) من المصدر إلى اللوحة، ودور الكتالوج (Catalog) في اكتشاف البيانات والثقة بها.",
    summaryEn:
      "How do you stop a silent source change from breaking every dashboard? You learn data contracts, schema evolution management, lineage tracing from source to dashboard, and the catalog's role in discovering and trusting data.",
    duration: "70 دقيقة",
    source: "https://docs.getdbt.com/docs/build/documentation",
    prerequisitesAr: [
      "دروس الإدخال والمستودع وSQL التحليلي.",
      "فكرة مخطط جدول: أعمدة وأنواع وقيود.",
    ],
    prerequisitesEn: [
      "Ingestion, warehouse, and analytical SQL lessons.",
      "Idea of a table schema: columns, types, constraints.",
    ],
    objectivesAr: [
      "كتابة عقد بيانات صغير لمصدر: أعمدة وأنواع ودلالات ومالك.",
      "تصنيف تغيرات مخطط كاسرة وغير كاسرة والتعامل مع كل.",
      "تتبع نسب رقم من لوحة إلى مصدره الخام خطوة خطوة.",
      "شرح دور الكتالوج في الاكتشاف والملكية والثقة.",
      "تصميم تنبيه كسر عقد قبل أن يصل أثره للوحات.",
    ],
    objectivesEn: [
      "Write a small data contract for a source: columns, types, semantics, owner.",
      "Classify schema changes as breaking or non-breaking and handle each.",
      "Trace a number's lineage from dashboard to raw source step by step.",
      "Explain the catalog's role in discovery, ownership, and trust.",
      "Design contract-break alerting before impact reaches dashboards.",
    ],
    explanationAr: [
      "أخطر أعطال البيانات صامت: فريق التطبيق يعيد تسمية عمود status إلى state أو يغير دلالة amount من قبل الضريبة إلى بعده، فتستمر الأنابيب في العمل واللوحات في العرض، لكن الأرقام أصبحت كاذبة بثقة. عقد البيانات (Data Contract) اتفاق مكتوب بين منتج البيانات ومستهلكها: هذه الأعمدة بهذه الأنواع بهذه الدلالات، بهذا التردد والحداثة، وهذا مالكها، وأي تغيير كاسر يُعلن مسبقًا ويُنسَّق. العقد ليس بيروقراطية؛ هو تحويل افتراضات ضمنية هشة إلى التزامات صريحة قابلة للاختبار الآلي. كل مصدر في منظومتك يستحق عقدًا ولو صفحة واحدة، وكلما اقتربت البيانات من قرار مالي أو قانوني اشتدت صرامة العقد.",
      "تغير المخطط (Schema Evolution) حتمي، فصنّفه: إضافة عمود جديد غالبًا غير كاسرة إن تجاهلها المستهلك، وحذف عمود أو إعادة تسميته أو تغيير نوعه أو دلالته كاسر دائمًا. دفاعاتك طبقات: اختبارات عقد آلية عند الإدخال تفشل بصوت عالٍ عند الكسر بدل تمريره صامتًا، وطبقة تنظيف (Staging) تعزل بقية النماذج عن أسماء المصدر الخام فلا يتسرب تغيير اسم إلى كل نموذج، وإصدارات مخطط موثقة يعرف المستهلك أيها يقرأ. لاحظ أن تغيير الدلالة أخطر من تغيير الاسم لأنه لا يكسر أي استعلام؛ لا يكشفه إلا عقد دلالي واختبارات توزيع ومراجعة بشرية عند إعلانات التغيير.",
      "النسب (Lineage) خريطة اعتماديات: أي لوحة تعتمد أي نموذج يعتمد أي جدول خام من أي مصدر. عند كسر أو سؤال ثقة تجيب الخريطة في دقائق: ما المتأثر؟ من المالك؟ أين بدأ الخلل؟ أدوات التحويل الحديثة كـdbt تولّد نسبًا من مراجع النماذج تلقائيًا، والكتالوج (Catalog) يجمع فوقه الاكتشاف: بحث عن جداول ومقاييس بتعريفاتها ومالكيها وحداثتها وجودتها، حتى لا يعيد كل محلل بناء مقياس موجود أو يثق بجدول مهجور. كتالوج بلا مالكين وتعريفات محدثة مقبرة روابط؛ قيمته في الحوكمة الخفيفة المستمرة لا في شراء الأداة.",
    ],
    explanationEn: [
      "The most dangerous data failures are silent: the app team renames status to state or changes amount's meaning from pre-tax to post-tax, pipelines keep running and dashboards keep rendering, but numbers become confidently false. A data contract is a written agreement between data producer and consumer: these columns, these types, these semantics, this frequency and freshness, this owner, and any breaking change announced in advance and coordinated. A contract is not bureaucracy; it turns fragile implicit assumptions into explicit, automatically testable commitments. Every source in your stack deserves a contract, even one page, and the closer data gets to financial or legal decisions, the stricter it should be.",
      "Schema evolution is inevitable, so classify it: adding a column is usually non-breaking if consumers ignore it; dropping, renaming, retyping, or redefining a column is always breaking. Your defences are layered: automated contract tests at ingestion failing loudly on breakage instead of passing it silently, a staging layer isolating downstream models from raw source names so a rename does not leak everywhere, and documented schema versions so consumers know which they read. Note semantic change is more dangerous than rename because it breaks no query; only a semantic contract, distribution tests, and human review of change announcements catch it.",
      "Lineage is a dependency map: which dashboard depends on which model depends on which raw table from which source. At a break or trust question the map answers in minutes: what is affected? Who owns it? Where did the fault start? Modern transformation tools like dbt generate lineage from model references automatically, and the catalog layers discovery on top: searching tables and metrics with definitions, owners, freshness, and quality, so analysts do not rebuild existing metrics or trust abandoned tables. A catalog without owners and fresh definitions is a link graveyard; its value is light continuous governance, not buying the tool.",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر: مثال سهل أولًا — عقد صغير لجدول طلبات",
          en: "From zero: an easy example first — a small contract for an orders table",
        },
        paragraphs: {
          ar: [
            "مثال سهل: عقد جدول طلبات متجر نور في صيغة YAML مقروءة للبشر والآلات معًا. لاحظ عناصر العقد الخمسة: أعمدة وأنواع، دلالة كل عمود بجملة، مفتاح وقيود، حداثة متوقعة، مالك. هذا العقد نفسه يتحول لاحقًا إلى اختبارات dbt آلية في الوحدة الثانية دون إعادة كتابة الفكرة.",
            "اقرأ الدلالات بعناية: amount قبل الشحن وبعملة واحدة، وstatus من قائمة مغلقة. معظم نزاعات الأرقام بين الفرق ليست حسابًا خاطئًا بل دلالات مختلفة لاسم واحد؛ العقد يحسم النزاع قبل حدوثه بكتابة المعنى لا الاسم فقط.",
          ],
          en: [
            "Easy example: Noor's orders table contract in YAML readable by humans and machines alike. Note five contract elements: columns and types, each column's semantics in a sentence, key and constraints, expected freshness, owner. This same contract later becomes automated dbt tests in unit two without rewriting the idea.",
            "Read semantics carefully: amount pre-shipping in one currency, status from a closed list. Most number disputes between teams are not wrong arithmetic but different meanings for one name; the contract settles the dispute before it happens by writing meaning, not just names.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            "# عقد بيانات طلبات متجر نور (توضيحي)\ntable: raw_orders\nowner: store-platform-team\nfreshness: loaded hourly, max delay 2h\ncolumns:\n  - name: order_id\n    type: integer  # مفتاح فريد، لا قيم فارغة\n  - name: status\n    type: string   # completed | pending | refunded فقط\n  - name: amount\n    type: numeric  # قبل الشحن، عملة واحدة، لا سالب\n  - name: ordered_at\n    type: date",
          explanation: {
            ar: "عقد من عشرة أسطر يمنع فئات كاملة من الكسور الصامتة: قيم حالة جديدة، مبالغ سالبة، تأخر تحميل، وكلها قابلة لاختبار آلي عند كل مزامنة.",
            en: "A ten-line contract prevents whole classes of silent breakage: new status values, negative amounts, load delay — all automatically testable at every sync.",
          },
          expectedOutput:
            "contract: raw_orders owner=store-platform-team freshness<=2h",
        },
      },
      {
        title: {
          ar: "تصنيف تغيرات المخطط والرد عليها",
          en: "Classifying schema changes and responding",
        },
        paragraphs: {
          ar: [
            "عند إعلان تغيير أو اكتشافه اسأل: هل يكسر مستهلكًا حاليًا؟ إضافة عمود اختياري: حدّث العقد وامضِ. حذف أو إعادة تسمية: نسّق إصدارًا جديدًا وفترة انتقالية يقرأ فيها المستهلكون القديم والجديد. تغيير دلالة: الأخطر، يعامل كجدول جديد باسم أو إصدار جديد مع توثيق فرق المعنى وإعادة حساب تاريخي إن لزم. لا تغيير كاسرًا مفاجئًا أبدًا في منظومة ناضجة؛ المفاجأة نفسها هي الكسر التنظيمي.",
            "اختبار عقد آلي بسيط على بياناتنا: عدّ قيم حالة خارج القائمة المغلقة ومبالغ سالبة ومعرّفات فارغة. على خام نور النتيجة أصفار، وهو المتوقع الصحي. لو ظهرت حالة shipped غدًا دون تحديث عقد، يفشل الاختبار بصوت عالٍ قبل أن تستبعدها نماذج الإيراد صامتًا أو تشملها خطأً.",
          ],
          en: [
            "When a change is announced or discovered ask: does it break a current consumer? Optional column added: update the contract and proceed. Drop or rename: coordinate a new version and transition period where consumers read old and new. Semantic change: most dangerous, treat as a new table or version documenting the meaning difference, with historical recomputation if needed. Never a surprise breaking change in a mature stack; the surprise itself is the organizational break.",
            "A simple automated contract test on our data: count statuses outside the closed list, negative amounts, null ids. On Noor's raw the result is zeros — the healthy expectation. If a shipped status appears tomorrow without a contract update, the test fails loudly before revenue models silently exclude or wrongly include it.",
          ],
        },
        table: {
          title: {
            ar: "جدول قرار: تغير مخطط: كاسر أم لا؟",
            en: "Decision table: Schema change: breaking or not?",
          },
          headers: {
            ar: ["التغير", "كاسر؟", "الرد"],
            en: ["Change", "Breaking?", "Response"],
          },
          rows: [
            {
              cellsAr: [
                "إضافة عمود اختياري جديد",
                "غالبًا لا",
                "حدّث العقد، المستهلك يتجاهله حتى يحتاجه",
              ],
              cellsEn: [
                "Optional new column added",
                "Usually no",
                "Update contract; consumers ignore until needed",
              ],
            },
            {
              cellsAr: [
                "حذف أو إعادة تسمية عمود",
                "نعم",
                "إصدار جديد وفترة انتقالية منسقة",
              ],
              cellsEn: [
                "Column dropped or renamed",
                "Yes",
                "New version and coordinated transition",
              ],
            },
            {
              cellsAr: [
                "تغيير نوع عمود",
                "نعم",
                "معالجة توافق واختبارات قبل الإطلاق",
              ],
              cellsEn: [
                "Column type changed",
                "Yes",
                "Compatibility handling and tests pre-release",
              ],
            },
            {
              cellsAr: [
                "تغيير دلالة بنفس الاسم",
                "نعم والأخطر",
                "اسم أو إصدار جديد وتوثيق فرق المعنى",
              ],
              cellsEn: [
                "Semantic change, same name",
                "Yes, most dangerous",
                "New name/version, document meaning difference",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "النسب: من رقم لوحة إلى مصدره",
          en: "Lineage: from a dashboard number to its source",
        },
        paragraphs: {
          ar: [
            "تتبع إيراد 400 عكسيًا: لوحة مبيعات تقرأ نموذج إيراد يومي، يعتمد نموذج طلبات منظفة، يعتمد خام طلبات، يغذيه موصل قاعدة متجر بحساب قراءة فقط، مصدره جدول طلبات التطبيق بمالكه فريق المنصة. خمس حلقات موثقة تجيب أي سؤال ثقة: متى تحدث؟ من المالك؟ ما المتأثر لو كسر المصدر؟ دون خريطة نسب تتحول هذه الأسئلة إلى تحقيق أيام.",
            "الكتالوج يجعل هذه الخريطة قابلة للاكتشاف: محلل جديد يبحث «إيراد» فيجد المقياس المعتمد بتعريفه ومالكه وحداثته ونسبه، بدل بناء نسخته الخاصة من خام لا يعرف دلالاته. استثمر في تعريفات ومالكين قبل أدوات كتالوج فاخرة؛ جدول موثق بمالك صادق يتفوق على منصة مهجورة.",
          ],
          en: [
            "Trace revenue 400 backwards: sales dashboard reads a daily-revenue model, depending on a cleaned-orders model, depending on raw orders, fed by a store-database connector with a read-only account, sourced from the app orders table owned by the platform team. Five documented links answer any trust question: when updated? Who owns it? What breaks if the source breaks? Without a lineage map these questions become a multi-day investigation.",
            "The catalog makes this map discoverable: a new analyst searches 'revenue' and finds the certified metric with definition, owner, freshness, and lineage, instead of building their own version from raw whose semantics they do not know. Invest in definitions and owners before fancy catalog tools; an honestly owned documented table beats an abandoned platform.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "-- اختبار عقد: قيم خارج القائمة ومبالغ سالبة (محاكاة)\nSELECT\n  SUM(status NOT IN ('completed','pending','refunded')) AS bad_status,\n  SUM(amount < 0) AS negative_amounts,\n  SUM(order_id IS NULL) AS null_ids\nFROM raw_orders;",
          explanation: {
            ar: "ثلاثة أصفار تعني العقد محترم في هذه الدفعة. أي رقم غير صفري تنبيه قبل أن تصل البيانات المكسورة إلى نماذج ولوحات تثق بها.",
            en: "Three zeros mean the contract is honoured in this batch. Any non-zero is an alert before broken data reaches models and dashboards that trust it.",
          },
          expectedOutput:
            "bad_status | negative_amounts | null_ids\n0          | 0                | 0",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "تحذير: تغيير الدلالة لا يكسر استعلامًا",
            en: "Warning: semantic change breaks no query",
          },
          body: {
            ar: "أخطر تغيير يمر بكل الاختبارات الشكلية لأن الأسماء والأنواع لم تتغير. عقد دلالي ومراجعة إعلانات التغيير واختبارات توزيع هي دفاعك الوحيد.",
            en: "The most dangerous change passes every shape test because names and types are unchanged. A semantic contract, change-announcement review, and distribution tests are your only defence.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: عقد شكلي بلا دلالات",
          en: "Mistake: a shape-only contract with no semantics",
        },
        body: {
          ar: "أسماء وأنواع بلا معنى تترك أهم الكسور صامتة. اكتب دلالة كل عمود بجملة.",
          en: "Names and types without meaning leave the worst breaks silent. Write each column's semantics in a sentence.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: كتالوج بلا مالكين محدثين",
          en: "Mistake: a catalog with no current owners",
        },
        body: {
          ar: "مقبرة روابط تثق بجداول مهجورة. مالك وتعريف وحداثة لكل أصل مهم.",
          en: "A link graveyard trusting abandoned tables. Owner, definition, freshness per important asset.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تغيير كاسر مفاجئ بلا إعلان",
          en: "Mistake: surprise breaking change unannounced",
        },
        body: {
          ar: "المفاجأة كسر تنظيمي حتى لو كان التغيير صائبًا تقنيًا. إعلان وتنسيق وفترة انتقالية.",
          en: "Surprise is an organizational break even if technically right. Announce, coordinate, transition.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: اكتب عقدًا لمصدر إعلانات",
          en: "Exercise: write a contract for an ads source",
        },
        prompt: {
          ar: "اكتب عقد جدول إعلانات يومي: أعمدة وأنواع ودلالات وحداثة ومالك وقائمة قيم مغلقة لقناة الإعلان.",
          en: "Write a daily ads table contract: columns, types, semantics, freshness, owner, closed value list for channel.",
        },
        requirements: {
          ar: ["دلالة إنفاق مكتوبة: قبل أو بعد ضريبة؟", "مالك وحداثة صريحان."],
          en: [
            "Spend semantics written: pre- or post-tax?",
            "Explicit owner and freshness.",
          ],
        },
        hint: {
          ar: "فكر ما الذي لو تغير صامتًا كسر قرار تسويق.",
          en: "Think what silent change would break a marketing decision.",
        },
        solution: {
          language: "yaml",
          code: "# عقد إعلانات يومية (تمرين محلول)\ntable: raw_ads_daily\nowner: marketing-ops\nfreshness: daily by 06:00, max delay 24h\ncolumns:\n  - {name: day, type: date}\n  - {name: channel, type: string}  # search | social | email\n  - {name: spend, type: numeric}   # قبل الضريبة، عملة واحدة\n  - {name: clicks, type: integer}  # لا سالب",
          explanation: {
            ar: "عقد قصير بدلالات صريحة يمنع نزاع إنفاق قبل حدوثه.",
            en: "A short contract with explicit semantics prevents a spend dispute before it happens.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تتبع نسب مقياس",
          en: "Exercise: trace a metric's lineage",
        },
        prompt: {
          ar: "ارسم نسب مقياس متوسط قيمة الطلب من اللوحة إلى المصدر في خمس حلقات مع مالك كل حلقة.",
          en: "Draw AOV lineage from dashboard to source in five links with each link's owner.",
        },
        requirements: {
          ar: ["خمس حلقات متسلسلة بلا قفزات.", "مالك مسمى لكل حلقة."],
          en: [
            "Five sequential links with no jumps.",
            "A named owner per link.",
          ],
        },
        hint: {
          ar: "ابدأ من اللوحة وارجع: نموذج، تنظيف، خام، موصل، مصدر.",
          en: "Start at dashboard, go back: model, staging, raw, connector, source.",
        },
        solution: {
          language: "bash",
          code: "cat > lineage.txt <<'EOF'\ndashboard: sales (owner: analytics)\nmodel: fct_orders aov (owner: analytics-eng)\nstaging: stg_orders deduped (owner: analytics-eng)\nraw: raw_orders via connector (owner: data-eng)\nsource: store DB orders (owner: platform team)\nEOF\ncat lineage.txt",
          explanation: {
            ar: "خريطة نسب كهذه تجيب أسئلة الثقة والأثر في دقائق.",
            en: "A lineage map like this answers trust and impact questions in minutes.",
          },
        },
      },
    ],
    takeawaysAr: [
      "عقد البيانات التزام مكتوب: أعمدة وأنواع ودلالات وحداثة ومالك.",
      "تغيير الدلالة أخطر الكسور لأنه لا يكسر استعلامًا واحدًا.",
      "اختبارات عقد آلية تفشل بصوت عالٍ قبل وصول الكسر للوحات.",
      "النسب خريطة أثر وملكية من اللوحة إلى المصدر الخام.",
      "الكتالوج قيمته تعريفات ومالكون محدثون لا أداة مشتراة.",
    ],
    takeawaysEn: [
      "A data contract is a written commitment: columns, types, semantics, freshness, owner.",
      "Semantic change is the most dangerous break because it breaks no query.",
      "Automated contract tests fail loudly before breakage reaches dashboards.",
      "Lineage is an impact and ownership map from dashboard to raw source.",
      "Catalog value is fresh definitions and owners, not a purchased tool.",
    ],
    glossary: [
      {
        term: "عقد البيانات (Data Contract)",
        definition: {
          ar: "اتفاق مكتوب بين منتج ومستهلك على مخطط ودلالات وحداثة وملكية.",
          en: "Written producer-consumer agreement on schema, semantics, freshness, ownership.",
        },
      },
      {
        term: "تغير المخطط (Schema Evolution)",
        definition: {
          ar: "تطور أعمدة وأنواع ودلالات جدول عبر الزمن.",
          en: "Evolution of a table's columns, types, and semantics over time.",
        },
      },
      {
        term: "النسب (Lineage)",
        definition: {
          ar: "خريطة اعتماديات من المصدر إلى النموذج إلى اللوحة.",
          en: "Dependency map from source to model to dashboard.",
        },
      },
      {
        term: "الكتالوج (Catalog)",
        definition: {
          ar: "فهرس اكتشاف للبيانات بتعريفات ومالكين وحداثة وجودة.",
          en: "Discovery index of data with definitions, owners, freshness, quality.",
        },
      },
      {
        term: "طبقة التنظيف (Staging)",
        definition: {
          ar: "طبقة تعزل النماذج عن أسماء المصدر الخام ودلالاته.",
          en: "A layer isolating models from raw source names and semantics.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# عقد raw_orders: مالك وحداثة ودلالات وقيود\n# اختبار: bad_status=0 negative=0 null_ids=0",
    quiz: [
      {
        questionAr:
          "عمود amount أصبح بعد الضريبة بنفس الاسم والنوع. نوع الكسر؟",
        questionEn:
          "amount became post-tax with same name and type. Break type?",
        optionsAr: [
          "تغيير دلالة كاسر والأخطر لأنه صامت",
          "تحسين غير كاسر لأن الاسم والنوع بقيا كما هما تمامًا دون أي تغيير",
          "مشكلة ألوان لوحة فقط لا علاقة لها بتعريف المقياس أو دلالته",
          "زيادة طبيعية في المبيعات يجب الاحتفال بها دون أي تحقق إضافي",
        ],
        optionsEn: [
          "Breaking semantic change, most dangerous because silent",
          "A non-breaking improvement since name and type stayed identical",
          "A dashboard colour issue unrelated to metric definition or semantics",
          "Natural sales growth to celebrate without any further verification",
        ],
        answer: 0,
        explanationAr: "لا استعلام ينكسر، لكن كل رقم يتغير معناه بصمت.",
        explanationEn:
          "No query breaks, but every number's meaning silently changes.",
      },
      {
        questionAr: "إضافة عمود اختياري جديد لمصدر. الرد الناضج؟",
        questionEn:
          "An optional new column is added to a source. Mature response?",
        optionsAr: [
          "إيقاف كل الأنابيب فورًا حتى يعاد بناء المنظومة كاملة من الصفر",
          "تحديث العقد وتركه حتى يحتاجه مستهلك",
          "حذف العمود يدويًا من الخام كل ليلة دون إخبار مالك المصدر أبدًا",
          "تجاهل التغيير تمامًا وعدم توثيقه في أي مكان يعرفه الفريق لاحقًا",
        ],
        optionsEn: [
          "Stop all pipelines until the whole stack is rebuilt from zero",
          "Update the contract; leave it until a consumer needs it",
          "Manually delete the column from raw nightly without telling the source owner",
          "Ignore the change entirely and document it nowhere the team can find",
        ],
        answer: 1,
        explanationAr:
          "إضافة اختيارية غالبًا غير كاسرة؛ التوثيق يحفظ الوعي بها.",
        explanationEn:
          "Optional additions are usually non-breaking; documentation preserves awareness.",
      },
      {
        questionAr: "لوحة مكسورة وتسأل: ما المتأثر ومن المالك؟ الأداة الأولى؟",
        questionEn:
          "A dashboard breaks; you ask what is affected and who owns it. First tool?",
        optionsAr: [
          "تغيير ألوان اللوحة لتبدو سليمة أمام الإدارة حتى يهدأ السؤال عنها",
          "حذف اللوحة نهائيًا وبناء أخرى دون فهم سبب الكسر الأصلي أبدًا",
          "خريطة النسب من اللوحة إلى المصدر",
          "سؤال كل موظف في الشركة عما إذا كان يعرف شيئًا عن الرقم المكسور",
        ],
        optionsEn: [
          "Recolour the dashboard to look healthy until questions subside",
          "Delete the dashboard and build another without understanding the break",
          "The lineage map from dashboard to source",
          "Ask every employee whether they know anything about the broken number",
        ],
        answer: 2,
        explanationAr: "النسب يجيب الأثر والملكية ومكان بدء الخلل في دقائق.",
        explanationEn:
          "Lineage answers impact, ownership, and fault origin in minutes.",
      },
      {
        questionAr: "كتالوج مليء بجداول بلا مالكين ولا تعريفات محدثة. قيمته؟",
        questionEn:
          "A catalog full of tables with no owners or fresh definitions. Its value?",
        optionsAr: [
          "مصدر حقيقة واحد ممتاز لأن كثرة الجداول تعني غنى البيانات دائمًا",
          "بديل كامل عن اختبارات الجودة وعقود البيانات في كل الطبقات",
          "دليل نضج حوكمة يكفي وحده لإقناع أي مدقق خارجي محترف",
          "مقبرة روابط قد تثق ببيانات مهجورة",
        ],
        optionsEn: [
          "An excellent single source of truth because many tables mean rich data",
          "A full replacement for quality tests and data contracts everywhere",
          "Proof of governance maturity sufficient for any professional auditor",
          "A link graveyard that may trust abandoned data",
        ],
        answer: 3,
        explanationAr: "الاكتشاف بلا ملكية وتعريف وحداثة يضلل أكثر مما يرشد.",
        explanationEn:
          "Discovery without ownership, definition, and freshness misleads more than guides.",
      },
    ],
  },
];
