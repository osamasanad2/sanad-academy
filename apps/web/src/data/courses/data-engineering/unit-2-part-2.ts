import type { CourseLesson } from "@/data/course-types";

export const dataEngineeringUnit2Part2Lessons: CourseLesson[] = [
  {
    slug: "lakehouse-delta-iceberg",
    titleAr:
      "البحيرة الحديثة (Lakehouse): Delta Lake وApache Iceberg وACID على ملفات وسفر زمني",
    titleEn:
      "Lakehouse: Delta Lake, Apache Iceberg, ACID on files, and time travel",
    summaryAr:
      "تجمع مزايا بحيرة رخيصة ومستودع موثوق: صيغ جداول Delta وIceberg فوق Parquet بمعاملات ACID وسفر زمني وتطور مخطط ودمج وحذف خصوصية، على بيانات متجر سند في تخزين كائنات.",
    summaryEn:
      "You combine cheap lake and reliable warehouse: Delta and Iceberg table formats over Parquet with ACID transactions, time travel, schema evolution, merge, and privacy deletes, on Sanad Store data in object storage.",
    duration: "95 دقيقة",
    source: "https://iceberg.apache.org/docs/latest/",
    prerequisitesAr: [
      "الدرس السابق: معالجة التدفق (Stream Processing): نوافذ زمنية (Windows) وعلامات مائية وبيانات متأخرة.",
      "Parquet وتقسيم ودمج SQL.",
    ],
    prerequisitesEn: [
      "Previous lesson: Stream processing: time windows, watermarks, and late data.",
      "Parquet, partitioning, SQL merge.",
    ],
    objectivesAr: [
      "شرح طبقة صيغة جدول فوق ملفات Parquet.",
      "استخدام سفر زمني (Time Travel) لتدقيق واسترداد.",
      "دمج وحذف على بحيرة بمعاملة ذرية.",
      "تطور مخطط آمن وضغط ملفات صغيرة (Compaction).",
      "التمييز بين Delta وIceberg واختيار بمعايير.",
    ],
    objectivesEn: [
      "Explain the table-format layer over Parquet files.",
      "Use time travel for audit and recovery.",
      "Merge and delete on a lake atomically.",
      "Safe schema evolution and small-file compaction.",
      "Distinguish Delta and Iceberg, choose by criteria.",
    ],
    explanationAr: [
      "بحيرة بيانات خام ملفات رخيصة مرنة لكنها بلا معاملات: كتابة نصف منجزة تقرأ كبيانات، وحذف خصوصية مطاردة ملفات. صيغة الجدول (Table Format) طبقة بيانات وصفية فوق Parquet تسجل أي ملفات تنتمي لأي إصدار جدول، فتمنح ACID وسفرًا زمنيًا فوق تخزين كائنات رخيص؛ هذه البحيرة الحديثة Lakehouse.",
      "كل كتابة إصدار جديد (Snapshot) ذري: قارئ يرى قبل أو بعد كاملًا لا نصفًا. السفر الزمني استعلام إصدار أمس لتدقيق رقم أو استرداد حذف خاطئ، بكلفة تخزين إصدارات تديرها سياسة احتفاظ.",
      "دمج (MERGE) وحذف (DELETE) على بحيرة يصبحان عمليتي جدول عاديتين: تحديث طلبات وحذف عميل خصوصية بمعاملة، بدل إعادة كتابة ملفات يدويًا. هذا ما جعل البحيرة صالحة لبيانات منظمة حساسة لا أرشيفًا فقط.",
      "ملفات صغيرة كثيرة من كتابات تدفقية تبطئ القراءة؛ الضغط (Compaction) يدمجها ملفات كبيرة دوريًا. وDelta وIceberg متقاربان قدرة؛ الاختيار بمنظومة أدواتك وحيادية المورد ومتطلبات محركاتك، لا بشعار.",
    ],
    explanationEn: [
      "A raw data lake is cheap flexible files without transactions: half-finished writes read as data, privacy deletes chase files. A table format is a metadata layer over Parquet recording which files belong to which table version, granting ACID and time travel over cheap object storage; that is the lakehouse.",
      "Each write is a new atomic snapshot: readers see complete before or after, never half. Time travel queries yesterday's version to audit a number or recover a bad delete, at storage cost managed by retention policy.",
      "MERGE and DELETE on a lake become ordinary table operations: updating orders and privacy-deleting a customer transactionally, instead of manually rewriting files. This made the lake fit for sensitive structured data, not just archive.",
      "Many small files from streaming writes slow reads; compaction merges them periodically into large files. Delta and Iceberg are close in capability; choose by your tool ecosystem, vendor neutrality, and engine requirements, not slogans.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — جدول بحيرة وسفر زمني",
          en: "Start here: an easy example first—lake table and time travel",
        },
        paragraphs: {
          ar: [
            "أنشئ جدول Delta أو Iceberg من مبيعات وحدّثه ثم اسأل عن إصداره السابق. فكرة الإصدارات كلها في مثال.",
            "لاحظ: الملفات Parquet تحت، والبيانات الوصفية فوق تحدد الإصدار.",
          ],
          en: [
            "Create a Delta or Iceberg table from sales, update it, then query its previous version. The whole versioning idea in one example.",
            "Notice: Parquet files below, metadata above defining the version.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "CREATE TABLE lake.sales USING delta LOCATION 's3://sanad-lake/sales'\nAS SELECT * FROM staging_sales;\nUPDATE lake.sales SET status = 'refunded' WHERE order_id = 1042;\nSELECT * FROM lake.sales VERSION AS OF 0 WHERE order_id = 1042;",
          explanation: {
            ar: "(1-2) إنشاء جدول Delta في تخزين كائنات من مرحلي. (3) تحديث صف بمعاملة ذرية تصنع إصدارًا جديدًا. (4) سفر زمني لإصدار صفر يرى الحالة قبل التحديث للتدقيق.",
            en: "(1-2) Create Delta table in object storage from staging. (3) Update a row atomically creating a new version. (4) Time-travel to version 0 seeing pre-update state for audit.",
          },
          expectedOutput: "order 1042 at version 0: status=paid (now refunded)",
        },
        table: {
          title: {
            ar: "قرار: بحيرة حديثة أم مستودع أم ملفات خام؟",
            en: "Decision: lakehouse, warehouse, or raw files?",
          },
          headers: {
            ar: ["الحاجة", "الاختيار", "لماذا"],
            en: ["Need", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "حجم ضخم وأدوات متنوعة وكلفة تخزين حاسمة",
                "Lakehouse Delta/Iceberg",
                "ACID على تخزين رخيص مفتوح",
              ],
              cellsEn: [
                "Huge volume, varied tools, storage cost critical",
                "Delta/Iceberg lakehouse",
                "ACID on cheap open storage",
              ],
            },
            {
              cellsAr: [
                "SQL تحليلي فقط وفريق صغير",
                "مستودع مُدار",
                "تشغيل أقل",
              ],
              cellsEn: [
                "SQL analytics only, small team",
                "Managed warehouse",
                "Less operations",
              ],
            },
            {
              cellsAr: [
                "أرشيف خام نادر القراءة",
                "ملفات Parquet خام",
                "لا حاجة معاملات",
              ],
              cellsEn: [
                "Rarely-read raw archive",
                "Raw Parquet files",
                "No transaction need",
              ],
            },
            {
              cellsAr: [
                "حذف خصوصية وتدقيق إصدارات",
                "Lakehouse أو مستودع",
                "حذف وسفر زمني منضبط",
              ],
              cellsEn: [
                "Privacy deletes and version audit",
                "Lakehouse or warehouse",
                "Disciplined delete and time travel",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "دمج تزايدي وحذف خصوصية",
          en: "Incremental merge and privacy delete",
        },
        paragraphs: {
          ar: [
            "دفعة يوم تدمج بمفتاح، وطلب حذف عميل ينفذ DELETE بمعاملة ويُوثق، مع انتهاء إصدارات قديمة بسياسة احتفاظ حتى لا يبقى المحذوف في سفر زمني للأبد.",
            "الخصوصية على بحيرة تصميم احتفاظ وانتهاء، لا أمر حذف وحده.",
          ],
          en: [
            "A daily batch merges by key; a customer deletion request executes transactional DELETE, documented, with old versions expiring by retention so deleted data doesn't live forever in time travel.",
            "Privacy on a lake is retention and expiry design, not a delete command alone.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "MERGE INTO lake.sales t USING staging_today s\nON t.order_id = s.order_id\nWHEN MATCHED THEN UPDATE SET *\nWHEN NOT MATCHED THEN INSERT *;\nDELETE FROM lake.sales WHERE customer_id = 77; -- privacy request, logged",
          explanation: {
            ar: "(1-4) دمج دفعة اليوم بمفتاح تحديثًا وإدخالًا ذريًا. (5) حذف عميل بطلب خصوصية موثق؛ يتبعه انتهاء إصدارات قديمة مجدول لإتمام المحو.",
            en: "(1-4) Merge today's batch by key, atomic update/insert. (5) Delete a customer by logged privacy request; scheduled old-version expiry completes erasure.",
          },
          expectedOutput:
            "merge: 86 inserted, 12 updated; delete: customer 77 removed",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: سفر زمني بلا انتهاء ضد الخصوصية",
            en: "Warning: time travel without expiry fights privacy",
          },
          body: {
            ar: "محذوف يبقى في إصدارات قديمة حتى تنتهي؛ سياسة احتفاظ وانتهاء موثقة جزء من تنفيذ حق الحذف لا تفصيل لاحق.",
            en: "Deleted data remains in old versions until they expire; documented retention and expiry are part of honoring deletion rights, not a later detail.",
          },
        },
      },
      {
        title: {
          ar: "ضغط ملفات وتطور مخطط",
          en: "Compaction and schema evolution",
        },
        paragraphs: {
          ar: [
            "كتابات تدفق كل دقيقة تصنع آلاف ملفات صغيرة؛ ضغط دوري يدمجها ويرتبها بمفتاح استعلام شائع فيسرّع القراءة مرات. وإضافة عمود اختياري تطور آمن يقرأ القديم فارغًا.",
            "جدول صيانة البحيرة (ضغط وانتهاء وإحصاءات) جزء تشغيل لا رفاهية.",
          ],
          en: [
            "Per-minute streaming writes create thousands of small files; periodic compaction merges and orders them by a common query key, speeding reads manyfold. Adding an optional column is safe evolution; old data reads null.",
            "Lake maintenance scheduling (compaction, expiry, statistics) is operations, not luxury.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "OPTIMIZE lake.sales ZORDER BY (sale_date, product_id);\nALTER TABLE lake.sales ADD COLUMN discount DECIMAL(12,2);\nVACUUM lake.sales RETAIN 168 HOURS;",
          explanation: {
            ar: "(1) ضغط ملفات وترتيب بمفتاحي استعلام شائعين. (2) إضافة عمود خصم اختياري تطورًا آمنًا. (3) تنظيف ملفات إصدارات أقدم من أسبوع بسياسة احتفاظ معلنة.",
            en: "(1) Compact files ordered by two common query keys. (2) Add optional discount column as safe evolution. (3) Vacuum version files older than a week under declared retention.",
          },
          expectedOutput:
            "optimize: 4200 small files -> 38 files; vacuum: expired files removed",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: ملفات خام كجدول إنتاج",
          en: "Mistake: raw files as production table",
        },
        body: {
          ar: "كتابة نصف منجزة تقرأ بيانات وحذف مستحيل؛ صيغة جدول بمعاملات.",
          en: "Half-finished writes read as data, deletes impossible; transactional table format.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: إهمال ضغط الملفات الصغيرة",
          en: "Mistake: neglecting small-file compaction",
        },
        body: {
          ar: "آلاف ملفات تخنق كل قراءة؛ ضغط مجدول وترتيب بمفتاح استعلام.",
          en: "Thousands of files choke every read; scheduled compaction ordered by query key.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: احتفاظ إصدارات بلا حد",
          en: "Mistake: unbounded version retention",
        },
        body: {
          ar: "كلفة وخصوصية تتضخمان؛ انتهاء معلن يوازن تدقيقًا ومحوًا.",
          en: "Cost and privacy bloat; declared expiry balances audit and erasure.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: سفر زمني وتدقيق",
          en: "Exercise: time travel audit",
        },
        prompt: {
          ar: "حدّث جدول بحيرة تجريبيًا واستعلم إصدارًا سابقًا ووثق فرق رقم تقرير بين إصدارين.",
          en: "Update a trial lake table, query a prior version, document a report number difference between versions.",
        },
        requirements: {
          ar: ["إصداران موثقا الرقم والزمن.", "سبب الفرق مكتوب."],
          en: [
            "Two versions documented by number and time.",
            "Difference cause written.",
          ],
        },
        hint: {
          ar: "DESCRIBE HISTORY يعرض الإصدارات.",
          en: "DESCRIBE HISTORY lists versions.",
        },
        solution: {
          language: "sql",
          code: "DESCRIBE HISTORY lake.sales;\nSELECT SUM(amount) FROM lake.sales VERSION AS OF 0;\nSELECT SUM(amount) FROM lake.sales;",
          explanation: {
            ar: "رقم اليوم ورقم أمس وسبب الفرق: تدقيق في ثلاثة أسطر.",
            en: "Today's number, yesterday's, and the cause: audit in three lines.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: صيانة بحيرة",
          en: "Exercise: lake maintenance",
        },
        prompt: {
          ar: "صمم جدول صيانة: ضغط وانتهاء إصدارات وإحصاءات بتكرار وسبب لكل مهمة.",
          en: "Design a maintenance schedule: compaction, version expiry, statistics, with cadence and reason per task.",
        },
        requirements: {
          ar: ["تكرار مبرر بحجم كتابة.", "احتفاظ يوازن تدقيقًا وخصوصية."],
          en: [
            "Cadence justified by write volume.",
            "Retention balancing audit and privacy.",
          ],
        },
        hint: {
          ar: "ابدأ من معدل ملفات صغيرة يوميًا.",
          en: "Start from daily small-file rate.",
        },
        solution: {
          language: "text",
          code: "Daily: OPTIMIZE compaction. Weekly: VACUUM retain 168h. After major loads: refresh statistics.",
          explanation: {
            ar: "صيانة مجدولة تمنع تدهورًا صامتًا في سرعة وكلفة.",
            en: "Scheduled maintenance prevents silent speed and cost decay.",
          },
        },
      },
    ],
    takeawaysAr: [
      "صيغة جدول تمنح ACID فوق Parquet رخيص.",
      "إصدارات ذرية وسفر زمني للتدقيق والاسترداد.",
      "دمج وحذف خصوصية عمليتا جدول عاديتان.",
      "ضغط وانتهاء صيانة مجدولة لا رفاهية.",
      "Delta وIceberg اختيار منظومة لا شعار.",
    ],
    takeawaysEn: [
      "Table formats grant ACID over cheap Parquet.",
      "Atomic versions and time travel for audit and recovery.",
      "Merge and privacy delete become ordinary table operations.",
      "Compaction and expiry are scheduled maintenance, not luxury.",
      "Delta versus Iceberg is ecosystem choice, not slogan.",
    ],
    glossary: [
      {
        term: "Lakehouse",
        termAr: "بحيرة حديثة",
        definition: {
          ar: "معاملات مستودع فوق تخزين بحيرة رخيص.",
          en: "Warehouse transactions over cheap lake storage.",
        },
      },
      {
        term: "Table format",
        termAr: "صيغة جدول",
        definition: {
          ar: "طبقة بيانات وصفية تدير إصدارات ملفات الجدول.",
          en: "Metadata layer managing table file versions.",
        },
      },
      {
        term: "Time travel",
        termAr: "سفر زمني",
        definition: {
          ar: "استعلام إصدار جدول سابق.",
          en: "Querying a prior table version.",
        },
      },
      {
        term: "Compaction",
        termAr: "ضغط ملفات",
        definition: {
          ar: "دمج ملفات صغيرة كثيرة في كبيرة مرتبة.",
          en: "Merging many small files into large ordered ones.",
        },
      },
      {
        term: "Snapshot",
        termAr: "لقطة إصدار",
        definition: {
          ar: "حالة جدول ذرية عند كتابة معينة.",
          en: "Atomic table state at a given write.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "-- Sanad Academy — Data Engineering demo: lakehouse\nMERGE INTO lake.sales t USING staging_today s ON t.order_id = s.order_id\nWHEN MATCHED THEN UPDATE SET * WHEN NOT MATCHED THEN INSERT *;\nSELECT * FROM lake.sales VERSION AS OF 0 WHERE order_id = 1042;",
    quiz: [
      {
        questionAr: "كتابة بحيرة انهارت منتصفها وقارئ رأى نصف بيانات. الغائب؟",
        questionEn:
          "A lake write crashed midway and a reader saw half data. What's missing?",
        optionsAr: [
          "صيغة جدول بمعاملات ذرية وإصدارات",
          "ملفات أكبر",
          "مستهلك أبطأ",
          "مخطط أطول",
        ],
        optionsEn: [
          "Transactional table format with atomic versions",
          "Bigger files",
          "Slower consumer",
          "Longer schema",
        ],
        answer: 0,
        explanationAr: "الذرية تعني قبل كاملًا أو بعد كاملًا لا نصفًا.",
        explanationEn:
          "Atomicity means complete before or complete after, never half.",
      },
      {
        questionAr: "رقم تقرير أمس اختلف عن اليوم ويراد السبب. الأداة؟",
        questionEn:
          "Yesterday's report number differs from today's; cause needed. Tool?",
        optionsAr: [
          "حذف الجدول",
          "سفر زمني لإصدار أمس ومقارنة",
          "تخمين",
          "إعادة كتابة خام",
        ],
        optionsEn: [
          "Drop the table",
          "Time-travel to yesterday's version and compare",
          "Guessing",
          "Rewriting raw",
        ],
        answer: 1,
        explanationAr: "الإصدارات تجعل التدقيق استعلامًا لا تحقيقًا أثريًا.",
        explanationEn: "Versions make audit a query, not archaeology.",
      },
      {
        questionAr: "قراءات بحيرة تدهورت بعد شهر تدفق. السبب الأرجح؟",
        questionEn:
          "Lake reads degraded after a month of streaming. Likeliest cause?",
        optionsAr: [
          "Parquet نفسه",
          "أعمدة كثيرة",
          "آلاف ملفات صغيرة بلا ضغط مجدول",
          "مفاتيح بديلة",
        ],
        optionsEn: [
          "Parquet itself",
          "Too many columns",
          "Thousands of small files without scheduled compaction",
          "Surrogate keys",
        ],
        answer: 2,
        explanationAr: "ملفات صغيرة كلفة فتح وتخطيط لكل قراءة.",
        explanationEn: "Small files tax opening and planning on every read.",
      },
      {
        questionAr: "حذفت عميلًا لكنه يظهر بسفر زمني قديم. الإتمام؟",
        questionEn:
          "You deleted a customer but they appear in old time travel. Completion?",
        optionsAr: [
          "حذف آخر",
          "تجاهل",
          "إخفاء الجدول",
          "انتهاء إصدارات قديمة بسياسة احتفاظ موثقة",
        ],
        optionsEn: [
          "Another delete",
          "Ignore",
          "Hide the table",
          "Expire old versions under documented retention",
        ],
        answer: 3,
        explanationAr: "المحو يشمل الإصدارات لا الحاضر فقط.",
        explanationEn: "Erasure covers versions, not just the present.",
      },
    ],
  },
  {
    slug: "data-quality-contracts",
    titleAr:
      "جودة البيانات والعقود (Data Quality & Contracts): اختبارات وحداثة وحجر صحي (Quarantine)",
    titleEn: "Data quality and contracts: tests, freshness, and quarantine",
    summaryAr:
      "تحمي تقارير متجر سند بجودة قابلة للقياس: أبعاد جودة واختبارات dbt وGreat Expectations وعقود بيانات مع المنتجين وحداثة واكتمال وحجر صفوف فاسدة بدل إسقاطها أو تمريرها.",
    summaryEn:
      "You protect Sanad Store reports with measurable quality: quality dimensions, dbt and Great Expectations tests, data contracts with producers, freshness and completeness, and quarantining bad rows instead of dropping or passing them.",
    duration: "90 دقيقة",
    source: "https://docs.greatexpectations.io/docs/",
    prerequisitesAr: [
      "الدرس السابق: البحيرة الحديثة (Lakehouse): Delta Lake وApache Iceberg وACID على ملفات وسفر زمني.",
      "dbt واختبارات نماذج.",
    ],
    prerequisitesEn: [
      "Previous lesson: Lakehouse: Delta Lake, Apache Iceberg, ACID on files, and time travel.",
      "dbt and model tests.",
    ],
    objectivesAr: [
      "تعريف أبعاد جودة: اكتمال وصحة وحداثة وتفرد واتساق.",
      "كتابة اختبارات جودة عند الاستقبال والتحويل والنشر.",
      "عقد بيانات مع منتج: مخطط وحداثة وملكية وتغيير.",
      "حجر صفوف فاسدة مع سبب وإعادة معالجة.",
      "مقاييس جودة وتنبيه بعتبات معايرة.",
    ],
    objectivesEn: [
      "Define quality dimensions: completeness, validity, freshness, uniqueness, consistency.",
      "Write quality tests at intake, transform, and publish.",
      "Data contract with producers: schema, freshness, ownership, change.",
      "Quarantine bad rows with reason and reprocessing.",
      "Quality metrics and calibrated alert thresholds.",
    ],
    explanationAr: [
      "جودة البيانات ليست شعورًا بل أبعاد مقاسة: اكتمال (لا صفوف مفقودة)، صحة (قيم ضمن قواعد)، تفرد (لا تكرار مفتاح)، اتساق (مجموع بنود يساوي إجمالي)، حداثة (بيانات اليوم وصلت في موعدها). كل بعد اختبار برقم وعتبة وتنبيه.",
      "الاختبار عند ثلاث بوابات: استقبال يرفض مخططًا كاسرًا، تحويل يختبر قواعد عمل، نشر يتحقق حداثة واكتمال قبل أن يرى مدير رقمًا. كشف عند الباب أرخص بمراتب من اعتذار بعد قرار.",
      "عقد البيانات (Data Contract) اتفاق مكتوب مع منتج البيانات: مخطط وإصدار وحداثة مضمونة ومالك مسؤول وإشعار تغيير مسبق. بلا عقد، تغيير صامت عند المنتج يكسر مستهلكين لا يعرفهم أصلًا.",
      "الحجر الصحي (Quarantine) يعزل صفوفًا فاسدة بجدول جانبي مع سبب الرفض، ويمرر السليم، بدل خيارين سيئين: إسقاط صامت يفقد بيانات أو تمرير فاسد يفسد تقريرًا. المحجور يعاد معالجته بعد إصلاح المصدر.",
    ],
    explanationEn: [
      "Data quality is not a feeling but measured dimensions: completeness (no missing rows), validity (values within rules), uniqueness (no key duplication), consistency (items sum to total), freshness (today's data arrived on time). Each dimension is a test with a number, threshold, and alert.",
      "Test at three gates: intake rejects breaking schema, transform tests business rules, publish verifies freshness and completeness before a manager sees a number. Door detection is orders cheaper than apologizing after a decision.",
      "A data contract is a written agreement with the data producer: schema, version, guaranteed freshness, accountable owner, advance change notice. Without it, a producer's silent change breaks consumers they don't even know.",
      "Quarantine isolates bad rows in a side table with rejection reason and passes the good, instead of two bad options: silent dropping losing data or passing corruption into reports. Quarantined rows reprocess after source fixes.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — اختبار اكتمال وحداثة",
          en: "Start here: an easy example first—completeness and freshness test",
        },
        paragraphs: {
          ar: [
            "استعلامان يجيبان: هل وصلت بيانات اليوم؟ وكم صفًا ناقص المبلغ؟ جودة تبدأ بسؤالين مقاسين.",
            "قارن عدد اليوم بمتوسط أسبوع؛ صفر أو هبوط حاد تنبيه لا مفاجأة تقرير.",
          ],
          en: [
            "Two queries answer: did today's data arrive? How many rows lack amounts? Quality starts with two measured questions.",
            "Compare today's count with the weekly average; zero or a sharp drop is an alert, not a report surprise.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "SELECT MAX(sale_date) AS latest_day, COUNT(*) AS rows_today,\n  SUM(CASE WHEN amount IS NULL THEN 1 ELSE 0 END) AS missing_amount\nFROM orders WHERE sale_date = CURRENT_DATE;",
          explanation: {
            ar: "(1) أحدث يوم وعدد صفوف اليوم: حداثة واكتمال في سطر. (2) عدّ مبالغ فارغة: صحة مقاسة برقم. (3) نطاق اليوم فقط. صفر صفوف صباحًا يعني خطًا لم يصل قبل أن يعني مبيعات صفرًا.",
            en: "(1) Latest day and today's row count: freshness and completeness in one line. (2) Count null amounts: validity as a number. (3) Today only. Zero rows in the morning means a pipeline that didn't arrive before it means zero sales.",
          },
          expectedOutput:
            "latest_day | rows_today | missing_amount\n2026-12-27 | 1240       | 3",
        },
        table: {
          title: {
            ar: "قرار: رفض دفعة أم حجر صفوف؟",
            en: "Decision: reject batch or quarantine rows?",
          },
          headers: {
            ar: ["الحاجة", "الاختيار", "لماذا"],
            en: ["Need", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "مخطط كاسر شامل",
                "رفض دفعة وتنبيه منتج",
                "لا معنى جزئي آمن",
              ],
              cellsEn: [
                "Wholesale breaking schema",
                "Reject batch, alert producer",
                "No safe partial meaning",
              ],
            },
            {
              cellsAr: [
                "صفوف فاسدة قليلة معروفة السبب",
                "حجر وتمرير سليم",
                "لا تعطل الكل لقلة",
              ],
              cellsEn: [
                "Few bad rows, known cause",
                "Quarantine, pass good",
                "Don't stall all for a few",
              ],
            },
            {
              cellsAr: [
                "حداثة فائتة بلا بيانات",
                "تنبيه وحجب نشر",
                "رقم قديم كجديد كذب",
              ],
              cellsEn: [
                "Missed freshness, no data",
                "Alert and block publish",
                "Old number as new is a lie",
              ],
            },
            {
              cellsAr: [
                "نسبة فاسد تتضخم",
                "حجر وتنبيه تصعيدي",
                "مصدر يتدهور بنيويًا",
              ],
              cellsEn: [
                "Growing bad ratio",
                "Quarantine plus escalating alert",
                "Source structurally deteriorating",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "حجر فاسد وتمرير سليم",
          en: "Quarantine the bad, pass the good",
        },
        paragraphs: {
          ar: [
            "تقسيم وارد إلى سليم يمر ومحجور بسبب مكتوب. النسب تراقب: حجر يتضخم يعني مصدرًا يتدهور.",
            "إعادة معالجة المحجور بعد إصلاح قاعدة أو مصدر تغلق الحلقة بدل نسيانه.",
          ],
          en: [
            "Split incoming into good that passes and quarantined with written reason. Ratios are monitored: growing quarantine means a deteriorating source.",
            "Reprocessing quarantined rows after fixing rule or source closes the loop instead of forgetting them.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "CREATE TABLE quarantine_orders AS\nSELECT *, 'missing_amount' AS reject_reason, CURRENT_TIMESTAMP AS rejected_at\nFROM staging_orders WHERE amount IS NULL OR amount < 0;\nCREATE TABLE clean_orders AS\nSELECT * FROM staging_orders WHERE amount IS NOT NULL AND amount >= 0;",
          explanation: {
            ar: "(1-3) محجور: مبلغ فارغ أو سالب غير مفسر مع سبب وزمن رفض. (4-5) سليم يمر للتحويل. لا صف يختفي بلا أثر ولا فاسد يمر بصمت.",
            en: "(1-3) Quarantine: null or unexplained negative amount with reason and rejection time. (4-5) Good passes to transform. No row vanishes traceless, no corruption passes silently.",
          },
          expectedOutput:
            "quarantine: 3 rows (missing_amount); clean: 1237 rows",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "قاعدة: جودة برقم وعتبة ومالك",
            en: "Rule: quality with number, threshold, owner",
          },
          body: {
            ar: "«البيانات جيدة غالبًا» لا تدير شيئًا؛ نسبة اكتمال وحداثة بموعد ومالك مسؤول عند الكسر هي الجودة القابلة للإدارة.",
            en: "'Data is usually good' manages nothing; completeness ratio, freshness deadline, and an accountable owner on breakage are manageable quality.",
          },
        },
      },
      {
        title: {
          ar: "عقد بيانات مكتوب مع المنتج",
          en: "Written data contract with the producer",
        },
        paragraphs: {
          ar: [
            "عقد YAML يعلن مخططًا وحداثة ومالكًا وسياسة تغيير، ويختبر آليًا عند كل دفعة. العقد بلا اختبار آلي ورقة أمنيات.",
            "إصدار عقد جديد عند تغيير كاسر مع فترة انتقال معلنة للمستهلكين.",
          ],
          en: [
            "A YAML contract declaring schema, freshness, owner, and change policy, tested automatically per batch. A contract without automated testing is a wish sheet.",
            "A new contract version on breaking change with an announced consumer transition period.",
          ],
        },
        code: {
          language: "yaml",
          snippet:
            "contract: orders_v2\nowner: checkout-team\nfreshness: daily by 06:00 Africa/Cairo\nschema:\n  order_id: {type: bigint, unique: true, not_null: true}\n  amount: {type: decimal(12,2), not_null: true, min: 0}\n  status: {type: string, values: [paid, shipped, cancelled, refunded]}\nchange_policy: breaking changes need 14-day notice + new version",
          explanation: {
            ar: "(1-3) اسم وإصدار ومالك مسؤول وحداثة مضمونة بموعد ومنطقة زمنية. (4-7) مخطط بأنواع وقواعد قابلة لاختبار آلي. (8) سياسة تغيير بإشعار وإصدار. هذا عقد يبنى عليه تنبيه ومساءلة.",
            en: "(1-3) Name, version, accountable owner, guaranteed freshness with time and timezone. (4-7) Schema with machine-testable types and rules. (8) Change policy with notice and versioning. A contract grounding alerts and accountability.",
          },
          expectedOutput:
            "contract check passed: schema ok, freshness 05:42 <= 06:00",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: إسقاط فاسد صامتًا",
          en: "Mistake: silently dropping bad rows",
        },
        body: {
          ar: "فقد بلا أثر ولا إصلاح مصدر؛ حجر بسبب وعدّ وإعادة معالجة.",
          en: "Traceless loss, no source fix; quarantine with reason, count, reprocessing.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نشر بلا فحص حداثة",
          en: "Mistake: publishing without freshness check",
        },
        body: {
          ar: "رقم أمس يقدم كاليوم فيقرر مدير على ماضٍ؛ حداثة بوابة نشر.",
          en: "Yesterday's number presented as today's; freshness gates publishing.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: عقد بلا اختبار آلي",
          en: "Mistake: contract without automated testing",
        },
        body: {
          ar: "ورقة لا تمنع كسرًا؛ كل بند عقد اختبار يعمل كل دفعة.",
          en: "Paper prevents no breakage; every contract clause is a per-batch test.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: بوابات جودة",
          en: "Exercise: quality gates",
        },
        prompt: {
          ar: "اكتب اختبارات استقبال وتحويل ونشر لطلبات متجر: مخطط وتفرد واتساق مجموع وحداثة.",
          en: "Write intake, transform, publish tests for store orders: schema, uniqueness, sum consistency, freshness.",
        },
        requirements: {
          ar: ["اختبار لكل بوابة على الأقل.", "عتبة وتنبيه لكل اختبار."],
          en: ["At least one test per gate.", "Threshold and alert per test."],
        },
        hint: {
          ar: "ابدأ بأبعاد الجودة الخمسة وحول كلًا لرقم.",
          en: "Start from five quality dimensions; turn each into a number.",
        },
        solution: {
          language: "sql",
          code: "-- publish gate: freshness + completeness\nSELECT CASE WHEN MAX(sale_date) = CURRENT_DATE AND COUNT(*) > 0 THEN 'pass' ELSE 'fail: stale or empty' END AS gate FROM orders;",
          explanation: {
            ar: "بوابة نشر تفشل بوضوح خير من رقم قديم واثق.",
            en: "A publish gate failing clearly beats a confident stale number.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: حجر وإعادة",
          en: "Exercise: quarantine and reprocess",
        },
        prompt: {
          ar: "ابنِ حجرًا بأسباب رفض ثم أصلح قاعدة وأعد معالجة المحجور ووثق العددين.",
          en: "Build quarantine with rejection reasons, fix a rule, reprocess quarantined rows, document both counts.",
        },
        requirements: {
          ar: ["سبب لكل محجور.", "عدد قبل/بعد إعادة موثق."],
          en: [
            "Reason per quarantined row.",
            "Documented before/after reprocessing counts.",
          ],
        },
        hint: {
          ar: "مرتجع سالب شرعي قد يكون سبب حجر خاطئًا يصلح.",
          en: "A legitimate negative refund may be a wrong quarantine reason to fix.",
        },
        solution: {
          language: "sql",
          code: "SELECT reject_reason, COUNT(*) FROM quarantine_orders GROUP BY reject_reason;",
          explanation: {
            ar: "أسباب مجمعة توجه إصلاح مصدر أو قاعدة بدقة.",
            en: "Grouped reasons direct source or rule fixes precisely.",
          },
        },
      },
    ],
    takeawaysAr: [
      "جودة أبعاد مقاسة لا شعور عام.",
      "بوابات استقبال وتحويل ونشر باختبارات.",
      "عقد بيانات بمالك وحداثة واختبار آلي.",
      "حجر فاسد بسبب بدل إسقاط أو تمرير.",
      "حداثة بوابة نشر لا معلومة جانبية.",
    ],
    takeawaysEn: [
      "Quality is measured dimensions, not general feeling.",
      "Intake, transform, publish gates with tests.",
      "Data contract with owner, freshness, automated tests.",
      "Quarantine bad rows with reason instead of drop or pass.",
      "Freshness gates publishing, not a side note.",
    ],
    glossary: [
      {
        term: "Data quality",
        termAr: "جودة بيانات",
        definition: {
          ar: "اكتمال وصحة وتفرد واتساق وحداثة مقاسة.",
          en: "Measured completeness, validity, uniqueness, consistency, freshness.",
        },
      },
      {
        term: "Data contract",
        termAr: "عقد بيانات",
        definition: {
          ar: "اتفاق مخطط وحداثة ومالك وتغيير مع منتج.",
          en: "Schema, freshness, owner, change agreement with producer.",
        },
      },
      {
        term: "Quarantine",
        termAr: "حجر صحي",
        definition: {
          ar: "عزل فاسد بسبب مع تمرير سليم وإعادة لاحقة.",
          en: "Isolating bad rows with reason, passing good, reprocessing later.",
        },
      },
      {
        term: "Freshness",
        termAr: "حداثة",
        definition: {
          ar: "وصول البيانات في موعدها المعلن.",
          en: "Data arriving by its declared deadline.",
        },
      },
      {
        term: "Completeness",
        termAr: "اكتمال",
        definition: {
          ar: "غياب صفوف أو قيم متوقعة مقاسًا.",
          en: "Measured absence of expected rows or values.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "-- Sanad Academy — Data Engineering demo: quality gate\nSELECT MAX(sale_date) AS latest_day, COUNT(*) AS rows_today\nFROM orders WHERE sale_date = CURRENT_DATE;",
    quiz: [
      {
        questionAr: "تقرير صباحي أظهر مبيعات أمس كأنها اليوم. البوابة الغائبة؟",
        questionEn:
          "Morning report showed yesterday's sales as today's. Missing gate?",
        optionsAr: [
          "فحص حداثة عند النشر يحجب القديم",
          "اختبار تفرد",
          "حجر صفوف",
          "عقد مخطط",
        ],
        optionsEn: [
          "Freshness check at publish blocking stale",
          "Uniqueness test",
          "Row quarantine",
          "Schema contract",
        ],
        answer: 0,
        explanationAr: "الحداثة تمنع تقديم ماضٍ كحاضر.",
        explanationEn: "Freshness stops presenting past as present.",
      },
      {
        questionAr: "ثلاثة صفوف فاسدة بين عشرة آلاف سليم. التعامل؟",
        questionEn: "Three bad rows among ten thousand good. Handling?",
        optionsAr: [
          "رفض الدفعة كلها",
          "حجر الثلاثة بسبب وتمرير السليم",
          "تمرير الفاسد",
          "إسقاط صامت",
        ],
        optionsEn: [
          "Reject whole batch",
          "Quarantine the three with reason, pass good",
          "Pass the bad",
          "Silent drop",
        ],
        answer: 1,
        explanationAr: "لا تعطل الكل لقلة ولا تخفِ الفاسد.",
        explanationEn: "Don't stall all for a few, don't hide the bad.",
      },
      {
        questionAr: "منتج غيّر اسم عمود فانكسر مستهلكون. الوقاية البنيوية؟",
        questionEn:
          "Producer renamed a column, breaking consumers. Structural prevention?",
        optionsAr: [
          "اجتماع لوم",
          "مستهلكون أكثر حذرًا فقط",
          "عقد بيانات مختبر آليًا بإشعار تغيير وإصدار",
          "حذف العمود",
        ],
        optionsEn: [
          "Blame meeting",
          "Merely more careful consumers",
          "Automatically tested data contract with change notice and versioning",
          "Deleting the column",
        ],
        answer: 2,
        explanationAr: "العقد المختبر يمنع الكسر أو يعلنه قبل وقوعه.",
        explanationEn:
          "A tested contract prevents breakage or announces it beforehand.",
      },
      {
        questionAr: "نسبة حجر تتضخم أسبوعيًا. القراءة الصحيحة؟",
        questionEn: "Quarantine ratio grows weekly. Correct reading?",
        optionsAr: [
          "نجاح حجر فقط",
          "تجاهل ما دام السليم يمر",
          "رفع عتبة الصمت",
          "مصدر يتدهور بنيويًا يستحق تصعيدًا للمالك",
        ],
        optionsEn: [
          "Quarantine success only",
          "Ignore while good passes",
          "Raise silence threshold",
          "Structurally deteriorating source deserving owner escalation",
        ],
        answer: 3,
        explanationAr: "الحجر مقياس صحة مصدر لا سلة مهملات.",
        explanationEn: "Quarantine is a source-health metric, not a trash bin.",
      },
    ],
  },
  {
    slug: "orchestration-airflow-dags",
    titleAr:
      "التنسيق (Orchestration) بـApache Airflow: DAG وجدولة واعتماديات وإعادة وملء خلفي (Backfill)",
    titleEn:
      "Orchestration with Apache Airflow: DAGs, scheduling, dependencies, retries, and backfill",
    summaryAr:
      "تنسق خطوط متجر سند اليومية بـAirflow: رسم DAG بمهام معتمدة وجدولة بتوقيت واعٍ وإعادة محاولة وتنبيه وملء خلفي آمن، مع فهم حدود Airflow: منسق لا محرك معالجة.",
    summaryEn:
      "You orchestrate Sanad Store's daily pipelines with Airflow: a DAG of dependent tasks, timezone-aware scheduling, retries, alerting, and safe backfill, understanding Airflow's limit: orchestrator, not processing engine.",
    duration: "95 دقيقة",
    source: "https://airflow.apache.org/docs/apache-airflow/stable/",
    prerequisitesAr: [
      "الدرس السابق: جودة البيانات والعقود (Data Quality & Contracts): اختبارات وحداثة وحجر صحي (Quarantine).",
      "خطوط ETL وdbt وجودة بيانات.",
    ],
    prerequisitesEn: [
      "Previous lesson: Data quality and contracts: tests, freshness, and quarantine.",
      "ETL pipelines, dbt, data quality.",
    ],
    objectivesAr: [
      "بناء DAG بمهام واعتماديات صريحة.",
      "جدولة واعية بمنطقة زمنية وتاريخ منطقي.",
      "إعادة محاولة وتنبيه ومهلة مهمة.",
      "ملء خلفي (Backfill) آمن الإعادة لأيام فائتة.",
      "التمييز بين منسق ومحرك معالجة.",
    ],
    objectivesEn: [
      "Build a DAG with explicit tasks and dependencies.",
      "Timezone-aware scheduling with logical date.",
      "Retries, alerting, and task timeouts.",
      "Idempotent backfill for missed days.",
      "Distinguish orchestrator from processing engine.",
    ],
    explanationAr: [
      "Airflow منسق (Orchestrator): يجدول مهام بترتيب اعتمادياتها ويراقب نجاحها ويعيد الفاشل وينبه. لا يعالج البيانات بنفسه؛ يستدعي Python وdbt وSpark وSQL. خلط التنسيق بالمعالجة يثقل Airflow ويصعب التوسع.",
      "DAG رسم موجه بلا دورات: عقد مهام وأسهم اعتماد. استخراج ثم تحويل ثم اختبار جودة ثم نشر؛ فشل اختبار يوقف النشر تلقائيًا. الاعتماديات الصريحة توثيق حي لترتيب العمل لا معرفة في رأس شخص.",
      "التاريخ المنطقي (Logical Date) يوم البيانات المعالجة لا يوم التشغيل: تشغيل فجر الثلاثاء يعالج بيانات الاثنين. مهام مكتوبة بتاريخ منطقي كمعامل تقبل ملءًا خلفيًا لأي يوم ماضٍ بنفس الشيفرة وآمن إعادة.",
      "إعادة محاولة بتراجع للمؤقت، ومهلة (Timeout) لمهمة معلقة، وتنبيه عند فشل نهائي لمالك مسؤول. جدولة بلا تنبيه تعني اكتشاف الفشل من مدير يسأل عن تقريره.",
    ],
    explanationEn: [
      "Airflow is an orchestrator: it schedules tasks in dependency order, monitors success, retries failures, and alerts. It does not process data itself; it invokes Python, dbt, Spark, and SQL. Mixing orchestration with processing burdens Airflow and hinders scaling.",
      "A DAG is a directed acyclic graph: task nodes and dependency arrows. Extract, then transform, then quality test, then publish; a failed test stops publishing automatically. Explicit dependencies are living documentation of work order, not knowledge in one head.",
      "The logical date is the data day processed, not run day: Tuesday dawn's run processes Monday's data. Tasks written with logical date as a parameter accept backfill for any past day with the same code, idempotently.",
      "Retries with backoff for transient failures, timeouts for hung tasks, and alerts on final failure to an accountable owner. Scheduling without alerting means discovering failure from a manager asking about their report.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — DAG ثلاث مهام",
          en: "Start here: an easy example first—a three-task DAG",
        },
        paragraphs: {
          ar: [
            "استخراج ثم تحويل ثم اختبار، بأسهم اعتماد. شكل DAG كله في مثال صغير.",
            "لاحظ: لا مهمة تبدأ قبل نجاح معتمدها، وفشل اختبار يوقف ما بعده.",
          ],
          en: [
            "Extract, then transform, then test, with dependency arrows. The whole DAG shape in a small example.",
            "Notice: no task starts before its dependency succeeds; a failed test stops what follows.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "from airflow import DAG\nfrom airflow.operators.python import PythonOperator\nimport pendulum\nwith DAG('sanad_daily', schedule='0 6 * * *',\n         start_date=pendulum.datetime(2026, 12, 1, tz='Africa/Cairo'),\n         catchup=False) as dag:\n    extract = PythonOperator(task_id='extract', python_callable=extract_orders)\n    transform = PythonOperator(task_id='transform', python_callable=run_dbt)\n    quality = PythonOperator(task_id='quality', python_callable=run_quality_tests)\n    extract >> transform >> quality",
          explanation: {
            ar: "(4-6) DAG بجدولة يومية سادسة صباحًا وتاريخ بدء بمنطقة القاهرة وبلا لحاق تاريخي تلقائي. (7-9) ثلاث مهام بدوالها. (10) أسهم اعتماد: استخراج ثم تحويل ثم جودة بالترتيب الحتمي.",
            en: "(4-6) DAG scheduled daily 06:00, start date in Cairo timezone, no automatic historical catchup. (7-9) Three tasks with callables. (10) Dependency arrows: extract, transform, quality in enforced order.",
          },
          expectedOutput:
            "DAG sanad_daily parsed: extract -> transform -> quality",
        },
        table: {
          title: {
            ar: "قرار: أين يعيش العمل؟",
            en: "Decision: where does work live?",
          },
          headers: {
            ar: ["الحاجة", "الاختيار", "لماذا"],
            en: ["Need", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "ترتيب وجدولة وإعادة وتنبيه",
                "Airflow منسقًا",
                "تنسيق لا معالجة",
              ],
              cellsEn: [
                "Order, schedule, retry, alert",
                "Airflow orchestrating",
                "Coordination, not processing",
              ],
            },
            {
              cellsAr: [
                "تحويل SQL داخل مستودع",
                "dbt تستدعيه مهمة",
                "محرك المستودع يعالج",
              ],
              cellsEn: [
                "SQL transform in warehouse",
                "dbt invoked by a task",
                "Warehouse engine processes",
              ],
            },
            {
              cellsAr: ["معالجة TB موزعة", "Spark تستدعيه مهمة", "عنقود يعالج"],
              cellsEn: [
                "Distributed TB processing",
                "Spark invoked by a task",
                "Cluster processes",
              ],
            },
            {
              cellsAr: [
                "منطق Python خفيف",
                "مهمة Python مباشرة",
                "بلا بنية إضافية",
              ],
              cellsEn: [
                "Light Python logic",
                "Direct Python task",
                "No extra infrastructure",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "تاريخ منطقي وملء خلفي آمن",
          en: "Logical date and safe backfill",
        },
        paragraphs: {
          ar: [
            "مهمة تستقبل تاريخها المنطقي وتعالج بيانات ذلك اليوم فقط باستبدال قسمه. ملء أسبوع فائت يعيد نفس الشيفرة سبع مرات بلا تضاعف.",
            "catchup واعٍ: تفعيله بلا آمن إعادة يصنع فوضى تاريخية دفعة واحدة.",
          ],
          en: [
            "A task receives its logical date and processes only that day's data replacing its partition. Backfilling a missed week reruns the same code seven times without doubling.",
            "Conscious catchup: enabling it without idempotency creates historical chaos at once.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# Toy stand-ins so this sketch runs on its own; production swaps in the real service.\nimport datetime, logging, sys\nlogging.basicConfig(level=logging.INFO, format=\"%(message)s\", stream=sys.stdout)\nlog = logging.getLogger()\ndef fetch_orders_for(day): return [{\"id\": 1}, {\"id\": 2}]\ndef save_partition(rows, day): pass\ndef extract_orders(**context):\n    day = context['logical_date'].date()\n    rows = fetch_orders_for(day)\n    save_partition(rows, day=day)  # replace that day only\n    log.info('extracted %d orders for %s', len(rows), day)\nextract_orders(logical_date=datetime.datetime(2026, 12, 26))",
          explanation: {
            ar: "(1) سياق Airflow يحمل التاريخ المنطقي. (2) يوم البيانات لا يوم التشغيل. (3-4) جلب وحفظ باستبدال قسم اليوم فقط فإعادة اليوم آمنة. (5) سجل بعدد ويوم للتدقيق.",
            en: "(1) Airflow context carries logical date. (2) Data day, not run day. (3-4) Fetch and save replacing only that day's partition, so rerunning a day is safe. (5) Log count and day for audit.",
          },
          expectedOutput: "extracted 2 orders for 2026-12-26",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: Airflow ليس محرك معالجة",
            en: "Warning: Airflow is not a processing engine",
          },
          body: {
            ar: "تمرير بيانات ضخمة بين مهام Airflow أو معالجتها داخله يخنقه؛ مرّر مراجع ومسارات ودع المحركات تعالج حيث البيانات.",
            en: "Passing huge data between Airflow tasks or processing inside it chokes it; pass references and paths, let engines process where data lives.",
          },
        },
      },
      {
        title: {
          ar: "إعادة وتنبيه ومهلة",
          en: "Retries, alerts, and timeouts",
        },
        paragraphs: {
          ar: [
            "تهيئة افتراضية: إعادة مرتين بتراجع، مهلة ساعة، تنبيه مالك عند فشل نهائي. خط بلا تنبيه خط صامت الفشل.",
            "تنبيه يحمل رابط تشغيل وسببًا أوليًا حتى يبدأ التحقيق من معلومة لا فراغ.",
          ],
          en: [
            "Default config: two retries with backoff, one-hour timeout, owner alert on final failure. A pipeline without alerts fails silently.",
            "An alert carrying run link and initial cause so investigation starts from information, not void.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "# Toy stand-ins so this sketch runs on its own; production swaps in the real service.\ndef alert_owner(context): print(\"owner alerted\")\nfrom datetime import timedelta\ndefault_args = {\n    'owner': 'data-team',\n    'retries': 2,\n    'retry_delay': timedelta(minutes=5),\n    'execution_timeout': timedelta(hours=1),\n    'on_failure_callback': alert_owner,\n}\nprint(\"retries:\", default_args[\"retries\"], \"owner:\", default_args[\"owner\"])",
          explanation: {
            ar: "(2-3) مالك مسؤول عن الفشل. (4-5) إعادتان بفاصل خمس دقائق للمؤقت. (6) مهلة ساعة تقتل معلقة. (7) تنبيه عند فشل نهائي بعد الإعادات.",
            en: "(2-3) Accountable owner. (4-5) Two retries five minutes apart for transient failures. (6) One-hour timeout kills hangs. (7) Alert on final failure after retries.",
          },
          expectedOutput:
            "retries: 2 owner: data-team",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: مهام بتاريخ اليوم الضمني",
          en: "Mistake: tasks with implicit today",
        },
        body: {
          ar: "ملء خلفي مستحيل وإعادة تفسد يومًا آخر؛ تاريخ منطقي معامل صريح دائمًا.",
          en: "Backfill impossible, reruns corrupt another day; logical date as explicit parameter always.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: جدولة بلا تنبيه مالك",
          en: "Mistake: scheduling without owner alerts",
        },
        body: {
          ar: "فشل يكتشف من سؤال مدير؛ تنبيه فشل نهائي لمالك مسؤول.",
          en: "Failure discovered by a manager's question; final-failure alert to accountable owner.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: معالجة ضخمة داخل مهمة منسق",
          en: "Mistake: huge processing inside orchestrator task",
        },
        body: {
          ar: "منسق يختنق ويصعب توسع؛ محرك خارجي يعالج وAirflow ينسق.",
          en: "Orchestrator chokes and won't scale; external engine processes, Airflow coordinates.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: DAG يومي كامل",
          en: "Exercise: complete daily DAG",
        },
        prompt: {
          ar: "ابنِ DAG استخراج وتحويل dbt واختبار جودة ونشر بجدولة قاهرة وإعادة وتنبيه.",
          en: "Build a DAG: extract, dbt transform, quality test, publish, Cairo schedule, retries, alert.",
        },
        requirements: {
          ar: ["اعتماديات صريحة بأسهم.", "فشل جودة يوقف نشرًا."],
          en: [
            "Explicit arrow dependencies.",
            "Quality failure stops publish.",
          ],
        },
        hint: {
          ar: "ابدأ بثلاث مهام ثم أضف النشر أخيرًا.",
          en: "Start with three tasks, add publish last.",
        },
        solution: {
          language: "python",
          code: "extract >> transform >> quality >> publish",
          explanation: {
            ar: "سلسلة اعتماد واحدة تجعل ترتيب العمل موثقًا ومنفذًا آليًا.",
            en: "One dependency chain makes work order documented and automatically enforced.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: ملء خلفي",
          en: "Exercise: backfill",
        },
        prompt: {
          ar: "املأ ثلاثة أيام فائتة بمهمة تاريخ منطقي وأثبت عدم تضاعف بعدّ كل يوم.",
          en: "Backfill three missed days with a logical-date task; prove no doubling by per-day counts.",
        },
        requirements: {
          ar: ["استبدال قسم يوم فقط.", "عدّ قبل/بعد لكل يوم."],
          en: [
            "Replace only the day's partition.",
            "Before/after counts per day.",
          ],
        },
        hint: {
          ar: "airflow dags backfill بمدى تاريخي.",
          en: "airflow dags backfill with a date range.",
        },
        solution: {
          language: "bash",
          code: "airflow dags backfill sanad_daily --start-date 2026-12-24 --end-date 2026-12-26",
          explanation: {
            ar: "نفس الشيفرة تعالج ماضيًا وحاضرًا بلا مسار خاص.",
            en: "Same code processes past and present with no special path.",
          },
        },
      },
    ],
    takeawaysAr: [
      "Airflow ينسق ولا يعالج البيانات.",
      "اعتماديات صريحة توثيق حي لترتيب العمل.",
      "تاريخ منطقي يجعل ملءًا خلفيًا آمنًا.",
      "إعادة للمؤقت ومهلة وتنبيه مالك.",
      "فشل جودة يوقف نشرًا تلقائيًا.",
    ],
    takeawaysEn: [
      "Airflow orchestrates; it does not process data.",
      "Explicit dependencies are living work-order documentation.",
      "Logical date makes backfill safe.",
      "Retries for transient, timeouts, owner alerts.",
      "Quality failure stops publishing automatically.",
    ],
    glossary: [
      {
        term: "DAG",
        termAr: "رسم موجه بلا دورات",
        definition: {
          ar: "مهام واعتماديات بترتيب تنفيذ حتمي.",
          en: "Tasks and dependencies in enforced execution order.",
        },
      },
      {
        term: "Orchestrator",
        termAr: "منسق",
        definition: {
          ar: "يجدول ويراقب ويعيد وينبه بلا معالجة.",
          en: "Schedules, monitors, retries, alerts without processing.",
        },
      },
      {
        term: "Logical date",
        termAr: "تاريخ منطقي",
        definition: {
          ar: "يوم البيانات المعالجة لا يوم التشغيل.",
          en: "Data day processed, not run day.",
        },
      },
      {
        term: "Backfill",
        termAr: "ملء خلفي",
        definition: {
          ar: "معالجة أيام ماضية فائتة بنفس الشيفرة.",
          en: "Processing missed past days with the same code.",
        },
      },
      {
        term: "Catchup",
        termAr: "لحاق تاريخي",
        definition: {
          ar: "تشغيل فترات فائتة تلقائيًا عند التفعيل.",
          en: "Automatically running missed periods on enablement.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — Data Engineering demo: Airflow DAG\nextract = PythonOperator(task_id='extract', python_callable=extract_orders)\ntransform = PythonOperator(task_id='transform', python_callable=run_dbt)\nquality = PythonOperator(task_id='quality', python_callable=run_quality_tests)\nextract >> transform >> quality",
    quiz: [
      {
        questionAr:
          "خط توقف أسبوعًا ويلزم معالجة أيامه الفائتة. التصميم الممكّن؟",
        questionEn:
          "A pipeline stopped a week; missed days must process. Enabling design?",
        optionsAr: [
          "مهام بتاريخ منطقي واستبدال قسم يوم آمن الإعادة",
          "شيفرة خاصة بالماضي",
          "حذف الأسبوع",
          "تشغيل اليوم سبع مرات",
        ],
        optionsEn: [
          "Logical-date tasks replacing day partitions idempotently",
          "Special past-only code",
          "Deleting the week",
          "Running today seven times",
        ],
        answer: 0,
        explanationAr: "التاريخ المنطقي معامل يجعل الماضي كالحاضر.",
        explanationEn: "Logical date as parameter makes past like present.",
      },
      {
        questionAr: "مهمة تعالج 2TB داخل Airflow نفسه وتخنقه. الإصلاح؟",
        questionEn:
          "A task processes 2TB inside Airflow itself, choking it. Fix?",
        optionsAr: [
          "ذاكرة منسق أكبر فقط",
          "محرك خارجي كSpark يعالج وAirflow ينسق بمرجع",
          "مهام أقل",
          "جدولة أبطأ",
        ],
        optionsEn: [
          "Just bigger orchestrator memory",
          "External engine like Spark processes; Airflow coordinates by reference",
          "Fewer tasks",
          "Slower schedule",
        ],
        answer: 1,
        explanationAr: "التنسيق والمعالجة وظيفتان منفصلتان بنيويًا.",
        explanationEn:
          "Orchestration and processing are structurally separate jobs.",
      },
      {
        questionAr: "فشل خط ليلي اكتُشف من سؤال مدير صباحًا. الغائب؟",
        questionEn:
          "Nightly pipeline failure discovered by a manager's morning question. Missing?",
        optionsAr: [
          "إعادة أكثر",
          "DAG أكبر",
          "تنبيه فشل نهائي لمالك مسؤول",
          "جدولة أبكر",
        ],
        optionsEn: [
          "More retries",
          "Bigger DAG",
          "Final-failure alert to accountable owner",
          "Earlier schedule",
        ],
        answer: 2,
        explanationAr: "جدولة بلا تنبيه فشل صامت بالتصميم.",
        explanationEn: "Scheduling without alerts is silent failure by design.",
      },
      {
        questionAr: "اختبار جودة فشل لكن النشر تم. خلل DAG؟",
        questionEn: "Quality test failed but publishing happened. DAG flaw?",
        optionsAr: [
          "اختبار ضعيف",
          "جدولة خاطئة",
          "مالك غائب",
          "اعتماد نشر على جودة غير معلن بأسهم",
        ],
        optionsEn: [
          "Weak test",
          "Wrong schedule",
          "Absent owner",
          "Publish dependency on quality not declared with arrows",
        ],
        answer: 3,
        explanationAr: "الاعتماد الصريح يجعل الفشل يوقف ما بعده آليًا.",
        explanationEn:
          "Explicit dependency makes failure stop downstream automatically.",
      },
    ],
  },
];
