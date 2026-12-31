import type { CourseLesson } from "@/data/course-types";

export const dataEngineeringUnit2Part1Lessons: CourseLesson[] = [
  {
    slug: "elt-dbt-models-tests",
    titleAr: "ELT وdbt: نماذج (Models) مختبرة وموثقة وتحويلات بلا خوادم إضافية",
    titleEn:
      "ELT and dbt: tested, documented models and transforms without extra servers",
    summaryAr:
      "تنتقل من ETL إلى ELT: تحمّل الخام للمستودع ثم تحوّل بـdbt نماذج SQL مع اختبارات ووثائق وسلالة (Lineage) وبيئات، على متجر سند مع DuckDB محليًا ونفس المفاهيم على BigQuery لاحقًا.",
    summaryEn:
      "You move from ETL to ELT: load raw into the warehouse, then transform with dbt SQL models with tests, documentation, lineage, and environments, on Sanad Store with local DuckDB and the same concepts later on BigQuery.",
    duration: "95 دقيقة",
    source: "https://docs.getdbt.com/docs/introduction",
    prerequisitesAr: [
      "الدرس السابق: نمذجة المستودع (Warehouse Modeling): مخطط نجمي (Star Schema) وأبعاد وحقائق وتاريخ (SCD).",
      "نمذجة نجمي وSQL تحويلات.",
    ],
    prerequisitesEn: [
      "Previous lesson: Warehouse modeling: star schema, dimensions, facts, and history (SCD).",
      "Star modeling and SQL transforms.",
    ],
    objectivesAr: [
      "التمييز بين ETL وELT ومتى يناسب كلٌّ منهما.",
      "بناء نماذج dbt طبقات staging وmarts بمراجع ref.",
      "كتابة اختبارات dbt: فريد وغير فارغ وعلاقات وقيم مقبولة.",
      "قراءة سلالة النماذج (Lineage) وتوثيقها.",
      "نماذج تزايدية (Incremental) في dbt بمفتاح فريد.",
    ],
    objectivesEn: [
      "Distinguish ETL from ELT and when each fits.",
      "Build dbt staging and marts models with ref references.",
      "Write dbt tests: unique, not_null, relationships, accepted values.",
      "Read model lineage and documentation.",
      "Incremental dbt models with a unique key.",
    ],
    explanationAr: [
      "ELT يحمّل الخام إلى المستودع أولًا ثم يحوّل بـSQL داخل المستودع حيث البيانات وقوة الحساب. مع مستودعات سحابية رخيصة التخزين قوية الحساب أصبح ELT الافتراضي، وبقي ETL لتنظيف حساس قبل الهبوط أو مصادر لا تصل للمستودع مباشرة.",
      "dbt يدير تحويلات SQL كمشروع برمجي: نماذج (Models) ملفات SQL، وref() يربط نموذجًا بآخر فيبني dbt رسم اعتماديات (DAG) ويشغل بالترتيب، واختبارات معلنة في YAML تفشل البناء عند كسر قاعدة، ووثائق مولدة من الوصف نفسه.",
      "الطبقات عادة: staging تنظف الخام وتعيد تسمية وتحوّل أنواعًا بلا منطق عمل، وintermediate ربط وتجميع وسيط، وmarts جداول عمل جاهزة للتقارير (حقيقة وأبعاد النجمة). فصل الطبقات يجعل كل نموذج صغيرًا مختبرًا.",
      "النموذج التزايدي (Incremental) يعالج الجديد فقط بمفتاح فريد وشرط طابع، بدل إعادة بناء جدول ضخم كل ليلة. قوته خطورته: منطق تزايدي خاطئ يراكم خطأ صامتًا، فيُختبر بمقارنة إعادة بناء كاملة دوريًا.",
    ],
    explanationEn: [
      "ELT loads raw into the warehouse first, then transforms with SQL inside it where data and compute live. With cheap-storage, strong-compute cloud warehouses ELT became default; ETL remains for sensitive cleaning before landing or sources that cannot reach the warehouse directly.",
      "dbt manages SQL transforms as a software project: models are SQL files, ref() links model to model so dbt builds a dependency DAG and runs in order, YAML-declared tests fail the build when a rule breaks, and docs generate from the same descriptions.",
      "Layers by convention: staging cleans raw, renames, casts types with no business logic; intermediate joins and aggregates; marts are business-ready tables (the star fact and dimensions). Layering keeps each model small and tested.",
      "An incremental model processes only new rows by unique key and timestamp condition instead of rebuilding a huge table nightly. Its power is its danger: wrong incremental logic accumulates silent error, so test it against periodic full rebuilds.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — نموذج staging واحد",
          en: "Start here: an easy example first—one staging model",
        },
        paragraphs: {
          ar: [
            "نموذج dbt ملف SQL بسيط ينظف طلبات خام. شغّله ولاحظ الجدول الناتج قبل أي اختبار.",
            "غيّر اسم عمود في النموذج وأعد التشغيل؛ النموذج شيفرة تُراجع وتُصدّر بـGit.",
          ],
          en: [
            "A dbt model is a simple SQL file cleaning raw orders. Run it and see the resulting table before any test.",
            "Rename a column in the model and rerun; the model is code, reviewed and versioned in Git.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "-- models/staging/stg_orders.sql\nSELECT\n  order_id,\n  CAST(amount AS DECIMAL(12,2)) AS amount,\n  CAST(sale_date AS DATE) AS sale_date,\n  LOWER(TRIM(status)) AS status\nFROM {{ source('raw', 'orders') }}\nWHERE order_id IS NOT NULL",
          explanation: {
            ar: "(1) مسار النموذج في طبقة staging. (2-6) أعمدة صريحة بأنواع محولة وحالة موحدة الحروف. (7) source() يعلن مصدر الخام لتوثيق السلالة. (8) استبعاد بلا مفتاح صراحة. dbt يحوّل هذا لجدول أو عرض بحسب التهيئة.",
            en: "(1) Model path in staging layer. (2-6) Explicit columns, cast types, normalized status. (7) source() declares raw source for lineage. (8) Explicitly drop keyless rows. dbt materializes this as table or view per config.",
          },
          expectedOutput: "dbt run: 1 model built (stg_orders), 1240 rows",
        },
        table: {
          title: {
            ar: "قرار: ETL أم ELT؟",
            en: "Decision: ETL or ELT?",
          },
          headers: {
            ar: ["الحاجة", "الاختيار", "لماذا"],
            en: ["Need", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "مستودع سحابي قوي وخام قابل للهبوط",
                "ELT + dbt",
                "تحويل حيث البيانات والحساب",
              ],
              cellsEn: [
                "Strong cloud warehouse, landable raw",
                "ELT + dbt",
                "Transform where data and compute are",
              ],
            },
            {
              cellsAr: [
                "بيانات حساسة يجب تنقيتها قبل التخزين",
                "ETL قبل الهبوط",
                "لا تهبط حساسة خامًا",
              ],
              cellsEn: [
                "Sensitive data must be scrubbed pre-storage",
                "ETL before landing",
                "Never land sensitive raw",
              ],
            },
            {
              cellsAr: [
                "مصدر لا يصل للمستودع",
                "ETL وسيط",
                "جلب وتحويل ثم تحميل",
              ],
              cellsEn: [
                "Source cannot reach warehouse",
                "Intermediary ETL",
                "Fetch, transform, then load",
              ],
            },
            {
              cellsAr: [
                "تحويلات SQL كثيرة متطورة",
                "ELT + dbt",
                "اختبار وتوثيق وسلالة",
              ],
              cellsEn: [
                "Many evolving SQL transforms",
                "ELT + dbt",
                "Tests, docs, lineage",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "اختبارات معلنة تفشل عند الكسر",
          en: "Declared tests that fail on breakage",
        },
        paragraphs: {
          ar: [
            "اختبارات YAML بجانب النموذج: مفتاح فريد وغير فارغ، حالة ضمن قيم مقبولة، وعلاقة ببعد العميل. كسر أي قاعدة يفشل البناء قبل وصوله لتقرير.",
            "اختبار مخصص SQL لأي قاعدة عمل: مجموع بنود طلب يساوي إجماليه مثلًا.",
          ],
          en: [
            "YAML tests beside the model: unique non-null key, status within accepted values, relationship to customer dimension. Breaking any rule fails the build before reaching a report.",
            "A custom SQL test for any business rule: order items sum equals order total, for example.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            "models:\n  - name: stg_orders\n    columns:\n      - name: order_id\n        tests: [unique, not_null]\n      - name: status\n        tests:\n          - accepted_values:\n              values: ['paid', 'shipped', 'cancelled', 'refunded']",
          explanation: {
            ar: "(2) النموذج المختبر. (4-5) order_id فريد وغير فارغ: مفتاح يوثق به. (6-9) الحالة ضمن قائمة معلنة؛ حالة جديدة من المصدر تفشل بوضوح بدل تسللها للتقارير.",
            en: "(2) The tested model. (4-5) order_id unique and not null: a trustworthy key. (6-9) Status within declared list; a new source status fails clearly instead of sneaking into reports.",
          },
          expectedOutput: "dbt test: 3 passed, 0 failed",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "عادة: نموذج صغير مختبر خير من عملاق",
            en: "Habit: small tested model beats a giant",
          },
          body: {
            ar: "نموذج يفعل شيئًا واحدًا ويختبره يراجع ويصلح بسرعة؛ نموذج ألف سطر يخفي الكسر ويخيف كل من يلمسه.",
            en: "A model doing one thing with tests reviews and fixes fast; a thousand-line model hides breakage and scares everyone touching it.",
          },
        },
      },
      {
        title: {
          ar: "marts وسلالة ونموذج تزايدي",
          en: "Marts, lineage, and incremental models",
        },
        paragraphs: {
          ar: [
            "نموذج mart يبني حقيقة مبيعات من staging عبر ref، فيرسم dbt سلالة من الخام للحقيقة يعرف بها أثر أي تغيير. والتزايدي يضيف جديد اليوم فقط بمفتاح فريد.",
            "وثائق dbt المولدة تعرض كل نموذج وعمود واختبار وسلالة في موقع واحد يقرأه المحلل قبل سؤالك.",
          ],
          en: [
            "A mart model builds the sales fact from staging via ref, so dbt draws lineage from raw to fact showing any change's impact. Incremental adds only today's new rows by unique key.",
            "Generated dbt docs show every model, column, test, and lineage in one site analysts read before asking you.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "-- models/marts/fact_sales.sql\n{{ config(materialized='incremental', unique_key='order_id') }}\nSELECT order_id, sale_date, amount, status\nFROM {{ ref('stg_orders') }}\n{% if is_incremental() %}\nWHERE sale_date > (SELECT MAX(sale_date) FROM {{ this }})\n{% endif %}",
          explanation: {
            ar: "(2) تهيئة تزايدية بمفتاح فريد للدمج. (3-4) اختيار من نموذج staging عبر ref فيبنى الاعتماد. (5-7) عند التشغيل التزايدي فقط ما بعد أقصى تاريخ موجود. أول تشغيل يبني الكل.",
            en: "(2) Incremental config with unique key for merging. (3-4) Select from staging via ref, building dependency. (5-7) On incremental runs only rows after max existing date. First run builds all.",
          },
          expectedOutput: "dbt run: fact_sales incremental, 86 new rows merged",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: منطق عمل في staging",
          en: "Mistake: business logic in staging",
        },
        body: {
          ar: "تتلوث الطبقات ويصعب التتبع؛ staging تنظيف وتسمية وأنواع فقط.",
          en: "Layers pollute and tracing hardens; staging is clean, rename, cast only.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نماذج بلا اختبارات مفتاح",
          en: "Mistake: models without key tests",
        },
        body: {
          ar: "تكرار صامت يضخم كل mart لاحق؛ unique وnot_null على كل مفتاح.",
          en: "Silent duplication inflates every downstream mart; unique and not_null on every key.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تزايدي بلا مقارنة إعادة بناء",
          en: "Mistake: incremental never compared to full rebuild",
        },
        body: {
          ar: "خطأ منطق يتراكم أشهرًا؛ قارن دوريًا بإعادة بناء كاملة في بيئة اختبار.",
          en: "Logic error accumulates for months; periodically compare against full rebuild in a test environment.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: staging ومارت",
          en: "Exercise: staging and mart",
        },
        prompt: {
          ar: "ابنِ stg_orders وfact_sales بـref واختبارات مفتاح وحالة، وشغّل dbt build.",
          en: "Build stg_orders and fact_sales with ref plus key/status tests; run dbt build.",
        },
        requirements: {
          ar: ["طبقتان منفصلتان.", "اختبارات ناجحة موثقة."],
          en: ["Two separate layers.", "Passing documented tests."],
        },
        hint: {
          ar: "dbt build يشغل النماذج والاختبارات بترتيب الاعتماد.",
          en: "dbt build runs models and tests in dependency order.",
        },
        solution: {
          language: "bash",
          code: "dbt build --select stg_orders fact_sales\ndbt docs generate",
          explanation: {
            ar: "بناء واختبار وتوثيق بأمرين؛ مشروع تحويل كبرمجية.",
            en: "Build, test, document in two commands; transforms as software.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: اختبار مخصص",
          en: "Exercise: custom test",
        },
        prompt: {
          ar: "اكتب اختبار SQL يفشل إن اختلف مجموع بنود طلب عن إجماليه بأكثر من قرش.",
          en: "Write a SQL test failing if an order's items sum differs from its total by more than a cent.",
        },
        requirements: {
          ar: ["يعيد صفوفًا عند الفشل فقط.", "حد تحمل معلن."],
          en: ["Returns rows only on failure.", "Declared tolerance."],
        },
        hint: {
          ar: "اختبار dbt المخصص استعلام يعيد المخالف.",
          en: "A custom dbt test is a query returning violations.",
        },
        solution: {
          language: "sql",
          code: "SELECT o.order_id, o.total, SUM(i.amount) AS items_total\nFROM {{ ref('stg_orders') }} o JOIN {{ ref('stg_items') }} i USING (order_id)\nGROUP BY o.order_id, o.total\nHAVING ABS(o.total - SUM(i.amount)) > 0.01",
          explanation: {
            ar: "صفر صفوف يعني قاعدة العمل سليمة في كل طلب.",
            en: "Zero rows means the business rule holds for every order.",
          },
        },
      },
    ],
    takeawaysAr: [
      "ELT يحوّل داخل المستودع حيث الحساب.",
      "dbt نماذج SQL باختبارات وسلالة وتوثيق.",
      "staging تنظيف وmarts عمل، بلا خلط.",
      "اختبار مفتاح وحالة على كل نموذج مهم.",
      "تزايدي بمفتاح ومقارنة إعادة بناء دورية.",
    ],
    takeawaysEn: [
      "ELT transforms inside the warehouse where compute lives.",
      "dbt is SQL models with tests, lineage, documentation.",
      "Staging cleans, marts serve business; no mixing.",
      "Key and status tests on every important model.",
      "Incremental by key, compared to periodic full rebuild.",
    ],
    glossary: [
      {
        term: "ELT",
        termAr: "تحميل ثم تحويل",
        definition: {
          ar: "هبوط الخام ثم تحويل داخل المستودع.",
          en: "Land raw, then transform inside the warehouse.",
        },
      },
      {
        term: "dbt model",
        termAr: "نموذج dbt",
        definition: {
          ar: "ملف SQL تحويل يديره dbt باختبارات وسلالة.",
          en: "SQL transform file managed by dbt with tests and lineage.",
        },
      },
      {
        term: "Lineage",
        termAr: "سلالة بيانات",
        definition: {
          ar: "رسم اعتماديات من الخام إلى النتيجة.",
          en: "Dependency graph from raw to result.",
        },
      },
      {
        term: "Staging",
        termAr: "طبقة تجهيز",
        definition: {
          ar: "تنظيف خام وتسمية وأنواع بلا منطق عمل.",
          en: "Raw cleaning, renaming, casting without business logic.",
        },
      },
      {
        term: "Mart",
        termAr: "جدول عمل",
        definition: {
          ar: "جدول جاهز لتقارير مجال معين.",
          en: "Business-ready table for a domain's reports.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "-- Sanad Academy — Data Engineering demo: dbt model\n-- models/marts/fact_sales.sql\nSELECT order_id, sale_date, amount, status\nFROM {{ ref('stg_orders') }}\nWHERE status IN ('paid', 'shipped')",
    quiz: [
      {
        questionAr: "مستودع سحابي قوي وخام يهبط بأمان. النمط الافتراضي؟",
        questionEn:
          "Strong cloud warehouse and raw lands safely. Default pattern?",
        optionsAr: [
          "ELT: تحويل SQL داخل المستودع بـdbt",
          "ETL خارجي ثقيل دائمًا",
          "جداول يدوية",
          "لا تحويل",
        ],
        optionsEn: [
          "ELT: SQL transform inside warehouse with dbt",
          "Always heavy external ETL",
          "Manual spreadsheets",
          "No transform",
        ],
        answer: 0,
        explanationAr: "الحساب عند البيانات أبسط وأسرع مع مستودع حديث.",
        explanationEn:
          "Compute at the data is simpler and faster with a modern warehouse.",
      },
      {
        questionAr: "حالة طلب جديدة غريبة ظهرت من المصدر. ما يكشفها مبكرًا؟",
        questionEn:
          "A strange new order status appeared from source. What catches it early?",
        optionsAr: [
          "تقرير مدير بعد شهر",
          "اختبار accepted_values في dbt يفشل البناء",
          "حذف الحالة",
          "تجاهلها",
        ],
        optionsEn: [
          "Manager report a month later",
          "dbt accepted_values test failing the build",
          "Deleting the status",
          "Ignoring it",
        ],
        answer: 1,
        explanationAr: "القيم المقبولة عقد يفشل عند كسره بوضوح.",
        explanationEn:
          "Accepted values are a contract failing clearly when broken.",
      },
      {
        questionAr: "أين يعيش منطق «إيراد معترف به»؟",
        questionEn: "Where does 'recognized revenue' logic live?",
        optionsAr: [
          "staging التنظيف",
          "اسم ملف",
          "marts أو intermediate موثق مختبر",
          "ذاكرة محلل",
        ],
        optionsEn: [
          "Staging cleanup",
          "A filename",
          "Documented, tested marts or intermediate",
          "An analyst's memory",
        ],
        answer: 2,
        explanationAr: "منطق العمل طبقة عمل موثقة لا تنظيف خام.",
        explanationEn:
          "Business logic belongs in a documented business layer, not raw cleanup.",
      },
      {
        questionAr: "نموذج تزايدي يعمل منذ أشهر بلا فحص. الخطر؟",
        questionEn: "An incremental model ran months unchecked. Risk?",
        optionsAr: [
          "سرعة زائدة",
          "وثائق كثيرة",
          "اختبارات زائدة",
          "خطأ منطق متراكم صامت لا يكشفه إلا إعادة بناء مقارنة",
        ],
        optionsEn: [
          "Excess speed",
          "Too much documentation",
          "Too many tests",
          "Accumulated silent logic error only a comparison rebuild reveals",
        ],
        answer: 3,
        explanationAr: "التزايدي يراكم؛ المقارنة الدورية شبكة أمانه.",
        explanationEn:
          "Incremental accumulates; periodic comparison is its safety net.",
      },
    ],
  },
  {
    slug: "batch-processing-spark",
    titleAr:
      "المعالجة الدفعية الضخمة (Batch at Scale): Apache Spark وتقسيم (Partitioning) وخلط (Shuffle)",
    titleEn: "Batch at scale: Apache Spark, partitioning, and shuffle",
    summaryAr:
      "عندما تتجاوز البيانات جهازًا واحدًا يدخل Spark: تقسيم العمل على عنقود، تحويلات كسولة (Lazy) وأفعال (Actions)، وخلط (Shuffle) مكلف يُدار، بمعالجة مبيعات متجر سند الضخمة بـPySpark وParquet.",
    summaryEn:
      "When data outgrows one machine Spark enters: partitioning work across a cluster, lazy transformations and actions, and costly shuffle to manage, processing huge Sanad Store sales with PySpark and Parquet.",
    duration: "95 دقيقة",
    source: "https://spark.apache.org/docs/latest/",
    prerequisitesAr: [
      "الدرس السابق: ELT وdbt: نماذج (Models) مختبرة وموثقة وتحويلات بلا خوادم إضافية.",
      "Python وSQL وصيغ Parquet.",
    ],
    prerequisitesEn: [
      "Previous lesson: ELT and dbt: tested, documented models and transforms without extra servers.",
      "Python, SQL, Parquet formats.",
    ],
    objectivesAr: [
      "شرح تقسيم Spark للعمل على منفذين (Executors).",
      "التمييز بين تحويل كسول وفعل منفذ.",
      "تشخيص خلط (Shuffle) مكلف وتقليله.",
      "معالجة انحراف البيانات (Skew) بمفتاح ساخن.",
      "اختيار Spark أو DuckDB أو مستودع بحسب الحجم.",
    ],
    objectivesEn: [
      "Explain Spark partitioning work across executors.",
      "Distinguish lazy transformations from executing actions.",
      "Diagnose costly shuffle and reduce it.",
      "Handle data skew from a hot key.",
      "Choose Spark, DuckDB, or warehouse by size.",
    ],
    explanationAr: [
      "Spark محرك معالجة موزعة: يقسم البيانات أجزاء (Partitions) تعالجها منفذات (Executors) بالتوازي على عنقود، ويدير ذاكرة وفشل عقد. قوته حجم يتجاوز جهازًا، وكلفته تشغيل عنقود وتعقيد؛ ملف يعالجه DuckDB في ثوانٍ لا يحتاج Spark.",
      "التحويلات (Transformations) كسولة: filter وgroupBy تبني خطة فقط، والفعل (Action) مثل write أو count ينفذ. الكسل يتيح محسن Catalyst إعادة ترتيب الخطة ودفع الترشيح للقراءة، فتكتب منطقًا ويحسّن المحرك التنفيذ.",
      "الخلط (Shuffle) إعادة توزيع البيانات عبر الشبكة بحسب مفتاح تجميع أو ربط، وهو أغلى عملية: قرص وشبكة وانتظار. تقليله بترشيح مبكر وتجميع جزئي وبث جدول صغير (Broadcast Join) بدل خلط كبيرين.",
      "الانحراف (Skew) مفتاح ساخن يحمل نصف البيانات فينهار منفذ واحد بينما ينتظر الباقي. علاجه تمليح المفتاح (Salting) أو تقسيم الساخن، وتشخيصه من توزيع أحجام المهام في واجهة Spark.",
    ],
    explanationEn: [
      "Spark is a distributed processing engine: it splits data into partitions processed in parallel by executors on a cluster, managing memory and node failure. Its strength is beyond-one-machine size; its cost is cluster operations and complexity. A file DuckDB handles in seconds needs no Spark.",
      "Transformations are lazy: filter and groupBy only build a plan; an action like write or count executes. Laziness lets the Catalyst optimizer reorder the plan and push filters into reads, so you write logic and the engine optimizes execution.",
      "Shuffle redistributes data across the network by grouping or join key, the most expensive operation: disk, network, waiting. Reduce it with early filtering, partial aggregation, and broadcasting a small table instead of shuffling two big ones.",
      "Skew is a hot key holding half the data, crushing one executor while others wait. Treat it by salting the key or splitting the hot one; diagnose from task-size distribution in the Spark UI.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — تجميع بـPySpark",
          en: "Start here: an easy example first—aggregation with PySpark",
        },
        paragraphs: {
          ar: [
            "اقرأ Parquet مبيعات وجمّع يوميًا واكتب النتيجة. نفس منطق SQL لكن موزعًا.",
            "لاحظ: لا تنفيذ فعلي قبل write؛ كل ما قبلها خطة كسولة.",
          ],
          en: [
            "Read sales Parquet, aggregate daily, write the result. Same SQL logic, distributed.",
            "Notice: nothing truly executes before write; everything before is a lazy plan.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "from pyspark.sql import SparkSession, functions as F\nspark = SparkSession.builder.appName('sanad-sales').getOrCreate()\ndf = spark.read.parquet('raw/sales/')\ndaily = df.filter(F.col('amount').isNotNull()) \\\n          .groupBy('sale_date').agg(F.sum('amount').alias('total'))\ndaily.write.mode('overwrite').parquet('marts/daily_sales/')",
          explanation: {
            ar: "(1-2) جلسة Spark باسم تطبيق. (3) قراءة Parquet مقسمة تلقائيًا على المنفذين. (4-5) ترشيح وتجميع: خطة كسولة. (6) write فعل ينفذ الخطة كلها ويكتب Parquet مقسمًا.",
            en: "(1-2) Spark session with app name. (3) Read Parquet auto-partitioned across executors. (4-5) Filter and aggregate: lazy plan. (6) write is the action executing the whole plan into partitioned Parquet.",
          },
          expectedOutput:
            "Spark job completed: daily_sales written (partitions by executor count)",
        },
        table: {
          title: {
            ar: "قرار: Spark أم DuckDB أم مستودع؟",
            en: "Decision: Spark, DuckDB, or warehouse?",
          },
          headers: {
            ar: ["الحاجة", "الاختيار", "لماذا"],
            en: ["Need", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "بيانات حتى عشرات GB محليًا",
                "DuckDB",
                "بساطة وسرعة جهاز واحد",
              ],
              cellsEn: [
                "Up to tens of GB locally",
                "DuckDB",
                "Single-machine simplicity and speed",
              ],
            },
            {
              cellsAr: [
                "تحليل SQL على مستودع سحابي",
                "المستودع نفسه",
                "حساب عند البيانات",
              ],
              cellsEn: [
                "SQL analytics on cloud warehouse",
                "The warehouse itself",
                "Compute at the data",
              ],
            },
            {
              cellsAr: [
                "TBs تحويلات معقدة وملفات متنوعة",
                "Spark",
                "توزيع ومرونة محرك",
              ],
              cellsEn: [
                "TBs, complex transforms, varied files",
                "Spark",
                "Distribution and engine flexibility",
              ],
            },
            {
              cellsAr: [
                "تدفق أحداث ضخم",
                "Spark Streaming أو Flink",
                "معالجة تدفق موزعة",
              ],
              cellsEn: [
                "Huge event streaming",
                "Spark Streaming or Flink",
                "Distributed stream processing",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "ربط بثي وترشيح مبكر ضد الخلط",
          en: "Broadcast join and early filtering against shuffle",
        },
        paragraphs: {
          ar: [
            "ربط مبيعات ضخمة ببعد منتج صغير: بث الصغير لكل منفذ يلغي خلط الضخم. وترشيح التاريخ قبل الربط يقلل ما يتحرك أصلًا.",
            "واجهة Spark تعرض مراحل ومهام وأحجام خلط؛ اقرأها قبل تخمين عنق الزجاجة.",
          ],
          en: [
            "Joining huge sales to a small product dimension: broadcasting the small side to every executor eliminates shuffling the huge side. Filtering date before joining reduces what moves at all.",
            "The Spark UI shows stages, tasks, and shuffle sizes; read it before guessing the bottleneck.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "from pyspark.sql.functions import broadcast\nrecent = df.filter(F.col('sale_date') >= '2026-12-01')\njoined = recent.join(broadcast(products), on='product_id', how='left')\njoined.groupBy('category').agg(F.sum('amount').alias('revenue')).show()",
          explanation: {
            ar: "(2) ترشيح مبكر يقلل الصفوف قبل أي حركة. (3) broadcast يرسل بعد المنتج الصغير لكل منفذ فلا خلط للمبيعات. (4) تجميع بحسب فئة وعرض؛ show فعل منفذ.",
            en: "(2) Early filter cuts rows before any movement. (3) broadcast sends the small product dimension to each executor, no sales shuffle. (4) Aggregate by category and show; show is an executing action.",
          },
          expectedOutput:
            "+----------+--------+\n|  category| revenue|\n+----------+--------+\n|     books|12500.00|\n|    phones| 9800.50|\n+----------+--------+",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: Spark لملف صغير إسراف تعقيد",
            en: "Warning: Spark for a small file is wasted complexity",
          },
          body: {
            ar: "عنقود يبدأ دقائق ليعالج ما ينهيه DuckDB في ثوانٍ. الحجم يبرر التوزيع، لا سمعة الأداة.",
            en: "A cluster starting for minutes to process what DuckDB finishes in seconds. Size justifies distribution, not tool reputation.",
          },
        },
      },
      {
        title: {
          ar: "انحراف مفتاح ساخن وتمليحه",
          en: "Hot-key skew and salting",
        },
        paragraphs: {
          ar: [
            "منتج فيروسي يحمل 60% من الصفوف فيخنق منفذًا عند التجميع بحسبه. تمليح المفتاح برقم عشوائي صغير يوزع الساخن ثم تجميع ثانٍ يجمع المملّح.",
            "شخّص أولًا: توزيع صفوف لكل مفتاح ومهام طويلة وحيدة في الواجهة علامتا انحراف.",
          ],
          en: [
            "A viral product holds 60% of rows, choking one executor when grouping by it. Salting the key with a small random number spreads the hot key; a second aggregation recombines.",
            "Diagnose first: rows-per-key distribution and lone long tasks in the UI are skew's signs.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "from pyspark.sql import functions as F  # df from the Spark session in the previous section\nsalted = df.withColumn('salt', (F.rand() * 10).cast('int'))\npartial = salted.groupBy('product_id', 'salt').agg(F.sum('amount').alias('part'))\nresult = partial.groupBy('product_id').agg(F.sum('part').alias('total'))",
          explanation: {
            ar: "(1) عمود ملح عشوائي 0-9. (2) تجميع جزئي بحسب منتج وملح يوزع الساخن على عشرة منفذين. (3) تجميع نهائي يجمع الأجزاء لنتيجة صحيحة بلا خنق.",
            en: "(1) Random salt column 0-9. (2) Partial aggregation by product and salt spreads the hot key over ten executors. (3) Final aggregation recombines parts correctly without choking.",
          },
          expectedOutput:
            "hot product total computed across 10 partials, no single straggler task",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: جمع البيانات للسائق",
          en: "Mistake: collecting data to the driver",
        },
        body: {
          ar: "collect على ضخم ينهار ذاكرة السائق؛ اكتب أو جمّع موزعًا ولا تجمع إلا صغيرًا.",
          en: "collect on huge data crashes driver memory; write or aggregate distributed, collect only small.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: ربط كبيرين بلا ترشيح أو بث",
          en: "Mistake: joining two big tables unfiltered, no broadcast",
        },
        body: {
          ar: "خلط شبكي هائل؛ رشّح مبكرًا وابث الصغير.",
          en: "Massive network shuffle; filter early and broadcast the small side.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تجاهل الانحراف",
          en: "Mistake: ignoring skew",
        },
        body: {
          ar: "مهمة وحيدة طويلة تعطل الكل؛ شخّص التوزيع وملّح الساخن.",
          en: "One long task stalls all; diagnose distribution and salt the hot key.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: تجميع موزع",
          en: "Exercise: distributed aggregation",
        },
        prompt: {
          ar: "بـPySpark جمّع مبيعات Parquet بحسب فئة وشهر واكتب مقسمًا بالتاريخ.",
          en: "With PySpark aggregate sales Parquet by category and month; write partitioned by date.",
        },
        requirements: {
          ar: ["ترشيح مبكر قبل التجميع.", "كتابة Parquet مقسمة."],
          en: [
            "Early filter before aggregation.",
            "Partitioned Parquet write.",
          ],
        },
        hint: {
          ar: "partitionBy عند الكتابة.",
          en: "partitionBy on write.",
        },
        solution: {
          language: "python",
          code: "out = df.filter(F.col('amount').isNotNull()).groupBy('category', F.month('sale_date').alias('month')).agg(F.sum('amount').alias('revenue'))\nout.write.mode('overwrite').partitionBy('month').parquet('marts/category_month/')",
          explanation: {
            ar: "تقسيم الإخراج بالشهر يسرّع استعلامات شهر واحد لاحقًا.",
            en: "Partitioning output by month speeds later single-month queries.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تشخيص خلط",
          en: "Exercise: shuffle diagnosis",
        },
        prompt: {
          ar: "قارن ربطًا عاديًا ببثي على بيانات مولدة وسجل زمنًا ومراحل من واجهة Spark أو explain.",
          en: "Compare plain versus broadcast join on generated data; record time and stages from Spark UI or explain.",
        },
        requirements: {
          ar: ["نفس البيانات والاستعلام.", "دليل خطة أو زمن موثق."],
          en: ["Same data and query.", "Documented plan or timing evidence."],
        },
        hint: {
          ar: "explain يعرض خطة التنفيذ والخلط.",
          en: "explain shows the execution plan and exchanges.",
        },
        solution: {
          language: "python",
          code: "joined.explain()\n# look for BroadcastHashJoin vs SortMergeJoin + Exchange (shuffle)",
          explanation: {
            ar: "غياب Exchange للطرف الضخم دليل إلغاء الخلط.",
            en: "Absence of Exchange for the huge side proves shuffle elimination.",
          },
        },
      },
    ],
    takeawaysAr: [
      "Spark توزيع عند حجم يتجاوز جهازًا.",
      "تحويلات كسولة وأفعال تنفذ الخطة المحسنة.",
      "الخلط أغلى عملية: رشّح وابث وجمّع جزئيًا.",
      "انحراف مفتاح ساخن يُملّح ويُشخّص بالتوزيع.",
      "لا تجمع ضخمًا للسائق أبدًا.",
    ],
    takeawaysEn: [
      "Spark distributes when size exceeds one machine.",
      "Lazy transformations; actions execute the optimized plan.",
      "Shuffle is costliest: filter, broadcast, partially aggregate.",
      "Hot-key skew is salted and diagnosed by distribution.",
      "Never collect huge data to the driver.",
    ],
    glossary: [
      {
        term: "Partition",
        termAr: "قسم",
        definition: {
          ar: "جزء بيانات يعالجه منفذ واحد بالتوازي.",
          en: "Data chunk one executor processes in parallel.",
        },
      },
      {
        term: "Shuffle",
        termAr: "خلط",
        definition: {
          ar: "إعادة توزيع عبر الشبكة بحسب مفتاح.",
          en: "Network redistribution by key.",
        },
      },
      {
        term: "Lazy evaluation",
        termAr: "تقييم كسول",
        definition: {
          ar: "بناء خطة وتنفيذها عند فعل فقط.",
          en: "Building a plan, executing only on action.",
        },
      },
      {
        term: "Skew",
        termAr: "انحراف",
        definition: {
          ar: "مفتاح ساخن يحمل حصة غير متناسبة.",
          en: "Hot key holding a disproportionate share.",
        },
      },
      {
        term: "Broadcast join",
        termAr: "ربط بثي",
        definition: {
          ar: "إرسال الجدول الصغير لكل منفذ إلغاءً للخلط.",
          en: "Sending the small table to each executor to avoid shuffle.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — Data Engineering demo: PySpark\nfrom pyspark.sql import functions as F\ndaily = (spark.read.parquet('raw/sales/')\n         .filter(F.col('amount').isNotNull())\n         .groupBy('sale_date').agg(F.sum('amount').alias('total')))\ndaily.write.mode('overwrite').parquet('marts/daily_sales/')",
    quiz: [
      {
        questionAr:
          "وظيفة تأخذ ساعة ومهمة واحدة منها 55 دقيقة والباقي ثوانٍ. التشخيص؟",
        questionEn:
          "A job takes an hour; one task 55 minutes, rest seconds. Diagnosis?",
        optionsAr: [
          "انحراف مفتاح ساخن يخنق منفذًا",
          "شبكة بطيئة عامة",
          "ذاكرة سائق",
          "صيغة ملف",
        ],
        optionsEn: [
          "Hot-key skew choking one executor",
          "General slow network",
          "Driver memory",
          "File format",
        ],
        answer: 0,
        explanationAr: "مهمة وحيدة طويلة بصمة الانحراف الكلاسيكية.",
        explanationEn: "A lone long task is skew's classic fingerprint.",
      },
      {
        questionAr: "ربط مبيعات TB ببعد منتج MB. الأسرع؟",
        questionEn: "Joining TB sales to MB product dimension. Fastest?",
        optionsAr: [
          "خلط الطرفين",
          "بث البعد الصغير لكل منفذ",
          "جمع المبيعات للسائق",
          "حذف الربط",
        ],
        optionsEn: [
          "Shuffle both sides",
          "Broadcast the small dimension to each executor",
          "Collect sales to driver",
          "Drop the join",
        ],
        answer: 1,
        explanationAr: "البث يلغي خلط الضخم كليًا.",
        explanationEn: "Broadcast eliminates shuffling the huge side entirely.",
      },
      {
        questionAr: "كتبت filter وgroupBy ولم يحدث شيء. لماذا؟",
        questionEn: "You wrote filter and groupBy and nothing happened. Why?",
        optionsAr: [
          "Spark معطل",
          "البيانات فارغة حتمًا",
          "تحويلات كسولة تنتظر فعلًا كwrite",
          "خطأ صيغة",
        ],
        optionsEn: [
          "Spark is broken",
          "Data must be empty",
          "Lazy transformations await an action like write",
          "Format error",
        ],
        answer: 2,
        explanationAr: "الكسل يبني خطة محسنة حتى يأتي فعل.",
        explanationEn:
          "Laziness builds an optimized plan until an action arrives.",
      },
      {
        questionAr: "ملف 200MB تحليل لمرة واحدة. الأداة الأنسب؟",
        questionEn: "A 200MB file, one-off analysis. Best tool?",
        optionsAr: [
          "عنقود Spark كامل",
          "Kafka",
          "مستودع جديد",
          "DuckDB محليًا في ثوانٍ",
        ],
        optionsEn: [
          "Full Spark cluster",
          "Kafka",
          "A new warehouse",
          "Local DuckDB in seconds",
        ],
        answer: 3,
        explanationAr: "الحجم يبرر التوزيع لا سمعة الأداة.",
        explanationEn: "Size justifies distribution, not tool reputation.",
      },
    ],
  },
  {
    slug: "streaming-kafka-events",
    titleAr:
      "التدفق (Streaming) وKafka: موضوعات (Topics) وأقسام (Partitions) وإزاحات (Offsets) وتسليم موثوق",
    titleEn:
      "Streaming and Kafka: topics, partitions, offsets, and reliable delivery",
    summaryAr:
      "تبني خط أحداث متجر سند بـKafka: منتج (Producer) ومستهلك (Consumer) وموضوعات مقسمة وترتيب داخل القسم وإزاحات والتزام، ومعاني التسليم مرة على الأقل وبالضبط مرة، ومخطط أحداث بعقد.",
    summaryEn:
      "You build Sanad Store's event pipeline with Kafka: producer, consumer, partitioned topics, in-partition ordering, offsets and commits, at-least-once versus exactly-once delivery, and contracted event schemas.",
    duration: "95 دقيقة",
    source: "https://kafka.apache.org/documentation/",
    prerequisitesAr: [
      "الدرس السابق: المعالجة الدفعية الضخمة (Batch at Scale): Apache Spark وتقسيم (Partitioning) وخلط (Shuffle).",
      "معالجة دفعية وAPIs وأحداث JSON.",
    ],
    prerequisitesEn: [
      "Previous lesson: Batch at scale: Apache Spark, partitioning, and shuffle.",
      "Batch processing, APIs, JSON events.",
    ],
    objectivesAr: [
      "شرح موضوع وقسم وإزاحة ومجموعة مستهلكين.",
      "إنتاج أحداث بمفتاح يحفظ ترتيب الكيان.",
      "استهلاك بالتزام إزاحة بعد المعالجة لا قبلها.",
      "التمييز بين مرة على الأقل وبالضبط مرة وآثار التكرار.",
      "عقد مخطط حدث وتطور آمن.",
    ],
    objectivesEn: [
      "Explain topic, partition, offset, consumer group.",
      "Produce keyed events preserving entity order.",
      "Consume committing offsets after processing, not before.",
      "Distinguish at-least-once from exactly-once and duplication effects.",
      "Contract event schema and evolve safely.",
    ],
    explanationAr: [
      "Kafka سجل أحداث موزع (Distributed Log): منتجون يكتبون أحداثًا في موضوعات (Topics)، كل موضوع مقسم أقسامًا (Partitions) متوازية، وكل حدث له إزاحة (Offset) متسلسلة داخل قسمه. المستهلكون يقرأون بوتيرتهم ويعيدون القراءة من أي إزاحة؛ السجل ذاكرة لا طابور ينسى.",
      "الترتيب مضمون داخل القسم فقط. مفتاح الحدث (order_id) يوجّه أحداث الطلب الواحد لقسم واحد فتحفظ ترتيبها: أُنشئ ثم دُفع ثم شُحن. بلا مفتاح قد يصل الشحن قبل الإنشاء في مستهلكك.",
      "مجموعة المستهلكين (Consumer Group) تقسم الأقسام بين أعضائها للتوازي، وكل مجموعة مستقلة تقرأ كل شيء لغرضها: فوترة وتحليل وتنبيه من نفس السجل. التزام الإزاحة بعد المعالجة الناجحة يعني إعادة عند الفشل: تسليم مرة على الأقل (At-Least-Once) مع تكرار محتمل يجب أن تتحمله المعالجة بآمن إعادة.",
      "بالضبط مرة (Exactly-Once) في Kafka معاملات منتج ومستهلك منضبطة داخل منظومة Kafka، لكن أثرًا خارجيًا كخصم بطاقة لا يضمنه Kafka وحده؛ مفتاح إزالة تكرار (Idempotency Key) في المستهلك هو الحماية العملية الشائعة.",
    ],
    explanationEn: [
      "Kafka is a distributed event log: producers write events to topics, each split into parallel partitions, each event with a sequential offset in its partition. Consumers read at their pace and can replay from any offset; the log is memory, not a forgetful queue.",
      "Ordering is guaranteed within a partition only. An event key (order_id) routes one order's events to one partition preserving order: created, paid, shipped. Keyless, shipped may reach your consumer before created.",
      "A consumer group splits partitions among members for parallelism; each independent group reads everything for its purpose: billing, analytics, alerting from the same log. Committing offsets after successful processing means replay on failure: at-least-once delivery with possible duplicates your processing must tolerate idempotently.",
      "Exactly-once in Kafka is disciplined producer/consumer transactions inside the Kafka ecosystem, but an external effect like charging a card is not guaranteed by Kafka alone; a consumer idempotency key is the common practical protection.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — حدث طلب واحد",
          en: "Start here: an easy example first—one order event",
        },
        paragraphs: {
          ar: [
            "أنتج حدث طلب بمفتاح order_id إلى موضوع orders واقرأه. حدث واحد يوضح السجل كله.",
            "لاحظ القسم والإزاحة في الرد: عنوان الحدث الدائم في السجل.",
          ],
          en: [
            "Produce an order event keyed by order_id to the orders topic and read it back. One event explains the whole log.",
            "Notice partition and offset in the response: the event's permanent log address.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "from kafka import KafkaProducer\nimport json\nproducer = KafkaProducer(bootstrap_servers='localhost:9092',\n    key_serializer=lambda k: str(k).encode(),\n    value_serializer=lambda v: json.dumps(v).encode())\nfuture = producer.send('orders', key=1042,\n    value={'order_id': 1042, 'status': 'paid', 'amount': '300.00'})\nmeta = future.get(timeout=10)\nprint(meta.topic, meta.partition, meta.offset)",
          explanation: {
            ar: "(3-5) منتج متصل بوسيط محلي ومسلسلات مفتاح وقيمة JSON. (6-7) إرسال بمفتاح 1042 فيذهب لقسم ثابت لهذا الطلب. (8-9) انتظار إقرار وكشف موضوع وقسم وإزاحة الحدث.",
            en: "(3-5) Producer to local broker with key and JSON value serializers. (6-7) Send keyed 1042, routing to a stable partition for this order. (8-9) Await ack revealing topic, partition, offset.",
          },
          expectedOutput: "orders 2 157",
        },
        table: {
          title: {
            ar: "قرار: مفتاح حدث وتسليم؟",
            en: "Decision: event key and delivery?",
          },
          headers: {
            ar: ["الحاجة", "الاختيار", "لماذا"],
            en: ["Need", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "ترتيب أحداث طلب واحد",
                "مفتاح order_id",
                "قسم واحد ترتيب محفوظ",
              ],
              cellsEn: [
                "One order's event order",
                "Key by order_id",
                "One partition, order preserved",
              ],
            },
            {
              cellsAr: [
                "تحليل بلا ترتيب كيان",
                "بلا مفتاح أو مفتاح موزع",
                "توازٍ أقصى",
              ],
              cellsEn: [
                "Analytics, no entity order",
                "Keyless or spread key",
                "Maximum parallelism",
              ],
            },
            {
              cellsAr: [
                "أثر مالي لا يتكرر",
                "مفتاح إزالة تكرار بالمستهلك",
                "تكرار التسليم بلا أثر مضاعف",
              ],
              cellsEn: [
                "Financial effect never doubles",
                "Consumer idempotency key",
                "Duplicate delivery, no double effect",
              ],
            },
            {
              cellsAr: [
                "لا فقد عند فشل مستهلك",
                "التزام بعد المعالجة",
                "إعادة بدل فقد",
              ],
              cellsEn: [
                "No loss on consumer failure",
                "Commit after processing",
                "Replay instead of loss",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "استهلاك بمجموعة والتزام بعد المعالجة",
          en: "Group consumption committing after processing",
        },
        paragraphs: {
          ar: [
            "مستهلك مجموعة analytics يعالج ثم يلتزم الإزاحة. فشل قبل الالتزام يعيد الحدث: تكرار آمن إن كانت معالجتك آمنة الإعادة بمفتاح حدث.",
            "مجموعة ثانية billing تقرأ نفس الأحداث مستقلة بإزاحاتها الخاصة.",
          ],
          en: [
            "An analytics-group consumer processes then commits offset. Failure before commit replays the event: safe duplication if your processing is idempotent by event key.",
            "A second billing group reads the same events independently with its own offsets.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "from kafka import KafkaConsumer\nconsumer = KafkaConsumer('orders', bootstrap_servers='localhost:9092',\n    group_id='analytics', enable_auto_commit=False,\n    value_deserializer=lambda v: json.loads(v.decode()))\nfor msg in consumer:\n    process_idempotently(msg.value)   # keyed by order_id + status\n    consumer.commit()                 # only after success",
          explanation: {
            ar: "(2-4) مستهلك مجموعة analytics بلا التزام تلقائي. (5-6) معالجة آمنة الإعادة بمفتاح حدث حتى لا يضاعف التكرار أثرًا. (7) التزام بعد النجاح فقط: فشل قبله يعيد، فلا فقد.",
            en: "(2-4) Analytics-group consumer, auto-commit off. (5-6) Idempotent processing by event key so duplicates don't double effects. (7) Commit only after success: failure before replays, so no loss.",
          },
          expectedOutput: "processed order 1042 paid; offset committed",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: التزام قبل المعالجة فقد صامت",
            en: "Warning: committing before processing is silent loss",
          },
          body: {
            ar: "التزام الإزاحة ثم الانهيار قبل المعالجة يعني حدثًا لن يعود أبدًا. عالج، ثم التزم، وتحمل التكرار بآمن إعادة.",
            en: "Committing offset then crashing before processing means an event never returns. Process, then commit, and tolerate duplicates idempotently.",
          },
        },
      },
      {
        title: {
          ar: "مخطط حدث بعقد وتطور آمن",
          en: "Contracted event schema and safe evolution",
        },
        paragraphs: {
          ar: [
            "حدث بلا مخطط قنبلة: منتج يغير اسم حقل فينكسر كل مستهلك صامتًا. سجل مخططات (Schema Registry) بأفرو أو JSON Schema يرفض الكاسر عند الإنتاج ويتيح إضافة حقل اختياري بأمان.",
            "ضمّن معرف حدث وطابعًا وإصدار مخطط في كل حدث منذ اليوم الأول؛ ستشكر نفسك عند أول تحقيق.",
          ],
          en: [
            "Schema-less events are a bomb: a producer renames a field and every consumer breaks silently. A schema registry with Avro or JSON Schema rejects breaking changes at production and allows safe optional-field addition.",
            "Include event id, timestamp, and schema version in every event from day one; you will thank yourself at the first investigation.",
          ],
        },
        code: {
          language: "json",
          snippet:
            '{"event_id": "evt_9f31", "type": "order.paid", "version": 2,\n "ts": "2026-12-27T10:15:00Z", "order_id": 1042,\n "amount": "300.00", "currency": "EGP"}',
          explanation: {
            ar: "(1) معرف حدث فريد لإزالة التكرار ونوع وإصدار مخطط. (2) طابع UTC ومفتاح كيان. (3) مبلغ نص عشري دقيق وعملة صريحة. عقد واضح يستهلكه الجميع بثقة.",
            en: "(1) Unique event id for dedup, type, schema version. (2) UTC timestamp and entity key. (3) Exact decimal-string amount and explicit currency. A clear contract everyone consumes confidently.",
          },
          expectedOutput: "event validated against schema v2: accepted",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: أحداث كيان بلا مفتاح",
          en: "Mistake: entity events without a key",
        },
        body: {
          ar: "شحن قبل إنشاء في المستهلك؛ مفتاح كيان لقسم واحد وترتيب محفوظ.",
          en: "Shipped before created at the consumer; entity key for one partition and preserved order.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: التزام تلقائي قبل المعالجة",
          en: "Mistake: auto-commit before processing",
        },
        body: {
          ar: "انهيار يفقد أحداثًا ملتزمة غير معالجة؛ التزام يدوي بعد النجاح.",
          en: "Crash loses committed unprocessed events; manual commit after success.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: معالجة لا تتحمل التكرار",
          en: "Mistake: processing that cannot tolerate duplicates",
        },
        body: {
          ar: "مرة على الأقل تعني تكرارًا حتميًا يومًا ما؛ مفتاح إزالة تكرار دائمًا.",
          en: "At-least-once means duplicates someday for certain; always an idempotency key.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: منتج ومستهلك",
          en: "Exercise: producer and consumer",
        },
        prompt: {
          ar: "شغّل Kafka محليًا بحاوية أو استخدم محاكاة، أنتج عشرة أحداث طلب بمفاتيح واستهلكها بمجموعة والتزام يدوي.",
          en: "Run local Kafka in a container or simulate; produce ten keyed order events and consume with a group and manual commit.",
        },
        requirements: {
          ar: ["مفتاح order_id لكل حدث.", "التزام بعد المعالجة فقط."],
          en: ["order_id key per event.", "Commit only after processing."],
        },
        hint: {
          ar: "docker compose بصورة Kafka الرسمية أسرع بداية محلية.",
          en: "Docker Compose with the official Kafka image is the fastest local start.",
        },
        solution: {
          language: "python",
          code: "for oid in range(1042, 1052):\n    producer.send('orders', key=oid, value={'order_id': oid, 'status': 'paid'})\nproducer.flush()",
          explanation: {
            ar: "عشرة أحداث موزعة بمفاتيحها على أقسام بترتيب كل طلب محفوظ.",
            en: "Ten events spread by key across partitions, each order's order preserved.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تكرار آمن",
          en: "Exercise: safe duplication",
        },
        prompt: {
          ar: "أعد تشغيل مستهلك من إزاحة سابقة وأثبت أن مجاميعك لا تتضاعف بمفتاح حدث.",
          en: "Replay a consumer from an earlier offset and prove your totals don't double, via event key.",
        },
        requirements: {
          ar: ["إعادة من إزاحة موثقة.", "مجموع قبل/بعد متساوٍ."],
          en: ["Documented offset replay.", "Equal before/after totals."],
        },
        hint: {
          ar: "خزن event_id معالجًا وتجاهل المكرر.",
          en: "Store processed event_id and skip duplicates.",
        },
        solution: {
          language: "python",
          code: "seen = set()\ndef process_idempotently(event):\n    if event['event_id'] in seen: return\n    seen.add(event['event_id'])\n    apply(event)",
          explanation: {
            ar: "إعادة القراءة تصبح أداة استرداد لا مصدر تضاعف.",
            en: "Replay becomes a recovery tool, not a doubling source.",
          },
        },
      },
    ],
    takeawaysAr: [
      "Kafka سجل أحداث يعاد قراءته لا طابور ينسى.",
      "الترتيب داخل القسم والمفتاح يحفظ ترتيب الكيان.",
      "التزم الإزاحة بعد المعالجة وتحمل التكرار.",
      "مرة على الأقل افتراضك؛ آمن إعادة حمايتك.",
      "مخطط حدث بعقد ومعرف وطابع منذ اليوم الأول.",
    ],
    takeawaysEn: [
      "Kafka is a replayable event log, not a forgetful queue.",
      "Order lives in-partition; the key preserves entity order.",
      "Commit after processing and tolerate duplicates.",
      "At-least-once is your assumption; idempotency your protection.",
      "Contracted event schema with id and timestamp from day one.",
    ],
    glossary: [
      {
        term: "Topic",
        termAr: "موضوع",
        definition: {
          ar: "قناة أحداث مسماة في Kafka.",
          en: "Named event channel in Kafka.",
        },
      },
      {
        term: "Partition",
        termAr: "قسم",
        definition: {
          ar: "جزء موضوع متوازٍ بترتيب داخلي.",
          en: "Parallel topic slice with internal order.",
        },
      },
      {
        term: "Offset",
        termAr: "إزاحة",
        definition: {
          ar: "موضع الحدث التسلسلي داخل قسمه.",
          en: "Event's sequential position in its partition.",
        },
      },
      {
        term: "Consumer group",
        termAr: "مجموعة مستهلكين",
        definition: {
          ar: "أعضاء يتقاسمون الأقسام لغرض واحد.",
          en: "Members sharing partitions for one purpose.",
        },
      },
      {
        term: "At-least-once",
        termAr: "مرة على الأقل",
        definition: {
          ar: "تسليم بلا فقد مع تكرار محتمل.",
          en: "Delivery without loss, duplicates possible.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — Data Engineering demo: Kafka producer\nproducer.send('orders', key=1042,\n              value={'event_id': 'evt_9f31', 'type': 'order.paid',\n                     'order_id': 1042, 'amount': '300.00', 'currency': 'EGP'})\nproducer.flush()",
    quiz: [
      {
        questionAr: "أحداث طلب وصلت شحنًا قبل دفع لمستهلكك. السبب الأرجح؟",
        questionEn:
          "Order events arrived shipped-before-paid at your consumer. Likeliest cause?",
        optionsAr: [
          "بلا مفتاح كيان فتوزعت على أقسام بلا ترتيب شامل",
          "Kafka فقد حدثًا",
          "الإزاحة خاطئة",
          "المستهلك سريع",
        ],
        optionsEn: [
          "No entity key, spread across partitions with no global order",
          "Kafka lost an event",
          "Wrong offset",
          "Consumer too fast",
        ],
        answer: 0,
        explanationAr: "الترتيب داخل القسم فقط؛ المفتاح يجمع الكيان في قسم.",
        explanationEn:
          "Order is in-partition only; the key gathers the entity into one.",
      },
      {
        questionAr: "مستهلك التزم الإزاحة ثم انهار قبل المعالجة. النتيجة؟",
        questionEn:
          "Consumer committed offset then crashed before processing. Result?",
        optionsAr: ["تكرار آمن", "حدث مفقود لن يعاد", "لا أثر", "ترتيب أفضل"],
        optionsEn: [
          "Safe duplicate",
          "Lost event, never replayed",
          "No effect",
          "Better ordering",
        ],
        answer: 1,
        explanationAr: "الالتزام وعد بالمعالجة؛ قبلها كذب مكلف.",
        explanationEn: "Commit promises processing; before it, a costly lie.",
      },
      {
        questionAr: "خصم بطاقة عند حدث دفع مكرر التسليم. الحماية؟",
        questionEn:
          "Card charged on a duplicate-delivered payment event. Protection?",
        optionsAr: [
          "أقسام أكثر",
          "مستهلك أسرع",
          "مفتاح إزالة تكرار في المستهلك",
          "حذف الموضوع",
        ],
        optionsEn: [
          "More partitions",
          "Faster consumer",
          "Idempotency key in the consumer",
          "Deleting the topic",
        ],
        answer: 2,
        explanationAr: "أثر خارجي يحميه مفتاح تكرار لا وعد تسليم وحده.",
        explanationEn:
          "External effects are protected by idempotency keys, not delivery promises alone.",
      },
      {
        questionAr: "مجموعتا فوترة وتحليل تقرآن نفس الموضوع. كيف؟",
        questionEn: "Billing and analytics groups read the same topic. How?",
        optionsAr: [
          "يتقاسمان الأحداث نصفين",
          "واحدة تنتظر الأخرى",
          "موضوعان منسوخان يدويًا",
          "كل مجموعة إزاحات مستقلة تقرأ الكل لغرضها",
        ],
        optionsEn: [
          "They split events in halves",
          "One waits for the other",
          "Two manually copied topics",
          "Each group has independent offsets reading all for its purpose",
        ],
        answer: 3,
        explanationAr: "السجل يخدم مستهلكين مستقلين بلا تنافس بين المجموعات.",
        explanationEn:
          "The log serves independent consumers without inter-group competition.",
      },
    ],
  },
  {
    slug: "stream-processing-windows-watermarks",
    titleAr:
      "معالجة التدفق (Stream Processing): نوافذ زمنية (Windows) وعلامات مائية وبيانات متأخرة",
    titleEn: "Stream processing: time windows, watermarks, and late data",
    summaryAr:
      "تحسب مبيعات متجر سند كل خمس دقائق تدفقيًا بنوافذ زمن حدث (Event Time) وعلامات مائية تحسم اكتمال النافذة، وتعالج متأخرًا بسياسة معلنة، بأدوات Spark Structured Streaming وFlink مفاهيميًا.",
    summaryEn:
      "You compute Sanad Store sales every five minutes in streaming with event-time windows and watermarks deciding window completeness, handling late data by declared policy, with Spark Structured Streaming and Flink concepts.",
    duration: "95 دقيقة",
    source:
      "https://spark.apache.org/docs/latest/structured-streaming-programming-guide.html",
    prerequisitesAr: [
      "الدرس السابق: التدفق (Streaming) وKafka: موضوعات (Topics) وأقسام (Partitions) وإزاحات (Offsets) وتسليم موثوق.",
      "Kafka وأحداث بمفاتيح وطوابع.",
    ],
    prerequisitesEn: [
      "Previous lesson: Streaming and Kafka: topics, partitions, offsets, and reliable delivery.",
      "Kafka and keyed, timestamped events.",
    ],
    objectivesAr: [
      "التمييز بين زمن الحدث وزمن المعالجة.",
      "بناء نوافذ ثابتة ومنزلقة وجلسات.",
      "ضبط علامة مائية (Watermark) وسياسة متأخر.",
      "تجميع تدفقي بمخرجات تحديث أو إلحاق.",
      "ربط تدفق بجدول ثابت (Stream-Table Join).",
    ],
    objectivesEn: [
      "Distinguish event time from processing time.",
      "Build tumbling, sliding, and session windows.",
      "Set a watermark and late-data policy.",
      "Streaming aggregation with update or append output.",
      "Join a stream to a static table.",
    ],
    explanationAr: [
      "زمن الحدث (Event Time) متى وقع البيع فعلًا، وزمن المعالجة (Processing Time) متى وصل خطك. حدث هاتف بلا شبكة يصل بعد ساعة بزمن حدث قديم؛ حسابه في نافذة وصوله يشوه مبيعات الساعة. التحليل الصحيح بزمن الحدث.",
      "النوافذ (Windows) تقسم الزمن: ثابتة (Tumbling) خمس دقائق لا تتداخل، منزلقة (Sliding) كل دقيقة لآخر خمس، جلسات (Session) بفجوة خمول. اختيار النافذة سؤال عمل: تقرير دوري أم مؤشر متحرك أم جلسة مستخدم؟",
      "العلامة المائية (Watermark) إعلان تقدم زمن الحدث: «اكتملت أحداث حتى 10:05 غالبًا» فتُغلق نافذة 10:00 وتُصدر نتيجتها. متأخر بعد العلامة إما يُسقط أو يحدّث النتيجة بسياسة معلنة بحسب قيمة الدقة مقابل الحداثة.",
      "حالة التجميع التدفقي (State) ذاكرة النوافذ المفتوحة؛ بلا علامة مائية تنمو بلا حد حتى تنهار. العلامة تنظف الحالة القديمة كما تحسم النتائج، فهي إدارة ذاكرة بقدر ما هي منطق زمن.",
    ],
    explanationEn: [
      "Event time is when the sale actually happened; processing time is when it reached your pipeline. An offline phone event arrives an hour later with old event time; counting it in its arrival window distorts that hour's sales. Correct analytics use event time.",
      "Windows slice time: tumbling five minutes non-overlapping, sliding every minute over last five, session by inactivity gap. Window choice is a business question: periodic report, moving indicator, or user session?",
      "A watermark declares event-time progress: 'events through 10:05 are mostly complete,' so the 10:00 window closes and emits. Later arrivals either drop or update the result by declared policy, trading accuracy against freshness.",
      "Streaming aggregation state is memory of open windows; without a watermark it grows unbounded until collapse. The watermark cleans old state as it finalizes results—memory management as much as time logic.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — مبيعات كل خمس دقائق",
          en: "Start here: an easy example first—sales every five minutes",
        },
        paragraphs: {
          ar: [
            "تجميع تدفقي بنافذة ثابتة على زمن الحدث. شكله SQL مألوف ومعناه زمني دقيق.",
            "لاحظ window عمود ناتج ببداية ونهاية؛ النتيجة لكل نافذة لا لكل حدث.",
          ],
          en: [
            "Streaming aggregation in a tumbling window on event time. Familiar SQL shape, precise time meaning.",
            "Notice the window output column with start and end; one result per window, not per event.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "from pyspark.sql import functions as F\nevents = spark.readStream.format('kafka') \\\n    .option('subscribe', 'orders').load()\nparsed = parse_orders(events)  # order_id, amount, event_time\nfive_min = parsed.groupBy(F.window('event_time', '5 minutes')) \\\n                 .agg(F.sum('amount').alias('revenue'))",
          explanation: {
            ar: "(2-3) قراءة تدفق Kafka موضوع orders. (4) تحليل JSON لأعمدة بمبلغ وزمن حدث. (5-6) تجميع بنافذة خمس دقائق ثابتة على زمن الحدث ومجموع إيراد لكل نافذة.",
            en: "(2-3) Read Kafka stream, orders topic. (4) Parse JSON to amount and event-time columns. (5-6) Aggregate in tumbling five-minute event-time windows, revenue per window.",
          },
          expectedOutput:
            "window 10:00-10:05 revenue 1520.00; window 10:05-10:10 revenue 980.50",
        },
        table: {
          title: {
            ar: "قرار: نافذة وعلامة لأي سؤال؟",
            en: "Decision: window and watermark for which question?",
          },
          headers: {
            ar: ["الحاجة", "الاختيار", "لماذا"],
            en: ["Need", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "تقرير كل خمس دقائق",
                "ثابتة 5 دقائق",
                "فترات منفصلة نظيفة",
              ],
              cellsEn: [
                "Report every five minutes",
                "Tumbling 5 minutes",
                "Clean disjoint periods",
              ],
            },
            {
              cellsAr: [
                "مؤشر آخر ساعة متحرك",
                "منزلقة",
                "تحديث متكرر بذاكرة ساعة",
              ],
              cellsEn: [
                "Rolling last-hour indicator",
                "Sliding",
                "Frequent update, hour of state",
              ],
            },
            {
              cellsAr: [
                "جلسة تصفح مستخدم",
                "جلسات بفجوة خمول",
                "حدود بسلوك لا ساعة",
              ],
              cellsEn: [
                "User browsing session",
                "Session by inactivity gap",
                "Boundaries by behavior, not clock",
              ],
            },
            {
              cellsAr: [
                "متأخر نادر لكن مهم ماليًا",
                "علامة واسعة وتحديث نتيجة",
                "دقة على حداثة",
              ],
              cellsEn: [
                "Late rare but financially important",
                "Wide watermark, update results",
                "Accuracy over freshness",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "علامة مائية ومتأخر بسياسة",
          en: "Watermark and late-data policy",
        },
        paragraphs: {
          ar: [
            "علامة تأخر عشر دقائق: نافذة تُغلق بعد عشر دقائق من نهايتها، ومتأخر أبعد يُسقط ويُعدّ. سياسة معلنة يقبلها العمل بوعي مقايضة الدقة والحداثة.",
            "عدّ المسقط المتأخر مقياس صحة: ارتفاعه يعني مصدرًا يتأخر أكثر أو علامة ضيقة.",
          ],
          en: [
            "Ten-minute watermark: a window closes ten minutes after its end; later arrivals drop and are counted. A declared policy the business accepts, consciously trading accuracy and freshness.",
            "Counting dropped-late is a health metric: rising means a source lagging more or too-tight watermark.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "from pyspark.sql import functions as F  # parsed stream from the previous section\nresult = parsed.withWatermark('event_time', '10 minutes') \\\n    .groupBy(F.window('event_time', '5 minutes')) \\\n    .agg(F.sum('amount').alias('revenue'))\nquery = result.writeStream.outputMode('append') \\\n    .format('parquet').option('path', 'marts/five_min_sales/') \\\n    .option('checkpointLocation', 'checkpoints/five_min/').start()",
          explanation: {
            ar: "(1) علامة مائية عشر دقائق على زمن الحدث. (2-3) نافذة وتجميع كما قبل. (4-6) إخراج إلحاقي: نافذة تصدر مرة عند إغلاقها، ونقطة حفظ (Checkpoint) لاستئناف بعد انهيار بلا فقد أو تكرار.",
            en: "(1) Ten-minute watermark on event time. (2-3) Window and aggregate as before. (4-6) Append output: window emits once when closed; checkpoint to resume after crash without loss or duplication.",
          },
          expectedOutput:
            "window 10:00-10:05 emitted at watermark pass; late event 10:02 dropped+counted",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "قاعدة: سياسة متأخر معلنة لا صدفة",
            en: "Rule: declared late policy, not accident",
          },
          body: {
            ar: "كل خط تدفق يقرر مصير المتأخر سواء أعلن أم لا؛ الإعلان والعدّ يجعلان المقايضة قرار عمل واعيًا.",
            en: "Every streaming pipeline decides late data's fate whether declared or not; declaring and counting make the trade-off a conscious business decision.",
          },
        },
      },
      {
        title: {
          ar: "ربط تدفق ببعد ثابت وتنبيه",
          en: "Stream-to-dimension join and alerting",
        },
        paragraphs: {
          ar: [
            "إثراء حدث بفئة منتجه من جدول ثابت، وتنبيه عند تجاوز إيراد نافذة حدًا أو سقوطه. التدفق للقرار السريع لا لتقرير الغد.",
            "تنبيه بلا حد معاير على تاريخ يزعج حتى يُتجاهل؛ عاير على أساس موسمي ووثق.",
          ],
          en: [
            "Enrich events with product category from a static table; alert when window revenue crosses or drops below a threshold. Streaming serves fast decisions, not tomorrow's report.",
            "An alert threshold uncalibrated on history annoys until ignored; calibrate on seasonal baseline and document.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "from pyspark.sql import functions as F  # parsed stream from the previous section\nenriched = parsed.join(products, on='product_id', how='left')\nby_cat = enriched.withWatermark('event_time', '10 minutes') \\\n    .groupBy(F.window('event_time', '5 minutes'), 'category') \\\n    .agg(F.sum('amount').alias('revenue'))",
          explanation: {
            ar: "(1) ربط تدفق ببعد منتج ثابت لإثراء فئة. (2-4) علامة ونافذة وتجميع بحسب فئة: إيراد خمس دقائق لكل فئة أساس تنبيه ولوحة حية.",
            en: "(1) Join stream to static product dimension for category. (2-4) Watermark, window, aggregate by category: five-minute revenue per category grounding alerts and live dashboards.",
          },
          expectedOutput: "10:00-10:05 books 900.00, phones 620.00",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: تجميع بزمن المعالجة",
          en: "Mistake: aggregating by processing time",
        },
        body: {
          ar: "متأخر الشبكة يشوه ساعة وصوله؛ زمن الحدث أساس التحليل.",
          en: "Network-late events distort arrival hour; event time grounds analytics.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: بلا علامة مائية",
          en: "Mistake: no watermark",
        },
        body: {
          ar: "حالة تنمو بلا حد ونتائج لا تحسم؛ علامة تغلق وتنظف.",
          en: "State grows unbounded, results never finalize; watermark closes and cleans.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: بلا نقطة حفظ",
          en: "Mistake: no checkpoint",
        },
        body: {
          ar: "انهيار يعيد من الصفر أو يفقد؛ نقطة حفظ استئناف آمن.",
          en: "Crash restarts from zero or loses data; checkpoint enables safe resume.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: نوافذ خمس دقائق",
          en: "Exercise: five-minute windows",
        },
        prompt: {
          ar: "ابنِ تجميعًا تدفقيًا أو محاكاة دفعية بنوافذ زمن حدث وعلامة عشر دقائق وعدّ متأخر مسقط.",
          en: "Build streaming aggregation or batch simulation with event-time windows, ten-minute watermark, dropped-late count.",
        },
        requirements: {
          ar: ["زمن حدث لا وصول.", "متأخر معدود بسياسة معلنة."],
          en: [
            "Event time, not arrival.",
            "Late counted under declared policy.",
          ],
        },
        hint: {
          ar: "حاكِ بأحداث مرتبة وصولًا مختلفة عن زمن حدثها.",
          en: "Simulate events whose arrival order differs from event time.",
        },
        solution: {
          language: "python",
          code: "result = parsed.withWatermark('event_time', '10 minutes').groupBy(F.window('event_time', '5 minutes')).agg(F.sum('amount').alias('revenue'))",
          explanation: {
            ar: "نافذة تحسم بعلامتها ومتأخر أبعد منها لا يغيرها.",
            en: "Window finalizes by watermark; later arrivals don't change it.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: معايرة تنبيه",
          en: "Exercise: alert calibration",
        },
        prompt: {
          ar: "من تاريخ إيراد نوافذ، اقترح حد تنبيه سقوط وبرره بموسمية ويوم أسبوع.",
          en: "From historical window revenue, propose a drop-alert threshold justified by seasonality and weekday.",
        },
        requirements: {
          ar: ["أساس تاريخي موثق.", "حد لكل سياق لا رقم واحد أعمى."],
          en: [
            "Documented historical baseline.",
            "Contextual threshold, not one blind number.",
          ],
        },
        hint: {
          ar: "قارن بنفس ساعة الأسبوع الماضي.",
          en: "Compare with same hour last week.",
        },
        solution: {
          language: "text",
          code: "Alert if 5-min revenue < 50% of same weekday/hour median (4-week), for 3 consecutive windows.",
          explanation: {
            ar: "حد نسبي مستمر يقلل إنذارات كاذبة مقارنة برقم مطلق.",
            en: "A sustained relative threshold cuts false alarms versus an absolute number.",
          },
        },
      },
    ],
    takeawaysAr: [
      "زمن الحدث أساس تحليل تدفقي صحيح.",
      "نافذة بسؤال عمل: ثابتة أو منزلقة أو جلسة.",
      "علامة مائية تحسم نتيجة وتنظف حالة.",
      "متأخر بسياسة معلنة ومعدود دائمًا.",
      "نقطة حفظ استئناف بلا فقد أو تكرار.",
    ],
    takeawaysEn: [
      "Event time grounds correct streaming analytics.",
      "Window by business question: tumbling, sliding, session.",
      "Watermark finalizes results and cleans state.",
      "Late data under declared, counted policy always.",
      "Checkpoint resumes without loss or duplication.",
    ],
    glossary: [
      {
        term: "Event time",
        termAr: "زمن الحدث",
        definition: {
          ar: "متى وقع الحدث فعلًا عند مصدره.",
          en: "When the event actually occurred at source.",
        },
      },
      {
        term: "Window",
        termAr: "نافذة زمنية",
        definition: {
          ar: "شريحة زمن تجمع أحداثها معًا.",
          en: "Time slice aggregating its events together.",
        },
      },
      {
        term: "Watermark",
        termAr: "علامة مائية",
        definition: {
          ar: "إعلان اكتمال زمن حدث حتى نقطة.",
          en: "Declaration of event-time completeness to a point.",
        },
      },
      {
        term: "Late data",
        termAr: "بيانات متأخرة",
        definition: {
          ar: "حدث يصل بعد إغلاق نافذته.",
          en: "Event arriving after its window closed.",
        },
      },
      {
        term: "Checkpoint",
        termAr: "نقطة حفظ",
        definition: {
          ar: "حالة محفوظة لاستئناف التدفق بعد انهيار.",
          en: "Saved state to resume streaming after crash.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — Data Engineering demo: stream windows\nresult = (parsed.withWatermark('event_time', '10 minutes')\n          .groupBy(F.window('event_time', '5 minutes'))\n          .agg(F.sum('amount').alias('revenue')))",
    quiz: [
      {
        questionAr: "حدث بيع 10:02 وصل 11:00 لانقطاع شبكة. نافذته الصحيحة؟",
        questionEn:
          "A 10:02 sale event arrived 11:00 after network outage. Correct window?",
        optionsAr: [
          "نافذة 10:00 بزمن الحدث إن سمحت العلامة",
          "نافذة 11:00 بزمن الوصول",
          "يحذف دائمًا",
          "نافذة الغد",
        ],
        optionsEn: [
          "10:00 window by event time if watermark allows",
          "11:00 window by arrival",
          "Always delete",
          "Tomorrow's window",
        ],
        answer: 0,
        explanationAr: "زمن الحدث حقيقة العمل والوصول ظرف نقل.",
        explanationEn:
          "Event time is business truth; arrival is transport circumstance.",
      },
      {
        questionAr: "حالة تجميع تدفقي تنمو حتى الانهيار. الغائب؟",
        questionEn:
          "Streaming aggregation state grows to collapse. What's missing?",
        optionsAr: [
          "أقسام أكثر",
          "علامة مائية تغلق النوافذ وتنظف الحالة",
          "مستهلك أسرع",
          "مخطط أكبر",
        ],
        optionsEn: [
          "More partitions",
          "Watermark closing windows and cleaning state",
          "Faster consumer",
          "Bigger schema",
        ],
        answer: 1,
        explanationAr: "بلا حسم زمني لا تنظيف حالة.",
        explanationEn: "Without time finalization, no state cleanup.",
      },
      {
        questionAr: "جلسة مستخدم تنتهي بخمول 30 دقيقة. النافذة؟",
        questionEn: "A user session ends after 30 minutes idle. Window type?",
        optionsAr: [
          "ثابتة خمس دقائق",
          "منزلقة ساعة",
          "جلسات بفجوة خمول",
          "بلا نافذة",
        ],
        optionsEn: [
          "Tumbling five minutes",
          "Sliding hour",
          "Session with inactivity gap",
          "No window",
        ],
        answer: 2,
        explanationAr: "حدود سلوكية لا حدود ساعة.",
        explanationEn: "Behavioral boundaries, not clock boundaries.",
      },
      {
        questionAr: "متأخر مالي مهم نادر. سياسة علامة أنسب؟",
        questionEn:
          "Rare but financially important late data. Best watermark policy?",
        optionsAr: [
          "علامة صفر وإسقاط صامت",
          "بلا علامة أبدًا",
          "حذف المصدر",
          "علامة واسعة وتحديث نتيجة معلن",
        ],
        optionsEn: [
          "Zero watermark, silent drop",
          "No watermark ever",
          "Delete the source",
          "Wide watermark with declared result updates",
        ],
        answer: 3,
        explanationAr: "الدقة المالية تشتري انتظارًا أوسع بوعي.",
        explanationEn: "Financial accuracy consciously buys wider waiting.",
      },
    ],
  },
];
