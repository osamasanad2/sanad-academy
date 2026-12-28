import type { CourseLesson } from "@/data/course-types";

export const postgresqlUnit3Part2Lessons: CourseLesson[] = [
  {
    slug: "partitioning-pooling-scaling",
    titleAr:
      "التقسيم (Partitioning) وتجميع الاتصالات (Connection Pooling) والتوسع (Scaling): نمو بلا إعادة بناء",
    titleEn:
      "Partitioning, connection pooling, and scaling: growth without rebuilding",
    summaryAr:
      "نمو مضبوط: تقسيم تصريحي نطاق وقائمة وتجزئة وتقليم استعلام وصيانة أقسام، PgBouncer أوضاع تجميع ومعاملات، قراءات نسخ وكاش، وتجزئة أفقية Sharding قرار أخير. متجر وسجلات تتوسع بقياس عنق زجاجة.",
    summaryEn:
      "Controlled growth: declarative range/list/hash partitioning, query pruning and partition maintenance, PgBouncer pooling modes and transactions, replica reads and cache, and horizontal sharding as last decision. Store and logs scale by measured bottleneck.",
    duration: "60 دقيقة",
    source: "https://www.postgresql.org/docs/current/ddl-partitioning.html",
    prerequisitesAr: [
      "نسخ متماثل وقراءات وMVCC وفهارس.",
      "معاملات وطابور واتصالات عملية خلفية.",
    ],
    prerequisitesEn: [
      "Replication reads, MVCC, indexes.",
      "Transactions, queues, backend-process connections.",
    ],
    objectivesAr: [
      "تقسيم نطاق وقائمة وتجزئة مفتاح ملائم.",
      "تقليم أقسام وفهارس وقيود فريدة حدود.",
      "صيانة أقسام إنشاء وأرشفة وحذف سريع.",
      "PgBouncer جلسة ومعاملة وبيان قيود.",
      "توسع قراءة وكاش وتجزئة قرار أخير مقاس.",
    ],
    objectivesEn: [
      "Range/list/hash partitioning fitting key.",
      "Partition pruning, indexes, unique-constraint limits.",
      "Partition maintenance create/archive/fast drop.",
      "PgBouncer session/transaction/statement limits.",
      "Read/cache scaling and sharding measured last decision.",
    ],
    explanationAr: [
      "تقسيم تصريحي جدول منطقي أقسام فيزيائية بمفتاح: نطاق زمن سجلات وطلبات، قائمة منطقة أو حالة، تجزئة مستأجر توزيع. استعلام شرط مفتاح يقلم أقسامًا Pruning، وحذف قسم قديم أرشفة فورية بدل DELETE ملايين وانتفاخ.",
      "قيود فريدة مقسمة يجب تضمين مفتاح تقسيم غالبًا، وفهارس كل قسم، وربط وتحديث مفتاح تقسيم قيود. تقسيم جدول صغير تعقيد بلا فائدة؛ حجم وصيانة واستعلام نمط يبررونه قياسًا.",
      "اتصالات عملية لكل اتصال مكلفة؛ PgBouncer يجمع تطبيقًا كثيرًا لاتصالات قاعدة قليلة. وضع معاملة كفاءة عالية لكن متغيرات جلسة وLISTEN وأقفال استشارية جلسة وبيانات محضرة قيود؛ وضع جلسة توافق أوسع تجميع أقل.",
      "توسع يبدأ قياس عنق: فهرس واستعلام وذاكرة وقراءة نسخة وكاش وتجميع قبل تجزئة أفقية Sharding تعقد ربطًا ومعاملات وتوجيهًا. Sharding مستأجر مفتاح طبيعي عند حد خادم مثبت لا موضة مبكرة.",
    ],
    explanationEn: [
      "Declarative partitioning logical table physical partitions by key: time range logs/orders, list region/status, hash tenant distribution. Key-predicate query prunes partitions; dropping old partition instant archive instead of million-row DELETE and bloat.",
      "Partitioned unique constraints usually must include partition key; indexes per partition; joins and partition-key updates have limits. Partitioning a small table is useless complexity; size, maintenance, query pattern justify by measurement.",
      "Process-per-connection is costly; PgBouncer pools many app connections into few database connections. Transaction mode highly efficient but session variables, LISTEN, session advisory locks, prepared statements are constrained; session mode broader compatibility less pooling.",
      "Scaling starts bottleneck measurement: index/query/memory/replica reads/cache/pooling before horizontal sharding complicating joins/transactions/routing. Tenant-key sharding at proven single-server limit, not early fashion.",
    ],
    sections: [
      {
        title: { ar: "طلبات مقسمة شهريًا", en: "Monthly partitioned orders" },
        paragraphs: {
          ar: [
            "طلبات نطاق created_at أقسام شهرية وفهرس مستأجر ووقت كل قسم. استعلام شهر يقلم قسمًا، وأرشفة قديم فصل وحذف قسم بلا مسح.",
            "إنشاء أقسام مستقبلية مجدول قبل وصول بيانات وافتراضي مراقب؛ قسم افتراضي ممتلئ إشارة صيانة فاشلة.",
          ],
          en: [
            "Orders range created_at monthly partitions, tenant/time index each partition. Month query prunes one partition; old archive detach/drop partition no scan.",
            "Scheduled future partition creation before data arrives and monitored default; filling default signals failed maintenance.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "CREATE TABLE app.orders_partitioned (\n  id bigint GENERATED ALWAYS AS IDENTITY,\n  tenant_id bigint NOT NULL, total numeric(14,2) NOT NULL,\n  created_at timestamptz NOT NULL DEFAULT now(),\n  PRIMARY KEY (id, created_at)\n) PARTITION BY RANGE (created_at);\nCREATE TABLE app.orders_2026_12 PARTITION OF app.orders_partitioned\n  FOR VALUES FROM ('2026-12-01') TO ('2027-01-01');\nCREATE INDEX orders_part_tenant_created_idx\n  ON app.orders_partitioned (tenant_id, created_at DESC);\nEXPLAIN SELECT * FROM app.orders_partitioned\nWHERE created_at >= '2026-12-01' AND created_at < '2027-01-01';",
          explanation: {
            ar: "نطاق شهري تقليم وفهرس أقسام.",
            en: "Monthly range pruning and partition index.",
          },
          expectedOutput: "Seq Scan on orders_2026_12 (pruned others)",
        },
        table: {
          title: {
            ar: "قرار: توسع بحسب عنق",
            en: "Decision: scale by bottleneck",
          },
          headers: {
            ar: ["العنق", "الحل أولًا", "قبل تجزئة"],
            en: ["Bottleneck", "First solution", "Before sharding"],
          },
          rows: [
            {
              cellsAr: [
                "اتصالات تطبيق كثيرة",
                "PgBouncer معاملة",
                "عمليات خلفية قليلة",
              ],
              cellsEn: [
                "Many app connections",
                "PgBouncer transaction",
                "Few backends",
              ],
            },
            {
              cellsAr: ["سجلات ضخمة حذف قديم", "تقسيم زمني", "فصل قسم أرشفة"],
              cellsEn: [
                "Huge logs old deletion",
                "Time partitioning",
                "Detach partition archive",
              ],
            },
            {
              cellsAr: [
                "تقارير قراءة ثقيلة",
                "نسخة متأخرة",
                "أساسي كتابة لحظي",
              ],
              cellsEn: [
                "Heavy report reads",
                "Lagged replica",
                "Primary live writes",
              ],
            },
            {
              cellsAr: [
                "منتجات قراءة متكررة",
                "كاش إبطال حدث",
                "قاعدة مصدر حقيقة",
              ],
              cellsEn: [
                "Repeated product reads",
                "Event-invalidated cache",
                "Database source truth",
              ],
            },
            {
              cellsAr: [
                "كتابة خادم حد مثبت",
                "تجزئة مستأجر أخيرًا",
                "تعقيد دائم مقاس",
              ],
              cellsEn: [
                "Proven server write limit",
                "Tenant sharding last",
                "Measured permanent complexity",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: فريد ومفتاح تقسيم",
            en: "Warning: unique and partition key",
          },
          body: {
            ar: "أساسي فريد مقسم يتضمن مفتاح تقسيم؛ هوية عالمية وحدها قد لا تفرض.",
            en: "Partitioned primary/unique includes partition key; global identity alone may not enforce.",
          },
        },
      },
      {
        title: { ar: "PgBouncer وضع معاملة", en: "PgBouncer transaction mode" },
        paragraphs: {
          ar: [
            "تطبيق مئات نسخ اتصالات قاعدة عشرات مجمعة معاملة؛ متغير مستأجر محلي معاملة RLS متوافق، وجلسة LISTEN اتصال مباشر منفصل.",
            "حجم مجمع بحسب معالجات واستعلامات نشطة لا نسخ تطبيق؛ اتصالات زائدة تنافس ذاكرة وسياق وتبطئ الكل.",
          ],
          en: [
            "Hundreds app instances pooled to dozens database connections transaction mode; transaction-local tenant RLS variable compatible, LISTEN session separate direct connection.",
            "Pool size by CPUs/active queries, not app instances; excess connections contend memory/context and slow all.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "-- pgbouncer.ini essentials\n-- pool_mode = transaction\n-- default_pool_size = 25\n-- max_client_conn = 2000\n-- server_reset_query = DISCARD ALL\nSELECT count(*) AS backends, state FROM pg_stat_activity\nGROUP BY state ORDER BY backends DESC;",
          explanation: {
            ar: "تجميع معاملة ومراقبة عمليات خلفية.",
            en: "Transaction pooling and backend monitoring.",
          },
          expectedOutput: "active | idle backends",
        },
        callout: {
          kind: "tip",
          title: { ar: "نصيحة: مهلات مجمع", en: "Tip: pool timeouts" },
          body: {
            ar: "انتظار عميل مجمع وبيان وقفل مهلات تمنع تراكمًا صامتًا عند بطء قاعدة.",
            en: "Client pool wait, statement, lock timeouts prevent silent pileup on database slowness.",
          },
        },
      },
      {
        title: {
          ar: "قراءة وكاش وتجزئة أخيرة",
          en: "Reads, cache, and last-resort sharding",
        },
        paragraphs: {
          ar: [
            "تقارير نسخة متأخرة وكاش منتجات إبطال NOTIFY وتجميع اتصال قبل تجزئة. قياس كتابة أساسي وCPU وIO وقفل يحدد عنقًا حقيقيًا.",
            "تجزئة مستأجر توجيه تطبيق وربط عبر شظايا ومعاملات موزعة تعقيد دائم؛ بدائل عمودية ونسخ وتقسيم تستنفد أولًا.",
          ],
          en: [
            "Lagged replica reports, product cache NOTIFY invalidation, connection pooling before sharding. Measure primary writes/CPU/IO/locks to identify true bottleneck.",
            "Tenant sharding app routing, cross-shard joins, distributed transactions permanent complexity; vertical/replica/partition alternatives exhausted first.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "SELECT datname, numbackends, xact_commit, xact_rollback,\n       blks_read, blks_hit,\n       round(100.0 * blks_hit / NULLIF(blks_hit + blks_read, 0), 2) AS cache_hit_pct\nFROM pg_stat_database WHERE datname = 'store';",
          explanation: {
            ar: "اتصالات ومعاملات وإصابة ذاكرة عنق قياس.",
            en: "Connections/transactions/cache-hit bottleneck measurement.",
          },
          expectedOutput: "cache_hit_pct",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: إصابة ذاكرة ليست حكمًا وحيدًا",
            en: "Note: cache hit not sole verdict",
          },
          body: {
            ar: "نسبة عالية قد تخفي استعلامًا سيئًا ذاكرة؛ زمن وصفوف وIO وقفل معًا.",
            en: "High ratio may hide bad in-memory query; time/rows/IO/locks together.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: تقسيم جدول صغير",
          en: "Mistake: partitioning small table",
        },
        body: {
          ar: "تعقيد صيانة وقيود بلا تقليم فائدة؛ حجم ونمط يبرران.",
          en: "Maintenance/constraint complexity no pruning benefit; size/pattern justify.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: وضع معاملة ومتغير جلسة",
          en: "Mistake: transaction mode session variable",
        },
        body: {
          ar: "يتسرب أو يضيع تجميعًا؛ محلي معاملة أو وضع جلسة.",
          en: "Leaks or lost pooling; transaction-local or session mode.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تجزئة مبكرة موضة",
          en: "Mistake: early fashionable sharding",
        },
        body: {
          ar: "ربط ومعاملات وتوجيه تعقيد دائم قبل استنفاد أبسط.",
          en: "Joins/transactions/routing permanent complexity before exhausting simpler.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: تقسيم سجلات شهري",
          en: "Exercise: monthly log partitioning",
        },
        prompt: {
          ar: "سجل أحداث نطاق شهر أقسام مستقبلية وفهرس وتقليم وأرشفة قسم قديم.",
          en: "Event log monthly range, future partitions, index, pruning, old partition archive.",
        },
        requirements: {
          ar: ["EXPLAIN تقليم.", "افتراضي مراقب أو لا افتراضي مقصود."],
          en: ["EXPLAIN pruning.", "Monitored default or deliberate none."],
        },
        hint: {
          ar: "PARTITION BY RANGE created_at.",
          en: "PARTITION BY RANGE created_at.",
        },
        solution: {
          language: "sql",
          code: "CREATE TABLE app.event_log_partitioned (\n  id bigint GENERATED ALWAYS AS IDENTITY,\n  created_at timestamptz NOT NULL DEFAULT now(),\n  event_type text NOT NULL, payload jsonb NOT NULL DEFAULT '{}',\n  PRIMARY KEY (id, created_at)\n) PARTITION BY RANGE (created_at);\nCREATE TABLE app.event_log_2026_12 PARTITION OF app.event_log_partitioned\n  FOR VALUES FROM ('2026-12-01') TO ('2027-01-01');",
          explanation: {
            ar: "نطاق شهري تقليم وأرشفة قسم.",
            en: "Monthly range pruning/partition archive.",
          },
        },
      },
      {
        title: { ar: "تمرين: تجميع تطبيق", en: "Exercise: app pooling" },
        prompt: {
          ar: "مئات نسخ تطبيق وRLS مستأجر وLISTEN: وضع مجمع وحجم ومتغيرات واتصال منفصل.",
          en: "Hundreds app instances, tenant RLS, LISTEN: pool mode/size/variables/separate connection.",
        },
        requirements: {
          ar: ["معاملة محلي مستأجر.", "LISTEN مباشر أو جلسة."],
          en: ["Transaction-local tenant.", "Direct/session LISTEN."],
        },
        hint: {
          ar: "transaction pool وset_config true.",
          en: "transaction pool and set_config true.",
        },
        solution: {
          language: "sql",
          code: "-- PgBouncer: pool_mode=transaction, default_pool_size by CPU/active queries\nBEGIN;\nSELECT set_config('app.tenant_id', '42', true);\nSELECT id FROM app.orders ORDER BY created_at DESC LIMIT 20;\nCOMMIT;",
          explanation: {
            ar: "تجميع كفء عزل مستأجر متوافق.",
            en: "Efficient pooling tenant-isolation compatible.",
          },
        },
      },
    ],
    takeawaysAr: [
      "تقسيم مفتاح نمط تقليم وأرشفة قسم.",
      "فريد مقسم مفتاح تقسيم وصيانة مستقبلية.",
      "PgBouncer معاملة كفاءة قيود جلسة.",
      "حجم مجمع معالجات نشطة لا نسخ تطبيق.",
      "تجزئة أخيرة عنق مثبت استنفاد أبسط.",
    ],
    takeawaysEn: [
      "Partition key pattern pruning/partition archive.",
      "Partitioned unique key and future maintenance.",
      "PgBouncer transaction efficiency session limits.",
      "Pool size CPUs/active, not app instances.",
      "Sharding last proven bottleneck, simpler exhausted.",
    ],
    glossary: [
      {
        term: "Partitioning",
        definition: {
          ar: "تقسيم جدول أقسام فيزيائية مفتاح.",
          en: "Table physical partitions by key.",
        },
      },
      {
        term: "Pruning",
        definition: {
          ar: "تقليم أقسام شرط مفتاح.",
          en: "Partition pruning key predicate.",
        },
      },
      {
        term: "PgBouncer",
        definition: {
          ar: "مجمّع اتصالات PostgreSQL.",
          en: "PostgreSQL connection pooler.",
        },
      },
      {
        term: "Transaction pooling",
        definition: {
          ar: "اتصال قاعدة معاملة واحدة.",
          en: "Database connection per transaction.",
        },
      },
      {
        term: "Sharding",
        definition: {
          ar: "تجزئة أفقية خوادم مفتاح.",
          en: "Horizontal server sharding by key.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "-- Sanad Academy — PostgreSQL demo: partitioning and pooling health\nEXPLAIN SELECT * FROM app.orders_partitioned\nWHERE created_at >= '2026-12-01' AND created_at < '2027-01-01';\nSELECT state, count(*) AS backends FROM pg_stat_activity GROUP BY state;",
    quiz: [
      {
        questionAr: "حذف سجلات سنة ملايين وانتفاخ. تصميم؟",
        questionEn: "Deleting year logs millions bloat. Design?",
        optionsAr: ["تقسيم زمني فصل قسم", "DELETE أكبر", "فهرس اسم", "NOTIFY"],
        optionsEn: [
          "Time partition detach",
          "Bigger DELETE",
          "Name index",
          "NOTIFY",
        ],
        answer: 0,
        explanationAr: "قسم قديم يفصل ويحذف فوريًا.",
        explanationEn: "Old partition detach/drop instant.",
      },
      {
        questionAr: "مئات تطبيق اتصالات ومتغير مستأجر معاملة. مجمع؟",
        questionEn:
          "Hundreds app connections transaction tenant variable. Pool?",
        optionsAr: [
          "جلسة دائمًا أكبر",
          "معاملة PgBouncer محلي",
          "اتصال مباشر كل نسخة",
          "لا مجمع",
        ],
        optionsEn: [
          "Session always bigger",
          "PgBouncer transaction local",
          "Direct every instance",
          "No pool",
        ],
        answer: 1,
        explanationAr: "معاملة كفاءة ومتغير محلي متوافق.",
        explanationEn: "Transaction efficiency local variable compatible.",
      },
      {
        questionAr:
          "أساسي كتابة بطيء فهرس واستعلام غير مقاس وتجزئة فورية. حكم؟",
        questionEn:
          "Primary write slow unmeasured index/query immediate sharding. Verdict?",
        optionsAr: [
          "صحيح موضة",
          "نسخة تلغي كتابة",
          "عنق يقاس أبسط يستنفد أولًا",
          "كاش يكتب",
        ],
        optionsEn: [
          "Correct fashion",
          "Replica cancels writes",
          "Measure bottleneck exhaust simpler first",
          "Cache writes",
        ],
        answer: 2,
        explanationAr: "تجزئة تعقيد دائم قرار أخير مثبت.",
        explanationEn: "Sharding permanent complexity last proven decision.",
      },
      {
        questionAr: "فريد مقسم بلا مفتاح تقسيم هوية فقط. قيد؟",
        questionEn:
          "Partitioned unique without partition key identity only. Limit?",
        optionsAr: [
          "يعمل دائمًا",
          "BRIN",
          "حذف أقسام",
          "يجب تضمين مفتاح تقسيم غالبًا",
        ],
        optionsEn: [
          "Always works",
          "BRIN",
          "Drop partitions",
          "Usually must include partition key",
        ],
        answer: 3,
        explanationAr: "فرادة عبر أقسام تحتاج مفتاحًا.",
        explanationEn: "Cross-partition uniqueness needs key.",
      },
    ],
  },
  {
    slug: "monitoring-tuning-operations",
    titleAr:
      "المراقبة (Monitoring) والضبط (Tuning) والتشغيل (Operations): إحصاءات وبطء وإعدادات وترقيات وامتدادات",
    titleEn:
      "Monitoring, tuning, and operations: statistics, slow queries, settings, upgrades, and extensions",
    summaryAr:
      "تشغيل إنتاج ببيانات: pg_stat وpg_stat_statements وبطء سجل وانتظار قفل وذاكرة وcheckpoint، ضبط إعدادات بقياس، ترقية رئيسية وفرعية، وامتدادات موثوقة. لوحة صحة قاعدة وتنبيهات قابلة فعل.",
    summaryEn:
      "Production operations with data: pg_stat, pg_stat_statements, slow-query log, lock waits, memory/checkpoints, measured settings tuning, major/minor upgrades, and trusted extensions. Database health dashboard and actionable alerts.",
    duration: "60 دقيقة",
    source: "https://www.postgresql.org/docs/current/monitoring.html",
    prerequisitesAr: [
      "EXPLAIN وMVCC ونسخ ونسخ متماثل.",
      "تقسيم وتجميع وتوسع درس سابق.",
    ],
    prerequisitesEn: [
      "EXPLAIN, MVCC, backup, replication.",
      "Partitioning, pooling, scaling previous lesson.",
    ],
    objectivesAr: [
      "مراقبة جلسات وانتظار وقفل وبطء.",
      "pg_stat_statements أعلى استعلامات كلفة.",
      "ذاكرة shared_buffers وwork_mem وcheckpoint ضبط مقاس.",
      "ترقية فرعية ورئيسية pg_upgrade منطقي.",
      "امتدادات اختيار أمن وصيانة وتوافق.",
    ],
    objectivesEn: [
      "Monitor sessions, waits, locks, slowness.",
      "pg_stat_statements top-cost queries.",
      "Measured shared_buffers, work_mem, checkpoint tuning.",
      "Minor/major upgrade pg_upgrade/logical.",
      "Extension choice security/maintenance/compatibility.",
    ],
    explanationAr: [
      "مراقبة طبقات: توفر واتصالات ومعاملات وانتظار وقفل ونسخ وتأخر ونسخ احتياطي وأرشفة ومساحة وعمر معرفات وبطء. تنبيه قابل فعل عتبة وسياق ورابط إجراء، لا ضجيج كل مقياس.",
      "pg_stat_statements يجمع استعلامات مطبعة عددًا وزمنًا وصفوفًا ومخازن، فيرتب تحسينًا بأثر كلي لا أبطأ مرة. تفعيل preload وإعادة تشغيل وتصفير دوري وخصوصية معاملات.",
      "shared_buffers ذاكرة صفحات قاعدة جزء RAM ونظام ملفات كاش آخر، وwork_mem لكل عملية فرز وتجزئة لا اتصال فتضاعف خطر ذاكرة. checkpoint توازن استرداد وكتابة. ضبط تغيير واحد قياس حمل واقعي لا وصفات إنترنت.",
      "ترقية فرعية إصلاح وأمن داخل رئيسي غالبًا إعادة تشغيل، ورئيسية pg_upgrade ربط أو نسخ منطقي وتوافق امتدادات واختبار استعلامات. امتداد كود داخل خادم ثقة وصيانة وإصدار؛ قائمة مسموحة ومراجعة أمن.",
    ],
    explanationEn: [
      "Monitoring layers: availability, connections, transactions, waits/locks, replication lag, backup/archive, disk, ID age, slowness. Actionable alert threshold/context/runbook link, not every-metric noise.",
      "pg_stat_statements aggregates normalized queries count/time/rows/buffers, ranking optimization by total impact not slowest once. Enable preload/restart, periodic reset, parameter privacy.",
      "shared_buffers database page memory part RAM plus OS file cache; work_mem per sort/hash operation not connection, multiplying memory risk. Checkpoint balances recovery/write. Tune one change measured realistic load, not internet recipes.",
      "Minor upgrade fixes/security within major usually restart; major pg_upgrade link or logical replication, extension compatibility/query testing. Extension is in-server code trust/maintenance/version; allowlist and security review.",
    ],
    sections: [
      {
        title: {
          ar: "صحة جلسات وقفل وبطء",
          en: "Session, lock, and slow health",
        },
        paragraphs: {
          ar: [
            "جلسات نشطة منتظرة قفلًا وسلسلة حاجب محجوب pg_blocking_pids، واستعلامات طويلة ومهلات. إنهاء جلسة قرار مدروس أثر معاملة.",
            "سجل بطء عتبة زمن وخطط auto_explain عينة بلا معاملات حساسة، وربط تطبيق أثر تتبع.",
          ],
          en: [
            "Active sessions waiting locks and blocker/blocked chain pg_blocking_pids, long queries/timeouts. Terminating session deliberate transaction-impact decision.",
            "Slow log time threshold and auto_explain sampled plans without sensitive parameters, app trace correlation.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "SELECT pid, usename, state, wait_event_type, wait_event,\n       now() - query_start AS duration, pg_blocking_pids(pid) AS blockers,\n       left(query, 120) AS query_preview\nFROM pg_stat_activity\nWHERE state <> 'idle' ORDER BY duration DESC;\nSELECT pid, locktype, relation::regclass, mode, granted\nFROM pg_locks WHERE NOT granted;",
          explanation: {
            ar: "نشطة وانتظار وحاجبون وأقفال غير ممنوحة.",
            en: "Active, waits, blockers, ungranted locks.",
          },
          expectedOutput: "pid | duration | blockers",
        },
        table: {
          title: {
            ar: "قرار: تنبيه تشغيلي وإجراء",
            en: "Decision: operational alert and action",
          },
          headers: {
            ar: ["الإشارة", "الخطر", "الإجراء"],
            en: ["Signal", "Risk", "Action"],
          },
          rows: [
            {
              cellsAr: [
                "أرشفة WAL فاشلة",
                "قرص يمتلئ توقف",
                "إصلاح أرشيف مساحة تصعيد",
              ],
              cellsEn: [
                "WAL archive failing",
                "Disk fills stop",
                "Fix archive/space escalate",
              ],
            },
            {
              cellsAr: [
                "تأخر نسخة ينمو",
                "RPO وتجاوز فقد",
                "شبكة نسخة فتحة فحص",
              ],
              cellsEn: [
                "Replica lag growing",
                "RPO/failover loss",
                "Network/standby/slot check",
              ],
            },
            {
              cellsAr: [
                "قفل حاجب طويل",
                "معاملات متراكمة",
                "مالك أثر مهلة إنهاء مدروس",
              ],
              cellsEn: [
                "Long lock blocker",
                "Transactions pile up",
                "Owner/impact/timeout deliberate end",
              ],
            },
            {
              cellsAr: [
                "مساحة قرص سريعة",
                "توقف كتابة",
                "انتفاخ WAL سجل تنظيف توسع",
              ],
              cellsEn: [
                "Disk space fast",
                "Write stop",
                "Bloat/WAL/log cleanup expand",
              ],
            },
            {
              cellsAr: [
                "عمر معرف عالٍ",
                "التفاف إيقاف حماية",
                "تجميد VACUUM تصعيد",
              ],
              cellsEn: [
                "High ID age",
                "Wraparound protective stop",
                "Freeze VACUUM escalate",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: قتل جلسة أعمى",
            en: "Warning: blind session kill",
          },
          body: {
            ar: "إنهاء حاجب قد يراجع عملًا مهمًا؛ حدد مالكًا وأثرًا ومهلة وتصعيدًا.",
            en: "Terminating blocker may rollback important work; identify owner/impact/timeout/escalation.",
          },
        },
      },
      {
        title: { ar: "أعلى كلفة استعلامات", en: "Top-cost queries" },
        paragraphs: {
          ar: [
            "ترتيب زمن كلي ومتوسط واستدعاءات وصفوف ومخازن يختار تحسينًا أثرًا. استعلام سريع مليون مرة قد يفوق بطيئًا نادرًا.",
            "تصفير إحصاءات بعد تغيير لقياس نظيف وتوثيق فترة، وخصوصية نص استعلام معاملات مطبعة غالبًا.",
          ],
          en: [
            "Rank total/mean time, calls, rows, buffers chooses impactful optimization. Fast million-call query may outweigh rare slow.",
            "Reset statistics after change for clean measurement/documented period; normalized query text parameter privacy usually.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "CREATE EXTENSION IF NOT EXISTS pg_stat_statements;\nSELECT calls, round(total_exec_time::numeric, 1) AS total_ms,\n       round(mean_exec_time::numeric, 2) AS mean_ms, rows,\n       left(query, 140) AS query_preview\nFROM pg_stat_statements\nORDER BY total_exec_time DESC LIMIT 20;",
          explanation: {
            ar: "أعلى زمن كلي استعلامات مطبعة.",
            en: "Top total-time normalized queries.",
          },
          expectedOutput: "calls | total_ms | mean_ms",
        },
        callout: {
          kind: "tip",
          title: { ar: "نصيحة: أثر كلي أولًا", en: "Tip: total impact first" },
          body: {
            ar: "حسّن مجموع زمن وموارد لا أبطأ استدعاء منفرد فقط.",
            en: "Optimize total time/resources, not slowest single call only.",
          },
        },
      },
      {
        title: {
          ar: "إعدادات وترقية وامتدادات",
          en: "Settings, upgrades, extensions",
        },
        paragraphs: {
          ar: [
            "إعدادات ذاكرة وcheckpoint وautovacuum وتوازٍ بقياس حمل وذاكرة كلية وعمليات متزامنة. تغيير ALTER SYSTEM وإعادة تحميل أو تشغيل موثقة تراجع.",
            "ترقية رئيسية بيئة نسخة واختبار امتدادات واستعلامات وأداء وخطة تراجع، ومنطقي تقليل توقف أو pg_upgrade نافذة.",
          ],
          en: [
            "Memory/checkpoint/autovacuum/parallel settings measured load/total memory/concurrent operations. ALTER SYSTEM reload/restart documented rollback.",
            "Major upgrade copy environment, extension/query/performance tests, rollback plan; logical low downtime or pg_upgrade window.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "SHOW shared_buffers;\nSHOW work_mem;\nSHOW checkpoint_timeout;\nSHOW max_wal_size;\nSELECT name, setting, unit, source FROM pg_settings\nWHERE name IN ('shared_buffers','work_mem','effective_cache_size','random_page_cost');\nSELECT extname, extversion FROM pg_extension ORDER BY extname;",
          explanation: {
            ar: "إعدادات ذاكرة وcheckpoint وامتدادات حالية.",
            en: "Current memory/checkpoint settings and extensions.",
          },
          expectedOutput: "shared_buffers | work_mem | extensions",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: work_mem لكل عملية",
            en: "Note: work_mem per operation",
          },
          body: {
            ar: "استعلام فرز وتجزئة متعدد واتصالات كثيرة يضاعف ذاكرة؛ احسب أسوأ حالة.",
            en: "Multi-sort/hash query and many connections multiply memory; calculate worst case.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: ضبط وصفات إنترنت",
          en: "Mistake: internet recipe tuning",
        },
        body: {
          ar: "ذاكرة وحمل مختلفان يفسدان؛ قياس تغيير واحد واقعي.",
          en: "Different memory/load corrupt; measure one realistic change.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: work_mem ضخم عالمي",
          en: "Mistake: huge global work_mem",
        },
        body: {
          ar: "عمليات واتصالات تضاعف ذاكرة وOOM؛ جلسة استعلام محدد.",
          en: "Operations/connections multiply memory/OOM; specific session/query.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: امتداد غير موثوق إنتاج",
          en: "Mistake: untrusted extension production",
        },
        body: {
          ar: "كود خادم صلاحية واسعة توافق ترقية؛ قائمة مراجعة صيانة.",
          en: "Server code broad privilege upgrade compatibility; allowlist/review/maintenance.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: لوحة صحة وتنبيهات",
          en: "Exercise: health dashboard and alerts",
        },
        prompt: {
          ar: "استعلامات جلسات وقفل ونسخ وأرشفة ومساحة وعمر وبطء وعتبات وإجراءات.",
          en: "Session/lock/replication/archive/disk/age/slow queries, thresholds/actions.",
        },
        requirements: {
          ar: ["تنبيه قابل فعل سياق.", "لا أسرار سجلات."],
          en: ["Actionable alert context.", "No secrets in logs."],
        },
        hint: {
          ar: "pg_stat_activity وreplication وdatabase.",
          en: "pg_stat_activity, replication, database.",
        },
        solution: {
          language: "sql",
          code: "SELECT state, wait_event_type, count(*) FROM pg_stat_activity GROUP BY 1,2;\nSELECT application_name, replay_lag FROM pg_stat_replication;\nSELECT datname, age(datfrozenxid) FROM pg_database;",
          explanation: {
            ar: "صحة جلسة نسخ عمر تنبيهات.",
            en: "Session/replication/age health alerts.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: ترقية رئيسية خطة",
          en: "Exercise: major upgrade plan",
        },
        prompt: {
          ar: "خطة ترقية إصدار رئيسي نسخة واختبار امتدادات واستعلامات وطريقة توقف وتراجع.",
          en: "Major version upgrade plan copy, extension/query tests, downtime method, rollback.",
        },
        requirements: {
          ar: ["pg_upgrade أو منطقي مبرر.", "نسخة احتياطية مجربة قبل."],
          en: ["Justified pg_upgrade or logical.", "Tested backup before."],
        },
        hint: {
          ar: "توافق امتدادات أولًا.",
          en: "Extension compatibility first.",
        },
        solution: {
          language: "sql",
          code: "SELECT extname, extversion FROM pg_extension ORDER BY extname;\n-- rehearse on copy, compare plans/results, backup, cut over, monitor, rollback window",
          explanation: {
            ar: "ترقية مختبرة تراجع موثق.",
            en: "Tested upgrade documented rollback.",
          },
        },
      },
    ],
    takeawaysAr: [
      "مراقبة طبقات تنبيه قابل فعل إجراء.",
      "pg_stat_statements أثر كلي تحسين أولًا.",
      "ذاكرة وcheckpoint قياس تغيير واحد.",
      "ترقية اختبار امتداد استعلام تراجع نسخة.",
      "امتداد ثقة كود خادم قائمة صيانة.",
    ],
    takeawaysEn: [
      "Layered monitoring actionable alert/runbook.",
      "pg_stat_statements total-impact optimization first.",
      "Memory/checkpoint one measured change.",
      "Upgrade extension/query/rollback/copy testing.",
      "Extension server-code trust allowlist maintenance.",
    ],
    glossary: [
      {
        term: "pg_stat_statements",
        definition: {
          ar: "إحصاءات استعلامات مطبعة كلفة.",
          en: "Normalized query cost statistics.",
        },
      },
      {
        term: "work_mem",
        definition: {
          ar: "ذاكرة عملية فرز تجزئة.",
          en: "Sort/hash operation memory.",
        },
      },
      {
        term: "shared_buffers",
        definition: {
          ar: "ذاكرة صفحات قاعدة مشتركة.",
          en: "Shared database page memory.",
        },
      },
      {
        term: "Checkpoint",
        definition: {
          ar: "نقطة كتابة صفحات WAL استرداد.",
          en: "WAL page write recovery point.",
        },
      },
      {
        term: "pg_upgrade",
        definition: {
          ar: "ترقية رئيسية عنقود ملفات.",
          en: "Major cluster file upgrade.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "-- Sanad Academy — PostgreSQL demo: operations health\nSELECT state, wait_event_type, count(*) AS sessions\nFROM pg_stat_activity GROUP BY state, wait_event_type;\nSELECT calls, round(total_exec_time::numeric, 1) AS total_ms,\n       left(query, 120) AS query_preview\nFROM pg_stat_statements ORDER BY total_exec_time DESC LIMIT 10;",
    quiz: [
      {
        questionAr: "استعلام 2ms مليون مرة وآخر 5s مرة. أولوية؟",
        questionEn: "2ms million-call vs 5s once. Priority?",
        optionsAr: [
          "أثر كلي مليون مرة غالبًا",
          "بطيء منفرد دائمًا",
          "لا شيء",
          "فهرس عشوائي",
        ],
        optionsEn: [
          "Million-call total impact often",
          "Slow single always",
          "Nothing",
          "Random index",
        ],
        answer: 0,
        explanationAr: "مجموع زمن وموارد يقرر أثرًا.",
        explanationEn: "Total time/resources decide impact.",
      },
      {
        questionAr: "work_mem عالمي ضخم اتصالات وفرز متعدد. خطر؟",
        questionEn: "Huge global work_mem connections/multi-sort. Risk?",
        optionsAr: ["أسرع دائمًا", "ذاكرة مضاعفة OOM", "RLS", "نسخ"],
        optionsEn: [
          "Always faster",
          "Multiplied memory OOM",
          "RLS",
          "Replication",
        ],
        answer: 1,
        explanationAr: "لكل عملية لا اتصال واحد فقط.",
        explanationEn: "Per operation, not one connection only.",
      },
      {
        questionAr: "قفل حاجب طويل قتل فوري أعمى. بديل؟",
        questionEn: "Long lock blocker blind kill now. Alternative?",
        optionsAr: [
          "نعم دائمًا",
          "حذف جدول",
          "مالك أثر مهلة إنهاء مدروس",
          "إيقاف قاعدة",
        ],
        optionsEn: [
          "Yes always",
          "Drop table",
          "Owner/impact/timeout deliberate end",
          "Stop database",
        ],
        answer: 2,
        explanationAr: "تراجع عمل مهم قرار مدروس.",
        explanationEn: "Important work rollback deliberate decision.",
      },
      {
        questionAr: "امتداد جديد إنتاج بلا مراجعة. خطر؟",
        questionEn: "New extension production no review. Risk?",
        optionsAr: [
          "لا شيء",
          "فهرس",
          "بحث فقط",
          "كود خادم ثقة توافق ترقية صيانة",
        ],
        optionsEn: [
          "Nothing",
          "Index",
          "Search only",
          "Server code trust/upgrade/maintenance",
        ],
        answer: 3,
        explanationAr: "قائمة مسموحة مراجعة أمن توافق.",
        explanationEn: "Allowlist security/compatibility review.",
      },
    ],
  },
  {
    slug: "postgresql-capstone-production",
    titleAr:
      "المشروع الختامي (Capstone): قاعدة متجر SaaS إنتاجية متعددة مستأجرين بروبرك 100 نقطة",
    titleEn:
      "Capstone: production multi-tenant SaaS store database with a 100-point rubric",
    summaryAr:
      "تتويج الكورس مشروعًا إنتاجيًا كاملًا: مخطط متجر مستأجرين وأنواع وقيود وJSONB وبحث وفهارس ومعاملات وRLS وأدوار ونسخ PITR ونسخة جاهزة وتقسيم ومراقبة، بتوثيق قرارات وتمارين استعادة وتجاوز وروبرك 100 وشهادة.",
    summaryEn:
      "Course culmination in a complete production project: multi-tenant store schema, types, constraints, JSONB, search, indexes, transactions, RLS, roles, PITR backup, standby, partitioning, and monitoring, with decision documentation, restore/failover drills, 100-point rubric, and certificate.",
    duration: "120 دقيقة",
    source: "https://www.postgresql.org/docs/current/index.html",
    prerequisitesAr: [
      "كل وحدات الكورس الثلاث واجتياز بواباتها.",
      "مشروع تحليلات وحدة أولى وتمارين تشغيل.",
    ],
    prerequisitesEn: [
      "All three course units and passing their gates.",
      "Unit-one analytics project and operations exercises.",
    ],
    objectivesAr: [
      "تصميم مخطط مستأجرين أنواع قيود علاقات.",
      "استعلام بحث فهارس أداء مقاس خطط.",
      "معاملات مخزون طابور RLS أدوار أمن.",
      "نسخ PITR نسخة تجاوز تقسيم مراقبة.",
      "توثيق قرارات وروبرك تقييم ذاتي 100.",
    ],
    objectivesEn: [
      "Design tenant schema types/constraints/relations.",
      "Query/search/index performance measured plans.",
      "Transactions inventory/queue, RLS, role security.",
      "PITR backup, standby failover, partitioning, monitoring.",
      "Decision documentation and 100-point self-assessment rubric.",
    ],
    explanationAr: [
      "مشروعك متجر SaaS مستأجرون ومنتجات وطلبات وبنود ودفعات ومهام وسجل أحداث وتدقيق. مخطط app وreporting، مفاتيح هوية ومعرفات عامة، مال numeric ووقت timestamptz وخصائص JSONB بعقد وبحث موزون وtrigram.",
      "أداء بفهارس مركبة وجزئية وGIN وتقسيم طلبات أو سجل زمني عند حجم مبرر، وخطط EXPLAIN قبل وبعد لأنماط رئيسية. معاملات مخزون شرطية وطابور SKIP LOCKED وتسلسلي قاعدة شاملة عند حاجة وإعادة محاولة.",
      "أمن أدوار مالك وتطبيق وتقارير وRLS مستأجر FORCE واختبار حسابين وpg_hba وTLS وSCRAM وأسرار مدير ومعاملات مربوطة وتدقيق تغييرات. اختراق تطبيق محدود لا قاعدة مفتوحة.",
      "تشغيل نسخ منطقي وأساسية WAL PITR خارج موقع مشفر وتمرين استعادة، نسخة جاهزة تأخر وفتحات وتجاوز مختبر عزل، PgBouncer معاملة ومراقبة بطء وقفل ومساحة وعمر. قرارات وRPO وRTO موثقة.",
    ],
    explanationEn: [
      "Your project is a SaaS store: tenants, products, orders, items, payments, jobs, event log, audit. app/reporting schemas, identity keys and public ids, numeric money, timestamptz, contracted JSONB attributes, weighted search and trigram.",
      "Performance with composite/partial/GIN indexes and orders/log time partitioning at justified size, EXPLAIN before/after key patterns. Conditional inventory transactions, SKIP LOCKED queue, serializable global rule when needed with retry.",
      "Security owner/app/report roles, tenant RLS FORCE, two-account tests, pg_hba/TLS/SCRAM, secret manager, bound parameters, change audit. Limited app compromise, not open database.",
      "Operations logical/base WAL PITR encrypted offsite and restore drill, standby lag/slots and tested fenced failover, PgBouncer transaction mode, slow/lock/disk/age monitoring. Decisions and RPO/RTO documented.",
    ],
    sections: [
      {
        title: {
          ar: "مخطط وبيانات بذرة وترحيلات",
          en: "Schema, seed data, and migrations",
        },
        paragraphs: {
          ar: [
            "ترحيلات مستودع مرتبة قابلة إعادة بيئة نظيفة وبيانات بذرة مستأجرين ومنتجات وطلبات واقعية حجمًا لخطط ذات معنى. قيود وفهارس وRLS ضمن ترحيل لا يدوي.",
            "توثيق قرارات أنواع ومفاتيح وJSONB وتقسيم وعزل ببدائل مرفوضة وقياس، لا وصف نهائي فقط.",
          ],
          en: [
            "Ordered repository migrations reproducible clean environment and seed tenants/products/orders realistic size for meaningful plans. Constraints/indexes/RLS in migrations, not manual.",
            "Document type/key/JSONB/partition/isolation decisions with rejected alternatives and measurement, not final description only.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "CREATE SCHEMA IF NOT EXISTS app;\nCREATE SCHEMA IF NOT EXISTS reporting;\n-- migrations create tenants, customers, products, orders, order_items,\n-- payments, jobs, event_log, audit_log with constraints, indexes, RLS\nSELECT table_name FROM information_schema.tables\nWHERE table_schema IN ('app','reporting') ORDER BY 1;",
          explanation: {
            ar: "مخططات وجداول مشروع بترحيلات قابلة إعادة.",
            en: "Project schemas/tables reproducible migrations.",
          },
          expectedOutput: "audit_log, customers, event_log, jobs, orders...",
        },
        table: {
          title: { ar: "روبرك مشروع ختامي 100", en: "Capstone rubric 100" },
          headers: {
            ar: ["المعيار", "النقاط", "دليل قبول"],
            en: ["Criterion", "Points", "Acceptance evidence"],
          },
          rows: [
            {
              cellsAr: [
                "مخطط أنواع قيود JSONB",
                "20",
                "ترحيلات نظيفة بذرة قرارات",
              ],
              cellsEn: [
                "Schema types constraints JSONB",
                "20",
                "Clean migrations seed decisions",
              ],
            },
            {
              cellsAr: [
                "استعلام بحث فهارس أداء",
                "20",
                "خطط قبل بعد أنماط رئيسية",
              ],
              cellsEn: [
                "Query search index performance",
                "20",
                "Before/after key-pattern plans",
              ],
            },
            {
              cellsAr: ["معاملات تزامن طابور", "15", "بيع زائد وعاملان اختبار"],
              cellsEn: [
                "Transactions concurrency queue",
                "15",
                "Oversell/two-worker tests",
              ],
            },
            {
              cellsAr: ["أمن أدوار RLS اتصال", "20", "حسابان حقن حذف مرفوض"],
              cellsEn: [
                "Security roles RLS connection",
                "20",
                "Two-account injection drop rejected",
              ],
            },
            {
              cellsAr: ["نسخ PITR نسخة تجاوز", "15", "استعادة وتجاوز مقاسان"],
              cellsEn: [
                "Backup PITR standby failover",
                "15",
                "Measured restore/failover",
              ],
            },
            {
              cellsAr: [
                "تقسيم تجميع مراقبة توثيق",
                "10",
                "تقليم مجمع تنبيهات قرارات",
              ],
              cellsEn: [
                "Partition pooling monitoring docs",
                "10",
                "Pruning pool alerts decisions",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: بيئة نظيفة اختبار",
            en: "Tip: clean-environment test",
          },
          body: {
            ar: "ابنِ من صفر بترحيلات وبذرة قبل تقييم؛ يعمل عندي ليس دليلًا.",
            en: "Build from zero migrations/seed before assessment; works-on-my-machine is not evidence.",
          },
        },
      },
      {
        title: {
          ar: "أداء وأمن وتزامن إثبات",
          en: "Performance, security, concurrency proof",
        },
        paragraphs: {
          ar: [
            "أنماط رئيسية خطط قبل وبعد: آخر طلبات مستأجر وبحث منتج ومعلقة مهام وتقرير إيراد. فهارس مبررة أثر كلي لا كل عمود.",
            "اختبارات بيع زائد متزامن وطابور عاملين وحسابين RLS وحقن معاملات وأدوار حذف مرفوض. أدلة نتائج لا ادعاءات.",
          ],
          en: [
            "Key patterns before/after plans: tenant latest orders, product search, pending jobs, revenue report. Indexes justified total impact, not every column.",
            "Tests concurrent oversell, two-worker queue, two-account RLS, bound-parameter injection, role drop rejection. Result evidence, not claims.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "EXPLAIN (ANALYZE, BUFFERS)\nSELECT id, total, created_at FROM app.orders\nWHERE tenant_id = 42 ORDER BY created_at DESC LIMIT 20;\nSELECT name, ts_rank(search_vector, q) AS rank\nFROM app.products, websearch_to_tsquery('simple', 'postgres book') q\nWHERE search_vector @@ q ORDER BY rank DESC LIMIT 20;",
          explanation: {
            ar: "خطط أنماط رئيسية وبحث مرتب إثبات أداء.",
            en: "Key-pattern plans and ranked search performance proof.",
          },
          expectedOutput: "Index Scan ... actual time",
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: اختبار سلبي إلزامي",
            en: "Security: negative testing required",
          },
          body: {
            ar: "مستأجر آخر وحقن وحذف دور تطبيق يجب فشلها موثقًا لا نجاح مسار سعيد فقط.",
            en: "Other tenant, injection, app-role drop must documentedly fail, not happy path only.",
          },
        },
      },
      {
        title: {
          ar: "روبرك 100 نقطة وتسليم",
          en: "100-point rubric and delivery",
        },
        paragraphs: {
          ar: [
            "روبرك: مخطط وأنواع وقيود 20، استعلام وبحث وفهارس وأداء 20، معاملات وتزامن 15، أمن أدوار وRLS واتصال 20، نسخ PITR ونسخة وتجاوز 15، تقسيم وتجميع ومراقبة وتوثيق 10. مجموع 100 وحد نجاح ذاتي 60 بلا صفر أمن أو استعادة.",
            "تسليم مستودع ترحيلات وبذرة واختبارات وخطط وتمرين استعادة وتجاوز وقرارات RPO وRTO وتشغيل. شهادة بعد بوابات وحدات وامتحان نهائي 60%.",
          ],
          en: [
            "Rubric: schema/types/constraints 20, query/search/index/performance 20, transactions/concurrency 15, security roles/RLS/connection 20, PITR backup/standby/failover 15, partitioning/pooling/monitoring/documentation 10. Total 100, self-pass 60 with no zero in security or recovery.",
            "Deliver repository migrations, seed, tests, plans, restore/failover drills, RPO/RTO and operations decisions. Certificate after unit gates and 60% final exam.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "SELECT 'schema_constraints' AS criterion, 20 AS points\nUNION ALL SELECT 'query_search_performance', 20\nUNION ALL SELECT 'transactions_concurrency', 15\nUNION ALL SELECT 'security_rls_connection', 20\nUNION ALL SELECT 'backup_pitr_failover', 15\nUNION ALL SELECT 'scaling_monitoring_docs', 10;",
          explanation: {
            ar: "روبرك ستة معايير مجموعها 100.",
            en: "Six-criterion rubric totaling 100.",
          },
          expectedOutput: "total points = 100",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: لا صفر أمن أو استعادة",
            en: "Note: no zero security/recovery",
          },
          body: {
            ar: "مشروع سريع بلا عزل أو استعادة مجربة غير إنتاجي مهما مجموع نقاط.",
            en: "Fast project without isolation or tested recovery is not production regardless total.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: مشروع عرض بلا اختبار سلبي",
          en: "Mistake: demo project no negative tests",
        },
        body: {
          ar: "مسار سعيد يخفي عزلًا وحقنًا وسباقًا؛ فشل متوقع موثق.",
          en: "Happy path hides isolation/injection/race; documented expected failures.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نسخ وتجاوز مخطط فقط",
          en: "Mistake: backup/failover diagram only",
        },
        body: {
          ar: "غير مجرب وهم إنتاج؛ تمرين زمن وفقد فعلي.",
          en: "Untested production illusion; actual time/loss drill.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: كل تقنية بلا حجم مبرر",
          en: "Mistake: every technology unjustified size",
        },
        body: {
          ar: "تقسيم وتجزئة وامتدادات تعقيد؛ قرار قياس بدائل.",
          en: "Partition/shard/extensions complexity; measured decision alternatives.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: بناء وتسليم مشروع",
          en: "Exercise: build and deliver project",
        },
        prompt: {
          ar: "ابنِ متجر SaaS كاملًا ترحيلات وبذرة واختبارات وخطط وأمن ونسخ وتشغيل وروبرك ذاتي.",
          en: "Build complete SaaS store migrations, seed, tests, plans, security, backup, operations, self-rubric.",
        },
        requirements: {
          ar: ["بيئة نظيفة من صفر.", "أدلة كل معيار روبرك."],
          en: [
            "Clean environment from zero.",
            "Evidence every rubric criterion.",
          ],
        },
        hint: {
          ar: "ابدأ مخططًا وRLS ثم أداء وتشغيل.",
          en: "Start schema/RLS, then performance/operations.",
        },
        solution: {
          language: "sql",
          code: "-- deliver: migrations/ seed/ tests/ plans/ drills/ README decisions RPO RTO\nSELECT COUNT(*) AS orders FROM app.orders;\nSELECT COUNT(*) AS tenants FROM app.tenants;",
          explanation: {
            ar: "تسليم قابل إعادة وفحص وروبرك.",
            en: "Reproducible, verifiable, rubric-scored delivery.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: يوم كارثة محاكاة",
          en: "Exercise: disaster-day simulation",
        },
        prompt: {
          ar: "حذف طلبات وفشل أساسي محاكاة: PITR وتجاوز وفحص تطبيق وقياس RPO وRTO وتقرير.",
          en: "Simulate order deletion and primary failure: PITR, failover, app verification, measured RPO/RTO report.",
        },
        requirements: {
          ar: ["بيئة معزولة لا إنتاج وحيد.", "زمن وفقد فعليان."],
          en: [
            "Isolated environment, not sole production.",
            "Actual time/loss.",
          ],
        },
        hint: {
          ar: "هدف قبل حذف وعزل قديم تجاوز.",
          en: "Pre-deletion target, fence old failover.",
        },
        solution: {
          language: "sql",
          code: "-- restore PITR to pre-deletion target on isolated host\n-- promote standby with fencing, switch endpoint, verify orders and app login\nSELECT COUNT(*) AS recovered_orders FROM app.orders;",
          explanation: {
            ar: "كارثة محاكاة أدلة استعادة وتجاوز.",
            en: "Simulated disaster recovery/failover evidence.",
          },
        },
      },
    ],
    takeawaysAr: [
      "مشروع إنتاجي مخطط أداء أمن تشغيل متكامل.",
      "أدلة خطط واختبارات سلبية وتمارين لا ادعاءات.",
      "روبرك 100 نجاح 60 لا صفر أمن استعادة.",
      "قرارات RPO وRTO وبدائل قياس موثقة.",
      "شهادة بوابات وحدات وامتحان نهائي 60%.",
    ],
    takeawaysEn: [
      "Production project integrated schema/performance/security/operations.",
      "Plan evidence, negative tests, drills, not claims.",
      "Rubric 100 pass 60 no zero security/recovery.",
      "RPO/RTO decisions and measured alternatives documented.",
      "Certificate unit gates and 60% final exam.",
    ],
    glossary: [
      {
        term: "Capstone",
        definition: {
          ar: "مشروع ختامي متكامل إنتاجي.",
          en: "Integrated production final project.",
        },
      },
      {
        term: "Rubric",
        definition: {
          ar: "روبرك معايير نقاط قبول.",
          en: "Criteria points acceptance rubric.",
        },
      },
      {
        term: "Multi-tenancy",
        definition: {
          ar: "تعدد مستأجرين عزل بيانات.",
          en: "Multiple tenants data isolation.",
        },
      },
      {
        term: "Disaster drill",
        definition: {
          ar: "تمرين كارثة استعادة تجاوز مقاس.",
          en: "Measured recovery/failover disaster drill.",
        },
      },
      {
        term: "Acceptance evidence",
        definition: {
          ar: "دليل قبول اختبار خطة تمرين.",
          en: "Test/plan/drill acceptance evidence.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "-- Sanad Academy — PostgreSQL capstone verification\nSELECT (SELECT COUNT(*) FROM app.tenants) AS tenants,\n       (SELECT COUNT(*) FROM app.orders) AS orders,\n       (SELECT COUNT(*) FROM app.products) AS products;\nSELECT criterion, points FROM (VALUES\n  ('schema',20),('performance',20),('concurrency',15),\n  ('security',20),('recovery',15),('operations',10)\n) AS rubric(criterion, points);",
    quiz: [
      {
        questionAr: "مشروع سريع RLS مخترق واستعادة غير مجربة مجموع عالٍ. حكم؟",
        questionEn:
          "Fast project RLS breached, recovery untested, high total. Verdict?",
        optionsAr: [
          "غير إنتاجي صفر أمن استعادة يمنع نجاحًا",
          "إنتاجي مجموع يكفي",
          "شهادة فورية",
          "فهرس يصلح",
        ],
        optionsEn: [
          "Not production; zero security/recovery blocks pass",
          "Production total enough",
          "Immediate certificate",
          "Index fixes",
        ],
        answer: 0,
        explanationAr: "روبرك لا صفر أمن أو استعادة شرط إنتاج.",
        explanationEn: "Rubric no zero security/recovery production condition.",
      },
      {
        questionAr: "روبرك معايير 20 و20 و15 و20 و15 و10 مجموع؟",
        questionEn: "Rubric criteria 20,20,15,20,15,10 total?",
        optionsAr: ["90", "100", "95", "110"],
        optionsEn: ["90", "100", "95", "110"],
        answer: 1,
        explanationAr: "مجموع معايير ستة 100 نقطة.",
        explanationEn: "Six criteria total 100 points.",
      },
      {
        questionAr: "دليل أداء مشروع مقبول؟",
        questionEn: "Acceptable project performance evidence?",
        optionsAr: [
          "ادعاء سريع",
          "فهارس كثيرة",
          "خطط قبل بعد أنماط واقعية قياس",
          "ذاكرة كبيرة",
        ],
        optionsEn: [
          "Fast claim",
          "Many indexes",
          "Before/after realistic-pattern measured plans",
          "Large memory",
        ],
        answer: 2,
        explanationAr: "أدلة خطط وقياس لا انطباعات.",
        explanationEn: "Plan/measurement evidence, not impressions.",
      },
      {
        questionAr: "تسليم يعمل يدويًا بيئة مؤلف فقط. نقص؟",
        questionEn: "Delivery works manually author environment only. Gap?",
        optionsAr: [
          "لا شيء",
          "اسم مشروع",
          "ألوان",
          "ترحيلات نظيفة بذرة اختبارات إعادة بناء",
        ],
        optionsEn: [
          "Nothing",
          "Project name",
          "Colors",
          "Clean migrations seed tests rebuild",
        ],
        answer: 3,
        explanationAr: "قابلية إعادة من صفر دليل إنتاج.",
        explanationEn: "Rebuild from zero production evidence.",
      },
    ],
  },
];
