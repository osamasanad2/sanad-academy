import type { CourseLesson } from "@/data/course-types";

export const postgresqlUnit2Part1Lessons: CourseLesson[] = [
  {
    slug: "indexes-btree-advanced",
    titleAr:
      "فهارس B-tree المتقدمة (Advanced B-tree Indexes): مركبة وجزئية وتعبيرية ومغطية (Covering)",
    titleEn:
      "Advanced B-tree indexes: composite, partial, expression, and covering",
    summaryAr:
      "الفهرس هيكل بيانات لا تعويذة سرعة: B-tree مرتب يخدم مساواة ونطاقات وترتيبًا، وترتيب أعمدة مركبة يقرر فائدته، وجزئي يصغر، وتعبيري يطابق استعلامًا، ومغطٍّ يقرأ من الفهرس وحده. تصمم فهارس متجر بقياس لا تخمين.",
    summaryEn:
      "An index is a data structure, not a speed charm: ordered B-tree serves equality, ranges, and sorting; composite column order decides usefulness; partial shrinks, expression matches a query, covering reads from the index alone. You design store indexes by measurement, not guessing.",
    duration: "60 دقيقة",
    source: "https://www.postgresql.org/docs/current/indexes.html",
    prerequisitesAr: [
      "وحدة أولى: متجر واستعلامات وتحليلات.",
      "أساسيات SQL: فهارس وEXPLAIN تمهيدًا.",
    ],
    prerequisitesEn: [
      "Unit one: store, querying, analytics.",
      "SQL Fundamentals: indexes and EXPLAIN introduction.",
    ],
    objectivesAr: [
      "شرح B-tree ومتى يخدم مساواة ونطاقًا وترتيبًا.",
      "ترتيب أعمدة فهرس مركب بقاعدة مساواة ثم نطاق.",
      "فهارس جزئية وتعبيرية ومغطية INCLUDE.",
      "كلفة كتابة وحجم فهرس وفهارس غير مستخدمة.",
      "قياس أثر فهرس قبل وبعد بـEXPLAIN ANALYZE.",
    ],
    objectivesEn: [
      "Explain B-tree serving equality, range, sorting.",
      "Order composite columns equality-then-range.",
      "Partial, expression, and INCLUDE covering indexes.",
      "Index write cost, size, and unused indexes.",
      "Measure index effect before/after with EXPLAIN ANALYZE.",
    ],
    explanationAr: [
      "B-tree شجرة متوازنة مرتبة: بحث مساواة يقفز لوغاريتميًا، ونطاق يمسح مقطعًا مرتبًا، وترتيب مطابق يلغي فرزًا. لا يخدم نمطًا يبدأ بـ% ولا دالة على عمود بلا فهرس تعبيري، ولا يفيد حين النتيجة معظم الجدول فيختار المخطط مسحًا تسلسليًا بحق.",
      "مركب (customer_id, created_at DESC) يخدم عميلًا وترتيب أحدثه وعميلًا وحده، لا created_at وحده بكفاءة. قاعدة ترتيب: أعمدة مساواة أولًا ثم نطاق أو ترتيب أخيرًا، لأن النطاق يكسر استمرارية ما بعده. فهرس واحد مصمم يغني ثلاثة عشوائية.",
      "جزئي WHERE status='pending' يفهرس صفوفًا قليلة مهمة فيصغر ويُكتب أسرع، بشرط استعلام يطابق شرطه. تعبيري lower(email) يطابق بحثًا غير حساس. مغطٍّ INCLUDE يضيف أعمدة عرض لقراءة فهرس فقط Index-Only إن سمحت خريطة الرؤية.",
      "كل فهرس ضريبة كتابة وحجم وذاكرة: إدخال يحدّث كل فهرس، وفهرس غير مستخدم عبء صامت. راجع pg_stat_user_indexes دوريًا واحذف مكررًا وميتًا بتزامن وقياس، لا تخمينًا.",
    ],
    explanationEn: [
      "B-tree is a balanced ordered tree: equality search jumps logarithmically, range scans an ordered segment, matching order eliminates sorting. It does not serve leading-% patterns or functions on a column without an expression index, and is useless when the result is most of the table—planner rightly chooses sequential scan.",
      "Composite (customer_id, created_at DESC) serves customer with latest ordering and customer alone, not created_at alone efficiently. Ordering rule: equality columns first, then range or sort last, because range breaks continuity after it. One designed index replaces three random ones.",
      "Partial WHERE status='pending' indexes few important rows, smaller and faster to write, if queries match its predicate. Expression lower(email) matches insensitive search. Covering INCLUDE adds display columns for index-only scans if the visibility map allows.",
      "Every index is write, size, and memory tax: inserts update each index, and an unused index is silent burden. Review pg_stat_user_indexes periodically and drop duplicate/dead ones concurrently with measurement, not guessing.",
    ],
    sections: [
      {
        title: {
          ar: "مركب لآخر طلبات عميل",
          en: "Composite for customer latest orders",
        },
        paragraphs: {
          ar: [
            "استعلام عميل مرتب أحدثًا بحد عشرين هو نمط متجر يومي؛ مركب عميل ثم وقت تنازلي يقرأ أول عشرين مباشرة بلا فرز أو مسح طلبات آخرين.",
            "تحقق بـEXPLAIN ANALYZE قبل وبعد على بيانات بحجم واقعي؛ جدول صغير يختار مسحًا بحق ولا يثبت شيئًا.",
          ],
          en: [
            "Customer query ordered latest limit twenty is a daily store pattern; composite customer then time descending reads first twenty directly, no sort or scanning others.",
            "Verify with EXPLAIN ANALYZE before/after on realistic-size data; a tiny table rightly chooses scan and proves nothing.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "CREATE INDEX CONCURRENTLY orders_customer_created_idx\n  ON app.orders (customer_id, created_at DESC);\nEXPLAIN (ANALYZE, BUFFERS)\nSELECT id, status, total, created_at FROM app.orders\nWHERE customer_id = 42 ORDER BY created_at DESC LIMIT 20;",
          explanation: {
            ar: "مركب يخدم تصفية عميل وترتيب أحدث وحدًا.",
            en: "Composite serving customer filter, latest order, limit.",
          },
          expectedOutput: "Index Scan using orders_customer_created_idx",
        },
        table: {
          title: {
            ar: "قرار: أي فهرس لهذا النمط؟",
            en: "Decision: which index for this pattern?",
          },
          headers: {
            ar: ["النمط", "الفهرس", "لماذا"],
            en: ["Pattern", "Index", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "عميل وأحدث طلبات",
                "مركب عميل ووقت",
                "مساواة ثم ترتيب",
              ],
              cellsEn: [
                "Customer latest orders",
                "Composite customer/time",
                "Equality then sort",
              ],
            },
            {
              cellsAr: [
                "معلقة قليلة دائمًا",
                "جزئي حالة معلقة",
                "صغير سريع كتابة",
              ],
              cellsEn: [
                "Few pending always",
                "Partial pending",
                "Small, fast writes",
              ],
            },
            {
              cellsAr: ["بريد غير حساس حالة", "تعبيري lower", "يطابق استعلامًا"],
              cellsEn: [
                "Case-insensitive email",
                "Expression lower",
                "Matches query",
              ],
            },
            {
              cellsAr: ["قائمة اسم وسعر فقط", "مغطٍّ INCLUDE", "قراءة فهرس فقط"],
              cellsEn: [
                "Name/price list only",
                "Covering INCLUDE",
                "Index-only reads",
              ],
            },
            {
              cellsAr: ["معظم جدول نتيجة", "لا فهرس غالبًا", "مسح تسلسلي أرخص"],
              cellsEn: [
                "Most of table result",
                "Often no index",
                "Sequential scan cheaper",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: فهرس مفتاح خارجي",
            en: "Tip: foreign-key indexes",
          },
          body: {
            ar: "PostgreSQL لا يفهرس مفتاحًا خارجيًا تلقائيًا؛ فهرس جهة الكثير يسرّع ربطًا وحذف أب.",
            en: "PostgreSQL does not auto-index foreign keys; index the many side to speed joins and parent deletes.",
          },
        },
      },
      {
        title: { ar: "جزئي وتعبيري ومغطٍّ", en: "Partial, expression, covering" },
        paragraphs: {
          ar: [
            "طلبات معلقة قليلة تُمسح باستمرار لمعالجة؛ جزئي عليها صغير سريع. بريد غير حساس تعبيري lower. قائمة منتجات باسم وسعر مغطٍّ INCLUDE سعرًا.",
            "كل تصميم يطابق استعلامًا حقيقيًا مقاسًا؛ فهرس بلا استعلام يخدمه زخرفة مكلفة.",
          ],
          en: [
            "Few pending orders scanned constantly for processing; partial on them is small/fast. Insensitive email expression lower. Product list name/price covering INCLUDE price.",
            "Every design matches a real measured query; an index serving no query is costly decoration.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "CREATE INDEX CONCURRENTLY orders_pending_idx\n  ON app.orders (created_at) WHERE status = 'pending';\nCREATE UNIQUE INDEX CONCURRENTLY customers_email_lower_idx\n  ON app.customers (lower(email));\nCREATE INDEX CONCURRENTLY products_name_price_idx\n  ON app.products (name) INCLUDE (price, stock);",
          explanation: {
            ar: "ثلاثة تصاميم لثلاثة أنماط استعلام حقيقية.",
            en: "Three designs for three real query patterns.",
          },
          expectedOutput: "CREATE INDEX",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: شرط جزئي مطابق",
            en: "Warning: partial predicate matching",
          },
          body: {
            ar: "استعلام لا يثبت شرط الجزئي منطقيًا لن يستخدمه؛ طابق الصياغة والثوابت.",
            en: "A query not proving the partial predicate will not use it; match wording/constants.",
          },
        },
      },
      {
        title: {
          ar: "تدقيق فهارس ميتة ومكررة",
          en: "Auditing dead and duplicate indexes",
        },
        paragraphs: {
          ar: [
            "pg_stat_user_indexes يعرض مسحات كل فهرس منذ إعادة إحصاء؛ صفر طويل على إنتاج يعني مرشح حذف بعد تحقق قيود فريدة وأساسية لا تُحذف.",
            "مكرر بأعمدة بداية فهرس أوسع عبء؛ لكن ترتيبًا مختلفًا قد يخدم ترتيبًا مختلفًا. قرار بقياس استعلامات لا شكل فقط.",
          ],
          en: [
            "pg_stat_user_indexes shows scans per index since stats reset; long zero in production means drop candidate after checking unique/primary constraints never drop.",
            "Duplicate prefix of a wider index is burden; different order may serve different sorting. Decide by query measurement, not shape alone.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "SELECT relname AS table_name, indexrelname AS index_name,\n       idx_scan, pg_size_pretty(pg_relation_size(indexrelid)) AS size\nFROM pg_stat_user_indexes\nWHERE schemaname = 'app'\nORDER BY idx_scan ASC, pg_relation_size(indexrelid) DESC;",
          explanation: {
            ar: "استخدام وحجم فهارس لتدقيق ميت ومكرر.",
            en: "Index usage/size auditing dead/duplicate.",
          },
          expectedOutput: "index_name | idx_scan | size",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: إحصاء منذ تصفير",
            en: "Note: stats since reset",
          },
          body: {
            ar: "صفر بعد إعادة تشغيل أو تصفير لا يعني ميتًا؛ راقب دورة عمل كاملة.",
            en: "Zero after restart/reset does not mean dead; observe a full business cycle.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: { ar: "خطأ: فهرس كل عمود", en: "Mistake: index every column" },
        body: {
          ar: "كتابة بطيئة وحجم ومخطط محتار؛ فهرس لاستعلام مقاس.",
          en: "Slow writes, size, confused planner; index measured queries.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: ترتيب مركب عشوائي",
          en: "Mistake: random composite order",
        },
        body: {
          ar: "نطاق أولًا يكسر ما بعده؛ مساواة ثم نطاق وترتيب.",
          en: "Range first breaks later columns; equality then range/sort.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: قياس جدول صغير",
          en: "Mistake: measuring tiny table",
        },
        body: {
          ar: "مسح تسلسلي صحيح صغيرًا ولا يعمم إنتاجًا؛ بيانات واقعية.",
          en: "Sequential scan correct small, does not generalize production; realistic data.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: صمم ثلاثة فهارس",
          en: "Exercise: design three indexes",
        },
        prompt: {
          ar: "أنماط: آخر طلبات عميل، معلقة قديمة، بحث بريد غير حساس. صمم وقس قبل وبعد.",
          en: "Patterns: customer latest, old pending, insensitive email. Design and measure before/after.",
        },
        requirements: {
          ar: ["CONCURRENTLY كلها.", "EXPLAIN ANALYZE موثق."],
          en: ["All CONCURRENTLY.", "Documented EXPLAIN ANALYZE."],
        },
        hint: {
          ar: "مركب وجزئي وتعبيري.",
          en: "Composite, partial, expression.",
        },
        solution: {
          language: "sql",
          code: "CREATE INDEX CONCURRENTLY orders_customer_created_idx\n  ON app.orders (customer_id, created_at DESC);\nCREATE INDEX CONCURRENTLY orders_pending_created_idx\n  ON app.orders (created_at) WHERE status = 'pending';\nCREATE UNIQUE INDEX CONCURRENTLY customers_email_lower_idx\n  ON app.customers (lower(email));",
          explanation: {
            ar: "كل فهرس يطابق نمطًا مقاسًا.",
            en: "Each index matches a measured pattern.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تدقيق وحذف آمن",
          en: "Exercise: audit and safe drop",
        },
        prompt: {
          ar: "جد فهارس صفر مسح بدورة كاملة واقترح حذفًا متزامنًا مع استثناء قيود.",
          en: "Find zero-scan indexes over a full cycle, propose concurrent drops excluding constraints.",
        },
        requirements: {
          ar: ["pg_stat_user_indexes.", "لا حذف فريد أو أساسي."],
          en: ["pg_stat_user_indexes.", "No unique/primary drops."],
        },
        hint: {
          ar: "idx_scan = 0 وحجم كبير أولًا.",
          en: "idx_scan = 0, large size first.",
        },
        solution: {
          language: "sql",
          code: "SELECT indexrelname, idx_scan,\n       pg_size_pretty(pg_relation_size(indexrelid)) AS size\nFROM pg_stat_user_indexes\nWHERE schemaname = 'app' AND idx_scan = 0\nORDER BY pg_relation_size(indexrelid) DESC;\n-- after review: DROP INDEX CONCURRENTLY app.<name>;",
          explanation: {
            ar: "مرشحون بقياس وحذف متزامن بعد مراجعة.",
            en: "Measured candidates, concurrent drop after review.",
          },
        },
      },
    ],
    takeawaysAr: [
      "B-tree مساواة ونطاق وترتيب لا نمط قائد %.",
      "مركب مساواة أولًا ونطاق وترتيب أخيرًا.",
      "جزئي وتعبيري ومغطٍّ لأنماط حقيقية.",
      "كل فهرس ضريبة كتابة وحجم تُدقق.",
      "قياس EXPLAIN ANALYZE واقعي قبل وبعد.",
    ],
    takeawaysEn: [
      "B-tree equality/range/sort, not leading %.",
      "Composite equality first, range/sort last.",
      "Partial/expression/covering for real patterns.",
      "Every index write/size tax to audit.",
      "Realistic EXPLAIN ANALYZE before/after.",
    ],
    glossary: [
      {
        term: "Composite index",
        definition: {
          ar: "مركب أعمدة مرتبة قصدًا.",
          en: "Multi-column deliberately ordered.",
        },
      },
      {
        term: "Partial index",
        definition: { ar: "جزئي شرط صفوف قليلة.", en: "Predicate few rows." },
      },
      {
        term: "Expression index",
        definition: { ar: "تعبيري دالة عمود.", en: "Function of column." },
      },
      {
        term: "Covering index",
        definition: { ar: "مغطٍّ INCLUDE عرض.", en: "INCLUDE display columns." },
      },
      {
        term: "Index-only scan",
        definition: { ar: "قراءة فهرس فقط.", en: "Read index alone." },
      },
    ],
    playgroundMode: "readonly",
    code: "-- Sanad Academy — PostgreSQL demo: advanced B-tree indexes\nCREATE INDEX CONCURRENTLY IF NOT EXISTS orders_customer_created_idx\n  ON app.orders (customer_id, created_at DESC);\nCREATE INDEX CONCURRENTLY IF NOT EXISTS orders_pending_idx\n  ON app.orders (created_at) WHERE status = 'pending';\nEXPLAIN (ANALYZE, BUFFERS)\nSELECT id, status, total FROM app.orders\nWHERE customer_id = 42 ORDER BY created_at DESC LIMIT 20;",
    quiz: [
      {
        questionAr: "عميل مساواة وأحدث ترتيب وحد. ترتيب مركب؟",
        questionEn: "Customer equality, latest sort, limit. Composite order?",
        optionsAr: ["عميل ثم وقت تنازلي", "وقت ثم عميل", "حالة فقط", "لا فهرس"],
        optionsEn: [
          "Customer then time DESC",
          "Time then customer",
          "Status only",
          "No index",
        ],
        answer: 0,
        explanationAr: "مساواة أولًا وترتيب أخيرًا يقرأ مباشرة.",
        explanationEn: "Equality first sort last reads directly.",
      },
      {
        questionAr: "معلقة 0.1% تُمسح دائمًا. تصميم؟",
        questionEn: "Pending 0.1% scanned always. Design?",
        optionsAr: ["مركب كل أعمدة", "جزئي معلقة", "تعبيري اسم", "حذف حالة"],
        optionsEn: [
          "Composite all columns",
          "Partial pending",
          "Expression name",
          "Delete status",
        ],
        answer: 1,
        explanationAr: "جزئي صغير يطابق نمط معالجة.",
        explanationEn: "Small partial matches processing pattern.",
      },
      {
        questionAr: "lower(email) بحث بطيء بفهرس email عادي. سبب؟",
        questionEn: "lower(email) slow with plain email index. Cause?",
        optionsAr: [
          "بيانات كثيرة فقط",
          "شبكة",
          "فهرس لا يطابق تعبيرًا؛ تعبيري",
          "ترتيب",
        ],
        optionsEn: [
          "Data volume only",
          "Network",
          "Index mismatches expression; expression index",
          "Sorting",
        ],
        answer: 2,
        explanationAr: "فهرس يخدم تعبيرًا مطابقًا لاستعلام.",
        explanationEn: "Index serves expression matching query.",
      },
      {
        questionAr: "فهرس صفر مسح دورة كاملة وحجم ضخم. إجراء؟",
        questionEn: "Zero-scan full cycle huge index. Action?",
        optionsAr: [
          "حذف فورًا بلا مراجعة",
          "إبقاء أبدًا",
          "نسخه",
          "مراجعة قيود ثم حذف متزامن",
        ],
        optionsEn: [
          "Drop immediately no review",
          "Keep forever",
          "Copy it",
          "Review constraints then concurrent drop",
        ],
        answer: 3,
        explanationAr: "قياس ومراجعة قيود وحذف متزامن آمن.",
        explanationEn: "Measure, review constraints, safe concurrent drop.",
      },
    ],
  },
  {
    slug: "index-types-gin-gist-brin",
    titleAr:
      "أنواع الفهارس (Index Types): GIN وGiST وBRIN وHash لبيانات لا يناسبها B-tree",
    titleEn:
      "Index types: GIN, GiST, BRIN, and Hash for data B-tree does not fit",
    summaryAr:
      "لكل شكل بيانات فهرس: GIN لقيم مركبة JSONB ومصفوفات وبحث نصي، وGiST لنطاقات وهندسة وأقرب جار، وBRIN لجداول ضخمة مرتبة طبيعيًا، وHash لمساواة فقط. اختيار بعملية استعلام لا اسم.",
    summaryEn:
      "Each data shape has an index: GIN for composite JSONB/arrays/full-text, GiST for ranges/geometry/nearest neighbor, BRIN for huge naturally ordered tables, Hash for equality only. Choose by query operation, not name.",
    duration: "60 دقيقة",
    source: "https://www.postgresql.org/docs/current/indexes-types.html",
    prerequisitesAr: [
      "درس سابق: B-tree متقدم وقياس.",
      "وحدة أولى: JSONB وبحث ونطاقات.",
    ],
    prerequisitesEn: [
      "Previous lesson: advanced B-tree and measurement.",
      "Unit one: JSONB, search, ranges.",
    ],
    objectivesAr: [
      "GIN احتواء وبحث ومصفوفة وكلفة كتابة.",
      "GiST نطاقات وإقصاء وأقرب جار KNN.",
      "BRIN ارتباط فيزيائي وجداول ضخمة.",
      "Hash مساواة وحدود مقارنة B-tree.",
      "اختيار نوع بعملية وبيانات وقياس.",
    ],
    objectivesEn: [
      "GIN containment/search/array and write cost.",
      "GiST ranges, exclusion, KNN nearest neighbor.",
      "BRIN physical correlation and huge tables.",
      "Hash equality and limits versus B-tree.",
      "Choose type by operation, data, measurement.",
    ],
    explanationAr: [
      "GIN فهرس مقلوب: كل مفتاح أو كلمة أو عنصر داخل قيمة مركبة مدخل يشير لصفوف. مثالي احتواء JSONB وبحثًا نصيًا ومصفوفة، لكن كتابة أثقل وحجم أكبر وقائمة انتظار تحديثات سريعة تخفف ذروة بكلفة قراءة. jsonb_path_ops أصغر احتواءً فقط.",
      "GiST شجرة بحث معممة لعلاقات مكانية ونطاقية: تداخل واحتواء وأقرب جار بعامل <->. قيود إقصاء حجوزات تعتمد GiST، وامتدادات مكانية PostGIS تبني عليه. أعم وأحيانًا أبطأ بناء من B-tree لكنه يخدم ما لا يخدمه.",
      "BRIN يخزن ملخص نطاق قيم لكل كتل صفحات، صغير جدًا على جدول ضخم مرتب إدخالًا كسجلات زمنية. إن اختلط ترتيب فيزيائي بلا ارتباط بقيم، يفقد فائدته. فهرس رخيص لبيانات ضخمة متنامية بترتيب طبيعي.",
      "Hash مساواة فقط بلا نطاق أو ترتيب أو جزئي نمطي، وB-tree يغطي مساواة وزيادة غالبًا. Hash قد يفيد مفاتيح نصية طويلة مساواة صرفة وحجمًا، لكنه اختيار مقاس استثنائي لا افتراضي.",
    ],
    explanationEn: [
      "GIN is inverted: each key/word/element inside a composite value is an entry pointing to rows. Ideal JSONB containment, full-text, arrays, but heavier writes/larger size; fast-update pending list smooths peaks at read cost. jsonb_path_ops smaller containment-only.",
      "GiST is a generalized search tree for spatial/range relations: overlap, containment, nearest neighbor <->. Booking exclusion relies on GiST, PostGIS builds on it. More general and sometimes slower to build than B-tree but serves what it cannot.",
      "BRIN stores value-range summaries per page block range, tiny on a huge insertion-ordered table like time logs. If physical order uncorrelated with values, usefulness vanishes. Cheap index for huge naturally ordered growing data.",
      "Hash equality only, no range/sort/pattern, and B-tree covers equality plus more usually. Hash may help long text keys pure equality/size, but a measured exceptional choice, not default.",
    ],
    sections: [
      {
        title: { ar: "GIN لاحتواء وبحث", en: "GIN for containment and search" },
        paragraphs: {
          ar: [
            "خصائص JSONB وبحث tsvector ووسوم مصفوفة أنماط GIN رأيناها؛ هنا كلفة: كتابة كثيفة خصائص تبطئ إدخالًا، فقارن jsonb_ops عامًا وpath_ops احتواءً أصغر.",
            "قائمة انتظار GIN تجمع تحديثات وتدمج دوريًا؛ قراءة قد تفتش قائمة، فاضبط بقياس حمل قراءة وكتابة.",
          ],
          en: [
            "JSONB attributes, tsvector search, tag arrays are GIN patterns seen; here cost: attribute-heavy writes slow inserts, compare general jsonb_ops vs smaller containment path_ops.",
            "GIN pending list batches updates merging periodically; reads may scan list, tune by read/write load measurement.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            'CREATE INDEX CONCURRENTLY products_attributes_path_gin\n  ON app.products USING gin (attributes jsonb_path_ops);\nEXPLAIN (ANALYZE, BUFFERS)\nSELECT name FROM app.products\nWHERE attributes @> \'{"brand": "Sanad", "memory_gb": 256}\';',
          explanation: {
            ar: "احتواء JSONB بفهرس GIN أصغر مسار.",
            en: "JSONB containment smaller path GIN.",
          },
          expectedOutput: "Bitmap Index Scan on products_attributes_path_gin",
        },
        table: {
          title: {
            ar: "قرار: نوع فهرس بعملية",
            en: "Decision: index type by operation",
          },
          headers: {
            ar: ["العملية", "النوع", "لماذا"],
            en: ["Operation", "Type", "Why"],
          },
          rows: [
            {
              cellsAr: ["مساواة ونطاق وترتيب", "B-tree", "مرتب عام"],
              cellsEn: ["Equality/range/sort", "B-tree", "Ordered general"],
            },
            {
              cellsAr: ["احتواء JSONB وبحث ومصفوفة", "GIN", "مقلوب مركب"],
              cellsEn: [
                "JSONB/search/array containment",
                "GIN",
                "Inverted composite",
              ],
            },
            {
              cellsAr: ["تداخل نطاق وأقرب جار", "GiST", "مكاني معمم"],
              cellsEn: ["Range overlap/nearest", "GiST", "Generalized spatial"],
            },
            {
              cellsAr: ["ضخم مرتب إدخال زمني", "BRIN", "ملخص كتل صغير"],
              cellsEn: ["Huge time-ordered", "BRIN", "Tiny block summaries"],
            },
            {
              cellsAr: ["مساواة نص طويل فقط", "Hash مقاسًا", "لا نطاق أو ترتيب"],
              cellsEn: [
                "Long text equality only",
                "Hash measured",
                "No range/sort",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: path_ops احتواء فقط",
            en: "Tip: path_ops containment only",
          },
          body: {
            ar: "إن احتجت وجود مفتاح أو استخراجًا فعام GIN؛ path_ops لا يخدمهما.",
            en: "Key existence/extraction need general GIN; path_ops does not serve them.",
          },
        },
      },
      {
        title: {
          ar: "GiST نطاق وأقرب جار",
          en: "GiST range and nearest neighbor",
        },
        paragraphs: {
          ar: [
            "حجوزات متداخلة إقصاء GiST، وأقرب منتجات سعرًا أو مواقع جغرافية عامل <-> ترتيب مسافة بفهرس. عملية مكانية لا B-tree عادي.",
            "امتداد btree_gist يتيح مساواة أعمدة عادية داخل إقصاء مركب غرفة ونطاق، كما حجزنا.",
          ],
          en: [
            "Overlapping bookings GiST exclusion, nearest products by price or geo locations <-> distance ordering indexed. Spatial operation, not plain B-tree.",
            "btree_gist extension enables ordinary equality columns inside composite room/range exclusion, as our booking.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "CREATE EXTENSION IF NOT EXISTS btree_gist;\nCREATE INDEX CONCURRENTLY bookings_room_during_gist\n  ON app.bookings USING gist (room_id, during);\nSELECT id, room_id, during FROM app.bookings\nWHERE during && tstzrange(now(), now() + interval '1 day');",
          explanation: {
            ar: "GiST غرفة ونطاق تداخل حجوزات.",
            en: "GiST room/range booking overlap.",
          },
          expectedOutput: "Index Scan using bookings_room_during_gist",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: أقرب جار ترتيب",
            en: "Note: nearest-neighbor ordering",
          },
          body: {
            ar: "ORDER BY عمود <-> قيمة مع LIMIT يستخدم GiST؛ بلا حد قد يفرز كثيرًا.",
            en: "ORDER BY column <-> value LIMIT uses GiST; without limit may sort much.",
          },
        },
      },
      {
        title: { ar: "BRIN سجلات ضخمة مرتبة", en: "BRIN huge ordered logs" },
        paragraphs: {
          ar: [
            "سجل أحداث مليارات بوقت إدخال متزايد: BRIN وقت يلخص كتلًا فيتخطى معظم جدول باستعلام شهر، بحجم ضئيل مقارنة B-tree.",
            "تحديثات عشوائية قديمة تكسر ارتباطًا فيزيائيًا؛ راقب ارتباط إحصاءات وأعد تقييم نوع.",
          ],
          en: [
            "Billion-event log increasing insert time: BRIN time summarizes blocks skipping most table for a month query, tiny versus B-tree.",
            "Random old updates break physical correlation; monitor statistics correlation and re-evaluate type.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "CREATE TABLE IF NOT EXISTS app.event_log (\n  id bigint GENERATED ALWAYS AS IDENTITY,\n  created_at timestamptz NOT NULL DEFAULT now(),\n  event_type text NOT NULL, payload jsonb NOT NULL DEFAULT '{}'\n);\nCREATE INDEX CONCURRENTLY event_log_created_brin\n  ON app.event_log USING brin (created_at) WITH (pages_per_range = 32);\nSELECT pg_size_pretty(pg_relation_size('app.event_log_created_brin'));",
          explanation: {
            ar: "BRIN وقت سجل ضخم مرتب إدخالًا.",
            en: "BRIN time huge insertion-ordered log.",
          },
          expectedOutput: "48 kB",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: BRIN بلا ارتباط",
            en: "Warning: BRIN without correlation",
          },
          body: {
            ar: "قيم مختلطة فيزيائيًا تجعل ملخصات واسعة عديمة تخطٍّ؛ قس ارتباطًا أولًا.",
            en: "Physically mixed values make summaries wide with no skipping; measure correlation first.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: { ar: "خطأ: GIN لكل شيء", en: "Mistake: GIN for everything" },
        body: {
          ar: "كتابة وحجم ثقيلان لمساواة بسيطة B-tree أخف.",
          en: "Heavy write/size for simple equality B-tree lighter.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: BRIN مختلط فيزيائيًا",
          en: "Mistake: BRIN physically mixed",
        },
        body: {
          ar: "ملخصات واسعة لا تتخطى شيئًا؛ ارتباط شرط.",
          en: "Wide summaries skip nothing; correlation required.",
        },
      },
      {
        kind: "warning",
        title: { ar: "خطأ: Hash نطاقًا", en: "Mistake: Hash for range" },
        body: {
          ar: "مساواة فقط؛ نطاق وترتيب B-tree.",
          en: "Equality only; range/sort B-tree.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: اختر أربعة أنواع",
          en: "Exercise: choose four types",
        },
        prompt: {
          ar: "أنماط احتواء خصائص وتداخل حجز وسجل زمني ضخم ومساواة رمز طويل. اختر وبرر وقس.",
          en: "Attribute containment, booking overlap, huge time log, long code equality. Choose, justify, measure.",
        },
        requirements: {
          ar: ["نوع لكل عملية.", "EXPLAIN أو حجم مقارنة."],
          en: ["Type per operation.", "EXPLAIN or size comparison."],
        },
        hint: {
          ar: "GIN وGiST وBRIN وHash أو B-tree.",
          en: "GIN, GiST, BRIN, Hash or B-tree.",
        },
        solution: {
          language: "sql",
          code: "CREATE INDEX CONCURRENTLY products_attributes_path_gin\n  ON app.products USING gin (attributes jsonb_path_ops);\nCREATE INDEX CONCURRENTLY bookings_room_during_gist\n  ON app.bookings USING gist (room_id, during);\nCREATE INDEX CONCURRENTLY event_log_created_brin\n  ON app.event_log USING brin (created_at);",
          explanation: {
            ar: "عملية تقرر نوعًا لا موضة.",
            en: "Operation decides type, not fashion.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: قارن GIN عام ومسار",
          en: "Exercise: compare GIN ops",
        },
        prompt: {
          ar: "قارن حجم وزمن احتواء ووجود مفتاح بين jsonb_ops وpath_ops على نسخة بيانات.",
          en: "Compare size/time containment and key existence jsonb_ops vs path_ops on data copy.",
        },
        requirements: {
          ar: ["حجم فهرسين.", "استعلاما احتواء ووجود."],
          en: ["Both index sizes.", "Containment and existence queries."],
        },
        hint: {
          ar: "path_ops احتواء فقط أصغر غالبًا.",
          en: "path_ops containment only, usually smaller.",
        },
        solution: {
          language: "sql",
          code: "SELECT indexrelname, pg_size_pretty(pg_relation_size(indexrelid))\nFROM pg_stat_user_indexes\nWHERE relname = 'products' AND indexrelname LIKE '%attributes%';\nEXPLAIN (ANALYZE, BUFFERS) SELECT name FROM app.products\nWHERE attributes @> '{\"brand\": \"Sanad\"}';",
          explanation: {
            ar: "قياس حجم وزمن يقرر فئة عامل.",
            en: "Size/time measurement decides operator class.",
          },
        },
      },
    ],
    takeawaysAr: [
      "GIN مركب احتواء بحث مصفوفة كلفة كتابة.",
      "GiST نطاق مكان أقرب جار إقصاء.",
      "BRIN ضخم مرتب ارتباطًا صغير جدًا.",
      "Hash مساواة فقط استثناء مقاس.",
      "عملية وبيانات وقياس اختيار نوع.",
    ],
    takeawaysEn: [
      "GIN composite containment/search/array write cost.",
      "GiST range/spatial/nearest/exclusion.",
      "BRIN huge correlated tiny.",
      "Hash equality only measured exception.",
      "Operation/data/measurement choose type.",
    ],
    glossary: [
      {
        term: "GIN",
        definition: {
          ar: "مقلوب قيم مركبة.",
          en: "Inverted composite values.",
        },
      },
      {
        term: "GiST",
        definition: {
          ar: "بحث معمم مكاني نطاقي.",
          en: "Generalized spatial/range search.",
        },
      },
      {
        term: "BRIN",
        definition: {
          ar: "ملخص نطاقات كتل صفحات.",
          en: "Block range summaries.",
        },
      },
      {
        term: "KNN",
        definition: { ar: "أقرب جار مسافة.", en: "Nearest neighbor distance." },
      },
      {
        term: "Operator class",
        definition: {
          ar: "فئة عامل فهرس عمليات مدعومة.",
          en: "Index operator class supported operations.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '-- Sanad Academy — PostgreSQL demo: index types\nCREATE INDEX CONCURRENTLY IF NOT EXISTS products_attributes_path_gin\n  ON app.products USING gin (attributes jsonb_path_ops);\nCREATE INDEX CONCURRENTLY IF NOT EXISTS event_log_created_brin\n  ON app.event_log USING brin (created_at);\nSELECT name FROM app.products WHERE attributes @> \'{"brand": "Sanad"}\';',
    quiz: [
      {
        questionAr: "احتواء JSONB بملايين منتجات. نوع؟",
        questionEn: "JSONB containment millions products. Type?",
        optionsAr: ["GIN", "BRIN", "Hash", "لا فهرس"],
        optionsEn: ["GIN", "BRIN", "Hash", "No index"],
        answer: 0,
        explanationAr: "GIN مقلوب مفاتيح وقيم مركبة.",
        explanationEn: "GIN inverted composite keys/values.",
      },
      {
        questionAr: "حجز غرفة نطاق لا تداخل. أساس فهرس؟",
        questionEn: "Room range booking no overlap. Index basis?",
        optionsAr: ["Hash", "GiST إقصاء", "BRIN", "B-tree وحده دائمًا"],
        optionsEn: ["Hash", "GiST exclusion", "BRIN", "B-tree alone always"],
        answer: 1,
        explanationAr: "إقصاء تداخل GiST مع مساواة غرفة.",
        explanationEn: "Overlap exclusion GiST with room equality.",
      },
      {
        questionAr: "سجل مليارات وقت إدخال متزايد واستعلام شهر. رخيص؟",
        questionEn: "Billion log increasing time, month query. Cheap?",
        optionsAr: ["GIN payload", "Hash وقت", "BRIN وقت", "لا شيء"],
        optionsEn: ["GIN payload", "Hash time", "BRIN time", "Nothing"],
        answer: 2,
        explanationAr: "BRIN ملخص كتل مرتب فيزيائيًا صغير.",
        explanationEn: "BRIN block summaries physically ordered tiny.",
      },
      {
        questionAr: "نطاق سعر وترتيب. Hash؟",
        questionEn: "Price range and sort. Hash?",
        optionsAr: ["مثالي", "جزئي", "أسرع دائمًا", "مساواة فقط؛ B-tree"],
        optionsEn: [
          "Ideal",
          "Partial",
          "Always faster",
          "Equality only; B-tree",
        ],
        answer: 3,
        explanationAr: "Hash لا نطاق أو ترتيب.",
        explanationEn: "Hash no range/sort.",
      },
    ],
  },
  {
    slug: "explain-query-planning-statistics",
    titleAr:
      "EXPLAIN ومخطط الاستعلام (Query Planner) والإحصاءات (Statistics): لماذا اختار المحرك هذه الخطة؟",
    titleEn:
      "EXPLAIN, the query planner, and statistics: why did the engine choose this plan?",
    summaryAr:
      "تشخيص أداء منهجي لا تخمين فهارس: قراءة خطة وكلفة وصفوف مقدرة وفعلية وحلقات ومخازن، وأنواع مسح وربط، وإحصاءات ANALYZE وارتباط أعمدة. تصلح استعلام متجر بطيئًا بدليل.",
    summaryEn:
      "Systematic performance diagnosis, not index guessing: reading plan, cost, estimated/actual rows, loops, buffers, scan/join types, ANALYZE statistics, and column correlation. You fix a slow store query with evidence.",
    duration: "60 دقيقة",
    source: "https://www.postgresql.org/docs/current/using-explain.html",
    prerequisitesAr: [
      "دروس فهارس B-tree وأنواعها.",
      "أساسيات SQL: ربط وتجميع وفرز.",
    ],
    prerequisitesEn: [
      "B-tree and index-type lessons.",
      "SQL Fundamentals: joins, aggregation, sorting.",
    ],
    objectivesAr: [
      "قراءة EXPLAIN ANALYZE كلفة وصفوف وحلقات.",
      "تمييز مسح تسلسلي وفهرسي وBitmap وفهرس فقط.",
      "ربط Nested Loop وHash وMerge بملاءمة.",
      "إحصاءات ANALYZE وخطأ تقدير وارتباط.",
      "إصلاح بطيء بقياس قبل وبعد لا إعدادات عشوائية.",
    ],
    objectivesEn: [
      "Read EXPLAIN ANALYZE cost, rows, loops.",
      "Distinguish seq, index, bitmap, index-only scans.",
      "Nested Loop, Hash, Merge joins by fit.",
      "ANALYZE statistics, estimation error, correlation.",
      "Fix slow by before/after measurement, not random settings.",
    ],
    explanationAr: [
      "المخطط (Planner) يقدّر كلفة خطط بديلة بنموذج صفحات ومعالج وإحصاءات توزيع، ويختار أرخص مقدرة لا أسرع فعلية مضمونة. EXPLAIN يعرض تقديرًا بلا تنفيذ، وANALYZE ينفذ ويعرض فعلية وحلقات وزمنًا؛ على تعديل بيانات استخدم معاملة وتراجعًا.",
      "مسح تسلسلي يقرأ كل صفحات وصحيح لنتيجة كبيرة، وفهرسي يقفز لصفوف قليلة مرتبة، وBitmap يجمع مواضع فهرس ثم يقرأ جدولًا بكتل، وفهرس فقط يتجنب جدولًا إن رؤية تسمح. اسم عقدة وحده لا حكم؛ صفوف وزمن ومخازن حكم.",
      "Nested Loop ممتاز خارجي صغير وفهرس داخلي، وHash يبني جدول تجزئة لربط كبير مساواة، وMerge يدمج مدخلين مرتبين. خطة سيئة غالبًا تقدير صفوف خاطئ يقود ربطًا خاطئًا، لا عقدة شريرة بذاتها.",
      "ANALYZE يجمع توزيع قيم وقيمًا شائعة وارتباطًا فيزيائيًا؛ بيانات تغيرت بلا تحليل أو أعمدة مترابطة بلا إحصاءات ممتدة تخدع تقديرًا. إصلاح إحصاءات وفهرس وصياغة قبل لمس إعدادات مخطط عالمية.",
    ],
    explanationEn: [
      "Planner estimates alternative plan costs with page/CPU model and distribution statistics, choosing cheapest estimated, not guaranteed fastest actual. EXPLAIN shows estimates without execution; ANALYZE executes with actuals, loops, time; on data-changing statements use transaction and rollback.",
      "Seq scan reads all pages, right for large results; index scan jumps to few ordered rows; bitmap collects index positions then reads table in blocks; index-only avoids table if visibility allows. Node name alone is no verdict; rows, time, buffers are.",
      "Nested Loop excels small outer with inner index, Hash builds hash table for large equality join, Merge merges sorted inputs. A bad plan is usually wrong row estimation leading to wrong join, not an evil node itself.",
      "ANALYZE collects value distribution, common values, physical correlation; changed data without analysis or correlated columns without extended statistics deceive estimates. Fix statistics, index, phrasing before touching global planner settings.",
    ],
    sections: [
      {
        title: {
          ar: "قراءة خطة بعقد وحلقات",
          en: "Reading a plan with nodes and loops",
        },
        paragraphs: {
          ar: [
            "ابدأ عقدة أعمق وأكبر زمن ذاتي، قارن مقدرًا بفعلي لكل عقدة، واضرب زمن حلقة بعدد حلقاتها. خطأ تقدير عشرة أضعاف إشارة إحصاءات أو ارتباط.",
            "BUFFERS يفرق قراءة ذاكرة عن قرص، وWAL بكتابة. تشغيل ثانٍ دافئ ذاكرة لا يقارن باردًا بلا ذكر.",
          ],
          en: [
            "Start deepest/largest self-time node, compare estimated vs actual per node, multiply loop time by loops. Tenfold estimation error signals statistics/correlation.",
            "BUFFERS separates memory from disk reads, WAL for writes. Second warm run does not compare to cold without noting.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "EXPLAIN (ANALYZE, BUFFERS, FORMAT TEXT)\nSELECT c.full_name, COUNT(o.id) AS orders, SUM(o.total) AS revenue\nFROM app.customers c\nJOIN app.orders o ON o.customer_id = c.id\nWHERE o.created_at >= now() - interval '30 days'\nGROUP BY c.id, c.full_name\nORDER BY revenue DESC LIMIT 20;",
          explanation: {
            ar: "خطة فعلية بمخازن لربط وتجميع وترتيب.",
            en: "Actual plan with buffers for join/group/sort.",
          },
          expectedOutput: "HashAggregate ... actual time=... rows=20 loops=1",
        },
        table: {
          title: {
            ar: "قرار: عقدة خطة ماذا تعني؟",
            en: "Decision: what does a plan node mean?",
          },
          headers: {
            ar: ["العقدة", "متى جيدة", "خطر"],
            en: ["Node", "When good", "Risk"],
          },
          rows: [
            {
              cellsAr: ["Seq Scan", "نتيجة معظم جدول", "جدول ضخم نتيجة قليلة"],
              cellsEn: [
                "Seq Scan",
                "Most-of-table result",
                "Huge table few results",
              ],
            },
            {
              cellsAr: ["Index Scan", "قليل مرتب حد", "صفوف كثيرة قفز عشوائي"],
              cellsEn: [
                "Index Scan",
                "Few ordered limit",
                "Many rows random jumps",
              ],
            },
            {
              cellsAr: [
                "Bitmap Heap",
                "متوسط مواضع كتل",
                "إعادة فحص خسارة دقة",
              ],
              cellsEn: [
                "Bitmap Heap",
                "Medium block positions",
                "Recheck lossy",
              ],
            },
            {
              cellsAr: [
                "Nested Loop",
                "خارجي صغير فهرس داخلي",
                "خارجي كبير حلقات",
              ],
              cellsEn: [
                "Nested Loop",
                "Small outer inner index",
                "Large outer loops",
              ],
            },
            {
              cellsAr: [
                "Hash Join",
                "كبير مساواة ذاكرة",
                "تقدير صغير يفيض قرصًا",
              ],
              cellsEn: [
                "Hash Join",
                "Large equality memory",
                "Small estimate spills disk",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: { ar: "تحذير: ANALYZE ينفذ", en: "Warning: ANALYZE executes" },
          body: {
            ar: "على UPDATE وDELETE نفّذ داخل BEGIN ثم ROLLBACK حتى لا تغير بيانات تشخيصًا.",
            en: "On UPDATE/DELETE run inside BEGIN then ROLLBACK so diagnosis changes no data.",
          },
        },
      },
      {
        title: {
          ar: "خطأ تقدير وإحصاءات ممتدة",
          en: "Estimation error and extended statistics",
        },
        paragraphs: {
          ar: [
            "مدينة وحالة مترابطتان: تقدير استقلال يضرب احتمالات فيخطئ صفوفًا. إحصاءات ممتدة اعتماد أو قيم شائعة متعددة تعلّم مخططًا ارتباطًا.",
            "بعد تحميل ضخم أو تغيير توزيع شغّل ANALYZE جدولًا؛ autovacuum يحلله دوريًا لكن تحميلًا مفاجئًا يحتاج يدويًا.",
          ],
          en: [
            "City and status correlated: independence estimate multiplies probabilities erring rows. Extended dependency or multivariate common-value statistics teach planner correlation.",
            "After bulk load or distribution shift run ANALYZE on table; autovacuum analyzes periodically but sudden load needs manual.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "ANALYZE app.orders;\nCREATE STATISTICS app.orders_city_status_stats (dependencies, mcv)\n  ON customer_city, status FROM app.orders;\nANALYZE app.orders;\nSELECT attname, n_distinct, correlation FROM pg_stats\nWHERE schemaname = 'app' AND tablename = 'orders';",
          explanation: {
            ar: "تحليل وإحصاءات ارتباط أعمدة وفحصها.",
            en: "Analyze, column-correlation statistics, inspect.",
          },
          expectedOutput: "CREATE STATISTICS",
        },
        callout: {
          kind: "tip",
          title: { ar: "نصيحة: هدف إحصاءات", en: "Tip: statistics target" },
          body: {
            ar: "رفع هدف عمود منحرف توزيعًا قد يحسن تقديرًا بكلفة تحليل وحجم؛ قس.",
            en: "Raising target for skewed column may improve estimate at analyze/size cost; measure.",
          },
        },
      },
      {
        title: { ar: "إصلاح بطيء بدليل", en: "Fixing slow with evidence" },
        paragraphs: {
          ar: [
            "منهج: أعد إنتاجًا بمعاملات واقعية، خطة قبل، فرضية واحدة، تغيير واحد، خطة بعد وزمن وصفوف ومخازن، وتراجع إن لم يتحسن. فهرس وصياغة وإحصاءات قبل إعدادات.",
            "دالة على عمود أو تحويل نوع ضمني أو OR واسع قد يمنع فهرسًا؛ إعادة صياغة مكافئة منطقيًا تفتحه. تحقق نتائج مطابقة قبل اعتماد.",
          ],
          en: [
            "Method: reproduce realistic parameters, before plan, one hypothesis, one change, after plan/time/rows/buffers, rollback if no improvement. Index, phrasing, statistics before settings.",
            "Function on column, implicit cast, or broad OR may block index; logically equivalent rewrite opens it. Verify identical results before adopting.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "-- Before: function blocks plain index\nEXPLAIN (ANALYZE, BUFFERS)\nSELECT id FROM app.customers WHERE lower(email) = 'sara@example.com';\n-- Expression index from the B-tree lesson serves it\nEXPLAIN (ANALYZE, BUFFERS)\nSELECT id FROM app.customers WHERE lower(email) = lower('Sara@Example.com');",
          explanation: {
            ar: "قبل وبعد تعبير مفهرس بدليل خطة.",
            en: "Before/after indexed expression with plan evidence.",
          },
          expectedOutput: "Index Scan using customers_email_lower_idx",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: إعدادات مخطط جلسة",
            en: "Note: session planner settings",
          },
          body: {
            ar: "enable_seqscan=off تشخيص جلسة فقط لا إصلاح إنتاج؛ يخفي سبب تقدير.",
            en: "enable_seqscan=off is session diagnosis only, not production fix; it hides estimation cause.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: مسح تسلسلي شر دائمًا",
          en: "Mistake: seq scan always evil",
        },
        body: {
          ar: "لنتيجة كبيرة هو أرخص؛ حكم صفوف وزمن لا اسم.",
          en: "For large result it is cheapest; judge rows/time not name.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: إعدادات مخطط عالمية أولًا",
          en: "Mistake: global planner settings first",
        },
        body: {
          ar: "تخفي إحصاءات وفهرسًا وتؤثر كل استعلام؛ أصلح سببًا.",
          en: "Hide statistics/index and affect all queries; fix cause.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: خطة بلا ANALYZE حكم أداء",
          en: "Mistake: plan without ANALYZE as performance verdict",
        },
        body: {
          ar: "تقدير لا فعلية وحلقات ومخازن؛ نفّذ بأمان وقس.",
          en: "Estimate not actual/loops/buffers; execute safely and measure.",
        },
      },
    ],
    exercises: [
      {
        title: { ar: "تمرين: تشخيص بطيء", en: "Exercise: diagnose slow" },
        prompt: {
          ar: "استعلام طلبات شهر بعميل بطيء: خطة قبل وفرضية وتغيير وخطة بعد ونتائج مطابقة.",
          en: "Slow monthly customer orders: before plan, hypothesis, change, after plan, identical results.",
        },
        requirements: {
          ar: ["ANALYZE وBUFFERS.", "تغيير واحد كل مرة."],
          en: ["ANALYZE and BUFFERS.", "One change at a time."],
        },
        hint: {
          ar: "قارن مقدرًا بفعلي أعمق عقدة.",
          en: "Compare estimated/actual deepest node.",
        },
        solution: {
          language: "sql",
          code: "EXPLAIN (ANALYZE, BUFFERS)\nSELECT * FROM app.orders\nWHERE customer_id = 42 AND created_at >= now() - interval '30 days'\nORDER BY created_at DESC;\nCREATE INDEX CONCURRENTLY IF NOT EXISTS orders_customer_created_idx\n  ON app.orders (customer_id, created_at DESC);",
          explanation: {
            ar: "فرضية فهرس مركب تثبتها خطة بعد.",
            en: "Composite index hypothesis proven by after plan.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: خطأ تقدير مترابط",
          en: "Exercise: correlated estimation error",
        },
        prompt: {
          ar: "مدينة وحالة تقدير بعيد عن فعلي؛ أنشئ إحصاءات ممتدة وحلل وقارن.",
          en: "City/status estimate far from actual; create extended statistics, analyze, compare.",
        },
        requirements: {
          ar: ["dependencies أو mcv.", "خطة قبل وبعد."],
          en: ["dependencies or mcv.", "Before/after plans."],
        },
        hint: {
          ar: "CREATE STATISTICS ثم ANALYZE.",
          en: "CREATE STATISTICS then ANALYZE.",
        },
        solution: {
          language: "sql",
          code: "CREATE STATISTICS app.orders_city_status_stats (dependencies, mcv)\n  ON customer_city, status FROM app.orders;\nANALYZE app.orders;",
          explanation: {
            ar: "ارتباط أعمدة يعلّم مخططًا تقديرًا أصح.",
            en: "Column correlation teaches planner better estimate.",
          },
        },
      },
    ],
    takeawaysAr: [
      "مخطط يختار أرخص مقدرة بإحصاءات لا يقين.",
      "عقدة بصفوف وزمن وحلقات ومخازن حكم.",
      "ربط بملاءمة حجم وفهرس وترتيب.",
      "ANALYZE وممتدة يصلحان تقديرًا مترابطًا.",
      "إصلاح فرضية تغيير قياس تراجع.",
    ],
    takeawaysEn: [
      "Planner chooses cheapest estimated by statistics, not certainty.",
      "Node judged rows/time/loops/buffers.",
      "Join by size/index/order fit.",
      "ANALYZE/extended fix correlated estimates.",
      "Fix by hypothesis, change, measure, rollback.",
    ],
    glossary: [
      {
        term: "Query planner",
        definition: {
          ar: "مخطط يقدّر خططًا ويختار أرخص.",
          en: "Estimates plans chooses cheapest.",
        },
      },
      {
        term: "Cost",
        definition: {
          ar: "كلفة نموذج صفحات ومعالج.",
          en: "Page/CPU model cost.",
        },
      },
      {
        term: "Bitmap scan",
        definition: {
          ar: "مواضع فهرس قراءة كتل جدول.",
          en: "Index positions block table reads.",
        },
      },
      {
        term: "Extended statistics",
        definition: {
          ar: "ارتباط أعمدة متعددة مخطط.",
          en: "Multi-column correlation planner.",
        },
      },
      {
        term: "Estimation error",
        definition: {
          ar: "فرق مقدر فعلي صفوف.",
          en: "Estimated vs actual rows difference.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "-- Sanad Academy — PostgreSQL demo: EXPLAIN diagnosis\nEXPLAIN (ANALYZE, BUFFERS)\nSELECT c.full_name, COUNT(o.id) AS orders, SUM(o.total) AS revenue\nFROM app.customers c\nJOIN app.orders o ON o.customer_id = c.id\nWHERE o.created_at >= now() - interval '30 days'\nGROUP BY c.id, c.full_name\nORDER BY revenue DESC LIMIT 20;",
    quiz: [
      {
        questionAr: "مقدر 10 وفعلي 100000 عقدة ربط. إشارة أولى؟",
        questionEn: "Estimated 10 actual 100000 join node. First signal?",
        optionsAr: [
          "إحصاءات أو ارتباط تقدير خاطئ",
          "شبكة",
          "فهرس حذف حتمًا",
          "ذاكرة فقط",
        ],
        optionsEn: [
          "Statistics/correlation estimation wrong",
          "Network",
          "Index certainly dropped",
          "Memory only",
        ],
        answer: 0,
        explanationAr: "خطأ تقدير ضخم يقود خطة ربط خاطئة.",
        explanationEn: "Huge estimation error leads wrong join plan.",
      },
      {
        questionAr: "نتيجة 80% جدول مسح تسلسلي. حكم؟",
        questionEn: "80% table result seq scan. Verdict?",
        optionsAr: ["خطأ دائمًا", "غالبًا أرخص صحيح", "احذف جدولًا", "Hash قسرًا"],
        optionsEn: [
          "Always wrong",
          "Often cheapest correct",
          "Drop table",
          "Force hash",
        ],
        answer: 1,
        explanationAr: "قراءة متتابعة كبيرة أرخص قفز فهرس.",
        explanationEn: "Large sequential read cheaper than index jumps.",
      },
      {
        questionAr: "EXPLAIN وحده أداء فعلي؟",
        questionEn: "EXPLAIN alone actual performance?",
        optionsAr: [
          "نعم زمن فعلي",
          "حلقات فعلية",
          "تقدير بلا تنفيذ؛ ANALYZE فعلي",
          "مخازن فعلية",
        ],
        optionsEn: [
          "Yes actual time",
          "Actual loops",
          "Estimate no execution; ANALYZE actual",
          "Actual buffers",
        ],
        answer: 2,
        explanationAr: "ANALYZE ينفذ ويعرض فعلية.",
        explanationEn: "ANALYZE executes and shows actuals.",
      },
      {
        questionAr: "بطيء وإعدادات عالمية أول إصلاح؟",
        questionEn: "Slow, global settings first fix?",
        optionsAr: [
          "نعم دائمًا",
          "enable_seqscan off إنتاج",
          "ذاكرة مضاعفة",
          "إحصاءات وفهرس وصياغة سببًا أولًا",
        ],
        optionsEn: [
          "Yes always",
          "enable_seqscan off production",
          "Double memory",
          "Statistics/index/phrasing cause first",
        ],
        answer: 3,
        explanationAr: "إعدادات تخفي سببًا وتؤثر الكل.",
        explanationEn: "Settings hide cause and affect all.",
      },
    ],
  },
  {
    slug: "mvcc-vacuum-bloat",
    titleAr:
      "MVCC والتنظيف (VACUUM) والانتفاخ (Bloat): نسخ صفوف وAutovacuum ومعرفات معاملات",
    titleEn:
      "MVCC, VACUUM, and bloat: row versions, autovacuum, and transaction IDs",
    summaryAr:
      "قلب PostgreSQL: تحديث يصنع نسخة صف وقارئ يرى لقطة متسقة بلا قفل كاتب، ونسخ ميتة ينظفها VACUUM وAutovacuum، وانتفاخ يبطئ، وتجميد يمنع التفاف معرفات. تشغيل صحي بمراقبة لا ذعر.",
    summaryEn:
      "PostgreSQL's heart: update creates a row version, readers see a consistent snapshot without blocking writers, dead versions are cleaned by VACUUM/autovacuum, bloat slows, freezing prevents ID wraparound. Healthy operation by monitoring, not panic.",
    duration: "60 دقيقة",
    source: "https://www.postgresql.org/docs/current/mvcc.html",
    prerequisitesAr: [
      "دروس أداء وفهارس وEXPLAIN.",
      "أساسيات SQL: معاملات ACID تمهيدًا.",
    ],
    prerequisitesEn: [
      "Performance, indexes, EXPLAIN lessons.",
      "SQL Fundamentals: ACID transactions introduction.",
    ],
    objectivesAr: [
      "MVCC نسخ ولقطات وقارئ وكاتب بلا حجب.",
      "نسخ ميتة وVACUUM وANALYZE وخريطة رؤية.",
      "Autovacuum عتبات وضبط جدول ساخن.",
      "انتفاخ جدول وفهرس وقياس ومعالجة.",
      "تجميد ومعرفات معاملات والتفاف خطر.",
    ],
    objectivesEn: [
      "MVCC versions/snapshots, readers/writers non-blocking.",
      "Dead versions, VACUUM, ANALYZE, visibility map.",
      "Autovacuum thresholds and hot-table tuning.",
      "Table/index bloat measurement and treatment.",
      "Freezing, transaction IDs, wraparound danger.",
    ],
    explanationAr: [
      "كل تحديث نسخة صف جديدة بمعرف معاملة منشئة ومحذفة xmin وxmax، وقارئ بلقطة يرى نسخة ملتزمة قبل لقطته. قارئ لا يحجب كاتبًا وكاتب لا يحجب قارئًا غالبًا، ثمنه نسخ ميتة تحتاج تنظيفًا ومساحة.",
      "VACUUM يزيل نسخًا ميتة لا تراها معاملة نشطة ويعيد مساحة لاستخدام داخلي ويحدّث خريطة رؤية لفهرس فقط، ولا يعيد مساحة نظام عادة إلا VACUUM FULL قافل معيد كتابة. ANALYZE إحصاءات مخطط منفصلة وغالبًا معًا.",
      "Autovacuum يعمل بعتبة صفوف ميتة نسبة وحجمًا وجداول ساخنة تحتاج عتبة أخفض وضبط مقياس تكلفة لا إيقافًا. معاملة خاملة طويلة تمنع تنظيف نسخ أحدث منها فتنتفخ جداول رغم Autovacuum سليم.",
      "معرفات معاملات 32 بت تلتف بعد مليارات؛ تجميد نسخ قديمة يجعلها مرئية دائمًا ويتقدم حد تجميد. مراقبة عمر أقدم معرف وتنبيه قبل خطر إيقاف كتابة حماية ذاتية. صيانة منتظمة تمنع أزمة.",
    ],
    explanationEn: [
      "Every update is a new row version with creating/deleting transaction IDs xmin/xmax; a snapshot reader sees version committed before its snapshot. Readers rarely block writers and vice versa; price is dead versions needing cleanup and space.",
      "VACUUM removes dead versions invisible to active transactions, reclaims space for internal reuse, updates visibility map for index-only; it usually does not return OS space except locking rewriting VACUUM FULL. ANALYZE planner statistics is separate, often together.",
      "Autovacuum runs by dead-row threshold ratio/size; hot tables need lower threshold and cost tuning, never disabling. A long idle transaction prevents cleaning newer dead versions, bloating tables despite healthy autovacuum.",
      "32-bit transaction IDs wrap after billions; freezing old versions makes them always visible and advances freeze horizon. Monitor oldest ID age and alert before self-protective write shutdown danger. Regular maintenance prevents crisis.",
    ],
    sections: [
      {
        title: {
          ar: "نسخ صف ولقطة قراءة",
          en: "Row versions and read snapshot",
        },
        paragraphs: {
          ar: [
            "معاملة تقرأ سعرًا ثم تحدّث أخرى وتلتزم؛ أولى ترى قديمًا بلقطتها حتى تنتهي، وثالثة جديدة ترى جديدًا. اتساق بلا قفل قراءة.",
            "تحديثات صف ساخن نفسه تصنع سلسلة نسخ وقفل صف تنافسيًا؛ تصميم عدادات مجمعة أو تقسيم يخفف.",
          ],
          en: [
            "A transaction reads price, another updates and commits; first sees old in its snapshot until it ends, a new third sees new. Consistency without read locks.",
            "Hot-row updates create version chains and row-lock contention; aggregated counters or sharding design relieves.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "BEGIN ISOLATION LEVEL REPEATABLE READ;\nSELECT price FROM app.products WHERE id = 1;\n-- another session updates and commits here\nSELECT price FROM app.products WHERE id = 1; -- same snapshot value\nCOMMIT;",
          explanation: {
            ar: "لقطة قابلة تكرار ترى قيمة ثابتة.",
            en: "Repeatable snapshot sees stable value.",
          },
          expectedOutput: "price unchanged inside transaction",
        },
        table: {
          title: {
            ar: "قرار: مشكلة MVCC أي علاج؟",
            en: "Decision: which MVCC treatment?",
          },
          headers: {
            ar: ["العرض", "السبب", "العلاج"],
            en: ["Symptom", "Cause", "Treatment"],
          },
          rows: [
            {
              cellsAr: [
                "ميتة كثيرة ساخن",
                "عتبة Autovacuum عالية",
                "خفض نسبة جدول",
              ],
              cellsEn: [
                "Many dead hot table",
                "High autovacuum threshold",
                "Lower table ratio",
              ],
            },
            {
              cellsAr: [
                "انتفاخ رغم تنظيف",
                "معاملة طويلة تمنع",
                "مهلة إنهاء مدروس",
              ],
              cellsEn: [
                "Bloat despite vacuum",
                "Long transaction blocks",
                "Timeout deliberate end",
              ],
            },
            {
              cellsAr: [
                "حجم لا يعود نظامًا",
                "VACUUM داخلي فقط",
                "FULL أو repack نافذة",
              ],
              cellsEn: [
                "Size not returned OS",
                "VACUUM internal only",
                "FULL/repack window",
              ],
            },
            {
              cellsAr: ["عمر معرف عالٍ", "تجميد متأخر", "VACUUM تجميدي مراقبة"],
              cellsEn: [
                "High ID age",
                "Late freezing",
                "Freeze vacuum monitoring",
              ],
            },
            {
              cellsAr: [
                "فهرس فقط يزور جدولًا",
                "خريطة رؤية قديمة",
                "VACUUM تحديث رؤية",
              ],
              cellsEn: [
                "Index-only visits table",
                "Stale visibility map",
                "VACUUM update visibility",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: { ar: "ملاحظة: قارئ وكاتب", en: "Note: readers and writers" },
          body: {
            ar: "MVCC يقلل حجبًا لا يلغي أقفال صف كتابة متزامنة على صف نفسه.",
            en: "MVCC reduces blocking, does not eliminate concurrent write row locks on same row.",
          },
        },
      },
      {
        title: { ar: "Autovacuum جدول ساخن", en: "Hot-table autovacuum" },
        paragraphs: {
          ar: [
            "جدول جلسات تحديث وحذف كثيف يحتاج تنظيفًا متكررًا بعتبة نسبة أخفض من افتراضي، ومراقبة آخر Autovacuum وميتة مقدرة.",
            "لا توقف Autovacuum أبدًا حلًا لبطء؛ اضبط عتبات وتكلفة وعمالًا وعالج معاملات طويلة وانتفاخًا.",
          ],
          en: [
            "Session table heavy update/delete needs frequent cleaning with lower ratio threshold than default, monitoring last autovacuum and estimated dead.",
            "Never disable autovacuum as slowness fix; tune thresholds/cost/workers and treat long transactions/bloat.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "ALTER TABLE app.sessions SET (\n  autovacuum_vacuum_scale_factor = 0.02,\n  autovacuum_analyze_scale_factor = 0.01\n);\nSELECT relname, n_live_tup, n_dead_tup, last_autovacuum, last_autoanalyze\nFROM pg_stat_user_tables WHERE schemaname = 'app'\nORDER BY n_dead_tup DESC;",
          explanation: {
            ar: "عتبة ساخنة ومراقبة ميتة وآخر تنظيف.",
            en: "Hot threshold, dead monitoring, last cleanup.",
          },
          expectedOutput: "sessions | live | dead | last_autovacuum",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: معاملة خاملة طويلة",
            en: "Warning: long idle transaction",
          },
          body: {
            ar: "idle in transaction يمنع تنظيفًا ويحتفظ أقفالًا؛ مهلة ومراقبة وإنهاء مدروس.",
            en: "Idle in transaction blocks cleanup and holds locks; timeout, monitor, deliberate termination.",
          },
        },
      },
      {
        title: {
          ar: "انتفاخ وتجميد ومراقبة عمر",
          en: "Bloat, freezing, age monitoring",
        },
        paragraphs: {
          ar: [
            "انتفاخ صفحات فارغة جزئيًا بجدول وفهرس يبطئ مسحًا وذاكرة. قياس تقريبي إحصاءات وامتدادات، ومعالجة إعادة فهرس متزامنة أو pg_repack أو FULL بنافذة قفل.",
            "عمر قاعدة وجدول بمعرفات يراقب بتنبيه ملايين قبل خطر؛ Autovacuum تجميدي قسري عند حد يحمي من التفاف.",
          ],
          en: [
            "Bloat partially empty table/index pages slows scans/memory. Approximate statistics/extensions measure; treatment concurrent reindex, pg_repack, or FULL in lock window.",
            "Database/table ID age monitored alerting millions before danger; forced anti-wraparound autovacuum at limit protects from wraparound.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "SELECT datname, age(datfrozenxid) AS xid_age\nFROM pg_database ORDER BY xid_age DESC;\nSELECT relname, age(relfrozenxid) AS xid_age,\n       pg_size_pretty(pg_total_relation_size(relid)) AS total_size\nFROM pg_stat_user_tables ORDER BY xid_age DESC LIMIT 10;",
          explanation: {
            ar: "عمر معرفات وحجم جداول تنبيه مبكر.",
            en: "ID age and table size early alert.",
          },
          expectedOutput: "store | xid_age",
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن تشغيلي: تنبيه عمر",
            en: "Operational safety: age alert",
          },
          body: {
            ar: "تجاهل عمر معرفات حتى إيقاف كتابة حماية كارثة مجدولة؛ تنبيه وتصعيد مبكر.",
            en: "Ignoring ID age until protective write shutdown is scheduled disaster; alert and escalate early.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: إيقاف Autovacuum",
          en: "Mistake: disabling autovacuum",
        },
        body: {
          ar: "ميتة وانتفاخ والتفاف تتراكم حتى أزمة؛ اضبط لا توقف.",
          en: "Dead/bloat/wraparound accumulate to crisis; tune not disable.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: VACUUM FULL روتيني",
          en: "Mistake: routine VACUUM FULL",
        },
        body: {
          ar: "قفل حصري وإعادة كتابة؛ نافذة صيانة وسبب مقاس فقط.",
          en: "Exclusive lock/rewrite; maintenance window measured reason only.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: معاملة خاملة مفتوحة",
          en: "Mistake: open idle transaction",
        },
        body: {
          ar: "تمنع تنظيفًا وأقفالًا وانتفاخًا صامتًا؛ مهلة ومراقبة.",
          en: "Blocks cleanup/locks silent bloat; timeout/monitor.",
        },
      },
    ],
    exercises: [
      {
        title: { ar: "تمرين: ضبط جدول ساخن", en: "Exercise: tune hot table" },
        prompt: {
          ar: "جلسات ميتة كثيرة: راقب واضبط عتبة وتحقق آخر Autovacuum وميتة تنخفض.",
          en: "Sessions many dead: monitor, tune threshold, verify last autovacuum/dead falls.",
        },
        requirements: {
          ar: ["pg_stat_user_tables.", "لا إيقاف Autovacuum."],
          en: ["pg_stat_user_tables.", "No disabling autovacuum."],
        },
        hint: {
          ar: "scale_factor أخفض ساخنًا.",
          en: "Lower scale_factor hot table.",
        },
        solution: {
          language: "sql",
          code: "ALTER TABLE app.sessions SET (autovacuum_vacuum_scale_factor = 0.02);\nSELECT relname, n_dead_tup, last_autovacuum\nFROM pg_stat_user_tables WHERE relname = 'sessions';",
          explanation: {
            ar: "تنظيف متكرر ساخن بمراقبة دليل.",
            en: "Frequent hot cleanup monitored evidence.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تنبيه عمر وانتفاخ",
          en: "Exercise: age and bloat alert",
        },
        prompt: {
          ar: "استعلام مراقبة عمر معرفات وأكبر جداول وميتة وعتبات تنبيه مقترحة.",
          en: "Monitoring query ID age, largest tables, dead, proposed alert thresholds.",
        },
        requirements: {
          ar: ["age(datfrozenxid).", "تنبيه قبل خطر بملايين."],
          en: ["age(datfrozenxid).", "Alert millions before danger."],
        },
        hint: {
          ar: "رتب عمرًا تنازليًا وحجمًا.",
          en: "Order age descending and size.",
        },
        solution: {
          language: "sql",
          code: "SELECT datname, age(datfrozenxid) AS xid_age FROM pg_database\nORDER BY xid_age DESC;\nSELECT relname, n_dead_tup,\n       pg_size_pretty(pg_total_relation_size(relid)) AS size\nFROM pg_stat_user_tables ORDER BY n_dead_tup DESC LIMIT 10;",
          explanation: {
            ar: "مراقبة مبكرة عمر وميتة وحجم.",
            en: "Early age/dead/size monitoring.",
          },
        },
      },
    ],
    takeawaysAr: [
      "MVCC نسخ لقطات قارئ كاتب بلا حجب غالبًا.",
      "VACUUM ميتة داخليًا ورؤية وFULL قافل استثناء.",
      "Autovacuum يضبط ساخنًا ولا يوقف أبدًا.",
      "طويلة خاملة تمنع تنظيفًا وتنفخ صامتًا.",
      "تجميد وعمر معرفات مراقبة تنبيه مبكر.",
    ],
    takeawaysEn: [
      "MVCC versions snapshots readers/writers mostly non-blocking.",
      "VACUUM dead internal/visibility, FULL locking exception.",
      "Autovacuum tuned hot, never disabled.",
      "Long idle blocks cleanup silently bloats.",
      "Freezing/ID age monitored early alert.",
    ],
    glossary: [
      {
        term: "MVCC",
        definition: {
          ar: "تزامن متعدد نسخ لقطات.",
          en: "Multi-version concurrency snapshots.",
        },
      },
      {
        term: "Dead tuple",
        definition: {
          ar: "نسخة ميتة لا تراها نشطة.",
          en: "Version invisible to active transactions.",
        },
      },
      {
        term: "Visibility map",
        definition: {
          ar: "خريطة صفحات مرئية الكل.",
          en: "All-visible pages map.",
        },
      },
      {
        term: "Bloat",
        definition: {
          ar: "انتفاخ صفحات فارغة جزئيًا.",
          en: "Partially empty pages bloat.",
        },
      },
      {
        term: "Freezing",
        definition: {
          ar: "تجميد نسخ قديمة مرئية دائمًا.",
          en: "Old versions always visible.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "-- Sanad Academy — PostgreSQL demo: MVCC health\nSELECT relname, n_live_tup, n_dead_tup, last_autovacuum\nFROM pg_stat_user_tables WHERE schemaname = 'app'\nORDER BY n_dead_tup DESC;\nSELECT datname, age(datfrozenxid) AS xid_age\nFROM pg_database ORDER BY xid_age DESC;",
    quiz: [
      {
        questionAr: "قارئ لقطة وكاتب ملتزم جديد. قارئ يرى؟",
        questionEn: "Snapshot reader, writer commits new. Reader sees?",
        optionsAr: [
          "قديم لقطته حتى انتهاء",
          "جديدًا فورًا",
          "خطأ دائمًا",
          "لا شيء",
        ],
        optionsEn: [
          "Old snapshot until end",
          "New immediately",
          "Always error",
          "Nothing",
        ],
        answer: 0,
        explanationAr: "لقطة متسقة نسخة قبل بدئها.",
        explanationEn: "Consistent snapshot version before start.",
      },
      {
        questionAr: "انتفاخ رغم Autovacuum ومعاملة خاملة أيام. سبب؟",
        questionEn: "Bloat despite autovacuum, idle transaction days. Cause?",
        optionsAr: ["فهرس فقط", "تمنع تنظيف أحدث منها", "JSONB", "شبكة"],
        optionsEn: [
          "Index only",
          "Blocks cleaning newer dead",
          "JSONB",
          "Network",
        ],
        answer: 1,
        explanationAr: "أفق لقطة قديم يحتفظ ميتة.",
        explanationEn: "Old snapshot horizon retains dead.",
      },
      {
        questionAr: "VACUUM عادي حجم نظام لا ينقص غالبًا. تفسير؟",
        questionEn: "Plain VACUUM OS size usually not shrink. Explanation?",
        optionsAr: [
          "فشل دائمًا",
          "حذف جدول",
          "مساحة إعادة داخلية لا نظام",
          "تجميد فقط",
        ],
        optionsEn: [
          "Always failed",
          "Table dropped",
          "Internal reuse not OS return",
          "Freezing only",
        ],
        answer: 2,
        explanationAr: "FULL أو repack إعادة نظام بقفل.",
        explanationEn: "FULL/repack returns OS with lock.",
      },
      {
        questionAr: "بطء واقتراح إيقاف Autovacuum. رد؟",
        questionEn: "Slowness, propose disable autovacuum. Response?",
        optionsAr: [
          "نعم فورًا",
          "أسبوع فقط",
          "حذف ميتة يدويًا",
          "اضبط عتبات وعالج طويلة وانتفاخًا",
        ],
        optionsEn: [
          "Yes now",
          "One week only",
          "Manual dead delete",
          "Tune thresholds, treat long/bloat",
        ],
        answer: 3,
        explanationAr: "إيقاف يراكم أزمة التفاف وانتفاخ.",
        explanationEn: "Disabling accumulates wraparound/bloat crisis.",
      },
    ],
  },
];
