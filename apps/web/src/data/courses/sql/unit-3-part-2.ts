import type { CourseLesson } from "@/data/course-types";

export const sqlUnit3Part2Lessons: CourseLesson[] = [
  {
    slug: "indexes-query-performance",
    titleAr:
      "الفهارس (Indexes) وأداء الاستعلام (Query Performance): EXPLAIN ومسح (Scan) مقابل بحث (Search)",
    titleEn: "Indexes and query performance: EXPLAIN, scan versus search",
    summaryAr:
      "لماذا استعلام سريع وآخر بطيء على البيانات نفسها؟ الفهرس بنية بحث مرتبة تحوّل مسح الجدول الكامل إلى بحث موجه، بكلفة كتابة ومساحة. نقرأ خطط EXPLAIN QUERY PLAN، ونصمم فهارس لأعمدة التصفية والربط والفرز، ونتجنب أنماطًا تقتل الفهرس كدالة على عمود وLIKE ببادئة مفتوحة.",
    summaryEn:
      "Why is one query fast and another slow on the same data? An index is a sorted search structure turning full table scans into directed searches, at write and space cost. We read EXPLAIN QUERY PLAN output, design indexes for filter, join, and sort columns, and avoid index-killing patterns like functions on columns and leading-wildcard LIKE.",
    duration: "65 دقيقة",
    source: "https://www.sqlite.org/queryplanner.html",
    prerequisitesAr: [
      "كل دروس الاستعلام والتصميم السابقة.",
      "تعرف أن المحرك يختار خطة التنفيذ تصريحيًا.",
    ],
    prerequisitesEn: [
      "All previous querying and design lessons.",
      "You know the engine chooses execution plans declaratively.",
    ],
    objectivesAr: [
      "شرح الفهرس كبنية مرتبة وكلفة كتابته ومساحته.",
      "قراءة EXPLAIN QUERY PLAN وتمييز SCAN من SEARCH.",
      "تصميم فهرس مركب بترتيب أعمدة مدروس.",
      "تشخيص أنماط تقتل استخدام الفهرس وإصلاحها.",
      "قياس قبل وبعد بدل تخمين مواضع البطء.",
    ],
    objectivesEn: [
      "Explain an index as a sorted structure with write and space cost.",
      "Read EXPLAIN QUERY PLAN and distinguish SCAN from SEARCH.",
      "Design a composite index with deliberate column order.",
      "Diagnose index-killing patterns and fix them.",
      "Measure before and after instead of guessing slowness.",
    ],
    explanationAr: [
      "بلا فهرس (Index)، بحث طلبات عميل واحد يمسح جدول الطلبات كله صفًا صفًا: مسح كامل (Full Scan) بكلفة تنمو مع الجدول. الفهرس على orders(customer_id) بنية مرتبة كفهرس كتاب: يقفز المحرك لموضع العميل ويقرأ طلباته فقط: بحث بالفهرس (Index Search). المفتاح الأساسي وUNIQUE ينشئان فهرسًا ضمنيًا، والمفاتيح الخارجية تحتاج فهارس صريحة في أغلب المحركات لأن الربط والحذف يبحثان بها باستمرار.",
      "EXPLAIN QUERY PLAN في SQLite وEXPLAIN ANALYZE في PostgreSQL يعرضان خطة تنفيذ المحرك (Execution Plan): مسح أم بحث، بأي فهرس، وبأي ترتيب ربط، وكلفة تقديرية وزمن فعلي. اقرأ الخطة قبل إضافة فهرس وبعده؛ فهرس لا تستخدمه الخطة عبء كتابة بلا عائد. وعلى بيانات صغيرة قد يختار المحرك المسح قصدًا لأنه أرخص فعلًا — الخطة قرار اقتصادي لا عناد.",
      "الفهرس المركب (Composite Index) على (customer_id, ordered_at) يخدم تصفية بعميل وفرزًا بتاريخه معًا، وترتيب الأعمدة حاسم: يخدم بادئة الأعمدة الأولى فحسب غالبًا. فهرس على أعمدة تصفية وربط وفرز متكررة في استعلامات حقيقية، لا على كل عمود: كل فهرس يبطئ الإدخال والتعديل ويأكل مساحة، وفهارس مكررة أو متداخلة هدر صامت.",
      "أنماط تقتل الفهرس: دالة على العمود WHERE UPPER(email) = ...، وتحويل نوع ضمني، وLIKE '%نص%' ببادئة مفتوحة لا تعرف أول حرف، وOR واسعة على أعمدة مختلفة. إصلاحات: خزّن صورة موحدة أو فهرس تعبير، وطابق الأنواع، وبحث نصي كامل FTS للنمط الحر، وإعادة صياغة OR إلى UNION ALL أحيانًا. القاعدة الأم: قس ببيانات بحجم واقعي، وغيّر شيئًا واحدًا، وقس مجددًا.",
    ],
    explanationEn: [
      "Without an index, finding one customer's orders scans the whole orders table row by row: SCAN with cost growing with the table. An index on orders(customer_id) is a sorted structure like a book index: the engine jumps to the customer's position and reads only their orders: SEARCH. Primary keys and UNIQUE create implicit indexes, and foreign keys need explicit indexes in most engines because joins and deletes search by them constantly.",
      "EXPLAIN QUERY PLAN in SQLite and EXPLAIN ANALYZE in PostgreSQL show the engine's plan: scan or search, which index, join order, estimated cost and actual time. Read the plan before and after adding an index; an index the plan ignores is write burden without return. On small data the engine may deliberately choose scanning because it truly is cheaper—the plan is an economic decision, not stubbornness.",
      "A composite index on (customer_id, ordered_at) serves filtering by customer and sorting by their date together, and column order is decisive: it generally serves prefixes of leading columns only. Index columns repeatedly filtered, joined, and sorted in real queries, not every column: each index slows inserts and updates and eats space, and duplicate or overlapping indexes are silent waste.",
      "Index-killing patterns: a function on the column WHERE UPPER(email) = ..., implicit type conversion, LIKE '%text%' with an open prefix not knowing the first character, and wide OR across different columns. Fixes: store a normalized form or an expression index, match types, full-text search FTS for free patterns, and sometimes rewriting OR as UNION ALL. Mother rule: measure with realistic-size data, change one thing, measure again.",
    ],
    sections: [
      {
        title: {
          ar: "من مسح إلى بحث بفهرس واحد",
          en: "From scan to search with one index",
        },
        paragraphs: {
          ar: [
            "خطة قبل الفهرس SCAN orders، وبعده SEARCH USING INDEX على customer_id. على ستة طلبات الفرق لا يقاس، وعلى ستة ملايين هو الفرق بين فوري ومجمد.",
            "جرّب بنفسك: EXPLAIN QUERY PLAN قبل الإنشاء وبعده وقارن حرفيًا.",
          ],
          en: [
            "Plan before the index: SCAN orders; after: SEARCH USING INDEX on customer_id. On six orders the difference is unmeasurable; on six million it is instant versus frozen.",
            "Try it yourself: EXPLAIN QUERY PLAN before and after creation and compare literally.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "EXPLAIN QUERY PLAN\nSELECT * FROM orders WHERE customer_id = 1;\nCREATE INDEX idx_orders_customer ON orders(customer_id);\nEXPLAIN QUERY PLAN\nSELECT * FROM orders WHERE customer_id = 1;",
          explanation: {
            ar: "خطة قبل وبعد تثبت أثر الفهرس لا تخمنه.",
            en: "Before-and-after plans proving index effect, not guessing it.",
          },
          expectedOutput:
            "SCAN orders\nSEARCH orders USING INDEX idx_orders_customer (customer_id=?)",
        },
        table: {
          title: {
            ar: "قرار: أين يفيد الفهرس؟",
            en: "Decision: where does an index help?",
          },
          headers: {
            ar: ["النمط", "فهرس مقترح", "ملاحظة"],
            en: ["Pattern", "Suggested index", "Note"],
          },
          rows: [
            {
              cellsAr: [
                "تصفية بمفتاح خارجي وربط به",
                "orders(customer_id)",
                "أهم فهارس الربط والحذف",
              ],
              cellsEn: [
                "Filter and join by foreign key",
                "orders(customer_id)",
                "Most important join/delete index",
              ],
            },
            {
              cellsAr: [
                "تصفية بعميل وفرز بتاريخ",
                "orders(customer_id, ordered_at)",
                "مركب بترتيب مدروس",
              ],
              cellsEn: [
                "Filter by customer, sort by date",
                "orders(customer_id, ordered_at)",
                "Composite with deliberate order",
              ],
            },
            {
              cellsAr: [
                "بحث بريد دقيق",
                "UNIQUE على email ضمنيًا",
                "فهرس موجود أصلًا",
              ],
              cellsEn: [
                "Exact email lookup",
                "Implicit UNIQUE index on email",
                "Index already exists",
              ],
            },
            {
              cellsAr: [
                "عمود قيمه قليلة التنوع وحده",
                "غالبًا لا فهرس منفرد",
                "انتقائية ضعيفة لا تختصر قراءة",
              ],
              cellsEn: [
                "Low-variety column alone",
                "Usually no solo index",
                "Weak selectivity barely cuts reads",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: فهرس المفاتيح الخارجية عادة افتراضية",
            en: "Tip: index foreign keys by default",
          },
          body: {
            ar: "الربط والحذف والتصفية تبحث بها باستمرار؛ غياب فهرسها أشهر سبب مسح كامل خفي.",
            en: "Joins, deletes, and filters search by them constantly; a missing FK index is the most common hidden full scan.",
          },
        },
      },
      {
        title: {
          ar: "فهرس مركب وترتيب أعمدته",
          en: "Composite index and its column order",
        },
        paragraphs: {
          ar: [
            "طلبات عميل مرتبة بتاريخها تستفيد من (customer_id, ordered_at) تصفية وفرزًا معًا بلا عملية فرز منفصلة. عكس الترتيب يخدم أسئلة أخرى: كل طلبات يوم عبر العملاء.",
            "صمم الفهرس من الاستعلامات الحقيقية المتكررة لا من تخيلات؛ سجلات الاستعلامات البطيئة دليلك.",
          ],
          en: [
            "A customer's orders sorted by date benefit from (customer_id, ordered_at) for filtering and sorting together with no separate sort step. Reversed order serves other questions: all orders of a day across customers.",
            "Design indexes from real repeated queries, not imagination; slow-query logs are your guide.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "CREATE INDEX idx_orders_customer_date\n  ON orders(customer_id, ordered_at);\nEXPLAIN QUERY PLAN\nSELECT id, status, ordered_at FROM orders\nWHERE customer_id = 1 ORDER BY ordered_at;",
          explanation: {
            ar: "فهرس مركب يخدم التصفية والفرز في خطة واحدة.",
            en: "A composite index serving filter and sort in one plan.",
          },
          expectedOutput:
            "SEARCH orders USING INDEX idx_orders_customer_date (customer_id=?)",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: بيانات صغيرة قد تختار المسح قصدًا",
            en: "Note: small data may deliberately choose scanning",
          },
          body: {
            ar: "على جداول ضئيلة المسح أرخص من قفزات فهرس؛ الخطة اقتصادية وستتغير مع النمو.",
            en: "On tiny tables scanning beats index jumps; the plan is economic and will change with growth.",
          },
        },
      },
      {
        title: {
          ar: "أنماط تقتل الفهرس وإصلاحها",
          en: "Index-killing patterns and their fixes",
        },
        paragraphs: {
          ar: [
            "UPPER(email) في WHERE تمنع فهرس البريد العادي لأن القيم المخزنة غير محولة. الحل تخزين بريد موحد صغير الأحرف عند الإدخال والمقارنة به مباشرة، أو فهرس تعبير على UPPER(email) نفسه.",
            "وLIKE ببادئة % بحث حر يحتاج فهرس نص كامل FTS، لا فهرسًا عاديًا يجهل أول حرف.",
          ],
          en: [
            "UPPER(email) in WHERE blocks the normal email index because stored values are untransformed. Fix by storing lowercased normalized email at insert and comparing directly, or an expression index on UPPER(email) itself.",
            "And leading-% LIKE is free search needing a full-text FTS index, not a normal index ignorant of the first character.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "-- Index-friendly: compare the stored normalized form directly\nSELECT id, name FROM customers\nWHERE email = 'sara@example.com';\n-- Index-hostile: function wraps the indexed column\n-- WHERE UPPER(email) = 'SARA@EXAMPLE.COM'",
          explanation: {
            ar: "مقارنة مباشرة بصورة موحدة تترك الفهرس يعمل.",
            en: "Direct comparison on the normalized form lets the index work.",
          },
          expectedOutput: "1|Sara Ahmed",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: فهرس لكل عمود ليس حلًا",
            en: "Warning: an index per column is not a solution",
          },
          body: {
            ar: "كل فهرس كلفة كتابة ومساحة وصيانة؛ فهرس من الاستعلامات الحقيقية وقس الأثر.",
            en: "Every index costs writes, space, and maintenance; index from real queries and measure impact.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: إضافة فهرس بلا قراءة خطة",
          en: "Mistake: adding an index without reading the plan",
        },
        body: {
          ar: "قد لا تستخدمه الخطة أصلًا فيصبح عبء كتابة صامتًا؛ EXPLAIN قبل وبعد دائمًا.",
          en: "The plan may ignore it entirely, making it silent write burden; EXPLAIN before and after always.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: دالة على عمود مفهرس في WHERE",
          en: "Mistake: function on an indexed column in WHERE",
        },
        body: {
          ar: "UPPER وDATE ونحوهما يمنعان الفهرس العادي؛ وحد الصورة أو فهرس تعبير.",
          en: "UPPER, DATE, and kin block the normal index; normalize the form or use an expression index.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تحسين على بيانات لعبة صغيرة",
          en: "Mistake: optimizing on tiny toy data",
        },
        body: {
          ar: "خطط الجداول الضئيلة لا تشبه الإنتاج؛ قس بحجم واقعي وتوزيع قريب.",
          en: "Tiny-table plans do not resemble production; measure at realistic size and distribution.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: فهرس بنود الطلب",
          en: "Exercise: order-items index",
        },
        prompt: {
          ar: "افحص خطة استعلام بنود طلب معين ومنتجاته، وأنشئ فهرسًا مناسبًا إن لزم، وقارن الخطة قبل وبعد واشرح.",
          en: "Examine the plan for querying a given order's items and products, create a suitable index if needed, compare plans before and after, and explain.",
        },
        requirements: {
          ar: [
            "EXPLAIN QUERY PLAN قبل وبعد.",
            "تعليل إن كان المفتاح الأساسي يكفي.",
          ],
          en: [
            "EXPLAIN QUERY PLAN before and after.",
            "Justify whether the primary key suffices.",
          ],
        },
        hint: {
          ar: "المفتاح المركب يبدأ بـorder_id فيخدم البحث به.",
          en: "The composite key starts with order_id, serving searches by it.",
        },
        solution: {
          language: "sql",
          code: "EXPLAIN QUERY PLAN\nSELECT product_id, quantity FROM order_items\nWHERE order_id = 101;\n-- Composite PK (order_id, product_id) already indexes\n-- the order_id prefix: SEARCH, no extra index needed.",
          explanation: {
            ar: "بادئة المفتاح المركب فهرس جاهز؛ فهرس إضافي هنا هدر كتابة.",
            en: "The composite key prefix is a ready index; an extra index here wastes writes.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: أصلح استعلامًا قاتلًا للفهرس",
          en: "Exercise: fix an index-killing query",
        },
        prompt: {
          ar: "أعد صياغة بحث بريد غير حساس للحالة وبحث اسم ببادئة مفتوحة بصيغ صديقة للفهرس أو بدائل معلنة، مع تعليل كل اختيار.",
          en: "Rewrite case-insensitive email search and open-prefix name search into index-friendly forms or declared alternatives, justifying each choice.",
        },
        requirements: {
          ar: [
            "بريد موحد مخزن أو فهرس تعبير.",
            "FTS أو قبول مسح معلن للبحث الحر.",
          ],
          en: [
            "Stored normalized email or expression index.",
            "FTS or a declared accepted scan for free search.",
          ],
        },
        hint: {
          ar: "قارن الصورة الموحدة مباشرة بدل تحويل العمود.",
          en: "Compare the normalized form directly instead of transforming the column.",
        },
        solution: {
          language: "sql",
          code: "-- Store email lowercased at insert; compare directly\nSELECT id, name FROM customers\nWHERE email = lower('SARA@EXAMPLE.COM');\n-- Free-text name search: use an FTS5 virtual table\n-- instead of LIKE '%sql%' on a normal index.",
          explanation: {
            ar: "تحويل المدخل لا العمود يبقي الفهرس عاملًا، والبحث الحر له أداته النصية.",
            en: "Transforming input, not the column, keeps the index working; free search has its text tool.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الفهرس بحث موجه بدل مسح كامل بكلفة كتابة ومساحة.",
      "EXPLAIN قبل وبعد: خطة لا تخمين.",
      "مركب بترتيب أعمدة من استعلامات حقيقية متكررة.",
      "مفاتيح خارجية مفهرسة عادة افتراضية.",
      "دالة على عمود وبادئة LIKE مفتوحة تقتلان الفهرس.",
    ],
    takeawaysEn: [
      "An index is directed search instead of full scan, at write and space cost.",
      "EXPLAIN before and after: plan, not guessing.",
      "Composite column order from real repeated queries.",
      "Indexed foreign keys as a default habit.",
      "Functions on columns and open LIKE prefixes kill indexes.",
    ],
    glossary: [
      {
        term: "Index",
        definition: {
          ar: "بنية مرتبة تسرّع البحث بكلفة كتابة ومساحة.",
          en: "Sorted structure speeding search at write and space cost.",
        },
      },
      {
        term: "Full table scan",
        definition: {
          ar: "قراءة كل صفوف الجدول للعثور على المطلوب.",
          en: "Reading every table row to find matches.",
        },
      },
      {
        term: "Query plan",
        definition: {
          ar: "خطة المحرك لتنفيذ استعلام: مسح وبحث وربط وكلفة.",
          en: "Engine's execution plan: scans, searches, joins, cost.",
        },
      },
      {
        term: "Composite index",
        definition: {
          ar: "فهرس على أعمدة عدة بترتيب حاسم.",
          en: "Index on several columns with decisive order.",
        },
      },
      {
        term: "Selectivity",
        definition: {
          ar: "قدرة شرط على اختصار الصفوف المقروءة.",
          en: "A condition's power to narrow rows read.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "-- Sanad Academy — SQL demo: index and plan\nCREATE INDEX IF NOT EXISTS idx_orders_customer_date\n  ON orders(customer_id, ordered_at);\nEXPLAIN QUERY PLAN\nSELECT id, status, ordered_at\nFROM orders\nWHERE customer_id = 1\nORDER BY ordered_at;",
    quiz: [
      {
        questionAr: "خطة SCAN orders لبحث طلبات عميل تعني؟",
        questionEn: "A SCAN orders plan for finding a customer's orders means?",
        optionsAr: [
          "قراءة الجدول كله صفًا صفًا",
          "خطأ نحويًا",
          "حذفًا وشيكًا",
          "بحثًا موجهًا بفهرس",
        ],
        optionsEn: [
          "Reading the whole table row by row",
          "Syntax error",
          "Imminent deletion",
          "Directed index search",
        ],
        answer: 0,
        explanationAr: "SCAN مسح كامل ينمو مع الجدول؛ SEARCH بفهرس هو الموجه.",
        explanationEn:
          "SCAN is a full scan growing with the table; SEARCH via index is directed.",
      },
      {
        questionAr: "أهم فهرس ينسى عادة؟",
        questionEn: "The most commonly forgotten index?",
        optionsAr: [
          "UNIQUE",
          "المفتاح الخارجي الذي يربط ويحذف به",
          "عمود نصي حر",
          "المفتاح الأساسي",
        ],
        optionsEn: [
          "UNIQUE",
          "The foreign key joined and deleted by",
          "Free text column",
          "Primary key",
        ],
        answer: 1,
        explanationAr:
          "الأساسي وUNIQUE ضمنيان؛ الخارجي يحتاج فهرسًا صريحًا غالبًا.",
        explanationEn:
          "Primary and UNIQUE are implicit; foreign keys usually need explicit indexes.",
      },
      {
        questionAr: "WHERE UPPER(email) = '...' مع فهرس بريد عادي؟",
        questionEn: "WHERE UPPER(email) = '...' with a normal email index?",
        optionsAr: [
          "يستخدمه بكفاءة",
          "يحذفه",
          "قد يمنع استخدامه لأن القيم المخزنة غير محولة",
          "يضاعفه",
        ],
        optionsEn: [
          "Uses it efficiently",
          "Deletes it",
          "May block its use because stored values are untransformed",
          "Duplicates it",
        ],
        answer: 2,
        explanationAr:
          "وحد الصورة عند التخزين أو أنشئ فهرس تعبير على الدالة نفسها.",
        explanationEn:
          "Normalize at storage or create an expression index on the function itself.",
      },
      {
        questionAr: "فهرس مركب (customer_id, ordered_at) يخدم أساسًا؟",
        questionEn:
          "A composite index (customer_id, ordered_at) mainly serves?",
        optionsAr: [
          "كل الاستعلامات",
          "الحذف فقط",
          "تصفية بتاريخ وحده بنفس الكفاءة دائمًا",
          "تصفية بعميل وفرز أو تصفية بتاريخه",
        ],
        optionsEn: [
          "All queries",
          "Deletion only",
          "Date-only filtering with equal efficiency always",
          "Filtering by customer with date sort or filter",
        ],
        answer: 3,
        explanationAr:
          "بادئة الأعمدة الأولى تحدد ما يخدمه الفهرس المركب غالبًا.",
        explanationEn:
          "The leading-column prefix determines what a composite index mainly serves.",
      },
    ],
  },
  {
    slug: "transactions-acid-isolation",
    titleAr:
      "المعاملات (Transactions) وACID: الكل أو لا شيء تحت التزامن (Concurrency) والأعطال",
    titleEn:
      "Transactions and ACID: all or nothing under concurrency and failures",
    summaryAr:
      "المعاملة وحدة عمل ذرية: إنشاء طلب وبنوده وخصم مخزون ينجح كله أو يتراجع كله. خصائص ACID الأربع، ومستويات عزل توازن صحة وتزامنًا، وأقفال وجمود يكتشف ويعالج بإعادة محاولة. هذا ما يجعل قاعدة البيانات موثوقة بمال حقيقي لا مجرد مخزن صفوف.",
    summaryEn:
      "A transaction is an atomic unit of work: creating an order, its items, and stock deduction succeeds wholly or rolls back wholly. The four ACID properties, isolation levels balancing correctness and concurrency, and locks and deadlocks detected and handled by retry. This is what makes a database trustworthy with real money, not just a row store.",
    duration: "65 دقيقة",
    source: "https://www.sqlite.org/lang_transaction.html",
    prerequisitesAr: [
      "الدروس السابقة: كتابة محروسة وحذف مرتب بمعاملة تمهيدية.",
      "تعرف خصم المخزون الحارس بـWHERE.",
    ],
    prerequisitesEn: [
      "Previous lessons: guarded writes and ordered deletion in an introductory transaction.",
      "You know guarded stock deduction in WHERE.",
    ],
    objectivesAr: [
      "شرح ACID بأمثلة تحويل مال وإنشاء طلب.",
      "تجميع عمليات مركبة في معاملة بتراجع عند الخطأ.",
      "مقارنة مستويات عزل ومخاطر قراءة قذرة وغير قابلة للتكرار.",
      "فهم أقفال وجمود واستراتيجية إعادة محاولة آمنة.",
      "إبقاء المعاملات قصيرة وتجنب انتظار خارجي داخلها.",
    ],
    objectivesEn: [
      "Explain ACID with money-transfer and order-creation examples.",
      "Group compound operations in a transaction with rollback on error.",
      "Compare isolation levels and dirty/non-repeatable read risks.",
      "Understand locks, deadlocks, and safe retry strategy.",
      "Keep transactions short and avoid external waits inside them.",
    ],
    explanationAr: [
      "ACID أربع ضمانات: الذرية (Atomicity) الكل أو لا شيء فلا طلب بلا بنود ولا خصم بلا طلب، والاتساق (Consistency) انتقال من حالة صالحة لأخرى تحترم القيود، والعزل (Isolation) معاملات متزامنة لا تفسد بعضها كأنها متسلسلة بدرجات، والديمومة (Durability) ما التُزم يبقى بعد انقطاع كهرباء. تحويل مال بين حسابين المثال الكلاسيكي: خصم وإضافة ذريان أو لا شيء.",
      "الصيغة: BEGIN ثم عمليات ثم COMMIT للاعتماد أو ROLLBACK للتراجع الكامل كأن شيئًا لم يكن. أي خطأ قيد أو استثناء داخل المعاملة يجب أن يتراجع بها في التطبيق، لا أن يلتزم نصفها. نقاط حفظ (SAVEPOINT) تسمح بتراجع جزئي داخل معاملة كبيرة عند الحاجة. وفي SQLite كاتب واحد في الوقت نفسه غالبًا، بينما PostgreSQL تزامن كتابة واسع بأقفال صفوف — فرق تشغيلي مهم عند النمو.",
      "مستويات العزل مقايضة صحة وسرعة: قراءة ملتزمة (Read Committed) افتراضي PostgreSQL تمنع القراءة القذرة لبيانات غير ملتزمة، وقابلة للتكرار (Repeatable Read) تثبت لقطة المعاملة، وقابلة للتسلسل (Serializable) أقوى صحة وأكثر إجهاضًا عند التعارض. اختر الأضعف الكافي لصحة عملك، وافهم أن عزلًا أعلى يعني إعادة محاولات أكثر يجب أن يتحملها تطبيقك بتصميم.",
      "الأقفال (Locks) تحمي الصفوف المعدلة حتى الالتزام، والجمود (Deadlock) دائرة انتظار: معاملة تمسك أ وتنتظر ب وأخرى العكس، فيجهض المحرك واحدة. دفاعات: ترتيب وصول ثابت للموارد، معاملات قصيرة، لا انتظار شبكة أو مستخدم داخل معاملة، وإعادة محاولة تلقائية محدودة للعمليات القابلة لإعادة التشغيل بأمان. معاملة طويلة مفتوحة تحبس غيرها وتضخم المشاكل.",
    ],
    explanationEn: [
      "ACID is four guarantees: Atomicity, all or nothing, so no order without items and no deduction without an order; Consistency, moving from one valid state to another respecting constraints; Isolation, concurrent transactions not corrupting each other as if serialized, in degrees; Durability, what commits survives power loss. Money transfer between accounts is the classic example: debit and credit atomically or nothing.",
      "The form: BEGIN, then operations, then COMMIT to confirm or ROLLBACK to undo completely as if nothing happened. Any constraint error or exception inside must roll back in the application, never commit half. Savepoints allow partial rollback inside a large transaction when needed. SQLite generally allows one writer at a time, while PostgreSQL has wide write concurrency with row locks—an important operational difference when growing.",
      "Isolation levels trade correctness and speed: Read Committed, PostgreSQL's default, prevents dirty reads of uncommitted data; Repeatable Read fixes the transaction's snapshot; Serializable is strongest correctness with more aborts on conflict. Choose the weakest sufficient for your business correctness, and understand higher isolation means more retries your application must handle by design.",
      "Locks protect modified rows until commit, and deadlock is a wait cycle: one transaction holds A awaiting B, another the reverse, so the engine aborts one. Defenses: consistent resource access order, short transactions, no network or user waiting inside a transaction, and bounded automatic retry for safely re-runnable operations. A long open transaction blocks others and magnifies problems.",
    ],
    sections: [
      {
        title: {
          ar: "إنشاء طلب كامل ذريًا",
          en: "Creating a complete order atomically",
        },
        paragraphs: {
          ar: [
            "طلب وبنداه وخصم مخزون في معاملة واحدة: أي فشل — مخزون ناقص أو قيد منتهك — يتراجع بالكل فلا طلب شبح ولا مخزون مخصوم بلا بيع.",
            "لاحظ حارس المخزون داخل المعاملة وفحص عدد المتأثر في التطبيق قبل COMMIT.",
          ],
          en: [
            "An order, its two items, and stock deduction in one transaction: any failure—insufficient stock or violated constraint—rolls back everything, so no ghost order and no deducted stock without a sale.",
            "Note the stock guard inside the transaction and affected-count checking in the application before COMMIT.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "BEGIN;\nINSERT INTO orders (id, customer_id, status, ordered_at)\nVALUES (107, 3, 'paid', '2026-04-10');\nINSERT INTO order_items VALUES (107, 1, 1, 35.0);\nUPDATE products SET stock = stock - 1\nWHERE id = 1 AND stock >= 1;\nCOMMIT;",
          explanation: {
            ar: "طلب وبند وخصم مخزون وحدة ذرية واحدة.",
            en: "Order, item, and stock deduction as one atomic unit.",
          },
          expectedOutput:
            "Committed together; any failure rolls back all three writes.",
        },
        table: {
          title: {
            ar: "قرار: أي مستوى عزل؟",
            en: "Decision: which isolation level?",
          },
          headers: {
            ar: ["الحالة", "المستوى", "المقايضة"],
            en: ["Case", "Level", "Tradeoff"],
          },
          rows: [
            {
              cellsAr: [
                "عمليات يومية عامة",
                "Read Committed",
                "توازن صحة وتزامن افتراضي",
              ],
              cellsEn: [
                "General daily operations",
                "Read Committed",
                "Default correctness-concurrency balance",
              ],
            },
            {
              cellsAr: [
                "تقرير طويل بلقطة ثابتة",
                "Repeatable Read",
                "ثبات قراءة بكلفة تعارض أعلى",
              ],
              cellsEn: [
                "Long report on a fixed snapshot",
                "Repeatable Read",
                "Read stability at higher conflict cost",
              ],
            },
            {
              cellsAr: [
                "قواعد مالية صارمة متداخلة",
                "Serializable مع إعادة محاولة",
                "أقوى صحة وأكثر إجهاضًا",
              ],
              cellsEn: [
                "Strict intertwined financial rules",
                "Serializable with retry",
                "Strongest correctness, more aborts",
              ],
            },
            {
              cellsAr: [
                "SQLite بكاتب واحد",
                "معاملات قصيرة منضبطة",
                "بساطة مقابل سقف تزامن كتابة",
              ],
              cellsEn: [
                "SQLite single writer",
                "Short disciplined transactions",
                "Simplicity versus write-concurrency ceiling",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: لا تنتظر مستخدمًا أو شبكة داخل معاملة",
            en: "Warning: never wait on user or network inside a transaction",
          },
          body: {
            ar: "معاملة مفتوحة تحبس أقفالًا وغيرها؛ اجمع المدخلات أولًا ثم نفذ قصيرًا والتزم.",
            en: "An open transaction holds locks and blocks others; gather inputs first, then execute briefly and commit.",
          },
        },
      },
      {
        title: { ar: "تراجع يعيد كل شيء", en: "Rollback restores everything" },
        paragraphs: {
          ar: [
            "خصم خمس وحدات داخل معاملة ثم ROLLBACK يعيد المخزون 15 كما كان، كأن التجربة لم تحدث. هكذا تختبر عمليات خطرة بأمان على نسخة أو داخل تراجع مخطط.",
            "في التطبيق كل استثناء داخل معاملة يعني ROLLBACK في معالج الخطأ بلا استثناء.",
          ],
          en: [
            "Deducting five units inside a transaction then ROLLBACK restores stock to 15 as if the experiment never happened. This is how you safely test dangerous operations on a copy or planned rollback.",
            "In the application, every exception inside a transaction means ROLLBACK in the error handler, without exception.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "BEGIN;\nUPDATE products SET stock = stock - 5 WHERE id = 2;\nSELECT stock FROM products WHERE id = 2;\nROLLBACK;\nSELECT stock FROM products WHERE id = 2;",
          explanation: {
            ar: "تعديل مؤقت داخل معاملة ثم تراجع كامل عنه.",
            en: "A temporary in-transaction change, then full rollback.",
          },
          expectedOutput: "10\n15",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: اختبر بتراجع مخطط",
            en: "Tip: test with a planned rollback",
          },
          body: {
            ar: "نفذ العملية الخطرة داخل معاملة وعاين النتيجة ثم تراجع؛ تجربة بلا أثر دائم.",
            en: "Run the dangerous operation in a transaction, inspect the result, then roll back; an experiment with no permanent effect.",
          },
        },
      },
      {
        title: { ar: "جمود وإعادة محاولة آمنة", en: "Deadlock and safe retry" },
        paragraphs: {
          ar: [
            "معاملتان تحدثان منتجين بترتيب معاكس قد تتجمدان؛ المحرك يجهض واحدة بخطأ واضح. التطبيق الناضج يعيد المحاولة مرات محدودة بتأخير متزايد لعملية قابلة لإعادة التشغيل، ويرتب الوصول للموارد باتساق ليقلل الحدوث أصلًا.",
            "إعادة محاولة عملية غير قابلة للتكرار بأمان — دفع خارجي مثلًا — خطر مضاعفة؛ صمم قابلية التكرار بمفاتيح idempotence.",
          ],
          en: [
            "Two transactions updating two products in opposite order can deadlock; the engine aborts one with a clear error. A mature application retries bounded times with growing delay for re-runnable operations, and orders resource access consistently to reduce occurrence in the first place.",
            "Retrying a non-safely-repeatable operation—an external payment, say—risks duplication; design repeatability with idempotence keys.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "-- Consistent lock order prevents most deadlocks:\n-- always update products in ascending id order\nBEGIN;\nUPDATE products SET stock = stock - 1 WHERE id = 1 AND stock >= 1;\nUPDATE products SET stock = stock - 1 WHERE id = 3 AND stock >= 1;\nCOMMIT;",
          explanation: {
            ar: "ترتيب وصول ثابت للموارد يكسر دوائر الانتظار.",
            en: "Consistent resource access order breaks wait cycles.",
          },
          expectedOutput:
            "Committed; consistent ordering avoids the classic deadlock cycle.",
        },
        callout: {
          kind: "security",
          title: {
            ar: "تحذير: إعادة محاولة بلا idempotence تضاعف",
            en: "Warning: retry without idempotence duplicates",
          },
          body: {
            ar: "عملية أثرها خارجي قد نجحت قبل انقطاع الرد؛ مفتاح idempotence يجعل التكرار آمنًا.",
            en: "An externally-effecting operation may have succeeded before the reply dropped; an idempotence key makes repetition safe.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: التزام نصف عملية مركبة",
          en: "Mistake: committing half a compound operation",
        },
        body: {
          ar: "طلب بلا بنود أو خصم بلا طلب فساد صامت؛ معاملة واحدة وتراجع عند أي خطأ.",
          en: "Order without items or deduction without order is silent corruption; one transaction, rollback on any error.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: معاملة طويلة تنتظر خارجيًا",
          en: "Mistake: long transaction waiting externally",
        },
        body: {
          ar: "أقفال محبوسة وتزامن مخنوق؛ اجمع ثم نفذ قصيرًا والتزم فورًا.",
          en: "Held locks and choked concurrency; gather, then execute briefly and commit immediately.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تجاهل أخطاء الجمود والإجهاض",
          en: "Mistake: ignoring deadlock and abort errors",
        },
        body: {
          ar: "عزل قوي وجمود يجهضان أحيانًا بتصميم؛ إعادة محاولة محدودة لعمليات آمنة التكرار.",
          en: "Strong isolation and deadlocks abort sometimes by design; bounded retry for safely repeatable operations.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: تحويل مخزون بين منتجين",
          en: "Exercise: transfer stock between products",
        },
        prompt: {
          ar: "انقل 3 وحدات مخزون من منتج 1 إلى منتج 2 داخل معاملة بحارس كفاية وترتيب وصول ثابت، مع RETURNING للتحقق.",
          en: "Move 3 stock units from product 1 to product 2 inside a transaction with a sufficiency guard and consistent access order, with RETURNING to verify.",
        },
        requirements: {
          ar: ["حارس stock >= 3 على المصدر.", "ترتيب id تصاعدي في التحديثين."],
          en: [
            "Guard stock >= 3 on the source.",
            "Ascending id order across both updates.",
          ],
        },
        hint: {
          ar: "BEGIN ثم تحديثان ثم COMMIT.",
          en: "BEGIN, two updates, then COMMIT.",
        },
        solution: {
          language: "sql",
          code: "BEGIN;\nUPDATE products SET stock = stock - 3\nWHERE id = 1 AND stock >= 3 RETURNING id, stock;\nUPDATE products SET stock = stock + 3\nWHERE id = 2 RETURNING id, stock;\nCOMMIT;",
          explanation: {
            ar: "خصم وإضافة ذريان؛ إن نقص المصدر لا يتأثر صف ويتراجع التطبيق بالكل.",
            en: "Atomic debit and credit; if the source is short, no row is affected and the app rolls back all.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تجربة حذف بتراجع",
          en: "Exercise: delete experiment with rollback",
        },
        prompt: {
          ar: "داخل معاملة احذف بنود الطلبات الملغاة والطلبات نفسها وعاين العدد ثم تراجع وتحقق أن العدد عاد كما كان.",
          en: "Inside a transaction delete cancelled orders' items and the orders, inspect the count, then roll back and verify the count returned.",
        },
        requirements: {
          ar: ["حذف أبناء قبل آباء.", "عدّ قبل وبعد التراجع."],
          en: [
            "Delete children before parents.",
            "Count before and after rollback.",
          ],
        },
        hint: {
          ar: "ستة طلبات قبل التجربة وبعد التراجع.",
          en: "Six orders before the experiment and after rollback.",
        },
        solution: {
          language: "sql",
          code: "SELECT COUNT(*) FROM orders;\nBEGIN;\nDELETE FROM order_items\nWHERE order_id IN (SELECT id FROM orders WHERE status = 'cancelled');\nDELETE FROM orders WHERE status = 'cancelled';\nSELECT COUNT(*) FROM orders;\nROLLBACK;\nSELECT COUNT(*) FROM orders;",
          explanation: {
            ar: "خمسة داخل التجربة وستة بعد التراجع؛ حذف مجرب بلا أثر دائم.",
            en: "Five inside the experiment, six after rollback; a tested deletion with no permanent effect.",
          },
        },
      },
    ],
    takeawaysAr: [
      "ACID ذرية واتساق وعزل وديمومة ضمانات مال حقيقي.",
      "عملية مركبة معاملة واحدة تتراجع عند أي خطأ.",
      "عزل أقوى صحة أعلى وإجهاض وإعادة محاولة أكثر.",
      "معاملات قصيرة وترتيب وصول ثابت يقللان الجمود.",
      "إعادة محاولة آمنة تتطلب idempotence.",
    ],
    takeawaysEn: [
      "ACID—atomicity, consistency, isolation, durability—guarantees real money.",
      "A compound operation is one transaction rolling back on any error.",
      "Stronger isolation means higher correctness, more aborts and retries.",
      "Short transactions and consistent access order reduce deadlocks.",
      "Safe retry requires idempotence.",
    ],
    glossary: [
      {
        term: "Transaction",
        definition: {
          ar: "وحدة عمل ذرية تلتزم كلها أو تتراجع كلها.",
          en: "Atomic unit of work committing or rolling back wholly.",
        },
      },
      {
        term: "ACID",
        definition: {
          ar: "ذرية واتساق وعزل وديمومة ضمانات المعاملة.",
          en: "Atomicity, consistency, isolation, durability transaction guarantees.",
        },
      },
      {
        term: "Isolation level",
        definition: {
          ar: "درجة حماية معاملة من آثار متزامنة أخرى.",
          en: "Degree of protection from other concurrent transactions.",
        },
      },
      {
        term: "Deadlock",
        definition: {
          ar: "دائرة انتظار أقفال يجهض المحرك طرفًا منها.",
          en: "Lock wait cycle where the engine aborts one side.",
        },
      },
      {
        term: "Rollback",
        definition: {
          ar: "تراجع كامل عن معاملة كأنها لم تحدث.",
          en: "Complete undo of a transaction as if it never happened.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "-- Sanad Academy — SQL demo: atomic order creation\nBEGIN;\nINSERT INTO orders (id, customer_id, status, ordered_at)\nVALUES (108, 1, 'paid', '2026-04-12');\nINSERT INTO order_items VALUES (108, 5, 2, 27.5);\nUPDATE products SET stock = stock - 2\nWHERE id = 5 AND stock >= 2;\nCOMMIT;",
    quiz: [
      {
        questionAr: "طلب أُنشئ وخصم المخزون فشل بلا معاملة. النتيجة؟",
        questionEn:
          "Order created but stock deduction failed, without a transaction. Result?",
        optionsAr: [
          "طلب شبح بلا خصم يفسد الاتساق",
          "المحرك يصلح وحده",
          "لا أثر",
          "كل شيء يتراجع تلقائيًا",
        ],
        optionsEn: [
          "A ghost order without deduction corrupts consistency",
          "The engine fixes it alone",
          "No effect",
          "Everything rolls back automatically",
        ],
        answer: 0,
        explanationAr:
          "بلا ذرية معاملة يبقى نصف العملية؛ المعاملة تجعلها كلًا أو لا شيء.",
        explanationEn:
          "Without transaction atomicity half the operation remains; a transaction makes it all or nothing.",
      },
      {
        questionAr: "قراءة بيانات غير ملتزمة من معاملة أخرى تسمى؟",
        questionEn: "Reading another transaction's uncommitted data is called?",
        optionsAr: [
          "جمود",
          "قراءة قذرة يمنعها Read Committed",
          "تراجع",
          "قراءة نظيفة",
        ],
        optionsEn: [
          "Deadlock",
          "Dirty read, prevented by Read Committed",
          "Rollback",
          "Clean read",
        ],
        answer: 1,
        explanationAr:
          "العزل الافتراضي في PostgreSQL يمنع رؤية ما لم يلتزم بعد.",
        explanationEn:
          "PostgreSQL's default isolation prevents seeing what has not committed.",
      },
      {
        questionAr: "تقليل الجمود عمليًا بـ؟",
        questionEn: "Reducing deadlocks in practice by?",
        optionsAr: [
          "حذف القيود",
          "معاملات أطول",
          "ترتيب وصول ثابت للموارد ومعاملات قصيرة وإعادة محاولة محدودة",
          "إطفاء الأقفال",
        ],
        optionsEn: [
          "Dropping constraints",
          "Longer transactions",
          "Consistent resource access order, short transactions, bounded retry",
          "Disabling locks",
        ],
        answer: 2,
        explanationAr: "كسر دوائر الانتظار بالترتيب وقصر الحبس وإعادة آمنة.",
        explanationEn:
          "Breaking wait cycles by ordering, short holding, and safe retry.",
      },
      {
        questionAr: "ديمومة ACID تعني؟",
        questionEn: "ACID durability means?",
        optionsAr: [
          "الاستعلام سريع دائمًا",
          "لا أقفال أبدًا",
          "البيانات لا تحذف أبدًا",
          "ما التُزم يبقى بعد انقطاع كهرباء أو عطل",
        ],
        optionsEn: [
          "Queries are always fast",
          "No locks ever",
          "Data is never deleted",
          "What commits survives power loss or crash",
        ],
        answer: 3,
        explanationAr: "الالتزام وعد بقاء لا مجرد نجاح لحظي في الذاكرة.",
        explanationEn:
          "Commit is a survival promise, not merely momentary in-memory success.",
      },
    ],
  },
  {
    slug: "capstone-store-database",
    titleAr:
      "المشروع الختامي (Capstone): قاعدة متجر إنتاجية وأمن الاستعلامات (Query Security)",
    titleEn: "Capstone: a production store database and query security",
    summaryAr:
      "مشروع ختامي للكورس يجمع كل شيء: مخطط مطبّع بقيود ومفاتيح، بيانات بذرة، تقارير تحليلية، فهارس مبررة بخطط، معاملات ذرية، وأمن استعلامات بمعاملات مربوطة ضد الحقن وأقل امتياز ونسخ احتياطي مجرب. سلّم التقييم 100 نقطة وبوابة 60% وشهادة، وخارطة طريق نحو قواعد البيانات وPostgreSQL.",
    summaryEn:
      "A course capstone combining everything: normalized schema with constraints and keys, seed data, analytics reports, plan-justified indexes, atomic transactions, and query security with bound parameters against injection, least privilege, and tested backup. A 100-point rubric, 60% gate, certificate, and roadmap toward Database Fundamentals and PostgreSQL.",
    duration: "120 دقيقة",
    source: "https://www.sqlite.org/lang_expr.html",
    prerequisitesAr: [
      "كل دروس الكورس الثمانية عشر تقريبًا؛ هذا تجميعها.",
      "قاعدة المتجر ومخططها وتقاريرها من الوحدات السابقة.",
    ],
    prerequisitesEn: [
      "Nearly all eighteen course lessons; this integrates them.",
      "The store database, schema, and reports from previous units.",
    ],
    objectivesAr: [
      "بناء مخطط متجر كامل مطبّع بقيود ومفاتيح وسلوك حذف.",
      "تغذية بيانات بذرة قابلة لإعادة التشغيل بـUPSERT.",
      "حزمة تقارير تحليلية متسقة الإجماليات وموثقة التعريفات.",
      "فهارس مبررة بخطط EXPLAIN ومعاملات ذرية للطلبات.",
      "حماية استعلامات التطبيق بمعاملات مربوطة وأقل امتياز ونسخ مجرب.",
    ],
    objectivesEn: [
      "Build a complete normalized store schema with constraints, keys, delete behavior.",
      "Seed data re-runnably with UPSERT.",
      "An analytics report pack with consistent totals and documented definitions.",
      "Plan-justified indexes and atomic order transactions.",
      "Protect application queries with bound parameters, least privilege, tested backup.",
    ],
    explanationAr: [
      "المشروع يبني من الصفر ما استعلمنا عنه طوال الكورس: ستة جداول مطبّعة حتى 3NF، قيود NOT NULL وUNIQUE وCHECK وDEFAULT، مفاتيح أساسية وخارجية بسلوك حذف معلن لكل علاقة، وبذرة بيانات UPSERT تعاد بلا تكرار. كل قرار مخطط يبرر بسؤال عمل أو خطر سلامة، لا بعشوائية أسماء وأنواع.",
      "فوق المخطط حزمة تقارير الوحدة الثانية متسقة: إيراد شهري بنمو وحصة، تركيز منتجات، عملاء قيمة وخمول، صحة مخزون — بإجمالي واحد 510 يتطابق عبرها وتعريفات موثقة. وفهارس مفاتيح خارجية ومركبة تبررها خطط EXPLAIN قبل وبعد، لا فهرس لكل عمود. وإنشاء طلب معاملة ذرية بحارس مخزون وتراجع عند فشل.",
      "أمن الاستعلامات خط أحمر: حقن SQL ‏(SQL Injection) يدمج مدخل مستخدم في نص الاستعلام فيغير معناه — بريد مثل ‎' OR '1'='1‎ يفتح كل الصفوف. الدفاع الوحيد الموثوق معاملات مربوطة (Parameterized Queries) بعلامات ؟ أو $1 ترسل القيم منفصلة عن نص الاستعلام فلا تصبح شيفرة أبدًا، في كل لغة وإطار. يضاف أقل امتياز (Least Privilege) لحساب التطبيق — لا حذف جداول بصلاحية قراءة تقارير — ونسخ احتياطي (Backup) مجرب الاستعادة (Restore-Tested) دوريًا.",
      "سلّم التقييم 100: مخطط وقيود ومفاتيح 25، بذرة وتقارير متسقة موثقة 25، فهارس بخطط ومعاملات ذرية 20، أمن معاملات مربوطة وأقل امتياز ونسخ 20، توثيق قرارات وعرض 10. بوابة 60% وشهادة إتمام. الطريق التالي: أساسيات قواعد البيانات لعمق النظرية، وPostgreSQL لمحرك إنتاجي كامل، وتحليل البيانات فوق أساس SQL صلب بنيته هنا.",
    ],
    explanationEn: [
      "The project builds from scratch what we queried all course: six tables normalized to 3NF, NOT NULL, UNIQUE, CHECK, and DEFAULT constraints, primary and foreign keys with declared delete behavior per relation, and UPSERT seed data re-runnable without duplication. Every schema decision is justified by a business question or integrity risk, not random names and types.",
      "Over the schema, unit two's consistent report pack: monthly revenue with growth and share, product concentration, customer value and dormancy, stock health—with one total, 510, matching across them and documented definitions. Foreign-key and composite indexes justified by EXPLAIN plans before and after, not an index per column. Order creation is an atomic transaction with stock guard and rollback on failure.",
      "Query security is a red line: SQL injection merges user input into query text changing its meaning—an email like ' OR '1'='1 opens every row. The only trustworthy defense is parameterized queries with ? or $1 placeholders sending values separately from query text so they never become code, in every language and framework. Add least privilege for the application account—no table dropping with a report-reading permission—and periodically restore-tested backup.",
      "Rubric of 100: schema, constraints, and keys 25; seed and consistent documented reports 25; plan-backed indexes and atomic transactions 20; bound-parameter security, least privilege, and backup 20; decision documentation and presentation 10. A 60% gate and completion certificate. Next path: Database Fundamentals for theory depth, PostgreSQL for a full production engine, and Data Analysis over the solid SQL foundation built here.",
    ],
    sections: [
      {
        title: {
          ar: "مخطط وبذرة قابلان لإعادة البناء",
          en: "Rebuildable schema and seed",
        },
        paragraphs: {
          ar: [
            "سكربت بناء واحد يعيد إنشاء القاعدة من الصفر بقيودها وبذرتها، يعاد تشغيله على بيئة جديدة بثقة. هذا هو الفرق بين تجربة عابرة وأصل هندسي.",
            "فعّل المفاتيح الخارجية أول سطر، ورتّب إنشاء الجداول آباء قبل أبناء.",
          ],
          en: [
            "One build script recreates the database from scratch with constraints and seed, re-runnable confidently on a new environment. This is the difference between a passing experiment and an engineering asset.",
            "Enable foreign keys in the first line, and order table creation parents before children.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "PRAGMA foreign_keys = ON;\nCREATE TABLE IF NOT EXISTS categories (\n  id INTEGER PRIMARY KEY,\n  name TEXT NOT NULL UNIQUE\n);\nINSERT INTO categories (id, name) VALUES (1, 'Books')\nON CONFLICT(id) DO UPDATE SET name = excluded.name;\nSELECT COUNT(*) AS categories FROM categories;",
          explanation: {
            ar: "بناء وبذرة يعاد تشغيلهما بلا تكرار أو انهيار.",
            en: "Build and seed re-runnable without duplication or crash.",
          },
          expectedOutput: "3",
        },
        table: {
          title: { ar: "سلّم التقييم المشروع الختامي", en: "Capstone rubric" },
          headers: {
            ar: ["المعيار", "النقاط", "دليل الإنجاز"],
            en: ["Criterion", "Points", "Evidence"],
          },
          rows: [
            {
              cellsAr: [
                "مخطط وقيود ومفاتيح",
                "25",
                "3NF وسلوك حذف معلن لكل علاقة",
              ],
              cellsEn: [
                "Schema, constraints, keys",
                "25",
                "3NF and declared delete behavior per relation",
              ],
            },
            {
              cellsAr: [
                "بذرة وتقارير متسقة",
                "25",
                "إجمالي واحد متطابق وتعريفات موثقة",
              ],
              cellsEn: [
                "Seed and consistent reports",
                "25",
                "One matching total, documented definitions",
              ],
            },
            {
              cellsAr: [
                "فهارس بخطط ومعاملات",
                "20",
                "EXPLAIN قبل وبعد وطلب ذري بحارس",
              ],
              cellsEn: [
                "Plan-backed indexes, transactions",
                "20",
                "EXPLAIN before/after, guarded atomic order",
              ],
            },
            {
              cellsAr: [
                "أمن ونسخ احتياطي",
                "20",
                "معاملات مربوطة وأقل امتياز واستعادة مجربة",
              ],
              cellsEn: [
                "Security and backup",
                "20",
                "Bound parameters, least privilege, tested restore",
              ],
            },
            {
              cellsAr: [
                "توثيق وعرض",
                "10",
                "قرارات مبررة وترتيب حتمي للتقارير",
              ],
              cellsEn: [
                "Documentation and presentation",
                "10",
                "Justified decisions, deterministic report order",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: سكربت بناء واحد من الصفر",
            en: "Tip: one build-from-scratch script",
          },
          body: {
            ar: "قاعدة لا يعاد بناؤها بسكربت واحد أصل هش؛ وثّق المخطط والبذرة والفهارس معًا.",
            en: "A database not rebuildable by one script is a fragile asset; document schema, seed, and indexes together.",
          },
        },
      },
      {
        title: {
          ar: "حقن SQL والدفاع بالمعاملات المربوطة",
          en: "SQL injection and the bound-parameter defense",
        },
        paragraphs: {
          ar: [
            "دمج مدخل مستخدم نصيًا في الاستعلام يسمح له بتغيير معناه: شرط دائم الصحة أو حذف أو تسريب. المعامل المربوط ؟ يرسل القيمة بيانات لا شيفرة، فيستحيل الهروب من موضعها.",
            "لا استثناءات: بحث وفرز وتصفية، كل مدخل خارجي معامل مربوط، وفرز الأعمدة بقائمة سماح صريحة لأن أسماء الأعمدة لا تربط كقيم.",
          ],
          en: [
            "Merging user input textually into a query lets it change meaning: an always-true condition, deletion, or leak. A bound ? parameter sends the value as data, not code, making escape from its position impossible.",
            "No exceptions: search, sort, filter—every external input is a bound parameter, and column sorting uses an explicit allowlist because column names cannot bind as values.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            '-- Safe shape: value bound separately, never merged as text\n-- Application code prepares this once, binds email per request:\nSELECT id, name, city FROM customers WHERE email = ?;\n-- Dangerous shape (never build queries like this):\n-- "SELECT ... WHERE email = \'" + user_input + "\'"',
          explanation: {
            ar: "علامة معامل تفصل البيانات عن شيفرة الاستعلام فصلًا تامًا.",
            en: "A parameter placeholder separating data from query code completely.",
          },
          expectedOutput:
            "Bound email matches at most its own customer; injection text stays inert data.",
        },
        callout: {
          kind: "security",
          title: {
            ar: "تحذير: لا دمج نصي لمدخل مستخدم أبدًا",
            en: "Warning: never textually merge user input",
          },
          body: {
            ar: "هروب يدوي وترشيح قوائم سوداء يفشلان؛ معاملات مربوطة في كل استعلام بلا استثناء.",
            en: "Manual escaping and blacklist filtering fail; bound parameters in every query without exception.",
          },
        },
      },
      {
        title: {
          ar: "أقل امتياز ونسخ مجرب وخارطة طريق",
          en: "Least privilege, tested backup, and roadmap",
        },
        paragraphs: {
          ar: [
            "حساب تقارير يقرأ فقط، وحساب تطبيق يكتب جداوله فقط، ومدير مخطط للترحيلات وحدها: اختراق طبقة لا يسلم القاعدة كلها. ونسخ احتياطي لا تجرب استعادته أمل لا خطة؛ اختبر الاستعادة دوريًا على بيئة منفصلة.",
            "بهذا اكتملت أساسيات SQL: استعلام وتصميم وتشغيل وأمن. التالي نظرية قواعد البيانات ومحرك PostgreSQL وتحليل فوق هذا الأساس.",
          ],
          en: [
            "A reporting account reads only, an application account writes only its tables, and a schema admin exists for migrations alone: breaching one layer does not surrender the whole database. A backup whose restore is never tested is hope, not a plan; test restoration periodically on a separate environment.",
            "With this, SQL fundamentals are complete: querying, design, operations, and security. Next is database theory, the PostgreSQL engine, and analysis over this foundation.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "-- Final consistency check across the report pack\nSELECT SUM(oi.quantity * oi.unit_price) AS total_revenue\nFROM orders o\nJOIN order_items oi ON oi.order_id = o.id\nWHERE o.status IN ('paid', 'shipped');",
          explanation: {
            ar: "إجمالي واحد يطابق كل تقارير الحزمة ختامًا.",
            en: "One total matching every report in the pack, in closing.",
          },
          expectedOutput: "510.0",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: نسخ بلا استعادة مجربة أمل",
            en: "Note: backup without tested restore is hope",
          },
          body: {
            ar: "جدول استعادة تجريبية دورية ووثّق زمنها؛ يوم الحادث ليس يوم اكتشاف نسخ تالفة.",
            en: "Schedule periodic trial restores and document their duration; incident day is not the day to discover corrupt backups.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "security",
        title: {
          ar: "خطأ: دمج مدخل مستخدم في نص استعلام",
          en: "Mistake: merging user input into query text",
        },
        body: {
          ar: "حقن يغير معنى الاستعلام ويسرب أو يحذف؛ معاملات مربوطة دائمًا بلا استثناء.",
          en: "Injection changes query meaning and leaks or deletes; bound parameters always, no exceptions.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: حساب تطبيق بصلاحيات مدير كاملة",
          en: "Mistake: application account with full admin rights",
        },
        body: {
          ar: "اختراق واحد يسلم حذف الجداول كلها؛ أقل امتياز لكل دور على حدة.",
          en: "One breach surrenders dropping every table; least privilege per role.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نسخ احتياطي لم تجرب استعادته",
          en: "Mistake: backup whose restore was never tested",
        },
        body: {
          ar: "نسخ تالفة تكتشف يوم الحادث؛ استعادة تجريبية دورية موثقة الزمن.",
          en: "Corrupt backups discovered on incident day; periodic documented trial restores.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: سكربت بناء متجر مصغر",
          en: "Exercise: mini store build script",
        },
        prompt: {
          ar: "اكتب سكربتًا يعيد بناء جداول الفئات والعملاء والمنتجات بقيودها وبذرة UPSERT وفهرس مفتاح خارجي، قابلًا لإعادة التشغيل مرتين بنتيجة واحدة.",
          en: "Write a script rebuilding categories, customers, and products tables with constraints, UPSERT seed, and a foreign-key index, re-runnable twice with one result.",
        },
        requirements: {
          ar: ["PRAGMA مفاتيح خارجية أولًا.", "فهرس على products(category_id)."],
          en: ["Foreign-keys PRAGMA first.", "Index on products(category_id)."],
        },
        hint: {
          ar: "CREATE TABLE IF NOT EXISTS وON CONFLICT DO UPDATE.",
          en: "CREATE TABLE IF NOT EXISTS and ON CONFLICT DO UPDATE.",
        },
        solution: {
          language: "sql",
          code: "PRAGMA foreign_keys = ON;\nCREATE TABLE IF NOT EXISTS categories (\n  id INTEGER PRIMARY KEY, name TEXT NOT NULL UNIQUE);\nCREATE TABLE IF NOT EXISTS products (\n  id INTEGER PRIMARY KEY, name TEXT NOT NULL,\n  category_id INTEGER NOT NULL REFERENCES categories(id),\n  price REAL NOT NULL CHECK (price >= 0),\n  stock INTEGER NOT NULL DEFAULT 0 CHECK (stock >= 0));\nCREATE INDEX IF NOT EXISTS idx_products_category\n  ON products(category_id);\nINSERT INTO categories (id, name) VALUES (1, 'Books')\nON CONFLICT(id) DO UPDATE SET name = excluded.name;",
          explanation: {
            ar: "بناء وبذرة وفهرس يعاد تشغيلهم بأمان على أي بيئة جديدة.",
            en: "Build, seed, and index safely re-runnable on any new environment.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: طلب ذري آمن كامل",
          en: "Exercise: complete safe atomic order",
        },
        prompt: {
          ar: "اكتب معاملة إنشاء طلب ببندين وخصم مخزون محروس لكل بند، مع بيان ما يفحصه التطبيق قبل COMMIT ومتى يتراجع.",
          en: "Write a transaction creating an order with two items and guarded stock deduction per item, stating what the application checks before COMMIT and when it rolls back.",
        },
        requirements: {
          ar: ["حارس مخزون لكل بند.", "تراجع عند أي عدد متأثر صفر."],
          en: ["Stock guard per item.", "Rollback on any zero affected count."],
        },
        hint: {
          ar: "ترتيب تحديث منتجات تصاعدي id ضد الجمود.",
          en: "Ascending product id update order against deadlock.",
        },
        solution: {
          language: "sql",
          code: "BEGIN;\nINSERT INTO orders (id, customer_id, status, ordered_at)\nVALUES (109, 2, 'paid', '2026-04-15');\nINSERT INTO order_items VALUES (109, 1, 1, 35.0), (109, 5, 1, 27.5);\nUPDATE products SET stock = stock - 1\nWHERE id = 1 AND stock >= 1;\nUPDATE products SET stock = stock - 1\nWHERE id = 5 AND stock >= 1;\n-- App checks each UPDATE affected 1 row, else ROLLBACK\nCOMMIT;",
          explanation: {
            ar: "طلب وبندان وخصمان ذريون؛ فشل أي حارس يتراجع بالكل بلا أثر جزئي.",
            en: "Order, two items, and two deductions atomically; any guard failure rolls back all with no partial effect.",
          },
        },
      },
    ],
    takeawaysAr: [
      "مخطط مطبّع بقيود ومفاتيح وسلوك حذف معلن.",
      "تقارير متسقة الإجماليات وموثقة التعريفات.",
      "فهارس بخطط ومعاملات ذرية بحارس مخزون.",
      "معاملات مربوطة ضد الحقن بلا استثناء أبدًا.",
      "أقل امتياز ونسخ باستعادة مجربة دوريًا.",
    ],
    takeawaysEn: [
      "Normalized schema with constraints, keys, declared delete behavior.",
      "Reports with consistent totals and documented definitions.",
      "Plan-backed indexes and atomic transactions with stock guards.",
      "Bound parameters against injection, no exceptions ever.",
      "Least privilege and periodically restore-tested backup.",
    ],
    glossary: [
      {
        term: "SQL injection",
        definition: {
          ar: "حقن مدخل مستخدم يغير معنى الاستعلام المدمج نصيًا.",
          en: "User input changing the meaning of a textually merged query.",
        },
      },
      {
        term: "Parameterized query",
        definition: {
          ar: "استعلام بقيم مربوطة منفصلة عن نصه فلا تصبح شيفرة.",
          en: "Query with values bound separately from its text, never becoming code.",
        },
      },
      {
        term: "Least privilege",
        definition: {
          ar: "منح كل دور أقل صلاحيات لازمة لمهمته فقط.",
          en: "Granting each role only the minimum permissions its task needs.",
        },
      },
      {
        term: "Capstone",
        definition: {
          ar: "مشروع ختامي يجمع مهارات الكورس في أصل واحد.",
          en: "Final project integrating course skills into one asset.",
        },
      },
      {
        term: "Tested backup",
        definition: {
          ar: "نسخ احتياطي جربت استعادته فعلًا ووثق زمنها.",
          en: "Backup whose restore was actually tested and timed.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "-- Sanad Academy — SQL demo: capstone consistency check\nWITH monthly AS (\n  SELECT substr(o.ordered_at, 1, 7) AS month,\n         SUM(oi.quantity * oi.unit_price) AS revenue\n  FROM orders o\n  JOIN order_items oi ON oi.order_id = o.id\n  WHERE o.status IN ('paid', 'shipped')\n  GROUP BY month\n)\nSELECT SUM(revenue) AS total_revenue FROM monthly;",
    quiz: [
      {
        questionAr: "دفاع موثوق وحيد ضد حقن SQL؟",
        questionEn: "The one trustworthy defense against SQL injection?",
        optionsAr: [
          "معاملات مربوطة ترسل القيم منفصلة عن نص الاستعلام",
          "إخفاء أسماء الجداول",
          "ترشيح كلمات محظورة",
          "هروب يدوي للأقواس",
        ],
        optionsEn: [
          "Bound parameters sending values separately from query text",
          "Hiding table names",
          "Filtering banned words",
          "Manual quote escaping",
        ],
        answer: 0,
        explanationAr:
          "القيمة المربوطة بيانات أبدًا لا شيفرة، فلا هروب من موضعها.",
        explanationEn:
          "A bound value is always data, never code, so it cannot escape its position.",
      },
      {
        questionAr: "حساب تقارير بصلاحية حذف جداول ينتهك؟",
        questionEn:
          "A reporting account with table-dropping permission violates?",
        optionsAr: ["التطبيع", "أقل امتياز", "ACID", "الفهرسة"],
        optionsEn: ["Normalization", "Least privilege", "ACID", "Indexing"],
        answer: 1,
        explanationAr:
          "كل دور بأقل صلاحيات مهمته؛ قراءة التقارير لا تحتاج حذفًا.",
        explanationEn:
          "Each role gets its task's minimum; report reading needs no dropping.",
      },
      {
        questionAr: "نسخ احتياطي موثوق شرطه؟",
        questionEn: "A trustworthy backup requires?",
        optionsAr: [
          "ضغط عالٍ",
          "حجم كبير",
          "استعادة مجربة دوريًا موثقة",
          "اسم ملف واضح",
        ],
        optionsEn: [
          "High compression",
          "Large size",
          "Periodically tested, documented restore",
          "Clear filename",
        ],
        answer: 2,
        explanationAr:
          "بلا استعادة مجربة النسخ أمل؛ التجربة الدورية تحوله خطة.",
        explanationEn:
          "Without tested restore a backup is hope; periodic trials make it a plan.",
      },
      {
        questionAr: "إجماليات تقارير المشروع متطابقة عند 510 تعني؟",
        questionEn: "Project report totals all matching at 510 means?",
        optionsAr: [
          "تكرار بيانات",
          "فهرسًا زائدًا",
          "صدفة",
          "اتساق تعريفات وحسابات عبر الحزمة كلها",
        ],
        optionsEn: [
          "Data duplication",
          "An extra index",
          "Coincidence",
          "Consistent definitions and calculations across the whole pack",
        ],
        answer: 3,
        explanationAr: "تطابق الإجمالي عبر تقارير مستقلة اختبار جودة قوي.",
        explanationEn:
          "Total agreement across independent reports is a strong quality test.",
      },
    ],
  },
];
