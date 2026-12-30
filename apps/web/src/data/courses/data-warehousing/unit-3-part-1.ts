import type { CourseLesson } from "@/data/course-types";

export const dataWarehousingUnit3Part1Lessons: CourseLesson[] = [
  {
    slug: "data-quality-and-reconciliation",
    titleAr:
      "جودة البيانات والمطابقة (Data Quality & Reconciliation): أرقام يمكن الدفاع عنها",
    titleEn: "Data Quality and Reconciliation: Numbers You Can Defend",
    summaryAr:
      "مستودع بلا فحوص جودة آلية ينشر أرقامًا لا يدافع عنها أحد. أبعاد الجودة الستة، وفحوص dbt (unique, not_null, relationships, accepted_values) ومخصصة، والمطابقة (Reconciliation) بين المصدر والمستودع عدًا ومجموعًا، وبوابات نشر توقف اللوحات عند الفشل بدل نشر الكذب بثقة.",
    summaryEn:
      "A warehouse without automated quality checks publishes numbers nobody can defend. The six quality dimensions, dbt tests (unique, not_null, relationships, accepted_values) and custom tests, source-to-warehouse reconciliation by count and sum, and publishing gates that stop dashboards on failure instead of confidently publishing lies.",
    duration: "95 دقيقة",
    source: "https://docs.getdbt.com/docs/build/data-tests",
    prerequisitesAr: [
      "الوحدتان السابقتان: نجمة وتحميل وفحوص سلامة أولية.",
      "فكرة اختبار آلي يفشل عند كسر قاعدة.",
    ],
    prerequisitesEn: [
      "Previous units: star, loading, initial integrity checks.",
      "The idea of an automated test failing when a rule breaks.",
    ],
    objectivesAr: [
      "تسمية أبعاد الجودة الستة وفحص لكل بعد.",
      "كتابة فحوص SQL: تفرد، عدم فراغ، علاقات، قيم مقبولة، حداثة.",
      "مطابقة مصدر ومستودع بعدّ ومجموع وبصمة تجميعية.",
      "تصميم بوابة نشر: فشل فحص حرج يوقف اللوحات وينبه مالكًا.",
    ],
    objectivesEn: [
      "Name the six quality dimensions with a check per dimension.",
      "Write SQL checks: uniqueness, not-null, relationships, accepted values, freshness.",
      "Reconcile source and warehouse by count, sum, and aggregate fingerprint.",
      "Design a publishing gate: critical check failure stops dashboards and alerts an owner.",
    ],
    explanationAr: [
      "جودة البيانات (Data Quality) ليست شعورًا بل أبعاد قابلة للفحص: الاكتمال (Completeness) لا صفوف ناقصة، الدقة (Accuracy) القيم تطابق الواقع، الاتساق (Consistency) تعريفات واحدة عبر الجداول، الحداثة (Freshness) البيانات وصلت في وقتها، التفرد (Uniqueness) لا تكرار، والصلاحية (Validity) القيم ضمن نطاقات مقبولة. كل بعد يتحول فحص SQL آليًا يعمل مع كل تحميل، لأن فحصًا يدويًا شهريًا يكتشف الكارثة بعد أن بنت الإدارة قرارات عليها.",
      "أداة dbt تسمي الفحوص اختبارات (Data Tests) وتوفر أربعة جاهزة: unique يمنع تكرار مفتاح، not_null يمنع فراغ عمود حرج، relationships يضمن كل مفتاح حقيقة موجودًا في بُعده، accepted_values يحصر عمودًا في قيم معروفة كحالات طلب. وفوقها اختبارات مخصصة (Singular Tests) باستعلام يعيد صفوفًا فاشلة: مبيعات سالبة، هامش فوق 100%، نسختا SCD حاليتان. القاعدة: الاستعلام يعيد المخالفين، وصفر صفوف يعني نجاحًا، فيعمل الفحص كاختبار برمجي يفشل بصوت عالٍ.",
      "المطابقة (Reconciliation) مقارنة المستودع بمصدره: عدّ صفوف كل يوم ومجموع مبالغه في الطرفين، وبصمة تجميعية كعدد مميز ومجموع مربعات تكشف تبديل قيم لا يكشفه المجموع وحده. فرق صغير موثق كرسوم أو توقيت قد يكون مشروعًا، وفرق غير مفسر يوقف النشر. بوابة النشر (Publishing Gate) تربط الفحوص باللوحات: فشل حرج يعني لوحات الأمس مع تنبيه مالك، لا لوحات اليوم بأرقام كاذبة. الثقة تبنى ببوابات تمنع الكذب لا باعتذارات بعده.",
    ],
    explanationEn: [
      "Data quality is not a feeling but checkable dimensions: completeness, no missing rows; accuracy, values matching reality; consistency, one definitions across tables; freshness, data arriving on time; uniqueness, no duplication; validity, values within accepted ranges. Each dimension becomes an automated SQL check running with every load, because a monthly manual check discovers disaster after management built decisions on it.",
      "dbt calls checks data tests and provides four ready ones: unique preventing key duplication, not_null preventing critical-column emptiness, relationships guaranteeing every fact key exists in its dimension, accepted_values confining a column to known values like order statuses. Above them, singular tests are queries returning failing rows: negative sales, margin over 100%, two current SCD versions. The rule: the query returns violators, zero rows means success, so the check works like a software test failing loudly.",
      "Reconciliation compares warehouse with source: row counts per day and amount sums on both sides, plus an aggregate fingerprint like distinct count and sum of squares exposing value swaps a plain sum misses. A small documented difference like fees or timing may be legitimate; an unexplained difference stops publishing. A publishing gate ties checks to dashboards: critical failure means yesterday's dashboards with an owner alert, not today's dashboards with lying numbers. Trust is built by gates preventing lies, not apologies after them.",
    ],
    sections: [
      {
        title: {
          ar: "مثال سهل: أربعة فحوص dbt بـSQL صريح",
          en: "Easy example: four dbt tests in explicit SQL",
        },
        paragraphs: {
          ar: [
            "(1) تفرد مفتاح منتج. (2) عدم فراغ اسم. (3) علاقة حقائق ببُعد بلا يتامى. (4) قيم حالة مقبولة فقط. كل فحص استعلام يعيد المخالفين، وصفر يعني نجاحًا. زرعنا مخالفة واحدة لتراها تفشل بصوت عالٍ بدل مرورها صامتة إلى لوحة.",
            "في dbt تعلن هذه الفحوص في ملف YAML بجانب النموذج فتعمل مع كل بناء، لكن SQL هنا هو الحقيقة تحت الإعلان.",
          ],
          en: [
            "(1) Product key uniqueness. (2) Name not-null. (3) Fact-to-dimension relationships with no orphans. (4) Accepted status values only. Each check is a query returning violators; zero means success. We planted one violation so you see it fail loudly instead of passing silently to a dashboard.",
            "In dbt these tests are declared in YAML beside the model and run with every build, but the SQL here is the truth under the declaration.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "-- فحوص جودة: كل استعلام يعيد المخالفين، صفر يعني نجاحًا\nCREATE TABLE dim_product (product_key INTEGER, product_name TEXT);\nINSERT INTO dim_product VALUES (1,'Keyboard'),(2,'Notebook'),(2,'Mouse');\nCREATE TABLE fact_sales (product_key INTEGER, status TEXT, amount REAL);\nINSERT INTO fact_sales VALUES (1,'paid',80),(9,'paid',50),(2,'mystery',30);\n-- فحص unique: مفاتيح مكررة\nSELECT product_key, COUNT(*) AS copies FROM dim_product\nGROUP BY product_key HAVING COUNT(*) > 1;\n-- فحص relationships: حقائق يتيمة\nSELECT f.product_key FROM fact_sales f\nLEFT JOIN dim_product p ON p.product_key=f.product_key WHERE p.product_key IS NULL;\n-- فحص accepted_values: حالات غير معروفة\nSELECT DISTINCT status FROM fact_sales WHERE status NOT IN ('paid','pending','cancelled');",
          explanation: {
            ar: "ثلاث مخالفات مكشوفة: مفتاح منتج 2 مكرر، حقيقة يتيمة بمفتاح 9، وحالة mystery غير مقبولة. بوابة نشر توقف هنا قبل اللوحات.",
            en: "Three violations exposed: product key 2 duplicated, orphan fact with key 9, and unaccepted status mystery. A publishing gate stops here before dashboards.",
          },
          expectedOutput: "2 | 2\n9\nmystery",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: فحص بلا بوابة نشر زينة",
            en: "Warning: checks without a publishing gate are decoration",
          },
          body: {
            ar: "إن نشرت اللوحات رغم فشل الفحوص فأنت تعرف الكذب وتنشره؛ اربط الفشل الحرج بإيقاف وتنبيه مالك.",
            en: "If dashboards publish despite failing checks, you know the lie and publish it; tie critical failure to stopping and alerting an owner.",
          },
        },
      },
      {
        title: {
          ar: "المطابقة: عدّ ومجموع وبصمة بين مصدر ومستودع",
          en: "Reconciliation: count, sum, and fingerprint between source and warehouse",
        },
        paragraphs: {
          ar: [
            "مطابقة يومية: عدّ صفوف المصدر ومجموعه مقابل المستودع، وفرق أي منهما إنذار. أضف بصمة كمجموع مربعات المبالغ تكشف تبديل قيمتين بمجموع ثابت. فروق مشروعة كتوقيت إغلاق يوم أو رسوم تستبعد بقاعدة موثقة، وما عداها يحقق قبل النشر لا بعده.",
            "المطابقة اليومية الصغيرة أرخص من تحقيق شهري في انحراف تراكم بصمت منذ أسابيع.",
          ],
          en: [
            "Daily reconciliation: source row count and sum versus warehouse; any difference alarms. Add a fingerprint like sum of squared amounts exposing two swapped values with constant total. Legitimate differences like day-close timing or excluded fees follow documented rules; anything else is investigated before publishing, not after.",
            "Small daily reconciliation is cheaper than a monthly investigation into drift accumulated silently for weeks.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "-- مطابقة مصدر ومستودع: عد ومجموع وبصمة\nCREATE TABLE src_sales (sale_id INTEGER, amount REAL);\nCREATE TABLE fact_sales (sale_id INTEGER, amount REAL);\nINSERT INTO src_sales VALUES (1,80),(2,30),(3,50);\nINSERT INTO fact_sales VALUES (1,80),(2,30);  -- صف مفقود في المستودع\nSELECT 'source' AS side, COUNT(*) AS rows_count, SUM(amount) AS total,\n       SUM(amount*amount) AS fingerprint FROM src_sales\nUNION ALL\nSELECT 'warehouse', COUNT(*), SUM(amount), SUM(amount*amount) FROM fact_sales;",
          explanation: {
            ar: "المصدر 3 صفوف بمجموع 160 والمستودع صفان بمجموع 110؛ فرق 50 صف مفقود يكشف قبل النشر لا بعده.",
            en: "Source 3 rows totaling 160, warehouse 2 rows totaling 110; a 50 difference exposes a missing row before publishing, not after.",
          },
          expectedOutput: "source | 3 | 160 | 9800\nwarehouse | 2 | 110 | 7300",
        },
        table: {
          title: {
            ar: "قرار: فحص لكل بعد جودة",
            en: "Decision: a check per quality dimension",
          },
          headers: {
            ar: ["البعد", "فحص عملي", "فشل يعني"],
            en: ["Dimension", "Practical check", "Failure means"],
          },
          rows: [
            {
              cellsAr: [
                "الاكتمال",
                "عدّ مصدر مقابل مستودع يوميًا",
                "صفوف مفقودة أو مكررة",
              ],
              cellsEn: [
                "Completeness",
                "Daily source vs warehouse count",
                "Missing or duplicated rows",
              ],
            },
            {
              cellsAr: [
                "التفرد",
                "unique على المفتاح الطبيعي والبديل",
                "عد مزدوج في التقارير",
              ],
              cellsEn: [
                "Uniqueness",
                "unique on natural and surrogate keys",
                "Double counting in reports",
              ],
            },
            {
              cellsAr: [
                "العلاقات",
                "relationships حقائق بأبعادها",
                "يتامى تختفي من التقارير",
              ],
              cellsEn: [
                "Relationships",
                "relationships facts to dimensions",
                "Orphans vanishing from reports",
              ],
            },
            {
              cellsAr: [
                "الصلاحية",
                "accepted_values ونطاقات رقمية",
                "قيم مستحيلة ككمية سالبة",
              ],
              cellsEn: [
                "Validity",
                "accepted_values and numeric ranges",
                "Impossible values like negative quantity",
              ],
            },
            {
              cellsAr: [
                "الحداثة",
                "أحدث تاريخ تحميل ضمن اتفاق مستوى خدمة",
                "لوحات قديمة تبدو حية",
              ],
              cellsEn: [
                "Freshness",
                "Latest load date within service-level agreement",
                "Stale dashboards looking alive",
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
          ar: "خطأ: فحوص تعمل ولا توقف نشرًا",
          en: "Mistake: checks running but never stopping publishing",
        },
        body: {
          ar: "معرفة الكذب ونشره أسوأ من جهله؛ بوابة وتنبيه مالك مع كل فشل حرج.",
          en: "Knowing the lie and publishing it is worse than ignorance; gate and owner alert with every critical failure.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مطابقة مجموع فقط بلا عد وبصمة",
          en: "Mistake: sum-only reconciliation with no count or fingerprint",
        },
        body: {
          ar: "تبديل قيم وصف مفقود وآخر زائد يخفيها مجموع ثابت؛ عد وبصمة يكشفان.",
          en: "Value swaps and missing-plus-extra rows hide under constant sums; count and fingerprint expose.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: فحوص يدوية شهرية",
          en: "Mistake: monthly manual checks",
        },
        body: {
          ar: "قرارات تبنى أسابيع على أرقام فاسدة؛ الفحص الآلي مع كل تحميل.",
          en: "Decisions build for weeks on corrupt numbers; automated checks with every load.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: فحوص مخصصة لمتجر",
          en: "Exercise: custom tests for the store",
        },
        prompt: {
          ar: "اكتب ثلاثة فحوص مخصصة تعيد المخالفين: مبيعات سالبة، هامش فوق 100%، نسختا SCD حاليتان لعميل. وحدد أيها حرج يوقف النشر.",
          en: "Write three singular tests returning violators: negative sales, margin over 100%, two current SCD versions per customer. Mark which are critical, stopping publishing.",
        },
        requirements: {
          ar: ["استعلام مخالفات لكل فحص.", "تصنيف حرج أو تحذيري مبرر."],
          en: [
            "A violator query per test.",
            "Justified critical or warning classification.",
          ],
        },
        hint: {
          ar: "صفر صفوف نجاح، وأي صف مخالفة مسماة.",
          en: "Zero rows is success; any row is a named violation.",
        },
        solution: {
          language: "sql",
          code: "CREATE TABLE fact_sales (sale_id INTEGER, amount REAL, profit REAL);\nINSERT INTO fact_sales VALUES (1,80,24),(2,-50,10),(3,100,150);\nSELECT sale_id, amount FROM fact_sales WHERE amount < 0;\nSELECT sale_id, profit, amount FROM fact_sales WHERE profit > amount;",
          explanation: {
            ar: "بيع سالب وهامش مستحيل مكشوفان؛ كلاهما حرج لأنه يفسد إيرادًا وربحًا منشورين.",
            en: "Negative sale and impossible margin exposed; both critical because they corrupt published revenue and profit.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: بوابة نشر واتفاق حداثة",
          en: "Exercise: publishing gate and freshness agreement",
        },
        prompt: {
          ar: "صمم بوابة نشر: فحوص حرجة توقف، تحذيرية تنبه فقط، اتفاق حداثة بساعة نشر، ومالك تنبيه لكل. اكتب قرارًا عند فشل مطابقة فرقها 0.01% موثق التوقيت.",
          en: "Design a publishing gate: critical checks stopping, warnings alerting only, a freshness agreement with publish hour, and an alert owner each. Decide on a 0.01% reconciliation difference with documented timing.",
        },
        requirements: {
          ar: [
            "تصنيف فحوص ومالك لكل تنبيه.",
            "قرار فرق صغير موثق لا تجاهل صامت.",
          ],
          en: [
            "Check classification and owner per alert.",
            "A documented small-difference decision, not silent ignoring.",
          ],
        },
        hint: {
          ar: "فرق موثق السبب يمر بتوثيق، وفرق مجهول يوقف.",
          en: "Documented-cause differences pass with documentation; unknown differences stop.",
        },
        solution: {
          language: "sql",
          code: "-- حرج يوقف: مطابقة مجهولة، يتامى، نسختا SCD حاليتان\n-- تحذيري ينبه: حداثة قريبة من الحد، قيم نادرة جديدة\n-- فرق 0.01% موثق توقيت إغلاق: يمر بتوثيق ومراجعة أسبوعية\nSELECT 'gate designed' AS done;",
          explanation: {
            ar: "البوابة تحول الجودة من تقرير يقرأ إلى قرار نشر ينفذ.",
            en: "The gate turns quality from a read report into an enforced publishing decision.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الجودة أبعاد قابلة للفحص لا شعور عام.",
      "فحوص dbt الأربعة والمخصصة تعيد المخالفين وصفرها نجاح.",
      "المطابقة عد ومجموع وبصمة بين مصدر ومستودع.",
      "بوابة نشر توقف اللوحات عند فشل حرج وتنبه مالكًا.",
      "فحص آلي مع كل تحميل لا يدوي شهري.",
    ],
    takeawaysEn: [
      "Quality is checkable dimensions, not a general feeling.",
      "dbt's four tests plus singular tests return violators; zero is success.",
      "Reconciliation is count, sum, and fingerprint between source and warehouse.",
      "A publishing gate stops dashboards on critical failure and alerts an owner.",
      "Automated checks with every load, not monthly manual.",
    ],
    glossary: [
      {
        term: "جودة البيانات (Data Quality)",
        definition: {
          ar: "أبعاد قابلة للفحص: اكتمال ودقة واتساق وحداثة وتفرد وصلاحية.",
          en: "Checkable dimensions: completeness, accuracy, consistency, freshness, uniqueness, validity.",
        },
      },
      {
        term: "اختبار بيانات (Data Test)",
        definition: {
          ar: "استعلام يعيد المخالفين وصفر صفوفه نجاح.",
          en: "A query returning violators; zero rows means success.",
        },
      },
      {
        term: "المطابقة (Reconciliation)",
        definition: {
          ar: "مقارنة عد ومجموع وبصمة المصدر بالمستودع.",
          en: "Comparing source and warehouse count, sum, and fingerprint.",
        },
      },
      {
        term: "بوابة النشر (Publishing Gate)",
        definition: {
          ar: "ربط فشل فحص حرج بإيقاف اللوحات وتنبيه مالك.",
          en: "Tying critical check failure to stopping dashboards and alerting an owner.",
        },
      },
      {
        term: "الحداثة (Freshness)",
        definition: {
          ar: "وصول البيانات ضمن اتفاق زمني معلن للوحة.",
          en: "Data arriving within a declared time agreement for the dashboard.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "-- فحوص جودة: كل استعلام يعيد المخالفين، صفر يعني نجاحًا\nCREATE TABLE dim_product (product_key INTEGER, product_name TEXT);\nINSERT INTO dim_product VALUES (1,'Keyboard'),(2,'Notebook'),(2,'Mouse');\nCREATE TABLE fact_sales (product_key INTEGER, status TEXT, amount REAL);\nINSERT INTO fact_sales VALUES (1,'paid',80),(9,'paid',50),(2,'mystery',30);\n-- فحص unique: مفاتيح مكررة\nSELECT product_key, COUNT(*) AS copies FROM dim_product\nGROUP BY product_key HAVING COUNT(*) > 1;\n-- فحص relationships: حقائق يتيمة\nSELECT f.product_key FROM fact_sales f\nLEFT JOIN dim_product p ON p.product_key=f.product_key WHERE p.product_key IS NULL;\n-- فحص accepted_values: حالات غير معروفة\nSELECT DISTINCT status FROM fact_sales WHERE status NOT IN ('paid','pending','cancelled');",
    quiz: [
      {
        questionAr: "فحص relationships فشل بحقائق يتيمة. قرار النشر؟",
        questionEn:
          "Relationships test failed with orphan facts. Publishing decision?",
        optionsAr: [
          "النشر وتجاهل اليتامى",
          "حذف الفحص",
          "إيقاف اللوحات وتنبيه مالك حتى الإصلاح",
          "تغيير اسم اللوحة",
        ],
        optionsEn: [
          "Publish ignoring orphans",
          "Delete the test",
          "Stop dashboards and alert owner until fixed",
          "Rename the dashboard",
        ],
        answer: 2,
        explanationAr: "يتامى تختفي من التقارير فتكذب المجاميع.",
        explanationEn: "Orphans vanish from reports, falsifying totals.",
      },
      {
        questionAr: "مجموع مصدر ومستودع متطابق لكن قيمتين تبدلتا. كاشفه؟",
        questionEn:
          "Source and warehouse sums match but two values swapped. Detector?",
        optionsAr: [
          "بصمة تجميعية كمجموع المربعات مع العد",
          "المجموع وحده",
          "لون اللوحة",
          "عدد الأعمدة",
        ],
        optionsEn: [
          "Aggregate fingerprint like sum of squares with count",
          "Sum alone",
          "Dashboard color",
          "Column count",
        ],
        answer: 0,
        explanationAr: "البصمة تكشف ما يخفيه مجموع ثابت.",
        explanationEn: "Fingerprint exposes what a constant sum hides.",
      },
      {
        questionAr: "فحص dbt يعيد صفر صفوف. معناه؟",
        questionEn: "A dbt test returns zero rows. Meaning?",
        optionsAr: [
          "فشل: لا بيانات",
          "الفحص معطل حتمًا",
          "يجب حذف النموذج",
          "نجاح: لا مخالفين للقاعدة",
        ],
        optionsEn: [
          "Failure: no data",
          "The test is certainly broken",
          "Delete the model",
          "Success: no rule violators",
        ],
        answer: 3,
        explanationAr: "الاستعلام يعيد المخالفين؛ صفرهم نجاح.",
        explanationEn: "The query returns violators; zero is success.",
      },
      {
        questionAr:
          "لوحات اليوم تعرض بيانات أمس دون تنبيه. بعد الجودة المنتهك؟",
        questionEn:
          "Today's dashboards show yesterday's data with no alert. Violated quality dimension?",
        optionsAr: ["التفرد", "الحداثة", "الصلاحية", "الاكتمال فقط"],
        optionsEn: ["Uniqueness", "Freshness", "Validity", "Completeness only"],
        answer: 1,
        explanationAr: "بيانات قديمة تبدو حية كسر لاتفاق الحداثة.",
        explanationEn:
          "Stale data looking alive breaks the freshness agreement.",
      },
    ],
  },
  {
    slug: "semantic-layer-and-metrics",
    titleAr:
      "الطبقة الدلالية والمقاييس (Semantic Layer & Metrics): تعريف واحد لكل رقم",
    titleEn: "Semantic Layer and Metrics: One Definition per Number",
    summaryAr:
      "حين يحسب كل محلل الإيراد بطريقته، تملك الشركة أرقامًا بعدد محلليها. الطبقة الدلالية (Semantic Layer) تعرف المقاييس (Metrics) والأبعاد مرة واحدة فوق النجمة: إيراد وهامش ومعدل مرتجع بصيغ موثقة ومالك، فتقرأها اللوحات والأدوات كلها بنفس المعنى، كطبقة dbt الدلالية وMetricFlow.",
    summaryEn:
      "When each analyst computes revenue their own way, the company has as many numbers as analysts. The semantic layer defines metrics and dimensions once over the star — revenue, margin, return rate with documented formulas and owners — so all dashboards and tools read the same meaning, like dbt's semantic layer and MetricFlow.",
    duration: "85 دقيقة",
    source: "https://docs.getdbt.com/docs/build/metrics-overview",
    prerequisitesAr: [
      "الدروس السابقة: نجمة وقياسات ونسب بمكونات وجودة.",
      "فكرة لوحات متعددة تقرأ مستودعًا واحدًا.",
    ],
    prerequisitesEn: [
      "Previous lessons: star, measures, ratio components, quality.",
      "The idea of many dashboards reading one warehouse.",
    ],
    objectivesAr: [
      "شرح مشكلة تعريفات متنازعة وحل الطبقة الدلالية.",
      "تعريف مقاييس إيراد وهامش ومرتجع بصيغ ومكونات ومالك.",
      "التمييز بين قياس بسيط ومشتق ونسبة وتراكمي عبر الزمن.",
      "بناء عرض دلالي SQL واحد تقرأه لوحات متعددة باتساق.",
    ],
    objectivesEn: [
      "Explain the disputed-definitions problem and the semantic layer solution.",
      "Define revenue, margin, and return metrics with formulas, components, and owners.",
      "Distinguish simple, derived, ratio, and cumulative-over-time metrics.",
      "Build one SQL semantic view many dashboards read consistently.",
    ],
    explanationAr: [
      "الطبقة الدلالية (Semantic Layer) طبقة تعريفات فوق جداول المستودع تسمي المقاييس والأبعاد بلغة العمل وتثبت صيغها: «الإيراد» مجموع قيمة البنود المدفوعة بعد الخصم قبل الضريبة، «هامش الربح» مجموع الربح على مجموع الإيراد، «معدل المرتجع» قيمة المرتجعات على قيمة المبيعات. كل تعريف له مالك ووصف وصيغة واختبارات، وتستهلكه أدوات BI واللوحات وواجهات برمجية من مصدر واحد، بدل أن يعيد كل محلل كتابة الصيغة في لوحته فينحرف الرقم بصمت.",
      "أنواع المقاييس: بسيط (Simple) تجميع قياس واحد كمجموع الإيراد، مشتق (Derived) عملية على مقاييس كإيراد لكل عميل، نسبة (Ratio) بسط على مقام كمعدل مرتجع تحسب من مكونات مجمعة دائمًا كما تعلمت، وتراكمي (Cumulative) عبر نافذة زمنية كإيراد آخر 30 يومًا أو منذ بداية السنة. أدوات مثل dbt Semantic Layer بمحرك MetricFlow تعلن المقاييس والأبعاد والكيانات في YAML وتولد SQL صحيح التجميع لكل سؤال، فلا يخطئ محلل في ربط أو تجميع نسبة.",
      "الطبقة الدلالية ليست بديلًا عن نجمة سليمة؛ هي عقد معنى فوقها. نجمة بحبيبية غامضة تنتج مقاييس واثقة كاذبة مهما حسنت الطبقة. وحوكمتها اجتماعية بقدر ما هي تقنية: مالك مقياس من العمل لا من الهندسة وحدها، تغيير تعريف بإصدار موثق وتاريخ سريان، لأن تغيير صيغة الإيراد يعيد كتابة تاريخ الشركة في التقارير إن لم يوثق. ابدأ بمقاييس قليلة حرجة متفق عليها ووسع بطلب حقيقي.",
    ],
    explanationEn: [
      "The semantic layer is a definitions layer over warehouse tables naming metrics and dimensions in business language and fixing their formulas: 'revenue' is sum of paid line amounts after discount before tax; 'margin' is total profit over total revenue; 'return rate' is returns value over sales value. Each definition has an owner, description, formula, and tests, consumed by BI tools, dashboards, and APIs from one source, instead of each analyst rewriting the formula in their dashboard and silently drifting the number.",
      "Metric types: simple, aggregating one measure like total revenue; derived, an operation on metrics like revenue per customer; ratio, numerator over denominator like return rate always computed from aggregated components as you learned; cumulative over a time window like last-30-days or year-to-date revenue. Tools like dbt Semantic Layer with MetricFlow declare metrics, dimensions, and entities in YAML and generate correctly aggregating SQL per question, so no analyst errs in a join or ratio aggregation.",
      "The semantic layer is no substitute for a sound star; it is a meaning contract over it. A star with vague grain produces confidently lying metrics however good the layer. Its governance is social as much as technical: a metric owner from the business, not engineering alone; definition changes versioned with effective dates, because changing revenue's formula rewrites company history in reports if undocumented. Start with few critical agreed metrics and expand by real demand.",
    ],
    sections: [
      {
        title: {
          ar: "مثال سهل: عرض دلالي واحد بثلاثة مقاييس",
          en: "Easy example: one semantic view with three metrics",
        },
        paragraphs: {
          ar: [
            "(1) عرض SQL يجمع بنود مبيعات بحسب فئة ويحسب إيرادًا وهامشًا من مكونات. (2) لوحتان تقرآن العرض نفسه فتحصلان الرقم نفسه. (3) تغيير تعريف الإيراد يحدث في مكان واحد موثق. هذا أبسط شكل للطبقة الدلالية قبل أدوات متخصصة، ويكفي فرقًا صغيرة منضبطة.",
            "لاحظ استبعاد الملغي والمحذوف في تعريف الإيراد صراحة؛ التعريف الضمني هو بداية النزاع.",
          ],
          en: [
            "(1) A SQL view aggregating sales lines by category, computing revenue and margin from components. (2) Two dashboards read the same view and get the same number. (3) Changing revenue's definition happens in one documented place. This is the semantic layer's simplest form before specialized tools, sufficient for small disciplined teams.",
            "Notice cancelled and deleted exclusion stated explicitly in revenue's definition; implicit definition is where disputes begin.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "-- طبقة دلالية مبسطة: تعريف واحد للإيراد والهامش\nCREATE TABLE dim_product (product_key INTEGER PRIMARY KEY, category TEXT);\nCREATE TABLE fact_sales_line (product_key INTEGER, status TEXT, amount REAL, profit REAL, is_deleted INTEGER);\nINSERT INTO dim_product VALUES (1,'Electronics'),(2,'Stationery');\nINSERT INTO fact_sales_line VALUES (1,'paid',800,240,0),(1,'cancelled',200,60,0),(2,'paid',500,100,0);\nCREATE VIEW semantic_category_metrics AS\nSELECT p.category,\n  SUM(f.amount) AS revenue,  -- مدفوع فقط، بلا ملغي أو محذوف\n  ROUND(100.0*SUM(f.profit)/SUM(f.amount),1) AS margin_pct\nFROM fact_sales_line f JOIN dim_product p ON p.product_key=f.product_key\nWHERE f.status='paid' AND f.is_deleted=0\nGROUP BY p.category;\nSELECT * FROM semantic_category_metrics ORDER BY revenue DESC;",
          explanation: {
            ar: "إلكترونيات إيراد 800 بهامش 30% بعد استبعاد الملغي 200، وقرطاسية 500 بهامش 20%. تعريف واحد يقرأه الجميع.",
            en: "Electronics revenue 800 at 30% margin after excluding cancelled 200; Stationery 500 at 20%. One definition everyone reads.",
          },
          expectedOutput: "Electronics | 800 | 30\nStationery | 500 | 20",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: كل مقياس له مالك من العمل",
            en: "Tip: every metric has a business owner",
          },
          body: {
            ar: "الهندسة تنفذ الصيغة والعمل يملك معناها؛ مقياس بلا مالك عمل يتنازع عند أول اجتماع.",
            en: "Engineering implements the formula, business owns its meaning; a metric with no business owner is disputed at the first meeting.",
          },
        },
      },
      {
        title: {
          ar: "مقاييس مشتقة وتراكمية بلا أخطاء تجميع",
          en: "Derived and cumulative metrics without aggregation errors",
        },
        paragraphs: {
          ar: [
            "إيراد لكل عميل مقياس مشتق: إيراد مقسوم على عدد عملاء مميزين، يحسب بعد تجميع مكونيه. وإيراد تراكمي منذ بداية الشهر يجمع يوميًا متصاعدًا بدالة نافذة. الطبقة الدلالية تعلن نوع كل مقياس فيولد محركها تجميعًا صحيحًا، بدل أن يجمع محلل نسبًا جاهزة أو يعد عملاء مكررين.",
            "عدد العملاء المميز قياس لا يجمع عبر الفئات: عميل اشترى فئتين يعد مرة في الشركة ومرتين في مجموع الفئات؛ تنبيه دلالي يجب أن يوثق.",
          ],
          en: [
            "Revenue per customer is a derived metric: revenue divided by distinct customers, computed after aggregating both components. Cumulative month-to-date revenue accumulates daily with a window function. The semantic layer declares each metric's type so its engine generates correct aggregation, instead of an analyst summing ready ratios or counting duplicate customers.",
            "Distinct customer count does not sum across categories: a customer buying two categories counts once company-wide and twice in the category sum; a semantic warning that must be documented.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "-- مقياس مشتق وتراكمي من مكونات مجمعة\nCREATE TABLE fact_sales (sale_day TEXT, customer_key INTEGER, amount REAL);\nINSERT INTO fact_sales VALUES ('2026-01-01',1,80),('2026-01-01',2,700),('2026-01-02',1,50);\nSELECT sale_day, SUM(amount) AS daily_revenue,\n  SUM(SUM(amount)) OVER (ORDER BY sale_day) AS cumulative_revenue,\n  COUNT(DISTINCT customer_key) AS customers\nFROM fact_sales GROUP BY sale_day ORDER BY sale_day;",
          explanation: {
            ar: "يوم 1 إيراد 780 تراكميًا 780 وعميلان، ويوم 2 إيراد 50 تراكميًا 830 وعميل واحد. التراكمي بدالة نافذة فوق التجميع اليومي.",
            en: "Day 1 revenue 780, cumulative 780, two customers; day 2 revenue 50, cumulative 830, one customer. Cumulative via window function over daily aggregation.",
          },
          expectedOutput:
            "2026-01-01 | 780 | 780 | 2\n2026-01-02 | 50 | 830 | 1",
        },
        table: {
          title: {
            ar: "قرار: نوع المقياس وصيغته",
            en: "Decision: metric type and formula",
          },
          headers: {
            ar: ["المقياس", "النوع", "الصيغة الصحيحة"],
            en: ["Metric", "Type", "Correct formula"],
          },
          rows: [
            {
              cellsAr: [
                "الإيراد",
                "بسيط",
                "مجموع بنود مدفوعة بعد خصم قبل ضريبة",
              ],
              cellsEn: [
                "Revenue",
                "Simple",
                "Sum of paid lines after discount before tax",
              ],
            },
            {
              cellsAr: [
                "هامش الربح",
                "نسبة",
                "مجموع ربح ÷ مجموع إيراد بعد التجميع",
              ],
              cellsEn: [
                "Margin",
                "Ratio",
                "Total profit ÷ total revenue after aggregation",
              ],
            },
            {
              cellsAr: [
                "إيراد لكل عميل",
                "مشتق",
                "إيراد ÷ عملاء مميزون بعد تجميعهما",
              ],
              cellsEn: [
                "Revenue per customer",
                "Derived",
                "Revenue ÷ distinct customers after aggregating both",
              ],
            },
            {
              cellsAr: [
                "إيراد منذ بداية السنة",
                "تراكمي",
                "مجموع متصاعد بنافذة زمنية معلنة",
              ],
              cellsEn: [
                "Year-to-date revenue",
                "Cumulative",
                "Running sum over a declared time window",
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
          ar: "خطأ: كل لوحة تعرف الإيراد وحدها",
          en: "Mistake: every dashboard defining revenue alone",
        },
        body: {
          ar: "أرقام بعدد اللوحات واجتماعات نزاع تعريفات؛ طبقة دلالية واحدة بمالك.",
          en: "Numbers per dashboard and definition-dispute meetings; one semantic layer with an owner.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: جمع نسب أو عملاء مميزين عبر فئات",
          en: "Mistake: summing ratios or distinct customers across categories",
        },
        body: {
          ar: "تجميع مستحيل رياضيًا ينتج أرقامًا واثقة كاذبة؛ وثّق قابلية جمع كل مقياس.",
          en: "Mathematically impossible aggregation producing confidently lying numbers; document each metric's additivity.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تغيير تعريف مقياس بصمت",
          en: "Mistake: silently changing a metric definition",
        },
        body: {
          ar: "تاريخ الشركة يعاد كتابته في التقارير؛ إصدار موثق بتاريخ سريان ومالك.",
          en: "Company history is rewritten in reports; versioned change with effective date and owner.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: عرّف ثلاثة مقاييس بعقود",
          en: "Exercise: define three metrics with contracts",
        },
        prompt: {
          ar: "عرّف إيرادًا ومعدل مرتجع وإيرادًا لكل عميل: صيغة ومكونات وشمول واستبعاد ومالك وقابلية جمع، في جدول عقود.",
          en: "Define revenue, return rate, and revenue per customer: formula, components, inclusions, exclusions, owner, and additivity, in a contract table.",
        },
        requirements: {
          ar: ["عقد كامل لكل مقياس.", "استبعادات صريحة لا ضمنية."],
          en: [
            "A complete contract per metric.",
            "Explicit exclusions, never implicit.",
          ],
        },
        hint: {
          ar: "الملغي والمحذوف والضريبة والخصم قرارات تعريف.",
          en: "Cancelled, deleted, tax, and discount are definition decisions.",
        },
        solution: {
          language: "sql",
          code: "-- إيراد: مجموع مدفوع بعد خصم قبل ضريبة، بلا ملغي/محذوف، مالك: مالية\n-- مرتجع: قيمة مرتجعات ÷ إيراد، من مكونات مجمعة، مالك: عمليات\n-- لكل عميل: إيراد ÷ عملاء مميزون، لا يجمع عبر فئات، مالك: تسويق\nSELECT 'metric contracts written' AS done;",
          explanation: {
            ar: "عقد المقياس ينهي نزاع الأرقام قبل أن يبدأ في الاجتماع.",
            en: "A metric contract ends number disputes before they start in the meeting.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: عرض دلالي للمرتجع",
          en: "Exercise: semantic view for returns",
        },
        prompt: {
          ar: "ابن عرضًا دلاليًا لمعدل مرتجع كل فئة من حقائق مبيعات ومرتجعات بمكونات مجمعة، واختبره بفئة بلا مرتجعات.",
          en: "Build a semantic view for return rate per category from sales and returns facts with aggregated components, testing with a no-returns category.",
        },
        requirements: {
          ar: ["تجميع منفصل ثم قسمة مكونات.", "فئة بلا مرتجعات تظهر صفرًا."],
          en: [
            "Separate aggregation then component division.",
            "A no-returns category shows zero.",
          ],
        },
        hint: {
          ar: "حفر عبر ثم نسبة، كما تعلمت في التوافق.",
          en: "Drill across, then ratio, as learned in conformance.",
        },
        solution: {
          language: "sql",
          code: "CREATE TABLE dim_product (product_key INTEGER PRIMARY KEY, category TEXT);\nCREATE TABLE fact_sales (product_key INTEGER, amount REAL);\nCREATE TABLE fact_returns (product_key INTEGER, amount REAL);\nINSERT INTO dim_product VALUES (1,'Electronics'),(2,'Stationery');\nINSERT INTO fact_sales VALUES (1,1000),(2,500);\nINSERT INTO fact_returns VALUES (1,100);\nWITH s AS (SELECT p.category, SUM(f.amount) AS sales FROM fact_sales f JOIN dim_product p ON p.product_key=f.product_key GROUP BY p.category),\n     r AS (SELECT p.category, SUM(f.amount) AS returns FROM fact_returns f JOIN dim_product p ON p.product_key=f.product_key GROUP BY p.category)\nSELECT s.category, s.sales, COALESCE(r.returns,0) AS returns,\n  ROUND(100.0*COALESCE(r.returns,0)/s.sales,1) AS return_pct\nFROM s LEFT JOIN r ON r.category=s.category ORDER BY s.category;",
          explanation: {
            ar: "إلكترونيات مرتجع 10% وقرطاسية صفر؛ تعريف واحد يقرأه كل مستهلك.",
            en: "Electronics return rate 10%, Stationery zero; one definition every consumer reads.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الطبقة الدلالية تعريف واحد لكل مقياس بمالك وصيغة واختبارات.",
      "بسيط ومشتق ونسبة وتراكمي أنواع بصيغ تجميع مختلفة.",
      "النسب والعملاء المميزون لا يجمعون عبر الفئات.",
      "تغيير تعريف بإصدار موثق وتاريخ سريان.",
      "نجمة سليمة أولًا؛ الطبقة عقد معنى فوقها لا بديل عنها.",
    ],
    takeawaysEn: [
      "The semantic layer is one definition per metric with owner, formula, tests.",
      "Simple, derived, ratio, cumulative types aggregate differently.",
      "Ratios and distinct customers never sum across categories.",
      "Definition changes are versioned with effective dates.",
      "Sound star first; the layer is a meaning contract over it, not a substitute.",
    ],
    glossary: [
      {
        term: "الطبقة الدلالية (Semantic Layer)",
        definition: {
          ar: "تعريفات مقاييس وأبعاد موحدة فوق المستودع تستهلكها كل الأدوات.",
          en: "Unified metric and dimension definitions over the warehouse consumed by all tools.",
        },
      },
      {
        term: "المقياس (Metric)",
        definition: {
          ar: "رقم عمل معرف بصيغة ومالك كالإيراد والهامش.",
          en: "A business number defined by formula and owner like revenue and margin.",
        },
      },
      {
        term: "مقياس مشتق (Derived Metric)",
        definition: {
          ar: "عملية على مقاييس كإيراد لكل عميل بعد تجميع مكوناته.",
          en: "An operation on metrics like revenue per customer after aggregating components.",
        },
      },
      {
        term: "مقياس تراكمي (Cumulative Metric)",
        definition: {
          ar: "مجموع متصاعد عبر نافذة زمنية معلنة كمنذ بداية السنة.",
          en: "A running sum over a declared time window like year-to-date.",
        },
      },
      {
        term: "مالك المقياس (Metric Owner)",
        definition: {
          ar: "مسؤول عمل عن معنى المقياس وتغيير تعريفه.",
          en: "The business person responsible for a metric's meaning and definition changes.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "-- طبقة دلالية مبسطة: تعريف واحد للإيراد والهامش\nCREATE TABLE dim_product (product_key INTEGER PRIMARY KEY, category TEXT);\nCREATE TABLE fact_sales_line (product_key INTEGER, status TEXT, amount REAL, profit REAL, is_deleted INTEGER);\nINSERT INTO dim_product VALUES (1,'Electronics'),(2,'Stationery');\nINSERT INTO fact_sales_line VALUES (1,'paid',800,240,0),(1,'cancelled',200,60,0),(2,'paid',500,100,0);\nCREATE VIEW semantic_category_metrics AS\nSELECT p.category,\n  SUM(f.amount) AS revenue,  -- مدفوع فقط، بلا ملغي أو محذوف\n  ROUND(100.0*SUM(f.profit)/SUM(f.amount),1) AS margin_pct\nFROM fact_sales_line f JOIN dim_product p ON p.product_key=f.product_key\nWHERE f.status='paid' AND f.is_deleted=0\nGROUP BY p.category;\nSELECT * FROM semantic_category_metrics ORDER BY revenue DESC;",
    quiz: [
      {
        questionAr: "ثلاث لوحات بثلاثة أرقام إيراد. الحل البنيوي؟",
        questionEn:
          "Three dashboards, three revenue numbers. Structural solution?",
        optionsAr: [
          "لوحة رابعة تحسم النزاع، اعتمادًا على الحجم الحالي فقط",
          "حذف لوحتين عشوائيًا",
          "تسمية الأرقام أ، ب، ج",
          "طبقة دلالية بتعريف إيراد واحد ومالك",
        ],
        optionsEn: [
          "A fourth dashboard to settle it",
          "Randomly deleting two dashboards, relying only on current volume",
          "Naming numbers A, B, C",
          "Semantic layer with one revenue definition and owner",
        ],
        answer: 3,
        explanationAr: "تعريف واحد مصدر كل الأدوات ينهي النزاع.",
        explanationEn: "One definition sourcing all tools ends the dispute.",
      },
      {
        questionAr: "عملاء مميزون لكل فئة مجموعهم أكبر من عملاء الشركة. السبب؟",
        questionEn:
          "Distinct customers per category sum above company customers. Why?",
        optionsAr: [
          "خطأ SQL حتمًا",
          "عملاء وهميون",
          "عميل الفئتين يعد في كل فئة ومرة في الشركة",
          "ازدواج تحميل مؤكد، وهو ما يفعله كثيرون أول مرة",
        ],
        optionsEn: [
          "Certainly an SQL error",
          "Imaginary customers",
          "A two-category customer counts in each category, once company-wide",
          "Confirmed load duplication, as many do the first time, because the result looks acceptable",
        ],
        answer: 2,
        explanationAr: "المميز لا يجمع عبر الفئات؛ وثّق ذلك دلاليًا.",
        explanationEn:
          "Distinct counts never sum across categories; document it semantically.",
      },
      {
        questionAr: "تغيير صيغة الإيراد لتشمل الضريبة. الإجراء الصحيح؟",
        questionEn:
          "Changing revenue formula to include tax. Correct procedure?",
        optionsAr: [
          "تعديل صامت في لوحة واحدة، دون النظر إلى أثر ذلك لاحقًا",
          "إصدار تعريف موثق بتاريخ سريان ومالك وإعلان",
          "حذف التاريخ القديم",
          "تغيير اسم المقياس فقط",
        ],
        optionsEn: [
          "Silent edit in one dashboard, without considering later effects, with no documentation or checks",
          "Versioned definition with effective date, owner, announcement",
          "Deleting old history",
          "Renaming the metric only",
        ],
        answer: 1,
        explanationAr: "تغيير تعريف يعيد كتابة تاريخ إن لم يوثق.",
        explanationEn: "A definition change rewrites history if undocumented.",
      },
      {
        questionAr: "معدل مرتجع في الطبقة الدلالية يحسب؟",
        questionEn: "Return rate in the semantic layer is computed?",
        optionsAr: [
          "مجموع مرتجعات على مجموع مبيعات بعد تجميعهما",
          "جمع نسب مرتجع المنتجات",
          "متوسط نسب الفروع بلا أوزان، لأن الأداة تتيح ذلك بسهولة",
          "أكبر نسبة منتج",
        ],
        optionsEn: [
          "Total returns over total sales after aggregating both",
          "Summing product return ratios",
          "Unweighted branch ratio average, because the tool allows it easily",
          "Largest product ratio",
        ],
        answer: 0,
        explanationAr: "النسبة من مكونات مجمعة دائمًا.",
        explanationEn: "Ratios always from aggregated components.",
      },
    ],
  },
  {
    slug: "performance-partition-cluster-materialize",
    titleAr:
      "الأداء (Performance): التقسيم والتجميع والتجسيد في المستودعات الحديثة",
    titleEn:
      "Performance: Partitioning, Clustering, and Materialization in Modern Warehouses",
    summaryAr:
      "حين تكبر الحقائق لمئات الملايين، الاستعلام الصحيح البطيء مشكلة عمل. التقسيم (Partitioning) والتجميع العنقودي (Clustering) والتجسيد (Materialization) في BigQuery وSnowflake وDuckDB: مسح أقل، كلفة أدنى، ولوحات سريعة، بلا تغيير معنى الأرقام.",
    summaryEn:
      "When facts grow to hundreds of millions, a correct but slow query is a business problem. Partitioning, clustering, and materialization in BigQuery, Snowflake, and DuckDB: less scanning, lower cost, fast dashboards, without changing number meanings.",
    duration: "90 دقيقة",
    source: "https://cloud.google.com/bigquery/docs/partitioned-tables",
    prerequisitesAr: [
      "الدروس السابقة: نجمة وأسواق ومقاييس دلالية.",
      "فكرة مسح جدول كامل مقابل جزء منه.",
    ],
    prerequisitesEn: [
      "Previous lessons: star, marts, semantic metrics.",
      "The idea of scanning a whole table versus part of it.",
    ],
    objectivesAr: [
      "شرح التقسيم بتاريخ وتصفية الأقسام (Partition Pruning) وأثره مسحًا وكلفة.",
      "التمييز بين تقسيم وتجميع عنقودي ومتى يجتمعان.",
      "استخدام تجسيد مجمعات لأسئلة متكررة مع خطة تحديث وحداثة.",
      "قراءة خطة تنفيذ وتقدير بايتات ممسوحة قبل تشغيل استعلام ضخم.",
    ],
    objectivesEn: [
      "Explain date partitioning and partition pruning, and their scan and cost effect.",
      "Distinguish partitioning from clustering and when they combine.",
      "Use materialized aggregates for repeated questions with refresh and freshness plans.",
      "Read an execution plan and estimate scanned bytes before a huge query.",
    ],
    explanationAr: [
      "المستودعات العمودية الحديثة (Columnar Warehouses) كـBigQuery وSnowflake وDuckDB تخزن كل عمود معًا، فاستعلام يجمع مبلغًا يقرأ عمود المبلغ والمفاتيح فقط لا الصف كله، وتضغط القيم المتكررة بكفاءة. لكن مسح سنوات حقائق لسؤال شهر واحد إهدار: التقسيم (Partitioning) يقسم الجدول فيزيائيًا بأقسام تاريخ غالبًا، فتصفية تاريخ في الاستعلام تتخطى أقسامًا كاملة لا تقرأها، وهو تصفية الأقسام (Partition Pruning). في BigQuery تدفع بحسب بايتات ممسوحة، فتقسيم جيد خفض كلفة مباشر، وفي Snowflake تقسيم صغير تلقائي (Micro-Partitioning) يساعد بترتيب تحميل مدروس.",
      "التجميع العنقودي (Clustering) ترتيب الصفوف داخل القسم بحسب أعمدة تصفية متكررة كفرع أو فئة، فتتجاور صفوف الفرع الواحد ويتخطى المحرك كتلًا لا تطابق التصفية. تقسيم بتاريخ وتجميع بفرع معًا نمط شائع: سؤال فرع في شهر يمسح شريحة صغيرة من الجدول. اختر أعمدة تجميع من أنماط استعلام حقيقية مسجلة لا تخمين، لأن كل ترتيب يخدم أسئلة ويهمل أخرى، وإعادة تجميع جدول ضخم كلفة يجب أن تبررها وفورات مسح متكررة.",
      "التجسيد (Materialization) حفظ نتيجة تجميع متكرر جدولًا جاهزًا: سوق مجمع شهري بحسب فئة وفرع تقرأه لوحة في ثوانٍ بدل تجميع مئات الملايين عند كل فتح. ثمنه حداثة وتخزين وخطة تحديث: مجمع يحدث ليليًا يجيب ببيانات أمس ويجب أن يعلن ذلك. عروض مجسدة (Materialized Views) في Snowflake وBigQuery تؤتمت التحديث بدرجات. القاعدة: قِس أولًا بخطة تنفيذ وبايتات ممسوحة، وعالج أثقل الاستعلامات المتكررة، ولا تجسد كل شيء فتضاعف التخزين والتعقيد بلا عائد.",
    ],
    explanationEn: [
      "Modern columnar warehouses like BigQuery, Snowflake, and DuckDB store each column together, so a query summing amount reads only amount and key columns, not whole rows, and repeated values compress efficiently. But scanning years of facts for a one-month question is waste: partitioning physically splits the table, usually by date, so a date filter skips whole partitions unread — partition pruning. In BigQuery you pay by bytes scanned, so good partitioning directly cuts cost; in Snowflake automatic micro-partitioning helps with thoughtful load ordering.",
      "Clustering orders rows inside a partition by frequently filtered columns like branch or category, so one branch's rows sit adjacent and the engine skips non-matching blocks. Date partitioning plus branch clustering is a common pattern: a branch-in-a-month question scans a small slice of the table. Choose clustering columns from recorded real query patterns, not guesses, because every ordering serves some questions and neglects others, and reclustering a huge table costs must be justified by repeated scan savings.",
      "Materialization stores a repeated aggregation result as a ready table: a monthly aggregate mart by category and branch a dashboard reads in seconds instead of aggregating hundreds of millions per open. Its price is freshness, storage, and a refresh plan: a nightly-refreshed aggregate answers with yesterday's data and must declare so. Materialized views in Snowflake and BigQuery automate refresh to degrees. The rule: measure first with execution plans and scanned bytes, treat the heaviest repeated queries, and never materialize everything, multiplying storage and complexity without return.",
    ],
    sections: [
      {
        title: {
          ar: "مثال سهل: مجمع مجسد يجيب لوحة بسرعة",
          en: "Easy example: a materialized aggregate answering a dashboard fast",
        },
        paragraphs: {
          ar: [
            "(1) حقائق بنود كثيرة تختصر هنا. (2) مجمع شهري بحسب فئة يبنى مرة عند التحميل الليلي. (3) اللوحة تقرأ المجمع الصغير لا الحقائق الضخمة. لاحظ إعلان حداثة المجمع: بيانات حتى نهاية أمس، مكتوبًا في تعريفه لا مخفيًا.",
            "في DuckDB وSQLite محليًا الفكرة نفسها جدول مجمع، وفي السحابة عرض مجسد بتحديث مؤتمت.",
          ],
          en: [
            "(1) Many line facts, abbreviated here. (2) A monthly category aggregate built once at nightly load. (3) The dashboard reads the small aggregate, not huge facts. Notice declaring aggregate freshness: data through yesterday's end, written in its definition, not hidden.",
            "In local DuckDB and SQLite the idea is an aggregate table; in cloud, a materialized view with automated refresh.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "-- تجسيد مجمع شهري: يبنى مرة وتقرأه اللوحة مرارًا\nCREATE TABLE fact_sales_line (sale_month TEXT, category TEXT, amount REAL);\nINSERT INTO fact_sales_line VALUES\n ('2026-01','Electronics',800),('2026-01','Electronics',200),\n ('2026-01','Stationery',500),('2026-02','Electronics',900);\nCREATE TABLE agg_monthly_category AS  -- حداثة: حتى نهاية آخر تحميل ليلي\nSELECT sale_month, category, SUM(amount) AS revenue, COUNT(*) AS lines_count\nFROM fact_sales_line GROUP BY sale_month, category;\nSELECT * FROM agg_monthly_category ORDER BY sale_month, category;",
          explanation: {
            ar: "ثلاثة صفوف مجمعة تجيب لوحة شهرية بدل مسح كل بنود البيع عند كل فتح؛ إلكترونيات يناير 1000 من بندين.",
            en: "Three aggregate rows answer a monthly dashboard instead of scanning every sales line per open; January Electronics 1000 from two lines.",
          },
          expectedOutput:
            "2026-01 | Electronics | 1000 | 2\n2026-01 | Stationery | 500 | 1\n2026-02 | Electronics | 900 | 1",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: أعلن حداثة كل مجمع مجسد",
            en: "Tip: declare every materialized aggregate's freshness",
          },
          body: {
            ar: "رقم سريع بحداثة مخفية يضلل قرارًا لحظيًا؛ اكتب حتى أي تاريخ يجيب المجمع في تعريفه ولوحته.",
            en: "A fast number with hidden freshness misleads instant decisions; write through what date the aggregate answers in its definition and dashboard.",
          },
        },
      },
      {
        title: {
          ar: "تقسيم وتجميع: مسح شريحة لا جدول كامل",
          en: "Partition and cluster: scan a slice, not the whole table",
        },
        paragraphs: {
          ar: [
            "نحاكي الفكرة محليًا بجدول مقسم منطقيًا بحسب شهر وفهرس على فرع، ونقرأ خطة تنفيذ EXPLAIN لنرى استخدام الفهرس بدل مسح كامل. في BigQuery يترجم هذا أقسام تاريخ وتجميع فرع وبايتات ممسوحة أقل فكلفة أدنى، وفي Snowflake كتل دقيقة مرتبة بتحميل مدروس.",
            "قبل تشغيل استعلام ضخم في السحابة، اقرأ تقدير البايتات الممسوحة؛ رقم صادم يعني تصفية قسم مفقودة غالبًا.",
          ],
          en: [
            "We simulate locally with a logically month-partitioned table and a branch index, reading EXPLAIN to see index use instead of full scan. In BigQuery this translates to date partitions and branch clustering with fewer scanned bytes and lower cost; in Snowflake, micro-partitions ordered by thoughtful loading.",
            "Before running a huge cloud query, read the scanned-bytes estimate; a shocking number usually means a missing partition filter.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "-- محاكاة محلية: تصفية شهر وفرع بفهرس، وخطة تنفيذ\nCREATE TABLE fact_sales (sale_month TEXT, branch TEXT, amount REAL);\nINSERT INTO fact_sales VALUES\n ('2026-01','Nasr City',800),('2026-01','Dokki',700),\n ('2026-02','Nasr City',900),('2026-02','Dokki',100);\nCREATE INDEX idx_fact_month_branch ON fact_sales(sale_month, branch);\nSELECT sale_month, branch, SUM(amount) AS revenue FROM fact_sales\nWHERE sale_month='2026-01' AND branch='Nasr City'\nGROUP BY sale_month, branch;",
          explanation: {
            ar: "إيراد فرع مدينة نصر في يناير 800؛ تصفية شهر وفرع هي نمط تقسيم وتجميع يمسح شريحة صغيرة في السحابة.",
            en: "Nasr City branch January revenue 800; month-plus-branch filtering is the partition-and-cluster pattern scanning a small slice in cloud.",
          },
          expectedOutput: "2026-01 | Nasr City | 800",
        },
        table: {
          title: {
            ar: "قرار: أداة أداء لكل مشكلة",
            en: "Decision: performance tool per problem",
          },
          headers: {
            ar: ["المشكلة", "الأداة", "الأثر"],
            en: ["Problem", "Tool", "Effect"],
          },
          rows: [
            {
              cellsAr: [
                "مسح سنوات لسؤال شهر",
                "تقسيم بتاريخ وتصفية قسم",
                "بايتات ممسوحة وكلفة أقل بكثير",
              ],
              cellsEn: [
                "Scanning years for a month question",
                "Date partitioning with pruning",
                "Far fewer scanned bytes and cost",
              ],
            },
            {
              cellsAr: [
                "تصفية فرع متكررة داخل أقسام",
                "تجميع عنقودي بفرع",
                "تخطي كتل لا تطابق الفرع",
              ],
              cellsEn: [
                "Repeated branch filtering inside partitions",
                "Clustering by branch",
                "Skipping non-matching blocks",
              ],
            },
            {
              cellsAr: [
                "لوحة تجمع مئات الملايين كل فتح",
                "تجسيد مجمع شهري",
                "قراءة صفوف قليلة بحداثة معلنة",
              ],
              cellsEn: [
                "Dashboard aggregating hundreds of millions per open",
                "Materialized monthly aggregate",
                "Reading few rows with declared freshness",
              ],
            },
            {
              cellsAr: [
                "استعلام ثقيل مرة واحدة سنويًا",
                "لا شيء: اقبل كلفته",
                "تجسيد دائم بلا عائد متكرر",
              ],
              cellsEn: [
                "Heavy query once a year",
                "Nothing: accept its cost",
                "Permanent materialization with no repeated return",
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
          ar: "خطأ: استعلام بلا تصفية قسم على جدول مقسم",
          en: "Mistake: querying a partitioned table with no partition filter",
        },
        body: {
          ar: "يمسح التاريخ كله ويدفع كلفته؛ صمم الاستعلامات واللوحات بتصفية تاريخ دائمًا.",
          en: "It scans all history and pays for it; design queries and dashboards with date filters always.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تجسيد كل تجميع ممكن",
          en: "Mistake: materializing every possible aggregation",
        },
        body: {
          ar: "تخزين وتحديث وتعقيد بلا عائد؛ جسد الثقيل المتكرر المقاس فقط.",
          en: "Storage, refresh, and complexity without return; materialize only measured heavy repeats.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مجمع سريع بحداثة مخفية",
          en: "Mistake: fast aggregate with hidden freshness",
        },
        body: {
          ar: "قرار لحظي على بيانات أمس بثقة اليوم؛ أعلن حداثة كل مجمع في لوحته.",
          en: "Instant decisions on yesterday's data with today's confidence; declare each aggregate's freshness on its dashboard.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: صمم تقسيمًا وتجميعًا",
          en: "Exercise: design partitioning and clustering",
        },
        prompt: {
          ar: "حقائق مبيعات خمس سنوات تسأل غالبًا بحسب شهر وفرع وفئة. صمم تقسيمًا وتجميعًا وبرر بأ نماط الاستعلام، واذكر استعلامًا لا يخدمه تصميمك.",
          en: "Five years of sales facts mostly queried by month, branch, and category. Design partitioning and clustering justified by query patterns, naming a query your design does not serve.",
        },
        requirements: {
          ar: [
            "تقسيم وتجميع مبرران بأنماط حقيقية.",
            "استعلام غير مخدوم معترف به صراحة.",
          ],
          en: [
            "Partitioning and clustering justified by real patterns.",
            "An explicitly admitted unserved query.",
          ],
        },
        hint: {
          ar: "التاريخ قسم، والفرع والفئة تجميع مرشح.",
          en: "Date partitions; branch and category are clustering candidates.",
        },
        solution: {
          language: "sql",
          code: "-- تقسيم بتاريخ البيع شهريًا: تصفية شهر تتخطى سنوات\n-- تجميع بفرع ثم فئة داخل القسم: تصفية متكررة تتجاور صفوفها\n-- لا يخدم: بحث عميل واحد عبر كل السنوات بلا تاريخ\nSELECT 'partition date, cluster branch category' AS design;",
          explanation: {
            ar: "كل ترتيب يخدم أنماطًا ويهمل أخرى؛ الاعتراف بالمهمَل جزء التصميم.",
            en: "Every ordering serves patterns and neglects others; admitting the neglected is part of design.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: مجمع لوحة بحداثة معلنة",
          en: "Exercise: dashboard aggregate with declared freshness",
        },
        prompt: {
          ar: "ابن مجمعًا يوميًا بحسب فرع من حقائق بنود، واكتب تعريف حداثته وخطة تحديثه، واستعلم أحدث يوم فيه.",
          en: "Build a daily branch aggregate from line facts, write its freshness definition and refresh plan, and query its latest day.",
        },
        requirements: {
          ar: [
            "مجمع مبني بعبارة واحدة قابلة لإعادة التشغيل.",
            "حداثة وتحديث موثقان في التعليق.",
          ],
          en: [
            "Aggregate built in one rerunnable statement.",
            "Freshness and refresh documented in comments.",
          ],
        },
        hint: {
          ar: "احذف المجمع وأعد بناءه ليكون آمن الإعادة.",
          en: "Drop and rebuild the aggregate to be rerun-safe.",
        },
        solution: {
          language: "sql",
          code: "CREATE TABLE fact_sales_line (sale_day TEXT, branch TEXT, amount REAL);\nINSERT INTO fact_sales_line VALUES ('2026-01-01','Nasr City',800),('2026-01-01','Dokki',700),('2026-01-02','Nasr City',900);\n-- مجمع يومي فرع، يحدث ليليًا، حداثة حتى نهاية أمس\nCREATE TABLE agg_daily_branch AS\nSELECT sale_day, branch, SUM(amount) AS revenue FROM fact_sales_line\nGROUP BY sale_day, branch;\nSELECT * FROM agg_daily_branch WHERE sale_day=(SELECT MAX(sale_day) FROM agg_daily_branch) ORDER BY branch;",
          explanation: {
            ar: "أحدث يوم في المجمع 2 يناير بفرع مدينة نصر 900؛ سرعة بحداثة معلنة لا مخفية.",
            en: "Latest aggregate day is 2 January, Nasr City 900; speed with declared, not hidden, freshness.",
          },
        },
      },
    ],
    takeawaysAr: [
      "عمودي التخزين يقرأ أعمدة السؤال فقط ويضغط التكرار.",
      "تقسيم بتاريخ وتصفية قسم يخفضان مسحًا وكلفة جذريًا.",
      "تجميع عنقودي يرتب داخل القسم بأعمدة تصفية متكررة.",
      "تجسيد للثقيل المتكرر المقاس بحداثة معلنة وخطة تحديث.",
      "قِس بخطة تنفيذ وبايتات ممسوحة قبل أي تحسين.",
    ],
    takeawaysEn: [
      "Columnar storage reads only question columns and compresses repetition.",
      "Date partitioning with pruning radically cuts scan and cost.",
      "Clustering orders inside partitions by frequent filter columns.",
      "Materialize measured heavy repeats with declared freshness and refresh plan.",
      "Measure with execution plans and scanned bytes before optimizing.",
    ],
    glossary: [
      {
        term: "التقسيم (Partitioning)",
        definition: {
          ar: "تقسيم فيزيائي للجدول غالبًا بتاريخ لتخطي أقسام كاملة.",
          en: "Physically splitting a table, usually by date, to skip whole partitions.",
        },
      },
      {
        term: "تصفية الأقسام (Partition Pruning)",
        definition: {
          ar: "تخطي المحرك أقسامًا لا تطابق تصفية التاريخ.",
          en: "The engine skipping partitions not matching the date filter.",
        },
      },
      {
        term: "التجميع العنقودي (Clustering)",
        definition: {
          ar: "ترتيب صفوف داخل قسم بأعمدة تصفية متكررة.",
          en: "Ordering rows inside a partition by frequent filter columns.",
        },
      },
      {
        term: "التجسيد (Materialization)",
        definition: {
          ar: "حفظ نتيجة تجميع متكرر جدولًا جاهزًا سريع القراءة.",
          en: "Storing a repeated aggregation result as a fast ready table.",
        },
      },
      {
        term: "التخزين العمودي (Columnar Storage)",
        definition: {
          ar: "تخزين كل عمود معًا لقراءة أعمدة السؤال فقط وضغط التكرار.",
          en: "Storing each column together to read only question columns and compress repetition.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "-- تجسيد مجمع شهري: يبنى مرة وتقرأه اللوحة مرارًا\nCREATE TABLE fact_sales_line (sale_month TEXT, category TEXT, amount REAL);\nINSERT INTO fact_sales_line VALUES\n ('2026-01','Electronics',800),('2026-01','Electronics',200),\n ('2026-01','Stationery',500),('2026-02','Electronics',900);\nCREATE TABLE agg_monthly_category AS  -- حداثة: حتى نهاية آخر تحميل ليلي\nSELECT sale_month, category, SUM(amount) AS revenue, COUNT(*) AS lines_count\nFROM fact_sales_line GROUP BY sale_month, category;\nSELECT * FROM agg_monthly_category ORDER BY sale_month, category;",
    quiz: [
      {
        questionAr:
          "استعلام شهر واحد يمسح خمس سنوات في BigQuery. الإصلاح الأول؟",
        questionEn:
          "A one-month query scans five years in BigQuery. First fix?",
        optionsAr: [
          "تقسيم بتاريخ وتصفية قسم في الاستعلام",
          "شراء حواسيب أكثر",
          "حذف السنوات القديمة، ما دامت البيانات صغيرة اليوم",
          "تغيير اسم الجدول",
        ],
        optionsEn: [
          "Date partitioning with partition filter in the query",
          "Buying more computers, while data is small today, a common choice under time pressure",
          "Deleting old years",
          "Renaming the table",
        ],
        answer: 0,
        explanationAr: "تصفية الأقسام تتخطى سنوات لا تقرأها.",
        explanationEn: "Pruning skips years unread.",
      },
      {
        questionAr:
          "لوحة تجمع مئات ملايين البنود كل فتح وتسأل شهريًا فقط. الحل؟",
        questionEn:
          "Dashboard aggregating hundreds of millions of lines per open, asking monthly only. Solution?",
        optionsAr: [
          "منع فتح اللوحة",
          "تجسيد مجمع شهري بحداثة معلنة",
          "تجميع أسرع بلا تغيير بنية، تجنبًا لأي تعقيد إضافي الآن",
          "حذف الحقائق",
        ],
        optionsEn: [
          "Banning dashboard opens",
          "Materialized monthly aggregate with declared freshness",
          "Faster aggregation with no structure change, avoiding any extra complexity now",
          "Deleting facts",
        ],
        answer: 1,
        explanationAr: "ثقيل متكرر معروف الشكل يجسد مرة ويقرأ مرارًا.",
        explanationEn:
          "Heavy, repeated, known-shape aggregation materializes once, reads many times.",
      },
      {
        questionAr: "تجميع عنقودي بفرع يفيد حين؟",
        questionEn: "Clustering by branch helps when?",
        optionsAr: [
          "لا تصفية فرع أبدًا",
          "الجدول صف واحد",
          "تصفية فرع متكررة داخل أقسام التاريخ",
          "الأعمدة نصية فقط",
        ],
        optionsEn: [
          "Branch never filtered",
          "Table has one row",
          "Branch filtering repeats inside date partitions",
          "Columns are text only",
        ],
        answer: 2,
        explanationAr: "تجاور صفوف الفرع يتيح تخطي كتل غير مطابقة.",
        explanationEn:
          "Adjacent branch rows let the engine skip non-matching blocks.",
      },
      {
        questionAr: "مجمع ليلي يستخدم لقرار لحظي دون إعلان حداثة. الخطر؟",
        questionEn:
          "Nightly aggregate used for instant decisions with no freshness declaration. Danger?",
        optionsAr: [
          "سرعة زائدة",
          "تخزين أقل",
          "لا خطر إطلاقًا",
          "قرار اليوم على بيانات أمس بثقة زائفة",
        ],
        optionsEn: [
          "Excess speed",
          "Less storage",
          "No danger at all",
          "Today's decision on yesterday's data with false confidence",
        ],
        answer: 3,
        explanationAr: "الحداثة المخفية تضلل بقدر الرقم الخاطئ.",
        explanationEn: "Hidden freshness misleads as much as a wrong number.",
      },
    ],
  },
];
