import type { CourseLesson } from "@/data/course-types";

export const awsUnit3Part1Lessons: CourseLesson[] = [
  {
    slug: "dynamodb-nosql",
    titleAr:
      "قاعدة NoSQL بـDynamoDB: مفاتيح وتصميم وصول وتوسع (DynamoDB NoSQL Design)",
    titleEn: "DynamoDB NoSQL: keys, access-pattern design, and scale",
    summaryAr:
      "قاعدة مفاتيح وقيم ومستندات بلا خوادم تتوسع لأي حجم بزمن ميلي ثوان: مفتاح تقسيم وفرز (Partition/Sort Key)، وتصميم مدفوع بأنماط وصول (Access-Pattern Design) لا بعلاقات، وفهارس ثانوية عالمية ومحلية (GSI/LSI)، وسعة عند الطلب ومجهزة، وتيارات (Streams) وTTL ومعاملات، وتصميم جدول واحد (Single-Table Design) لأحمال ضخمة.",
    summaryEn:
      "A serverless key-value/document database scaling to any size in milliseconds: partition/sort keys, access-pattern-driven design instead of relations, global/local secondary indexes, on-demand and provisioned capacity, streams, TTL, transactions, and single-table design for massive workloads.",
    duration: "60 دقيقة",
    source:
      "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Introduction.html",
    prerequisitesAr: [
      "أساسيات قواعد بيانات وJSON.",
      "إتمام درس قواعد علائقية مُدارة.",
    ],
    prerequisitesEn: [
      "Database and JSON basics.",
      "Completed managed relational lesson.",
    ],
    objectivesAr: [
      "التمييز بين NoSQL وعلائقي بحسب نمط وصول واتساق.",
      "تصميم مفتاح تقسيم وفرز يوزع حملا ويخدم استعلامات.",
      "استخدام فهارس GSI لأنماط وصول بديلة بوعي كلفتها.",
      "اختيار سعة عند الطلب أو مجهزة بحسب نمط حركة.",
      "استخدام تيارات وTTL ومعاملات لأحداث وانتهاء واتساق.",
    ],
    objectivesEn: [
      "Distinguish NoSQL vs relational by access pattern and consistency.",
      "Design partition/sort keys distributing load and serving queries.",
      "Use GSIs for alternate access patterns aware of cost.",
      "Choose on-demand vs provisioned capacity by traffic pattern.",
      "Use streams, TTL, and transactions for events, expiry, consistency.",
    ],
    explanationAr: [
      "DynamoDB قاعدة NoSQL مُدارة بالكامل: جدول بعناصر (Items) وسمات مرنة، كل عنصر بمفتاح أساسي مفتاح تقسيم (Partition Key) يحدد موضعه الفيزيائي ومفتاح فرز اختياري (Sort Key) يرتب عناصر تقسيم واحد. أداء ميلي ثوان ثابت عند أي حجم لأن البيانات موزعة على أقسام كثيرة، وبلا خادم تديره أو قرص تكبره.",
      "تصميم DynamoDB يبدأ من أنماط الوصول (Access Patterns) لا من كيانات وعلاقات: اكتب استعلامات تطبيقك أولا — مستخدم بمعرفه، طلبات مستخدم مرتبة زمنيا، منتج بفئته — ثم صمم مفاتيح وفهارس تخدم كل نمط باستعلام مباشر، لأن مسح جدول كامل (Scan) بطيء ومكلف ولا ربط (Join) عند القراءة؛ البيانات تُنسخ وتُهيأ عند الكتابة لقراءة سريعة.",
      "مفتاح تقسيم سيئ يصنع قسما ساخنا (Hot Partition): مفتاح بتاريخ اليوم يجمع كل كتابات اليوم في قسم واحد يختنق بينما الباقي خامل. مفتاح جيد عالي التعددية (High Cardinality) كمعرف مستخدم يوزع الحمل بالتساوي. فهرس ثانوي عالمي (GSI) يعيد تقسيم البيانات بمفتاح بديل لنمط وصول آخر، بكلفة تخزين وكتابة واتساق نهائي.",
      "سعة عند الطلب (On-Demand) تدفع لكل طلب وتتوسع فورا لحركة غير متوقعة، ومجهزة (Provisioned) وحدات قراءة وكتابة محجوزة أرخص لحركة ثابتة مع توسع تلقائي. تيارات (Streams) أحداث تغيير عنصر بترتيبها تطلق Lambda لمعالجة لاحقة، وTTL يحذف عناصر منتهية تلقائيا كجلسات، ومعاملات (Transactions) كتابة ذرية متعددة عناصر عند حاجة اتساق صارم.",
    ],
    explanationEn: [
      "DynamoDB is a fully managed NoSQL database: a table of items with flexible attributes, each with a primary key—partition key deciding physical placement and optional sort key ordering items within a partition. Millisecond performance at any size because data spreads across many partitions, with no server to manage or disk to grow.",
      "DynamoDB design starts from access patterns, not entities and relations: list your app's queries first—user by ID, a user's orders time-ordered, product by category—then design keys and indexes serving each by direct query, because full table scan is slow and costly and there is no read-time join; data is duplicated and shaped at write time for fast reads.",
      "A bad partition key creates a hot partition: a today's-date key gathers all today's writes into one choking partition while others idle. A good high-cardinality key like user ID spreads load evenly. A global secondary index re-partitions data by an alternate key for another access pattern, at storage/write cost and eventual consistency.",
      "On-demand capacity pays per request, scaling instantly for unpredictable traffic; provisioned reserves read/write units cheaper for steady traffic with auto scaling. Streams are ordered item-change events triggering Lambda for downstream processing; TTL auto-deletes expired items like sessions; transactions give atomic multi-item writes when strict consistency is needed.",
    ],
    sections: [
      {
        title: {
          ar: "تصميم بأنماط وصول أولا (Access-Pattern-First Design)",
          en: "Access-pattern-first design",
        },
        paragraphs: {
          ar: [
            "جدول متجر بمفتاح تقسيم معرف مستخدم ومفتاح فرز يبدأ بنوع كيان وتاريخ: طلبات مستخدم استعلام تقسيم واحد مرتب، وملف مستخدم عنصر بفرز PROFILE. نمط منتجات بفئة يحتاج GSI بمفتاح فئة. كل نمط موثق قبل إنشاء جدول، وكل استعلام بلا نمط يعني إعادة تصميم لا مسحا.",
            "تصميم جدول واحد (Single-Table) يجمع كيانات مرتبطة بمفاتيح مصممة لاستعلاماتها معا، قوي لكنه يحتاج انضباط توثيق عاليا.",
          ],
          en: [
            "A store table with partition key user ID and sort key starting with entity type and date: a user's orders are one sorted partition query; user profile is an item with sort PROFILE. Products-by-category needs a GSI keyed by category. Every pattern documented before table creation; a query without a pattern means redesign, not scan.",
            "Single-table design gathers related entities with keys designed for their joint queries—powerful but demanding high documentation discipline.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            'aws dynamodb query --table-name sanad-store \\\n  --key-condition-expression "PK = :pk AND begins_with(SK, :sk)" \\\n  --expression-attribute-values \'{":pk":{"S":"USER#42"},":sk":{"S":"ORDER#"}}\'',
          explanation: {
            ar: "استعلام طلبات مستخدم من تقسيم واحد مرتب.",
            en: "Query a user's orders from one sorted partition.",
          },
          expectedOutput: "Items: 12 orders returned",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: اكتب الاستعلامات قبل الجدول",
            en: "Tip: write queries before the table",
          },
          body: {
            ar: "قائمة أنماط وصول موقعة هي مخطط DynamoDB الحقيقي.",
            en: "A signed access-pattern list is the real DynamoDB schema.",
          },
        },
        table: {
          title: {
            ar: "قرار: علائقي أم DynamoDB وأي سعة؟ (Decision Guide)",
            en: "Decision: relational or DynamoDB, which capacity?",
          },
          headers: {
            ar: [
              "القرار (Decision)",
              "متى تختاره (When)",
              "المقايضة (Trade-off)",
            ],
            en: ["Decision", "When to choose it", "Trade-off"],
          },
          rows: [
            {
              cellsAr: [
                "DynamoDB",
                "وصول بمفتاح ضخم الحجم وميلي ثوان",
                "لا ربط ولا استعلام حر",
              ],
              cellsEn: [
                "DynamoDB",
                "Massive key access, milliseconds",
                "No joins or free querying",
              ],
            },
            {
              cellsAr: [
                "RDS/Aurora",
                "علاقات ومعاملات واستعلامات مرنة",
                "توسع كتابة أصعب",
              ],
              cellsEn: [
                "RDS/Aurora",
                "Relations, transactions, flexible queries",
                "Harder write scaling",
              ],
            },
            {
              cellsAr: [
                "سعة عند الطلب",
                "حركة غير متوقعة وذروات حادة",
                "أغلى لحركة ثابتة ضخمة",
              ],
              cellsEn: [
                "On-demand",
                "Unpredictable traffic, sharp peaks",
                "Costlier for huge steady traffic",
              ],
            },
            {
              cellsAr: [
                "سعة مجهزة بتوسع تلقائي",
                "حركة ثابتة متوقعة",
                "خنق إن فاقت الذروة التوقع",
              ],
              cellsEn: [
                "Provisioned + auto scaling",
                "Steady predictable traffic",
                "Throttling if peak exceeds forecast",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "قسم ساخن يقتل التوسع (Hot Partition)",
          en: "Hot partition kills scaling",
        },
        paragraphs: {
          ar: [
            "مفتاح تقسيم بقيمة واحدة شائعة — حالة طلب PENDING أو تاريخ اليوم — يجمع حملا ضخما في قسم بحدود إنتاجية فيُخنق طلبات رغم سعة جدول كلية فارغة. عالجه بمفتاح عالي تعددية أو تجزئة كتابة (Write Sharding) بلاحقة عشوائية محدودة تجمع عند قراءة.",
            "راقب مقاييس مساهمين مخنوقين (Throttled) ومساهمات مفاتيح؛ الخنق رسالة تصميم لا مجرد سعة.",
          ],
          en: [
            "A partition key with one popular value—order status PENDING or today's date—gathers huge load into one throughput-limited partition, throttling requests despite empty total table capacity. Treat it with a high-cardinality key or write sharding with a bounded random suffix gathered at read.",
            "Watch throttled metrics and key contributions; throttling is a design message, not just capacity.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            'aws dynamodb describe-table --table-name sanad-store \\\n  --query "Table.{Status:TableStatus,Billing:BillingModeSummary.BillingMode}"',
          explanation: {
            ar: "فحص حالة جدول ونمط فوترة سعته.",
            en: "Check table status and capacity billing mode.",
          },
          expectedOutput: "ACTIVE PAY_PER_REQUEST",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: مسح جدول في إنتاج",
            en: "Warning: table scan in production",
          },
          body: {
            ar: "Scan يقرأ كل عنصر ويدفع ثمنه؛ استعلام بمفتاح أو فهرس هو الطريق.",
            en: "Scan reads every item and pays for it; key/index query is the way.",
          },
        },
      },
      {
        title: {
          ar: "أحداث وانتهاء تلقائي (Streams & TTL)",
          en: "Streams and TTL",
        },
        paragraphs: {
          ar: [
            "تيار DynamoDB يبث كل إنشاء وتعديل وحذف بترتيب تقسيم، فتطلق Lambda إشعارا أو تحدث فهرس بحث أو تجمع إحصاء دون إبطاء كتابة أصلية. TTL على سمة وقت انتهاء يحذف جلسات وروابط مؤقتة وبيانات عابرة تلقائيا بلا مهمة تنظيف تديرها.",
            "معالجة تيار يجب أن تكون قابلة لإعادة التنفيذ بأمان (Idempotent) لأن أحداثا قد تتكرر.",
          ],
          en: [
            "A DynamoDB stream emits every create/update/delete in partition order, triggering Lambda to notify, update a search index, or aggregate stats without slowing the original write. TTL on an expiry-time attribute auto-deletes sessions, temporary links, and transient data with no cleanup job to manage.",
            "Stream processing must be idempotent because events may repeat.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            'aws dynamodb update-time-to-live --table-name sanad-sessions \\\n  --time-to-live-specification "Enabled=true,AttributeName=expiresAt"',
          explanation: {
            ar: "تفعيل انتهاء تلقائي لجلسات بسمة وقت.",
            en: "Enable automatic expiry for sessions by time attribute.",
          },
          expectedOutput: "TTL enabled on expiresAt",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: اتساق نهائي افتراضي",
            en: "Note: eventual consistency by default",
          },
          body: {
            ar: "قراءة قوية الاتساق متاحة بكلفة أعلى عند حاجة حقيقية فقط.",
            en: "Strongly consistent reads are available at higher cost only when truly needed.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: تصميم علائقي منقول كما هو",
          en: "Mistake: relational design copied as-is",
        },
        body: {
          ar: "جداول كيانات وربط عند قراءة ينهار أداء وكلفة؛ صمم بأنماط وصول.",
          en: "Entity tables with read-time joins collapse performance/cost; design by access patterns.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مفتاح تقسيم منخفض التعددية",
          en: "Mistake: low-cardinality partition key",
        },
        body: {
          ar: "قسم ساخن يخنق رغم سعة فارغة؛ مفتاح عالي تعددية يوزع حملا.",
          en: "Hot partition throttles despite empty capacity; high-cardinality key spreads load.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: Scan لاستعلام إنتاجي متكرر",
          en: "Mistake: Scan for repeated production query",
        },
        body: {
          ar: "يقرأ جدولا كاملا كل مرة؛ فهرس أو إعادة تصميم مفتاح هو الحل.",
          en: "Reads the whole table every time; an index or key redesign is the answer.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: صمم جدول متجر بأنماط وصول (Exercise: store table design)",
          en: "Exercise: design a store table by access patterns",
        },
        prompt: {
          ar: "أنماط: ملف مستخدم، طلبات مستخدم زمنيا، منتجات بفئة، طلب بمعرفه. صمم مفاتيح وفهرسا وبرر كل نمط.",
          en: "Patterns: user profile, user orders by time, products by category, order by ID. Design keys and an index, justifying each pattern.",
        },
        requirements: {
          ar: ["كل نمط باستعلام مفتاح أو فهرس.", "لا Scan في أي نمط."],
          en: ["Each pattern via key/index query.", "No Scan in any pattern."],
        },
        hint: {
          ar: "ابدأ بقائمة الاستعلامات واجعل المفاتيح تخدمها.",
          en: "Start with the query list and make keys serve it.",
        },
        solution: {
          language: "bash",
          code: "cat <<'EOF'\nTable PK/SK: USER#id / PROFILE; USER#id / ORDER#date#id; ORDER#id / ORDER#id\nGSI1: PK=CAT#category, SK=PRODUCT#id for products by category\nAll patterns are Query on key/index; zero Scan\nEOF",
          explanation: {
            ar: "تصميم جدول واحد بأنماط وصول موثقة.",
            en: "Single-table design with documented access patterns.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: أصلح قسما ساخنا (Exercise: fix a hot partition)",
          en: "Exercise: fix a hot partition",
        },
        prompt: {
          ar: "جدول أحداث بمفتاح تقسيم تاريخ اليوم يخنق ظهرا: اشرح السبب وصمم مفتاحا أو تجزئة كتابة وحل قراءة مجمعة.",
          en: "An events table keyed by today's date throttles at noon: explain cause, design a key or write sharding, and a gathered-read solution.",
        },
        requirements: {
          ar: ["سبب خنق رغم سعة كلية.", "قراءة مجمعة بعد تجزئة."],
          en: [
            "Throttling cause despite total capacity.",
            "Gathered read after sharding.",
          ],
        },
        hint: {
          ar: "وزع الكتابة على مفاتيح كثيرة واجمع عند قراءة محدودة.",
          en: "Spread writes over many keys; gather at bounded read.",
        },
        solution: {
          language: "bash",
          code: "cat <<'EOF'\nCause: all writes share one partition key value -> one partition limit\nFix: PK = DATE#2026-12-28#shard(0..15) random suffix; SK = timestamp#id\nRead: query 16 shards in parallel and merge-sort by timestamp\nEOF",
          explanation: {
            ar: "إصلاح قسم ساخن بتجزئة كتابة وقراءة مجمعة.",
            en: "Hot-partition fix via write sharding and gathered read.",
          },
        },
      },
    ],
    takeawaysAr: [
      "DynamoDB توسع ميلي ثوان بتصميم أنماط وصول.",
      "مفتاح تقسيم عالي تعددية يوزع حملا بلا قسم ساخن.",
      "لا ربط ولا مسح؛ بيانات تُهيأ عند كتابة لقراءة سريعة.",
      "GSI نمط وصول بديل بكلفة واتساق نهائي.",
      "تيارات أحداث وTTL انتهاء تلقائي بلا مهام تنظيف.",
    ],
    takeawaysEn: [
      "DynamoDB scales in milliseconds via access-pattern design.",
      "High-cardinality partition key spreads load without hot partitions.",
      "No joins or scans; data shaped at write for fast reads.",
      "A GSI is an alternate access pattern at cost and eventual consistency.",
      "Streams are events; TTL is automatic expiry without cleanup jobs.",
    ],
    glossary: [
      {
        term: "مفتاح تقسيم (Partition Key)",
        definition: {
          ar: "يحدد موضع عنصر فيزيائيا ويوزع حمل جدول.",
          en: "Decides an item's physical placement and spreads table load.",
        },
      },
      {
        term: "مفتاح فرز (Sort Key)",
        definition: {
          ar: "يرتب عناصر تقسيم واحد لاستعلامات نطاق.",
          en: "Orders items within one partition for range queries.",
        },
      },
      {
        term: "فهرس ثانوي عالمي (GSI)",
        definition: {
          ar: "إعادة تقسيم بمفتاح بديل لنمط وصول آخر.",
          en: "Re-partitioning by an alternate key for another access pattern.",
        },
      },
      {
        term: "قسم ساخن (Hot Partition)",
        definition: {
          ar: "قسم واحد يتلقى حملا يفوق حدوده فيخنق طلبات.",
          en: "One partition receiving load beyond its limits, throttling requests.",
        },
      },
      {
        term: "نمط وصول (Access Pattern)",
        definition: {
          ar: "استعلام تطبيق محدد يُصمم الجدول لخدمته مباشرة.",
          en: "A specific app query the table is designed to serve directly.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# AWS CLI: DynamoDB key query\naws dynamodb query --table-name sanad-store --key-condition-expression "PK = :pk" --expression-attribute-values \'{":pk":{"S":"USER#42"}}\'',
    quiz: [
      {
        questionAr:
          "تطبيق يحتاج استعلامات علائقية مرنة وربطا معقدا وتقارير حرة. القاعدة الأنسب؟",
        questionEn:
          "An app needs flexible relational queries, complex joins, free reporting. Best database?",
        optionsAr: [
          "RDS/Aurora علائقية لا DynamoDB",
          "DynamoDB بمسح متكرر",
          "ذاكرة متصفح",
          "ملفات نصية",
        ],
        optionsEn: [
          "Relational RDS/Aurora, not DynamoDB",
          "DynamoDB with repeated scans",
          "Browser memory",
          "Text files",
        ],
        answer: 0,
        explanationAr:
          "مرونة استعلام وربط قوة علائقية، وDynamoDB قوة مفتاح وحجم.",
        explanationEn:
          "Query flexibility and joins are relational strength; DynamoDB is key/scale strength.",
      },
      {
        questionAr:
          "كتابات جدول تخنق ظهرا رغم سعة كلية فارغة ومفتاحها تاريخ اليوم. التشخيص؟",
        questionEn:
          "Table writes throttle at noon despite empty total capacity; key is today's date. Diagnosis?",
        optionsAr: [
          "شبكة بطيئة عالميا",
          "قسم ساخن: كل كتابات اليوم في قسم واحد محدود",
          "شهادة منتهية",
          "كاش ممتلئ",
        ],
        optionsEn: [
          "Globally slow network",
          "Hot partition: all today's writes in one limited partition",
          "Expired certificate",
          "Full cache",
        ],
        answer: 1,
        explanationAr: "مفتاح منخفض تعددية يجمع الحمل في قسم واحد.",
        explanationEn: "Low-cardinality key gathers load into one partition.",
      },
      {
        questionAr: "نمط وصول جديد: منتجات بفئة في جدول بمفتاح مستخدم. الحل؟",
        questionEn:
          "New access pattern: products by category in a user-keyed table. Solution?",
        optionsAr: [
          "مسح جدول كل طلب",
          "حذف جدول",
          "فهرس GSI بمفتاح تقسيم فئة",
          "خادم أكبر",
        ],
        optionsEn: [
          "Scan table every request",
          "Delete the table",
          "GSI with category partition key",
          "Bigger server",
        ],
        answer: 2,
        explanationAr: "GSI يعيد تقسيم البيانات لنمط الوصول البديل.",
        explanationEn:
          "A GSI re-partitions data for the alternate access pattern.",
      },
      {
        questionAr:
          "جلسات تنتهي بعد ساعة ويجب حذفها تلقائيا بلا مهمة تنظيف. الميزة؟",
        questionEn:
          "Sessions expire after an hour and must auto-delete with no cleanup job. Feature?",
        optionsAr: [
          "نسخة قراءة",
          "مفتاح فرز أطول",
          "سعة مجهزة أكبر",
          "TTL على سمة وقت انتهاء",
        ],
        optionsEn: [
          "Read replica",
          "Longer sort key",
          "Larger provisioned capacity",
          "TTL on an expiry-time attribute",
        ],
        answer: 3,
        explanationAr: "TTL يحذف عناصر منتهية تلقائيا.",
        explanationEn: "TTL auto-deletes expired items.",
      },
    ],
  },
  {
    slug: "lambda-api-gateway-serverless",
    titleAr:
      "بلا خوادم: Lambda وبوابة API وأنماط حدثية (Lambda, API Gateway & Serverless Patterns)",
    titleEn: "Serverless: Lambda, API Gateway, and event-driven patterns",
    summaryAr:
      "حوسبة بلا خوادم تديرها: دوال Lambda تعمل عند حدث وتتوسع لصفر وألف، وبوابة API (API Gateway) واجهة HTTP بمصادقة وحدود معدل، ومشغلات أحداث من S3 وDynamoDB وجدولة، وذاكرة وزمن تنفيذ وبداية باردة (Cold Start)، وطبقات وحاويات صور، وأمان دور تنفيذ وأقل صلاحية، ومتى تختار بلا خوادم ومتى لا.",
    summaryEn:
      "Compute with no servers to manage: Lambda functions run on events, scaling to zero and thousands; API Gateway as HTTP front door with auth and rate limits; event triggers from S3, DynamoDB, and schedules; memory, timeout, and cold starts; layers and container images; execution-role least privilege; and when serverless fits or not.",
    duration: "60 دقيقة",
    source: "https://docs.aws.amazon.com/lambda/latest/dg/welcome.html",
    prerequisitesAr: [
      "برمجة بلغة واحدة على الأقل وHTTP APIs.",
      "إتمام دروس IAM وS3 وDynamoDB.",
    ],
    prerequisitesEn: [
      "Programming in at least one language and HTTP APIs.",
      "Completed IAM, S3, DynamoDB lessons.",
    ],
    objectivesAr: [
      "شرح نموذج تنفيذ Lambda وتوسعها وكلفة طلباتها.",
      "بناء API ببوابة API ومصادقة وحدود معدل وتحقق.",
      "ربط مشغلات حدثية S3 وDynamoDB وجدولة زمنية.",
      "ضبط ذاكرة وزمن وبداية باردة وتزامن محجوز.",
      "تأمين دور تنفيذ بأقل صلاحية ومتغيرات بيئة مشفرة.",
    ],
    objectivesEn: [
      "Explain Lambda execution model, scaling, and per-request cost.",
      "Build an API with API Gateway auth, rate limits, validation.",
      "Wire event triggers from S3, DynamoDB, and schedules.",
      "Tune memory, timeout, cold start, and reserved concurrency.",
      "Secure execution role with least privilege and encrypted env vars.",
    ],
    explanationAr: [
      "Lambda حوسبة حدثية بلا خوادم: ترفع دالة بلغة كـPython أو Node، وتشغلها أحداث — طلب HTTP، ملف جديد في S3، رسالة طابور، جدول زمني — فتتوسع نسخ متوازية بحسب الحمل وتنكمش لصفر عند الهدوء، وتدفع لزمن تنفيذ وطلبات فقط. لا نظام تشغيل تحدثه ولا أسطول تديره، مقابل حدود زمن تنفيذ وحالة عابرة.",
      "بوابة API (API Gateway) وجه HTTP لدوالك وخدماتك: مسارات وأساليب، مصادقة بمفوض JWT أو Cognito أو مفاتيح API، حدود معدل وحصص (Throttling/Quota) تحمي خلفية من فيض، تحقق طلبات، ومراحل نشر. هي حارس باب يرفض مبكرا ما لا يستحق إيقاظ دالة ودفع كلفتها.",
      "بيئة تنفيذ Lambda ذاكرة تضبط معالجها تناسبيا: ذاكرة أكبر تعني معالجا أسرع وكلفة زمن أقل غالبا لمهمة حسابية. بداية باردة (Cold Start) زمن تهيئة نسخة جديدة يظهر تأخيرا أول طلب، يخف بحزم صغيرة وتهيئة خارج معالج وذاكرة سخية وتزامن مجهز (Provisioned Concurrency) لحركة حرجة. حالة محلية في /tmp عابرة لا تعتمد عليها.",
      "كل دالة دور تنفيذ (Execution Role) بأقل صلاحية لمهمتها فقط: قراءة حاوية واحدة وكتابة جدول واحد، لا مدير شامل. متغيرات بيئة لتهيئة وأسرار من Secrets Manager لا شيفرة. سجلات CloudWatch لكل استدعاء بمعرف طلب يتتبع خطأ من بوابة لدالة لقاعدة. بلا خوادم لا يعني بلا أمان أو مراقبة.",
    ],
    explanationEn: [
      "Lambda is event-driven serverless compute: you upload a function in Python or Node, events trigger it—HTTP request, new S3 file, queue message, schedule—parallel copies scale with load and shrink to zero when quiet, paying only for execution time and requests. No OS to patch or fleet to manage, in exchange for execution-time limits and ephemeral state.",
      "API Gateway is the HTTP face of your functions and services: routes and methods, auth via JWT authorizer, Cognito, or API keys, throttling/quotas protecting backends from floods, request validation, and deployment stages. It is a door guard rejecting early what does not deserve waking a function and paying its cost.",
      "Lambda memory proportionally sets CPU: more memory means faster CPU and often lower time cost for compute tasks. A cold start is new-copy initialization delay on first request, eased by small packages, initialization outside the handler, generous memory, and provisioned concurrency for critical traffic. Local /tmp state is ephemeral—never depend on it.",
      "Every function has an execution role with least privilege for its task only: read one bucket, write one table, no broad admin. Environment variables for config, secrets from Secrets Manager not code. CloudWatch logs per invocation with request ID tracing an error from gateway to function to database. Serverless does not mean security-less or monitoring-less.",
    ],
    sections: [
      {
        title: {
          ar: "API بلا خوادم من بوابة لقاعدة (Serverless API)",
          en: "Serverless API from gateway to database",
        },
        paragraphs: {
          ar: [
            "وصفة: بوابة API بمفوض JWT يتحقق هوية، دالة Lambda بمنطق أعمال، DynamoDB ببيانات، ودور تنفيذ ضيق. تتوسع كل طبقة وحدها وتدفع عند استخدام، وتناسب APIs متقطعة وذروات حادة وفرق صغيرة بلا عمليات خوادم.",
            "تحقق مدخلات عند بوابة ودالة معا؛ بوابة ترفض شكلا ودالة تتحقق معنى وصلاحية مورد.",
          ],
          en: [
            "Recipe: API Gateway with JWT authorizer verifying identity, Lambda function with business logic, DynamoDB data, narrow execution role. Each layer scales alone, you pay on use—fitting spiky APIs and small teams without server operations.",
            "Validate input at gateway and function together; gateway rejects shape, function verifies meaning and resource permission.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "import json, os, boto3\ntable = boto3.resource('dynamodb').Table(os.environ['TABLE'])\n\ndef handler(event, context):\n    user_id = event['requestContext']['authorizer']['jwt']['claims']['sub']\n    item = table.get_item(Key={'PK': f'USER#{user_id}', 'SK': 'PROFILE'}).get('Item')\n    return {'statusCode': 200 if item else 404,\n            'body': json.dumps(item or {'error': 'not found'})}",
          explanation: {
            ar: "دالة Lambda تقرأ ملف مستخدم مصادق من DynamoDB.",
            en: "Lambda reading an authenticated user's profile from DynamoDB.",
          },
          expectedOutput: '{"statusCode": 200}',
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: هيئ عملاء خارج المعالج",
            en: "Tip: initialize clients outside the handler",
          },
          body: {
            ar: "عميل boto3 خارج المعالج يعاد استخدامه بين استدعاءات دافئة فيخفف بداية باردة.",
            en: "A boto3 client outside the handler is reused across warm invocations, easing cold starts.",
          },
        },
        table: {
          title: {
            ar: "قرار: بلا خوادم أم خوادم أم حاويات؟ (Decision Guide)",
            en: "Decision: serverless, servers, or containers?",
          },
          headers: {
            ar: [
              "القرار (Decision)",
              "متى تختاره (When)",
              "المقايضة (Trade-off)",
            ],
            en: ["Decision", "When to choose it", "Trade-off"],
          },
          rows: [
            {
              cellsAr: [
                "Lambda",
                "أحداث وAPIs متقطعة وذروات",
                "حد زمن تنفيذ وحالة عابرة",
              ],
              cellsEn: [
                "Lambda",
                "Events, spiky APIs, peaks",
                "Execution-time limit, ephemeral state",
              ],
            },
            {
              cellsAr: [
                "حاويات ECS/Fargate",
                "خدمات طويلة وتحكم بيئة كامل",
                "إدارة أسطول ومهام أكثر",
              ],
              cellsEn: [
                "ECS/Fargate containers",
                "Long services, full environment control",
                "More fleet/task management",
              ],
            },
            {
              cellsAr: [
                "EC2",
                "نظام خاص وحمل ثابت ضخم",
                "عبء تحديث وتوافر عليك",
              ],
              cellsEn: [
                "EC2",
                "Custom OS, huge steady load",
                "Patching/availability burden on you",
              ],
            },
            {
              cellsAr: [
                "بوابة API + Lambda",
                "وجه HTTP مصادق محدود معدل",
                "كلفة طلب عند حجم ضخم ثابت",
              ],
              cellsEn: [
                "API Gateway + Lambda",
                "Authenticated rate-limited HTTP face",
                "Per-request cost at huge steady volume",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "مشغلات حدثية تبني خطوط معالجة (Event Triggers)",
          en: "Event triggers build processing pipelines",
        },
        paragraphs: {
          ar: [
            "صورة ترفع لـS3 فتطلق Lambda تصغيرا ووسما، وصف DynamoDB يتغير فيبث تيار تحديث بحث، وجدولة EventBridge تنظف ليلا. كل خطوة دالة صغيرة بمهمة واحدة وقابلة إعادة محاولة، وطابور رسائل ميتة (DLQ) يلتقط فشل نهائي للفحص بدل ضياع صامت.",
            "اجعل معالجة حدث قابلة إعادة تنفيذ بأمان؛ أحداث قد تتكرر أو تصل بترتيب مختلف.",
          ],
          en: [
            "An image uploads to S3 triggering Lambda resize/tagging; a DynamoDB row changes streaming a search-index update; an EventBridge schedule cleans nightly. Each step is a small single-task retryable function, and a dead-letter queue captures final failures for inspection instead of silent loss.",
            "Make event processing idempotent; events may repeat or arrive out of order.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            'aws lambda list-functions \\\n  --query "Functions[].{Name:FunctionName,Runtime:Runtime,Memory:MemorySize}"',
          explanation: {
            ar: "عرض دوال Lambda وبيئاتها وذاكرتها.",
            en: "Show Lambda functions, runtimes, and memory.",
          },
          expectedOutput: "resize-image python3.12 512",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: فشل بلا DLQ ضياع صامت",
            en: "Warning: failure without DLQ is silent loss",
          },
          body: {
            ar: "حدث يفشل نهائيا بلا طابور ميت يختفي؛ التقطه وإنذره وافحصه.",
            en: "A finally-failing event without a dead-letter queue vanishes; capture, alarm, inspect it.",
          },
        },
      },
      {
        title: {
          ar: "ضبط أداء وكلفة دالة (Tuning Performance & Cost)",
          en: "Tuning function performance and cost",
        },
        paragraphs: {
          ar: [
            "جرّب ذاكرات متعددة وقس زمنا وكلفة؛ مهمة حسابية بذاكرة مضاعفة قد تنهي بأقل من نصف زمن فتكلف أقل رغم سعر أعلى. حدد زمن تنفيذ أقصى يمنع تعليقا مكلفا، وتزامنا محجوزا يحمي قاعدة خلفية من فيض نسخ، وإنذار أخطاء وخنق.",
            "بلا خوادم رخيص عند هدوء وقد يفوق خوادم عند حمل ثابت ضخم؛ احسب نقطة تعادل قبل اختيار.",
          ],
          en: [
            "Try multiple memory sizes and measure time and cost; a compute task with double memory may finish in under half the time, costing less despite higher rate. Set a max timeout preventing costly hangs, reserved concurrency protecting a backend database from copy floods, and alarms on errors and throttles.",
            "Serverless is cheap when quiet and may exceed servers at huge steady load; compute the break-even before choosing.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "aws lambda update-function-configuration --function-name resize-image \\\n  --memory-size 1024 --timeout 60",
          explanation: {
            ar: "رفع ذاكرة دالة صورة وضبط زمنها الأقصى.",
            en: "Raise image function memory and set its timeout.",
          },
          expectedOutput: "MemorySize 1024 Timeout 60",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: حالة محلية عابرة",
            en: "Note: local state is ephemeral",
          },
          body: {
            ar: "ملفات /tmp وذاكرة نسخة قد تختفي أي استدعاء؛ حالة دائمة في S3 أو قاعدة.",
            en: "/tmp files and copy memory may vanish any invocation; durable state lives in S3 or a database.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: دور تنفيذ بصلاحيات مدير",
          en: "Mistake: execution role with admin rights",
        },
        body: {
          ar: "اختراق دالة صغيرة يعني حسابا كاملا؛ أقل صلاحية لمهمة واحدة فقط.",
          en: "Compromising a small function means the whole account; least privilege for one task only.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: حالة مهمة في ذاكرة دالة",
          en: "Mistake: important state in function memory",
        },
        body: {
          ar: "نسخة تموت فتموت الحالة؛ دائم في قاعدة أو S3 وعابر فقط محليا.",
          en: "Copy dies, state dies; durable in database/S3, only ephemeral locally.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: API بلا مصادقة وحدود معدل",
          en: "Mistake: API without auth and rate limits",
        },
        body: {
          ar: "فيض طلبات يوقظ دوالا ويفوتر ويخنق خلفية؛ بوابة تحرس مبكرا.",
          en: "Request floods wake functions, bill, and choke backends; gateway guards early.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: صمم API طلبات بلا خوادم (Exercise: serverless orders API)",
          en: "Exercise: design a serverless orders API",
        },
        prompt: {
          ar: "مسارات إنشاء طلب وقراءته بمصادقة وحدود ودالة وجدول ودور ضيق وسجلات وإنذارات: صمم كل طبقة.",
          en: "Create/read order routes with auth, limits, function, table, narrow role, logs, and alarms: design every layer.",
        },
        requirements: {
          ar: ["مصادقة وحد معدل عند بوابة.", "دور تنفيذ بأقل صلاحية."],
          en: [
            "Auth and rate limit at gateway.",
            "Least-privilege execution role.",
          ],
        },
        hint: {
          ar: "بوابة تحرس، دالة تنفذ، جدول يحفظ، دور يضيق.",
          en: "Gateway guards, function executes, table stores, role narrows.",
        },
        solution: {
          language: "bash",
          code: "cat <<'EOF'\nAPI Gateway HTTP API + JWT authorizer + throttling 100 rps\nLambda create-order / get-order, DynamoDB single table, role: Put/Get one table only\nCloudWatch logs + alarms on 5xx/throttles; DLQ for async failures\nEOF",
          explanation: {
            ar: "تصميم API بلا خوادم محروس ومضيق الصلاحية.",
            en: "Guarded serverless API with narrow permissions.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: خط معالجة صور حدثي (Exercise: image pipeline)",
          en: "Exercise: event-driven image pipeline",
        },
        prompt: {
          ar: "رفع صورة يصغرها ويوسمها ويحدث بحثا مع فشل ملتقط وإعادة آمنة: صمم أحداثا ودوالا وطابور ميت.",
          en: "Image upload resizes, tags, and updates search with captured failure and safe retry: design events, functions, dead-letter queue.",
        },
        requirements: {
          ar: ["معالجة قابلة إعادة تنفيذ بأمان.", "فشل نهائي ملتقط منبه."],
          en: ["Idempotent processing.", "Final failure captured and alarmed."],
        },
        hint: {
          ar: "كل خطوة دالة صغيرة وحدث قابل تكرار بلا ضرر.",
          en: "Each step a small function; repeatable events without harm.",
        },
        solution: {
          language: "bash",
          code: "cat <<'EOF'\nS3 upload -> Lambda resize (idempotent by object key+etag) -> S3 thumbs\nDynamoDB stream -> Lambda index search; EventBridge nightly cleanup\nDLQ + alarm on final failures; reserved concurrency caps downstream load\nEOF",
          explanation: {
            ar: "خط صور حدثي آمن إعادة وفشل ملتقط.",
            en: "Event image pipeline, safe retry, captured failure.",
          },
        },
      },
    ],
    takeawaysAr: [
      "Lambda أحداث وتوسع لصفر ودفع عند تنفيذ فقط.",
      "بوابة API وجه مصادق محدود معدل يحرس خلفية.",
      "ذاكرة أكبر معالج أسرع وكلفة زمن قد تنخفض.",
      "دور تنفيذ أقل صلاحية وحالة دائمة خارج دالة.",
      "فشل حدثي يحتاج DLQ وإنذارا لا ضياعا صامتا.",
    ],
    takeawaysEn: [
      "Lambda is events, scale-to-zero, pay-per-execution.",
      "API Gateway is an authenticated rate-limited face guarding backends.",
      "More memory means faster CPU and possibly lower time cost.",
      "Least-privilege execution role; durable state outside the function.",
      "Event failure needs a DLQ and alarm, not silent loss.",
    ],
    glossary: [
      {
        term: "دالة Lambda (Function)",
        definition: {
          ar: "شيفرة تعمل عند حدث بلا خادم تديره وتتوسع تلقائيا.",
          en: "Code running on events with no server to manage, auto-scaling.",
        },
      },
      {
        term: "بوابة API (API Gateway)",
        definition: {
          ar: "وجه HTTP بمصادقة وحدود معدل وتحقق أمام خدمات خلفية.",
          en: "HTTP face with auth, rate limits, validation before backends.",
        },
      },
      {
        term: "بداية باردة (Cold Start)",
        definition: {
          ar: "زمن تهيئة نسخة دالة جديدة يظهر تأخير أول طلب.",
          en: "New function copy initialization delay on first request.",
        },
      },
      {
        term: "دور تنفيذ (Execution Role)",
        definition: {
          ar: "هوية IAM لدالة تحدد ما تستطيع الوصول إليه.",
          en: "A function's IAM identity defining what it can reach.",
        },
      },
      {
        term: "طابور رسائل ميتة (DLQ)",
        definition: {
          ar: "يلتقط أحداثا فشلت نهائيا للفحص بدل ضياعها.",
          en: "Captures finally-failed events for inspection instead of loss.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# AWS CLI: Lambda and API inspection\naws lambda list-functions --query "Functions[].FunctionName"\naws apigatewayv2 get-apis --query "Items[].Name"',
    quiz: [
      {
        questionAr: "API متقطع بذروات حادة وفريق بلا عمليات خوادم. بنية أنسب؟",
        questionEn:
          "A spiky API with sharp peaks and a team without server operations. Best architecture?",
        optionsAr: [
          "خادم ضخم يعمل دائما",
          "بوابة API وLambda وDynamoDB تتوسع وتنكمش لصفر",
          "حاسوب مكتبي بمكتب",
          "قاعدة عامة بلا بوابة",
        ],
        optionsEn: [
          "Huge server running always",
          "API Gateway, Lambda, DynamoDB scaling and shrinking to zero",
          "Office desktop computer",
          "Public database without gateway",
        ],
        answer: 1,
        explanationAr: "بلا خوادم يدفع عند حدث ويتوسع مع ذروة.",
        explanationEn: "Serverless pays on events and scales with peaks.",
      },
      {
        questionAr: "دالة صورة بطيئة بذاكرة صغيرة. ضبط قد يسرع ويخفض كلفة زمن؟",
        questionEn:
          "An image function is slow with small memory. Tuning that may speed and cut time cost?",
        optionsAr: [
          "خفض ذاكرة لأدنى حد",
          "زمن تنفيذ لا نهائي",
          "رفع ذاكرة فيرتفع معالج تناسبيا وينخفض زمن تنفيذ",
          "دور مدير شامل",
        ],
        optionsEn: [
          "Lower memory to minimum",
          "Infinite timeout",
          "Raise memory so CPU rises proportionally and execution time falls",
          "Broad admin role",
        ],
        answer: 2,
        explanationAr: "ذاكرة Lambda تضبط معالجها؛ أسرع قد يعني أرخص.",
        explanationEn: "Lambda memory sets its CPU; faster can mean cheaper.",
      },
      {
        questionAr: "حدث معالجة فشل نهائيا واختفى بلا أثر. عنصر مفقود؟",
        questionEn:
          "A processing event finally failed and vanished without trace. Missing element?",
        optionsAr: [
          "حاوية عامة",
          "شهادة TLS",
          "منطقة أبعد",
          "طابور رسائل ميتة DLQ وإنذار فشل",
        ],
        optionsEn: [
          "Public bucket",
          "TLS certificate",
          "Farther Region",
          "Dead-letter queue and failure alarm",
        ],
        answer: 3,
        explanationAr: "DLQ يلتقط فشل نهائي للفحص وإعادة معالجة.",
        explanationEn:
          "DLQ captures final failure for inspection and reprocessing.",
      },
      {
        questionAr:
          "دالة تقرأ حاوية واحدة لكن دورها AdministratorAccess. الحكم؟",
        questionEn:
          "A function reads one bucket but its role is AdministratorAccess. Verdict?",
        optionsAr: [
          "خطر مرفوض؛ دور بأقل صلاحية لتلك الحاوية فقط",
          "مقبول لسرعة تطوير دائمة",
          "مطلوب لعمل Lambda",
          "آمن لأن دالة صغيرة",
        ],
        optionsEn: [
          "Unacceptable risk; least-privilege role for that bucket only",
          "Fine for permanent dev speed",
          "Required for Lambda to work",
          "Safe because function is small",
        ],
        answer: 0,
        explanationAr: "اختراق دالة بصلاحية مدير اختراق حساب كامل.",
        explanationEn:
          "Compromising an admin-role function compromises the whole account.",
      },
    ],
  },
  {
    slug: "sqs-sns-eventbridge-messaging",
    titleAr:
      "رسائل وأحداث: SQS وSNS وEventBridge وStep Functions (Messaging & Event-Driven Architecture)",
    titleEn: "Messaging and events: SQS, SNS, EventBridge, and Step Functions",
    summaryAr:
      "فك اقتران أنظمة برسائل وأحداث: طوابير SQS بمهلة رؤية وطابور ميت، ونشر واشتراك SNS لتوزيع واسع، وناقل أحداث EventBridge بقواعد وجدولة، وتنسيق سير عمل Step Functions بحالات وانتظار وإعادة، وأنماط منتج ومستهلك ونشر/اشتراك وملحمة (Saga)، حتى يمتص نظامك ذروة وفشل مكون دون سقوط الكل.",
    summaryEn:
      "Decoupling systems with messages and events: SQS queues with visibility timeout and dead-letter queues, SNS pub/sub fan-out, EventBridge bus with rules and schedules, Step Functions workflow orchestration with states/waits/retries, and producer-consumer, pub/sub, and saga patterns—so your system absorbs peaks and component failure without total collapse.",
    duration: "60 دقيقة",
    source:
      "https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/welcome.html",
    prerequisitesAr: [
      "إتمام درس Lambda والأحداث.",
      "فهم API وJSON وفشل شبكي أساسي.",
    ],
    prerequisitesEn: [
      "Completed Lambda/events lesson.",
      "Understanding APIs, JSON, basic network failure.",
    ],
    objectivesAr: [
      "شرح فك اقتران بطابور وامتصاص ذروة وفشل مستهلك.",
      "ضبط مهلة رؤية وطابور ميت وإعادة محاولة SQS.",
      "التمييز بين طابور ونشر/اشتراك وناقل أحداث.",
      "تنسيق سير عمل متعدد خطوات بـStep Functions.",
      "تصميم معالجة قابلة إعادة تنفيذ وترتيب عند حاجة FIFO.",
    ],
    objectivesEn: [
      "Explain queue decoupling absorbing peaks and consumer failure.",
      "Tune SQS visibility timeout, DLQ, and retries.",
      "Distinguish queue vs pub/sub vs event bus.",
      "Orchestrate multi-step workflow with Step Functions.",
      "Design idempotent processing and FIFO ordering when needed.",
    ],
    explanationAr: [
      "طابور SQS مخزن رسائل بين منتج ومستهلك: منتج يرسل ويمضي، ومستهلك يسحب بوتيرته، فذروة طلبات تنتظر بأمان بدل إسقاط خدمة، ومستهلك ساقط تعود رسائله لغيره. فك الاقتران (Decoupling) يجعل كل مكون يتوسع ويفشل وينشر مستقلا، وهو أساس أنظمة مرنة واسعة.",
      "مهلة الرؤية (Visibility Timeout) تخفي رسالة أثناء معالجتها فلا يأخذها مستهلك آخر، وإن لم يحذفها بمهلة عادت للطابور لإعادة محاولة. رسالة سامة تفشل دائما تنتقل بعد محاولات لطابور ميت (DLQ) للفحص بدل سد الطابور. تسليم SQS قياسي مرة على الأقل (At-Least-Once) وبترتيب تقريبي، فمعالجة قابلة إعادة تنفيذ بأمان شرط، وFIFO يضمن ترتيبا وتفردا بكلفة إنتاجية.",
      "SNS نشر واشتراك (Pub/Sub): موضوع واحد يوزع رسالة لمشتركين كثيرين — طوابير وبريد ودوال وHTTP — بنمط توزيع واسع (Fan-Out) كطلب جديد يهم مخزنا وفوترة وإشعارا معا. EventBridge ناقل أحداث بقواعد تصفية غنية بمحتوى حدث وجدولة زمنية ومصادر SaaS وAWS، لمعمارية حدثية (Event-Driven) تتفاعل مكوناتها دون معرفة بعضها.",
      "Step Functions تنسق سير عمل (Workflow) حالات وانتظار وتفرع وإعادة محاولة وتعويض: طلب يمر دفعا ومخزنا وشحنا وإشعارا، وخطوة تنتظر موافقة بشرية أياما، وفشل يعوض ما سبق بنمط ملحمة (Saga). حالة سير عمل محفوظة ومرئية بدل منطق تنسيق مبعثر في شيفرة دوال وطوابير.",
    ],
    explanationEn: [
      "An SQS queue is a message buffer between producer and consumer: producer sends and moves on, consumer pulls at its pace, so request peaks wait safely instead of dropping a service, and a fallen consumer's messages return to others. Decoupling lets each component scale, fail, and deploy independently—the foundation of resilient large systems.",
      "Visibility timeout hides a message during processing so no other consumer takes it; if not deleted in time it returns for retry. A poison message always failing moves after attempts to a dead-letter queue for inspection instead of blocking the queue. Standard SQS delivery is at-least-once with approximate ordering, so idempotent processing is mandatory; FIFO guarantees order and deduplication at throughput cost.",
      "SNS is pub/sub: one topic distributes a message to many subscribers—queues, email, functions, HTTP—in fan-out, like a new order mattering to inventory, billing, and notification together. EventBridge is an event bus with rich content-filter rules, schedules, and SaaS/AWS sources, for event-driven architecture whose components react without knowing each other.",
      "Step Functions orchestrates workflows of states, waits, branches, retries, and compensation: an order passes payment, inventory, shipping, notification; a step waits days for human approval; failure compensates prior steps in saga pattern. Workflow state is saved and visible instead of orchestration logic scattered across function and queue code.",
    ],
    sections: [
      {
        title: {
          ar: "طابور يمتص ذروة طلبات (Queue Absorbs Peak)",
          en: "Queue absorbs an order peak",
        },
        paragraphs: {
          ar: [
            "تخفيضات تضاعف طلبات عشر مرات: API يقبل طلبا ويضعه طابورا ويرد فورا برقم تتبع، ومستهلكون يتوسعون بعمق طابور يعالجون بوتيرة قاعدة آمنة. مستخدم لا ينتظر معالجة كاملة، ونظام لا يسقط بذروته الخاصة.",
            "راقب عمر أقدم رسالة لا عددها فقط؛ عمر متزايد يعني مستهلكين لا يلحقون.",
          ],
          en: [
            "A sale multiplies orders tenfold: API accepts an order, queues it, replies instantly with a tracking number; consumers scale by queue depth processing at a database-safe pace. Users do not wait for full processing; the system does not fall under its own peak.",
            "Watch oldest-message age, not just count; growing age means consumers cannot keep up.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "aws sqs get-queue-attributes \\\n  --queue-url https://sqs.eu-west-1.amazonaws.com/111122223333/orders \\\n  --attribute-names ApproximateNumberOfMessages ApproximateAgeOfOldestMessage",
          explanation: {
            ar: "فحص عمق طابور طلبات وعمر أقدم رسالة.",
            en: "Check order queue depth and oldest message age.",
          },
          expectedOutput: "Messages 1200 Age 45s",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: توسع بعمق طابور",
            en: "Tip: scale by queue depth",
          },
          body: {
            ar: "مستهلكون يتوسعون بعدد رسائل لكل نسخة فيمتصون ذروة ثم ينكمشون.",
            en: "Consumers scale by messages per copy, absorbing peaks then shrinking.",
          },
        },
        table: {
          title: {
            ar: "قرار: طابور أم موضوع أم ناقل أم سير عمل؟ (Decision Guide)",
            en: "Decision: queue, topic, bus, or workflow?",
          },
          headers: {
            ar: [
              "القرار (Decision)",
              "متى تختاره (When)",
              "المقايضة (Trade-off)",
            ],
            en: ["Decision", "When to choose it", "Trade-off"],
          },
          rows: [
            {
              cellsAr: [
                "SQS طابور",
                "عمل ينتظر مستهلكا بوتيرته",
                "تسليم مرة على الأقل وتكرار",
              ],
              cellsEn: [
                "SQS queue",
                "Work waiting for consumer at its pace",
                "At-least-once delivery, repeats",
              ],
            },
            {
              cellsAr: [
                "SNS موضوع",
                "حدث يوزع لمشتركين كثيرين",
                "لا احتفاظ طويل كطابور",
              ],
              cellsEn: [
                "SNS topic",
                "Event fanning out to many subscribers",
                "No long retention like a queue",
              ],
            },
            {
              cellsAr: [
                "EventBridge",
                "أحداث بقواعد محتوى وجدولة ومصادر كثيرة",
                "كلفة حدث وقواعد تحتاج حوكمة",
              ],
              cellsEn: [
                "EventBridge",
                "Events with content rules, schedules, many sources",
                "Per-event cost, rules need governance",
              ],
            },
            {
              cellsAr: [
                "Step Functions",
                "سير عمل حالات وانتظار وتعويض",
                "كلفة انتقال حالة لحجم ضخم بسيط",
              ],
              cellsEn: [
                "Step Functions",
                "Workflow states, waits, compensation",
                "State-transition cost for huge simple volume",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "رسالة سامة وطابور ميت (Poison Message & DLQ)",
          en: "Poison message and DLQ",
        },
        paragraphs: {
          ar: [
            "رسالة ببيانات فاسدة تفشل كل معالجة وتعود بلا نهاية تستهلك مستهلكين وتخفي خلفها رسائل سليمة. سياسة إعادة توجيه بعد ثلاث محاولات تنقلها لطابور ميت منبه، فيفحصها فريق ويصلح سببها ويعيد تشغيلها بأمان. فشل مرئي معزول خير من فشل صامت مسد.",
            "إنذار DLQ غير فارغ مهمة فورية؛ طابور ميت بلا مراقبة مقبرة رسائل منسية.",
          ],
          en: [
            "A message with corrupt data fails every processing and returns endlessly, consuming consumers and hiding healthy messages behind it. A redrive policy after three attempts moves it to an alarmed dead-letter queue; the team inspects, fixes cause, and replays safely. Visible isolated failure beats silent blocking failure.",
            "Alarm on non-empty DLQ as urgent work; an unmonitored dead-letter queue is a forgotten message graveyard.",
          ],
        },
        code: {
          language: "bash",
          snippet: 'aws sqs list-queues --query "QueueUrls"',
          explanation: {
            ar: "سرد طوابير الحساب ومنها الميتة.",
            en: "List account queues including dead-letter ones.",
          },
          expectedOutput: "orders, orders-dlq",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: معالجة غير قابلة إعادة تنفيذ",
            en: "Warning: non-idempotent processing",
          },
          body: {
            ar: "تسليم مرة على الأقل يعني تكرارا حتميا؛ مفتاح تفرد يمنع دفعا مزدوجا.",
            en: "At-least-once delivery means inevitable repeats; a deduplication key prevents double payment.",
          },
        },
      },
      {
        title: {
          ar: "تنسيق ملحمة طلب بـStep Functions (Order Saga)",
          en: "Order saga with Step Functions",
        },
        paragraphs: {
          ar: [
            "طلب يخصم مخزنا ويأخذ دفعا ويشحن: فشل شحن بعد دفع يحتاج تعويضا برد دفع وإعادة مخزن بترتيب عكسي. Step Functions ترسم حالات وتعويضات وانتظارات وإعادات مرئية، فلا يضيع طلب بين دوال لا تعرف حالة بعضها.",
            "كل خطوة سير عمل قابلة إعادة تنفيذ بمفتاح تفرد؛ إعادة محاولة دفع لا تعني خصما مزدوجا.",
          ],
          en: [
            "An order reserves inventory, takes payment, ships: shipping failure after payment needs compensation refunding payment and restoring inventory in reverse order. Step Functions draws states, compensations, waits, and retries visibly, so no order is lost between functions ignorant of each other's state.",
            "Every workflow step is idempotent with a deduplication key; payment retry never means double charge.",
          ],
        },
        code: {
          language: "json",
          snippet:
            '{\n  "StartAt": "ReserveInventory",\n  "States": {\n    "ReserveInventory": {"Type": "Task", "Resource": "arn:aws:lambda:eu-west-1:111122223333:function:reserve", "Next": "TakePayment"},\n    "TakePayment": {"Type": "Task", "Resource": "arn:aws:lambda:eu-west-1:111122223333:function:pay", "Next": "Ship", "Catch": [{"ErrorEquals": ["States.ALL"], "Next": "ReleaseInventory"}]},\n    "Ship": {"Type": "Task", "Resource": "arn:aws:lambda:eu-west-1:111122223333:function:ship", "End": true},\n    "ReleaseInventory": {"Type": "Task", "Resource": "arn:aws:lambda:eu-west-1:111122223333:function:release", "End": true}\n  }\n}',
          explanation: {
            ar: "سير عمل طلب بتعويض عند فشل دفع.",
            en: "Order workflow with compensation on payment failure.",
          },
          expectedOutput: "State machine created",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: حدث يعلن وقوعا لا أمرا",
            en: "Note: an event announces occurrence, not a command",
          },
          body: {
            ar: "حدث طلب أُنشئ يهم كثيرين بلا آمر واحد؛ أمر اشحن يخص منفذا واحدا.",
            en: "Order-created event interests many with no single commander; ship command belongs to one executor.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: معالجة غير قابلة إعادة تنفيذ مع SQS",
          en: "Mistake: non-idempotent processing with SQS",
        },
        body: {
          ar: "تكرار تسليم حتمي يعني دفعا أو شحنا مزدوجا بلا مفتاح تفرد.",
          en: "Inevitable redelivery means double payment/shipping without a deduplication key.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: طابور ميت بلا إنذار وفحص",
          en: "Mistake: DLQ without alarm and inspection",
        },
        body: {
          ar: "رسائل فاشلة تتراكم منسية حتى يشتكي عميل؛ إنذار ومالك ومهلة.",
          en: "Failed messages accumulate forgotten until a customer complains; alarm, owner, deadline.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نداءات متزامنة متسلسلة لكل خطوة",
          en: "Mistake: synchronous chained calls for every step",
        },
        body: {
          ar: "بطء أو سقوط مكون يسقط سلسلة كلها؛ طابور وحدث يفكان اقتران.",
          en: "One component's slowness/fall drops the whole chain; queue/event decouple.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: صمم امتصاص ذروة طلبات (Exercise: absorb order peak)",
          en: "Exercise: absorb an order peak",
        },
        prompt: {
          ar: "API طلبات بذروة عشرة أضعاف وقاعدة محدودة: صمم طابورا ومستهلكين متوسعين وDLQ ومراقبة عمر رسالة.",
          en: "Orders API with tenfold peak and limited database: design queue, scaling consumers, DLQ, and message-age monitoring.",
        },
        requirements: {
          ar: ["رد فوري برقم تتبع للمستخدم.", "توسع مستهلكين بعمق طابور."],
          en: [
            "Instant reply with tracking number.",
            "Consumer scaling by queue depth.",
          ],
        },
        hint: {
          ar: "طابور بين قبول ومعالجة يحمي قاعدة ويطمئن مستخدما.",
          en: "A queue between acceptance and processing protects the database and reassures users.",
        },
        solution: {
          language: "bash",
          code: "cat <<'EOF'\nAPI validates + enqueues order, returns 202 + tracking id\nSQS standard, visibility 120s, DLQ after 3 receives, alarm DLQ>0\nConsumers scale on messages-per-instance; idempotent by order id\nMonitor oldest message age; cap concurrency to protect DB\nEOF",
          explanation: {
            ar: "تصميم امتصاص ذروة بطابور ومستهلكين آمنين.",
            en: "Peak absorption design with queue and safe consumers.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: توزيع حدث طلب جديد (Exercise: fan out order event)",
          en: "Exercise: fan out a new-order event",
        },
        prompt: {
          ar: "طلب جديد يهم مخزنا وفوترة وإشعارا وتحليلا بسرعات مختلفة: صمم توزيعا يعزل فشل كل مستهلك.",
          en: "A new order matters to inventory, billing, notification, analytics at different speeds: design fan-out isolating each consumer's failure.",
        },
        requirements: {
          ar: ["طابور لكل مستهلك بعد توزيع.", "فشل مستهلك لا يعطل آخرين."],
          en: [
            "A queue per consumer after fan-out.",
            "One consumer's failure does not block others.",
          ],
        },
        hint: {
          ar: "موضوع يوزع وطوابير تمتص بسرعة كل مستهلك.",
          en: "Topic distributes; queues absorb at each consumer's speed.",
        },
        solution: {
          language: "bash",
          code: "cat <<'EOF'\nEventBridge/SNS OrderCreated -> SQS inventory, billing, notify, analytics\nEach queue own DLQ, retry, scaling; idempotent consumers by order id\nSchema versioned event; replay from archive for new consumers\nEOF",
          explanation: {
            ar: "توزيع حدث معزول فشل لكل مستهلك.",
            en: "Event fan-out with per-consumer failure isolation.",
          },
        },
      },
    ],
    takeawaysAr: [
      "طابور يفك اقتران ويمتص ذروة وفشل مستهلك.",
      "تسليم مرة على الأقل يفرض معالجة قابلة إعادة تنفيذ.",
      "طابور ميت منبه يعزل رسالة سامة للفحص.",
      "SNS توزيع واسع وEventBridge قواعد أحداث غنية.",
      "Step Functions حالات وانتظار وتعويض مرئي.",
    ],
    takeawaysEn: [
      "A queue decouples and absorbs peaks and consumer failure.",
      "At-least-once delivery mandates idempotent processing.",
      "An alarmed DLQ isolates poison messages for inspection.",
      "SNS is fan-out; EventBridge is rich event rules.",
      "Step Functions is visible states, waits, and compensation.",
    ],
    glossary: [
      {
        term: "طابور رسائل (SQS Queue)",
        definition: {
          ar: "مخزن عمل بين منتج ومستهلك يمتص ذروة وفشلا.",
          en: "Work buffer between producer and consumer absorbing peaks/failure.",
        },
      },
      {
        term: "مهلة رؤية (Visibility Timeout)",
        definition: {
          ar: "إخفاء رسالة أثناء معالجتها قبل عودتها عند فشل.",
          en: "Hiding a message during processing before return on failure.",
        },
      },
      {
        term: "طابور ميت (DLQ)",
        definition: {
          ar: "يلتقط رسائل فشلت محاولاتها للفحص وإعادة تشغيل.",
          en: "Captures messages exhausting attempts for inspection/replay.",
        },
      },
      {
        term: "توزيع واسع (Fan-Out)",
        definition: {
          ar: "رسالة واحدة تصل مشتركين كثيرين عبر موضوع.",
          en: "One message reaching many subscribers via a topic.",
        },
      },
      {
        term: "ملحمة (Saga)",
        definition: {
          ar: "سير عمل خطوات بتعويضات عكسية عند فشل لاحق.",
          en: "Workflow of steps with reverse compensations on later failure.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# AWS CLI: queue and topic inspection\naws sqs list-queues\naws sns list-topics --query "Topics[].TopicArn"',
    quiz: [
      {
        questionAr:
          "ذروة طلبات تسقط خدمة معالجة متزامنة وقاعدة خلفها. نمط يمتصها؟",
        questionEn:
          "An order peak drops a synchronous processing service and its database. Absorbing pattern?",
        optionsAr: [
          "خادم قبول أكبر فقط",
          "إلغاء طلبات ذروة",
          "طابور SQS بين قبول ومعالجة بمستهلكين متوسعين بعمقه",
          "قاعدة عامة مباشرة",
        ],
        optionsEn: [
          "Only a bigger acceptance server",
          "Cancel peak orders",
          "SQS queue between acceptance and processing, consumers scaling by depth",
          "Direct public database",
        ],
        answer: 2,
        explanationAr: "طابور يحول ذروة لحظية لعمل منتظر آمن.",
        explanationEn:
          "A queue turns an instant peak into safely waiting work.",
      },
      {
        questionAr:
          "رسالة عولجت بنجاح لكن حذفها فشل فعادت وعولجت ثانية وخصم دفع مزدوج. الدرس؟",
        questionEn:
          "A message processed successfully but deletion failed, it returned and double-charged. Lesson?",
        optionsAr: [
          "إلغاء طوابير نهائيا",
          "مهلة رؤية صفر",
          "دفع بلا سجل",
          "معالجة قابلة إعادة تنفيذ بمفتاح تفرد لأن تسليم مرة على الأقل",
        ],
        optionsEn: [
          "Remove queues entirely",
          "Zero visibility timeout",
          "Payment without record",
          "Idempotent processing with deduplication key because delivery is at-least-once",
        ],
        answer: 3,
        explanationAr: "تكرار حتمي في SQS قياسي؛ تفرد يمنع أثرا مزدوجا.",
        explanationEn:
          "Repeats are inevitable in standard SQS; deduplication prevents double effect.",
      },
      {
        questionAr: "حدث طلب جديد يهم أربعة أنظمة بسرعات وفشل مستقل. بنية؟",
        questionEn:
          "A new-order event matters to four systems at independent speeds/failure. Architecture?",
        optionsAr: [
          "توزيع SNS/EventBridge لطابور مستقل لكل مستهلك",
          "نداء متزامن متسلسل للأربعة",
          "بريد يدوي للفرق",
          "جدول مشترك يمسحه الجميع",
        ],
        optionsEn: [
          "SNS/EventBridge fan-out to an independent queue per consumer",
          "Synchronous chained calls to all four",
          "Manual email to teams",
          "Shared table everyone scans",
        ],
        answer: 0,
        explanationAr: "توزيع وطوابير تعزل سرعة وفشل كل مستهلك.",
        explanationEn:
          "Fan-out plus queues isolate each consumer's speed and failure.",
      },
      {
        questionAr:
          "سير طلب ينتظر موافقة بشرية أياما ويعوض عند فشل شحن. أداة تنسيق؟",
        questionEn:
          "An order flow waits days for human approval and compensates on shipping failure. Orchestration tool?",
        optionsAr: [
          "طابور واحد بلا حالة",
          "Step Functions بحالات وانتظار وتعويض مرئي",
          "مؤقت في ذاكرة دالة",
          "جدول cron وحده",
        ],
        optionsEn: [
          "One stateless queue",
          "Step Functions with states, waits, visible compensation",
          "Timer in function memory",
          "Cron schedule alone",
        ],
        answer: 1,
        explanationAr: "انتظار طويل وتعويض حالة سير عمل محفوظة.",
        explanationEn: "Long waits and compensation are saved workflow state.",
      },
    ],
  },
];
