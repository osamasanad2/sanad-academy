import type { LessonInteractive } from "@/data/lesson-interactives";

/** Interactive simulations for every PostgreSQL lesson, keyed by `postgresql/<lesson-slug>` as `getLessonInteractive` expects. */
export const postgresqlLessonInteractives: Record<string, LessonInteractive> = {
  "postgresql/postgres-architecture-psql-setup": {
    title: {
      ar: "محاكاة: رحلة اتصال واستعلام (Connection & Query Journey)",
      en: "Simulation: connection and query journey",
    },
    intro: {
      ar: "تتبّع طلبًا من psql عبر الخادم إلى الجدول وعودة النتيجة، وانقر كل عقدة.",
      en: "Follow a request from psql through the server to the table and back, clicking each node.",
    },
    layout: "flow",
    nodes: [
      {
        id: "psql",
        label: { ar: "العميل psql (Client)", en: "Client" },
        role: { ar: "يرسل SQL ويعرض النتائج", en: "Sends SQL, shows results" },
        detail: {
          ar: "عميل كأي تطبيق: اتصال بقاعدة واحدة واستعلامات نصية وصفوف عائدة.",
          en: "A client like any app: one database connection, text queries, returning rows.",
        },
        examples: ["psql", "\\dt", "-f schema.sql"],
        hue: 210,
      },
      {
        id: "backend",
        label: { ar: "العملية الخلفية (Backend)", en: "Backend" },
        role: { ar: "تخدم اتصالًا واحدًا", en: "Serves one connection" },
        detail: {
          ar: "عملية خادم خاصة تنفذ وتتحقق من الصلاحيات وتدير المعاملة.",
          en: "Its own server process executing, checking permissions, managing the transaction.",
        },
        examples: ["pid", "pg_stat_activity"],
        hue: 180,
      },
      {
        id: "catalog",
        label: { ar: "الكتالوجات (Catalogs)", en: "Catalogs" },
        role: {
          ar: "تعريف الجداول والأدوار",
          en: "Table and role definitions",
        },
        detail: {
          ar: "تصف كل جدول وعمود وفهرس ودور؛ الشريط المائل يستعلم عنها.",
          en: "Describe every table, column, index, role; backslash commands query them.",
        },
        examples: ["pg_class", "pg_roles"],
        hue: 150,
      },
      {
        id: "storage",
        label: { ar: "التخزين (Storage)", en: "Storage" },
        role: { ar: "صفحات على القرص", en: "Pages on disk" },
        detail: {
          ar: "جداول صفحات 8KB وذاكرة مؤقتة مشتركة للصفحات الساخنة.",
          en: "Tables of 8KB pages with shared buffers caching hot pages.",
        },
        examples: ["shared_buffers", "8KB pages"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: { ar: "1 · الاتصال", en: "1 · Connect" },
        body: {
          ar: "يتصل psql بقاعدة store فيولد الخادم عملية خلفية.",
          en: "psql connects to store and the server spawns a backend.",
        },
        nodeIndex: 0,
        payload: "connect store",
      },
      {
        title: { ar: "2 · تحليل وتخطيط", en: "2 · Parse and plan" },
        body: {
          ar: "يُحلَّل SQL وتُفحص الصلاحيات ويُبنى مخطط تنفيذ.",
          en: "SQL parsed, permissions checked, plan built.",
        },
        nodeIndex: 1,
        payload: "SELECT ...",
      },
      {
        title: { ar: "3 · قراءة الصفحات", en: "3 · Read pages" },
        body: {
          ar: "صفحات من الذاكرة المؤقتة أو القرص بحسب الكتالوجات.",
          en: "Pages from shared buffers or disk guided by catalogs.",
        },
        nodeIndex: 3,
        payload: "pages",
      },
      {
        title: { ar: "4 · عودة الصفوف", en: "4 · Rows return" },
        body: {
          ar: "صفوف منسقة مع زمن التنفيذ في psql.",
          en: "Formatted rows with execution time in psql.",
        },
        nodeIndex: 0,
        payload: "1 row ✓",
      },
    ],
  },
  "postgresql/data-types-identity-sequences": {
    title: {
      ar: "محاكاة: رحلة قيمة إلى نوعها (Value-to-Type Journey)",
      en: "Simulation: value-to-type journey",
    },
    intro: {
      ar: "سعر ولحظة ومفتاح من الإدخال حتى تخزين صحيح وعرض محلي.",
      en: "A price, instant, and key from insertion to correct storage and local display.",
    },
    layout: "flow",
    nodes: [
      {
        id: "input",
        label: { ar: "القيمة المدخلة (Input)", en: "Input" },
        role: { ar: "معاملات مربوطة", en: "Bound parameters" },
        detail: {
          ar: "تصل القيم معاملات مربوطة وتحوّل لنوع العمود أو تُرفض.",
          en: "Values arrive bound and cast to column type or are rejected.",
        },
        examples: ["49.90", "now()"],
        hue: 200,
      },
      {
        id: "type",
        label: {
          ar: "النوع والقيد (Type & Constraint)",
          en: "Type & Constraint",
        },
        role: { ar: "تحقق عند الإدخال", en: "Insert-time validation" },
        detail: {
          ar: "numeric يفرض الدقة وCHECK القاعدة وtimestamptz اللحظة.",
          en: "numeric precision, CHECK rule, timestamptz instant.",
        },
        examples: ["numeric(12,2)", "CHECK"],
        hue: 170,
      },
      {
        id: "seq",
        label: { ar: "التسلسل (Sequence)", en: "Sequence" },
        role: { ar: "مفتاح بلا تصادم", en: "Collision-free key" },
        detail: {
          ar: "الهوية تأخذ الرقم التالي ذريًا تحت إدخال متزامن.",
          en: "Identity takes next number atomically under concurrent inserts.",
        },
        examples: ["nextval", "identity"],
        hue: 140,
      },
      {
        id: "display",
        label: { ar: "العرض المحلي (Local Display)", en: "Local Display" },
        role: { ar: "منطقة عند القراءة", en: "Zone at read" },
        detail: {
          ar: "لحظة مخزنة واحدة وعرض بمنطقة القارئ.",
          en: "One stored instant, display in reader zone.",
        },
        examples: ["AT TIME ZONE"],
        hue: 110,
      },
    ],
    steps: [
      {
        title: { ar: "1 · إدخال مربوط", en: "1 · Bound insert" },
        body: {
          ar: "سعر واسم كمعاملات لا نص ملصق.",
          en: "Price and name as parameters, not glued text.",
        },
        nodeIndex: 0,
        payload: "INSERT $1",
      },
      {
        title: { ar: "2 · تحقق نوع", en: "2 · Type check" },
        body: {
          ar: "فحص numeric وCHECK قبل كتابة.",
          en: "Checked against numeric and CHECK before writing.",
        },
        nodeIndex: 1,
        payload: "49.90 ✓",
      },
      {
        title: { ar: "3 · توليد مفتاح", en: "3 · Key generation" },
        body: {
          ar: "رقم فريد حتى لو أُلغيت مجاورة.",
          en: "Unique number even if a neighbor aborts.",
        },
        nodeIndex: 2,
        payload: "id = 1042",
      },
      {
        title: { ar: "4 · عرض محلي", en: "4 · Local display" },
        body: {
          ar: "وقت قاهرة أو رياض من لحظة واحدة.",
          en: "Cairo or Riyadh time from one instant.",
        },
        nodeIndex: 3,
        payload: "14:30 Cairo ✓",
      },
    ],
  },
  "postgresql/ddl-constraints-schemas-migrations": {
    title: {
      ar: "محاكاة: ترحيل بلا توقف (Zero-Downtime Migration)",
      en: "Simulation: zero-downtime migration",
    },
    intro: {
      ar: "عمود جديد من توسع لانكماش وتطبيق بإصدارين يعمل.",
      en: "A new column from expand to contract while two app versions run.",
    },
    layout: "flow",
    nodes: [
      {
        id: "expand",
        label: { ar: "التوسع (Expand)", en: "Expand" },
        role: { ar: "عمود قابل فراغ", en: "Nullable column" },
        detail: {
          ar: "إضافة اختيارية لا تكسر إصدارًا حاليًا يجهلها.",
          en: "Optional add does not break current release ignoring it.",
        },
        examples: ["ADD COLUMN"],
        hue: 210,
      },
      {
        id: "dual",
        label: { ar: "كتابة مزدوجة (Dual Write)", en: "Dual Write" },
        role: { ar: "جديد يكتب الاثنين", en: "New writes both" },
        detail: {
          ar: "يبقى تراجع ممكنًا بكتابة قديم وجديد.",
          en: "Rollback stays possible writing old and new.",
        },
        examples: ["dual-write"],
        hue: 180,
      },
      {
        id: "backfill",
        label: { ar: "التعبئة (Backfill)", en: "Backfill" },
        role: { ar: "دفعات صغيرة", en: "Small batches" },
        detail: {
          ar: "نطاقات مفاتيح قصيرة بلا قفل طويل.",
          en: "Short key ranges, no long lock.",
        },
        examples: ["batches"],
        hue: 150,
      },
      {
        id: "contract",
        label: { ar: "الانكماش (Contract)", en: "Contract" },
        role: { ar: "قيد وحذف قديم", en: "Constrain, drop old" },
        detail: {
          ar: "بعد استقرار يُفرض قيد ويُحذف قديم لاحقًا.",
          en: "After stabilization constrain and drop old later.",
        },
        examples: ["VALIDATE", "DROP"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: { ar: "1 · توسع آمن", en: "1 · Safe expand" },
        body: {
          ar: "عمود فراغ وقديم لا يتأثر.",
          en: "Nullable column, old app unaffected.",
        },
        nodeIndex: 0,
        payload: "ADD COLUMN",
      },
      {
        title: { ar: "2 · كتابة مزدوجة", en: "2 · Dual write" },
        body: {
          ar: "جديد يملأ عمودين لكل كتابة.",
          en: "New fills both per write.",
        },
        nodeIndex: 1,
        payload: "old + new",
      },
      {
        title: { ar: "3 · دفعات", en: "3 · Batches" },
        body: {
          ar: "قديم يُعبأ آلافًا بدفعة قصيرة.",
          en: "Old backfilled thousands per short batch.",
        },
        nodeIndex: 2,
        payload: "10k rows",
      },
      {
        title: { ar: "4 · انكماش", en: "4 · Contract" },
        body: {
          ar: "تصديق وحذف قديم بعد ثبات.",
          en: "Validate and drop old after settling.",
        },
        nodeIndex: 3,
        payload: "NOT NULL ✓",
      },
    ],
  },
  "postgresql/querying-postgres-essentials": {
    title: {
      ar: "محاكاة: UPSERT تحت التزامن (Concurrent UPSERT)",
      en: "Simulation: concurrent UPSERT",
    },
    intro: {
      ar: "معاملتان تستوردان منتجًا؛ ON CONFLICT يحسم بلا خطأ أو تكرار.",
      en: "Two transactions import one product; ON CONFLICT resolves with no error/duplicate.",
    },
    layout: "flow",
    nodes: [
      {
        id: "txa",
        label: { ar: "المعاملة أ (Transaction A)", en: "Transaction A" },
        role: { ar: "تستورد أولًا", en: "Imports first" },
        detail: {
          ar: "تدخل صفًا وتحتفظ قفله حتى التزام.",
          en: "Inserts row, holds lock until commit.",
        },
        examples: ["INSERT"],
        hue: 210,
      },
      {
        id: "txb",
        label: { ar: "المعاملة ب (Transaction B)", en: "Transaction B" },
        role: { ar: "تصل أثناء قفل", en: "Arrives during lock" },
        detail: {
          ar: "اسم فريد نفسه فتنتظر نتيجة أ لا تخطئ فورًا.",
          en: "Same unique name, waits for A instead of immediate error.",
        },
        examples: ["ON CONFLICT"],
        hue: 180,
      },
      {
        id: "arbiter",
        label: { ar: "حكم تعارض (Arbiter)", en: "Arbiter" },
        role: { ar: "فريد يقرر", en: "Unique decides" },
        detail: {
          ar: "قيد اسم يوجه ب لتحديث.",
          en: "Name constraint directs B to update.",
        },
        examples: ["UNIQUE (name)"],
        hue: 150,
      },
      {
        id: "result",
        label: { ar: "النتيجة (Result)", en: "Result" },
        role: { ar: "صف واحد محدث", en: "One updated row" },
        detail: {
          ar: "تلتزم أ وتحدّث ب نفسه بـRETURNING.",
          en: "A commits, B updates same via RETURNING.",
        },
        examples: ["RETURNING id"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: { ar: "1 · إدخال أ", en: "1 · A inserts" },
        body: {
          ar: "منتج ومعاملة مفتوحة لحظة.",
          en: "Product, transaction briefly open.",
        },
        nodeIndex: 0,
        payload: "INSERT A",
      },
      {
        title: { ar: "2 · وصول ب", en: "2 · B arrives" },
        body: {
          ar: "تصطدم فريدًا وتنتظر حسم أ.",
          en: "Hits unique, waits for A.",
        },
        nodeIndex: 1,
        payload: "wait",
      },
      {
        title: { ar: "3 · التزام أ", en: "3 · A commits" },
        body: {
          ar: "تعارض مؤكد لا محتمل.",
          en: "Conflict certain, not speculative.",
        },
        nodeIndex: 2,
        payload: "COMMIT",
      },
      {
        title: { ar: "4 · تحديث ب", en: "4 · B updates" },
        body: {
          ar: "نفس صف ومعرفه؛ واحد نهائي.",
          en: "Same row/id; one final.",
        },
        nodeIndex: 3,
        payload: "1 row ✓",
      },
    ],
  },
  "postgresql/jsonb-arrays-ranges": {
    title: {
      ar: "محاكاة: احتواء JSONB (JSONB Containment)",
      en: "Simulation: JSONB containment",
    },
    intro: {
      ar: "خصائص من احتواء عبر GIN لمطابقة.",
      en: "Attributes query from containment through GIN to matches.",
    },
    layout: "flow",
    nodes: [
      {
        id: "query",
        label: { ar: "الاستعلام (Query)", en: "Query" },
        role: { ar: "attributes @> {...}", en: "attributes @> {...}" },
        detail: {
          ar: "نمط مطلوب احتواؤه لا خطوات بحث.",
          en: "Pattern to contain, not search steps.",
        },
        examples: ["@>", "?", "->>"],
        hue: 200,
      },
      {
        id: "gin",
        label: { ar: "فهرس GIN (GIN Index)", en: "GIN Index" },
        role: { ar: "مفاتيح وقيم مفهرسة", en: "Indexed keys/values" },
        detail: {
          ar: "كل مفتاح وقيمة JSONB مرشحين بسرعة.",
          en: "Every JSONB key/value, fast candidates.",
        },
        examples: ["gin (attributes)"],
        hue: 170,
      },
      {
        id: "recheck",
        label: { ar: "إعادة تحقق (Recheck)", en: "Recheck" },
        role: { ar: "تأكيد على صف", en: "Confirm on row" },
        detail: {
          ar: "فهرس قد يعيد زائدين فيُؤكد فعلي.",
          en: "Index may over-return; actual row confirms.",
        },
        examples: ["recheck"],
        hue: 140,
      },
      {
        id: "rows",
        label: { ar: "الصفوف (Rows)", en: "Rows" },
        role: { ar: "مطابقة فقط", en: "Matching only" },
        detail: {
          ar: "محتوية نمطًا كاملًا بترتيب مطلوب.",
          en: "Containing full pattern, requested order.",
        },
        examples: ["Phone X ✓"],
        hue: 110,
      },
    ],
    steps: [
      {
        title: { ar: "1 · نمط احتواء", en: "1 · Pattern" },
        body: {
          ar: "ذاكرة 256 داخل خصائص.",
          en: "256 memory inside attributes.",
        },
        nodeIndex: 0,
        payload: "@> {memory:256}",
      },
      {
        title: { ar: "2 · بحث GIN", en: "2 · GIN lookup" },
        body: {
          ar: "مرشحون من مفتاح وقيمة.",
          en: "Candidates from key/value entries.",
        },
        nodeIndex: 1,
        payload: "candidates",
      },
      {
        title: { ar: "3 · تحقق صف", en: "3 · Row recheck" },
        body: {
          ar: "احتواء مؤكد على JSONB فعلي.",
          en: "Containment confirmed on actual JSONB.",
        },
        nodeIndex: 2,
        payload: "recheck",
      },
      {
        title: { ar: "4 · دقيقة", en: "4 · Exact" },
        body: {
          ar: "مؤكدة فقط بلا مسح كامل.",
          en: "Confirmed only, no full scan.",
        },
        nodeIndex: 3,
        payload: "matched ✓",
      },
    ],
  },
  "postgresql/full-text-search-trigram": {
    title: {
      ar: "محاكاة: بحث مرتب (Ranked Search)",
      en: "Simulation: ranked search",
    },
    intro: {
      ar: "عبارة مستخدم تحويلًا وفهرسًا ونتائج أهمية.",
      en: "User phrase conversion, index, relevance results.",
    },
    layout: "flow",
    nodes: [
      {
        id: "input",
        label: { ar: "عبارة مستخدم (User Phrase)", en: "User Phrase" },
        role: { ar: "نص حر آمن", en: "Safe free text" },
        detail: {
          ar: "websearch استعلام عوامل وعبارات بلا حقن.",
          en: "websearch query operators/phrases no injection.",
        },
        examples: ["websearch_to_tsquery"],
        hue: 200,
      },
      {
        id: "vector",
        label: { ar: "متجه موزون (Weighted Vector)", en: "Weighted Vector" },
        role: { ar: "اسم A ووصف B", en: "Name A description B" },
        detail: {
          ar: "كلمات مجذعة أوزان ومواضع.",
          en: "Stemmed words weights/positions.",
        },
        examples: ["tsvector", "setweight"],
        hue: 170,
      },
      {
        id: "gin",
        label: { ar: "فهرس GIN (GIN Index)", en: "GIN Index" },
        role: { ar: "مرشحون بسرعة", en: "Fast candidates" },
        detail: {
          ar: "محتوية كلمات بلا مسح جدول.",
          en: "Containing words without table scan.",
        },
        examples: ["@@", "GIN"],
        hue: 140,
      },
      {
        id: "rank",
        label: { ar: "ترتيب (Ranking)", en: "Ranking" },
        role: { ar: "أهمية لا حداثة", en: "Relevance not recency" },
        detail: {
          ar: "اسم فوق وصف وقرب درجة.",
          en: "Name over description, proximity score.",
        },
        examples: ["ts_rank"],
        hue: 110,
      },
    ],
    steps: [
      {
        title: { ar: "1 · تحويل عبارة", en: "1 · Convert" },
        body: { ar: "tsquery آمن.", en: "Safe tsquery." },
        nodeIndex: 0,
        payload: "'postgres' & 'book'",
      },
      {
        title: { ar: "2 · مطابقة مفهرسة", en: "2 · Indexed match" },
        body: { ar: "GIN مرشحون كلمات.", en: "GIN word candidates." },
        nodeIndex: 2,
        payload: "candidates",
      },
      {
        title: { ar: "3 · أهمية", en: "3 · Relevance" },
        body: { ar: "أوزان وقرب درجة.", en: "Weights/proximity score." },
        nodeIndex: 3,
        payload: "rank 0.6",
      },
      {
        title: { ar: "4 · مرتبة", en: "4 · Ranked" },
        body: {
          ar: "اسم يتصدر ووصف يتأخر.",
          en: "Name leads, description follows.",
        },
        nodeIndex: 3,
        payload: "top 20 ✓",
      },
    ],
  },
  "postgresql/views-cte-window-analytics": {
    title: {
      ar: "محاكاة: تحديث مادية (Materialized Refresh)",
      en: "Simulation: materialized refresh",
    },
    intro: {
      ar: "يومي حساب تخزين تحديث متزامن بلا قفل قراءة.",
      en: "Daily compute/store/concurrent refresh no read lock.",
    },
    layout: "flow",
    nodes: [
      {
        id: "orders",
        label: { ar: "طلبات (Orders)", en: "Orders" },
        role: { ar: "حية متغيرة", en: "Live changing" },
        detail: {
          ar: "مدفوعة مصدر حقيقة إيراد.",
          en: "Paid source of truth revenue.",
        },
        examples: ["status='paid'"],
        hue: 200,
      },
      {
        id: "compute",
        label: { ar: "حساب (Compute)", en: "Compute" },
        role: { ar: "تجميع يومي", en: "Daily aggregation" },
        detail: {
          ar: "يوم توقيت محلي افتراضات موثقة.",
          en: "Day local timezone documented assumptions.",
        },
        examples: ["GROUP BY day"],
        hue: 170,
      },
      {
        id: "stored",
        label: { ar: "مخزنة (Stored Result)", en: "Stored Result" },
        role: { ar: "سريعة قديمة نسبيًا", en: "Fast relatively stale" },
        detail: {
          ar: "فريد يوم لوحة سريعة.",
          en: "Unique day fast dashboard.",
        },
        examples: ["unique (day)"],
        hue: 140,
      },
      {
        id: "refresh",
        label: { ar: "متزامن (Concurrent Refresh)", en: "Concurrent Refresh" },
        role: { ar: "تبديل بلا قفل", en: "Swap no read lock" },
        detail: {
          ar: "جديد جانبًا دمج بلا منع قراء.",
          en: "New aside merge no reader blocking.",
        },
        examples: ["REFRESH CONCURRENTLY"],
        hue: 110,
      },
    ],
    steps: [
      {
        title: { ar: "1 · طلبات جديدة", en: "1 · New orders" },
        body: {
          ar: "مدفوعة قديمة تدريجيًا.",
          en: "Paid arrive gradually stale.",
        },
        nodeIndex: 0,
        payload: "new orders",
      },
      {
        title: { ar: "2 · بدء تحديث", en: "2 · Refresh starts" },
        body: { ar: "جديد بلا قفل قراءة.", en: "New computes no read lock." },
        nodeIndex: 3,
        payload: "REFRESH",
      },
      {
        title: { ar: "3 · دمج فروق", en: "3 · Merge differences" },
        body: { ar: "فريد مقارنة دمج.", en: "Unique compare merge." },
        nodeIndex: 2,
        payload: "merge",
      },
      {
        title: { ar: "4 · حداثة موثقة", en: "4 · Documented freshness" },
        body: { ar: "جديد وقت تحديث معروض.", en: "Fresh last-refresh shown." },
        nodeIndex: 2,
        payload: "fresh ✓",
      },
    ],
  },
  "postgresql/indexes-btree-advanced": {
    title: {
      ar: "محاكاة: بحث B-tree مركب (Composite B-tree Lookup)",
      en: "Simulation: composite B-tree lookup",
    },
    intro: {
      ar: "عميل وأحدث طلبات من جذر شجرة لورقة مرتبة.",
      en: "Customer latest orders from tree root to ordered leaf.",
    },
    layout: "flow",
    nodes: [
      {
        id: "root",
        label: { ar: "الجذر (Root)", en: "Root" },
        role: { ar: "نطاق مفاتيح", en: "Key ranges" },
        detail: {
          ar: "يوجه بحث عميل ووقت لفرع صحيح لوغاريتميًا.",
          en: "Directs customer/time search to correct branch logarithmically.",
        },
        examples: ["customer_id"],
        hue: 210,
      },
      {
        id: "branch",
        label: { ar: "الفرع (Branch)", en: "Branch" },
        role: { ar: "تضييق مقطع", en: "Narrow segment" },
        detail: {
          ar: "مفاتيح مركبة مرتبة عميلًا ثم وقتًا تنازليًا.",
          en: "Composite keys ordered customer then time descending.",
        },
        examples: ["(42, DESC)"],
        hue: 180,
      },
      {
        id: "leaf",
        label: { ar: "الورقة (Leaf)", en: "Leaf" },
        role: { ar: "أحدث أولًا", en: "Latest first" },
        detail: {
          ar: "أول عشرين مدخلًا هي النتيجة بلا فرز.",
          en: "First twenty entries are result, no sort.",
        },
        examples: ["LIMIT 20"],
        hue: 150,
      },
      {
        id: "heap",
        label: { ar: "الجدول (Heap)", en: "Heap" },
        role: { ar: "صفوف عند حاجة", en: "Rows when needed" },
        detail: {
          ar: "جلب أعمدة غير مغطاة من صفحات جدول.",
          en: "Fetch uncovered columns from table pages.",
        },
        examples: ["Index Scan"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: { ar: "1 · مفتاح مركب", en: "1 · Composite key" },
        body: { ar: "عميل 42 وأحدث وقت.", en: "Customer 42 latest time." },
        nodeIndex: 0,
        payload: "(42, now)",
      },
      {
        title: { ar: "2 · نزول شجرة", en: "2 · Tree descent" },
        body: {
          ar: "فروع تضيق لمقطع عميل.",
          en: "Branches narrow to customer segment.",
        },
        nodeIndex: 1,
        payload: "descend",
      },
      {
        title: { ar: "3 · قراءة مرتبة", en: "3 · Ordered read" },
        body: { ar: "أحدث عشرين مباشرة.", en: "Latest twenty directly." },
        nodeIndex: 2,
        payload: "20 entries",
      },
      {
        title: { ar: "4 · جلب صفوف", en: "4 · Fetch rows" },
        body: { ar: "أعمدة عرض من جدول.", en: "Display columns from table." },
        nodeIndex: 3,
        payload: "rows ✓",
      },
    ],
  },
  "postgresql/index-types-gin-gist-brin": {
    title: {
      ar: "محاكاة: اختيار نوع فهرس (Index Type Choice)",
      en: "Simulation: index type choice",
    },
    intro: {
      ar: "أربع عمليات بيانات لأربعة هياكل مناسبة.",
      en: "Four data operations to four fitting structures.",
    },
    layout: "flow",
    nodes: [
      {
        id: "gin",
        label: { ar: "GIN احتواء (Containment)", en: "Containment" },
        role: { ar: "مفاتيح داخل قيمة", en: "Keys inside value" },
        detail: {
          ar: "مقلوب يجد JSONB وبحثًا ومصفوفة.",
          en: "Inverted finds JSONB/search/array.",
        },
        examples: ["@>", "@@"],
        hue: 210,
      },
      {
        id: "gist",
        label: { ar: "GiST نطاق (Range)", en: "Range" },
        role: { ar: "تداخل وأقرب", en: "Overlap/nearest" },
        detail: {
          ar: "مكاني معمم حجز ومسافة.",
          en: "Generalized spatial booking/distance.",
        },
        examples: ["&&", "<->"],
        hue: 180,
      },
      {
        id: "brin",
        label: { ar: "BRIN كتل (Blocks)", en: "Blocks" },
        role: { ar: "ملخص مرتب", en: "Ordered summaries" },
        detail: {
          ar: "يتخطى كتل سجل ضخم زمني.",
          en: "Skips huge time-log blocks.",
        },
        examples: ["pages_per_range"],
        hue: 150,
      },
      {
        id: "btree",
        label: { ar: "B-tree مرتب (Ordered)", en: "Ordered" },
        role: { ar: "مساواة نطاق ترتيب", en: "Equality range sort" },
        detail: {
          ar: "افتراضي عام معظم استعلامات.",
          en: "General default most queries.",
        },
        examples: ["=", "BETWEEN"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: { ar: "1 · عملية احتواء", en: "1 · Containment" },
        body: { ar: "خصائص JSONB إلى GIN.", en: "JSONB attributes to GIN." },
        nodeIndex: 0,
        payload: "@>",
      },
      {
        title: { ar: "2 · تداخل حجز", en: "2 · Booking overlap" },
        body: { ar: "نطاق غرفة إلى GiST.", en: "Room range to GiST." },
        nodeIndex: 1,
        payload: "&&",
      },
      {
        title: { ar: "3 · شهر سجل", en: "3 · Log month" },
        body: { ar: "كتل BRIN تتخطى معظمًا.", en: "BRIN blocks skip most." },
        nodeIndex: 2,
        payload: "skip blocks",
      },
      {
        title: { ar: "4 · نطاق سعر", en: "4 · Price range" },
        body: { ar: "مرتب B-tree مباشرة.", en: "Ordered B-tree directly." },
        nodeIndex: 3,
        payload: "range ✓",
      },
    ],
  },
  "postgresql/explain-query-planning-statistics": {
    title: {
      ar: "محاكاة: اختيار خطة (Plan Choice)",
      en: "Simulation: plan choice",
    },
    intro: {
      ar: "تقديرات إحصاءات تقارن خططًا وتختار أرخص ثم فعلية تحاكم.",
      en: "Statistics estimates compare plans, choose cheapest, actuals judge.",
    },
    layout: "flow",
    nodes: [
      {
        id: "stats",
        label: { ar: "إحصاءات (Statistics)", en: "Statistics" },
        role: { ar: "توزيع وارتباط", en: "Distribution/correlation" },
        detail: {
          ar: "قيم شائعة وانتقائية تقدّر صفوف كل شرط.",
          en: "Common values/selectivity estimate rows per predicate.",
        },
        examples: ["ANALYZE", "pg_stats"],
        hue: 210,
      },
      {
        id: "plans",
        label: { ar: "خطط بديلة (Alternative Plans)", en: "Alternative Plans" },
        role: { ar: "مسح وربط متنوع", en: "Varied scan/join" },
        detail: {
          ar: "مسح فهرسي وتسلسلي وربط تجزئة وحلقة كلف مقدرة.",
          en: "Index/seq scans and hash/loop joins estimated costs.",
        },
        examples: ["cost"],
        hue: 180,
      },
      {
        id: "chosen",
        label: { ar: "مختارة (Chosen Plan)", en: "Chosen Plan" },
        role: { ar: "أرخص مقدرة", en: "Cheapest estimated" },
        detail: {
          ar: "تنفذ عقدها بحلقات ومخازن فعلية.",
          en: "Executes nodes with actual loops/buffers.",
        },
        examples: ["EXPLAIN ANALYZE"],
        hue: 150,
      },
      {
        id: "actual",
        label: { ar: "فعلية (Actuals)", en: "Actuals" },
        role: { ar: "حكم تقدير", en: "Estimate verdict" },
        detail: {
          ar: "قرب فعلي مقدر صحة إحصاءات وبعدها إصلاح.",
          en: "Actual near estimate validates stats; far means fix.",
        },
        examples: ["rows actual"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: { ar: "1 · تقدير صفوف", en: "1 · Estimate rows" },
        body: {
          ar: "إحصاءات انتقائية شروط.",
          en: "Statistics predicate selectivity.",
        },
        nodeIndex: 0,
        payload: "rows=120 est",
      },
      {
        title: { ar: "2 · مقارنة كلف", en: "2 · Compare costs" },
        body: { ar: "بدائل مسح وربط.", en: "Scan/join alternatives." },
        nodeIndex: 1,
        payload: "cost 84 vs 920",
      },
      {
        title: { ar: "3 · تنفيذ مختارة", en: "3 · Execute chosen" },
        body: { ar: "حلقات ومخازن فعلية.", en: "Actual loops/buffers." },
        nodeIndex: 2,
        payload: "0.8 ms",
      },
      {
        title: { ar: "4 · محاكمة تقدير", en: "4 · Judge estimate" },
        body: {
          ar: "فعلي قريب أو إصلاح إحصاءات.",
          en: "Actual close or fix statistics.",
        },
        nodeIndex: 3,
        payload: "118 actual ✓",
      },
    ],
  },
  "postgresql/mvcc-vacuum-bloat": {
    title: {
      ar: "محاكاة: نسخة صف وتنظيف (Row Version & Vacuum)",
      en: "Simulation: row version and vacuum",
    },
    intro: {
      ar: "تحديث يصنع نسخة وقارئ لقطة وتنظيف يزيل ميتة بعد انتهاء.",
      en: "Update creates version, snapshot reader, cleanup removes dead after end.",
    },
    layout: "flow",
    nodes: [
      {
        id: "old",
        label: { ar: "نسخة قديمة (Old Version)", en: "Old Version" },
        role: { ar: "مرئية لقطات سابقة", en: "Visible prior snapshots" },
        detail: {
          ar: "سعر قبل تحديث تراه معاملة بدأت قبله.",
          en: "Pre-update price seen by transaction started before.",
        },
        examples: ["xmin"],
        hue: 210,
      },
      {
        id: "new",
        label: { ar: "نسخة جديدة (New Version)", en: "New Version" },
        role: { ar: "مرئية لاحقة", en: "Visible later" },
        detail: {
          ar: "سعر ملتزم تراه معاملات تبدأ بعده.",
          en: "Committed price seen by later transactions.",
        },
        examples: ["xmax old"],
        hue: 180,
      },
      {
        id: "dead",
        label: { ar: "ميتة (Dead Tuple)", en: "Dead Tuple" },
        role: { ar: "لا نشطة تراها", en: "No active sees it" },
        detail: {
          ar: "بعد انتهاء قديمة تصبح قابلة تنظيف.",
          en: "After old ends, cleanable.",
        },
        examples: ["n_dead_tup"],
        hue: 150,
      },
      {
        id: "vacuum",
        label: { ar: "تنظيف (VACUUM)", en: "VACUUM" },
        role: { ar: "مساحة داخلية ورؤية", en: "Internal space/visibility" },
        detail: {
          ar: "يزيل ميتة ويحدّث خريطة رؤية.",
          en: "Removes dead, updates visibility map.",
        },
        examples: ["autovacuum"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: { ar: "1 · تحديث سعر", en: "1 · Price update" },
        body: {
          ar: "نسخة جديدة وقديمة محفوظة لقطات.",
          en: "New version, old retained snapshots.",
        },
        nodeIndex: 1,
        payload: "UPDATE",
      },
      {
        title: { ar: "2 · قارئ قديم", en: "2 · Old reader" },
        body: { ar: "يرى سعر لقطته ثابتًا.", en: "Sees snapshot price stable." },
        nodeIndex: 0,
        payload: "old price",
      },
      {
        title: { ar: "3 · انتهاء قارئ", en: "3 · Reader ends" },
        body: { ar: "لا نشطة تحتاج قديمة.", en: "No active needs old." },
        nodeIndex: 2,
        payload: "dead",
      },
      {
        title: { ar: "4 · تنظيف", en: "4 · Vacuum" },
        body: {
          ar: "مساحة تعاد داخليًا ورؤية تحدث.",
          en: "Space internal reuse, visibility updated.",
        },
        nodeIndex: 3,
        payload: "clean ✓",
      },
    ],
  },
  "postgresql/transactions-isolation-locking": {
    title: {
      ar: "محاكاة: حجز طابور SKIP LOCKED (SKIP LOCKED Queue)",
      en: "Simulation: SKIP LOCKED queue",
    },
    intro: {
      ar: "عاملان يحجزان مهام متجاوزين مقفولة بلا تكرار.",
      en: "Two workers claim jobs skipping locked, no duplicates.",
    },
    layout: "flow",
    nodes: [
      {
        id: "pending",
        label: { ar: "معلقة (Pending)", en: "Pending" },
        role: { ar: "أولوية ووقت", en: "Priority/time" },
        detail: {
          ar: "مهام مرتبة جاهزة حجزًا.",
          en: "Ordered jobs ready to claim.",
        },
        examples: ["status='pending'"],
        hue: 210,
      },
      {
        id: "w1",
        label: { ar: "عامل أول (Worker 1)", en: "Worker 1" },
        role: { ar: "يقفل دفعة", en: "Locks batch" },
        detail: {
          ar: "يحجز أول مهام بمعاملة قصيرة.",
          en: "Claims first jobs short transaction.",
        },
        examples: ["FOR UPDATE"],
        hue: 180,
      },
      {
        id: "w2",
        label: { ar: "عامل ثانٍ (Worker 2)", en: "Worker 2" },
        role: { ar: "يتخطى مقفولة", en: "Skips locked" },
        detail: {
          ar: "لا ينتظر أولًا ويأخذ تالية متاحة.",
          en: "Does not wait first, takes next available.",
        },
        examples: ["SKIP LOCKED"],
        hue: 150,
      },
      {
        id: "done",
        label: { ar: "إنجاز (Complete)", en: "Complete" },
        role: { ar: "حالة ومهلة", en: "State/deadline" },
        detail: {
          ar: "معالجة خارج قفل وإنجاز أو استرداد مهلة.",
          en: "Process outside lock, complete or deadline recovery.",
        },
        examples: ["locked_until"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: { ar: "1 · حجز أول", en: "1 · First claims" },
        body: { ar: "دفعة أولوية تقفل.", en: "Priority batch locks." },
        nodeIndex: 1,
        payload: "jobs 1-5",
      },
      {
        title: { ar: "2 · ثانٍ يتخطى", en: "2 · Second skips" },
        body: {
          ar: "مقفولة تتجاوز بلا انتظار.",
          en: "Locked skipped no waiting.",
        },
        nodeIndex: 2,
        payload: "jobs 6-10",
      },
      {
        title: { ar: "3 · معالجة متوازية", en: "3 · Parallel process" },
        body: {
          ar: "خارج معاملة حجز قصيرة.",
          en: "Outside short claim transaction.",
        },
        nodeIndex: 3,
        payload: "processing",
      },
      {
        title: { ar: "4 · إنجاز آمن", en: "4 · Safe complete" },
        body: {
          ar: "لا تكرار ومفتاح منع أثر.",
          en: "No duplicates, idempotency key.",
        },
        nodeIndex: 3,
        payload: "done ✓",
      },
    ],
  },
  "postgresql/plpgsql-functions-procedures": {
    title: {
      ar: "محاكاة: استدعاء دالة آمن (Safe Function Call)",
      en: "Simulation: safe function call",
    },
    intro: {
      ar: "مدخل مقيد منطق ذري استثناء عمل أو نتيجة.",
      en: "Constrained input, atomic logic, business exception or result.",
    },
    layout: "flow",
    nodes: [
      {
        id: "input",
        label: { ar: "مدخل (Input)", en: "Input" },
        role: { ar: "تحقق كمية", en: "Quantity validation" },
        detail: {
          ar: "سالب يرفض رمزًا مستقرًا قبل كتابة.",
          en: "Negative rejected stable code before write.",
        },
        examples: ["22023"],
        hue: 210,
      },
      {
        id: "update",
        label: {
          ar: "تحديث شرطي (Conditional Update)",
          en: "Conditional Update",
        },
        role: { ar: "مخزون كافٍ", en: "Sufficient stock" },
        detail: {
          ar: "خصم ذري صف واحد أو لا صف.",
          en: "Atomic deduction one row or none.",
        },
        examples: ["stock >= qty"],
        hue: 180,
      },
      {
        id: "exception",
        label: {
          ar: "استثناء عمل (Business Exception)",
          en: "Business Exception",
        },
        role: { ar: "نفاد واضح", en: "Clear shortage" },
        detail: {
          ar: "لا صف رمز عمل تطبيق يترجم.",
          en: "No row business code app translates.",
        },
        examples: ["P0001"],
        hue: 150,
      },
      {
        id: "result",
        label: { ar: "نتيجة (Result)", en: "Result" },
        role: { ar: "مخزون متبقٍّ", en: "Remaining stock" },
        detail: {
          ar: "قيمة عائدة معاملة مستدعية تقرر التزامًا.",
          en: "Returned value caller transaction decides commit.",
        },
        examples: ["RETURNING"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: { ar: "1 · تحقق مدخل", en: "1 · Validate input" },
        body: { ar: "كمية موجبة فقط.", en: "Positive quantity only." },
        nodeIndex: 0,
        payload: "qty=2",
      },
      {
        title: { ar: "2 · خصم ذري", en: "2 · Atomic deduct" },
        body: {
          ar: "شرط مخزون يحسم متزامنًا.",
          en: "Stock condition resolves concurrency.",
        },
        nodeIndex: 1,
        payload: "UPDATE",
      },
      {
        title: { ar: "3 · نفاد أو نجاح", en: "3 · Shortage or success" },
        body: { ar: "استثناء أو صف متأثر.", en: "Exception or affected row." },
        nodeIndex: 2,
        payload: "P0001 / row",
      },
      {
        title: { ar: "4 · عودة نتيجة", en: "4 · Return result" },
        body: {
          ar: "متبقٍّ لمستدعٍ يلتزم.",
          en: "Remaining to committing caller.",
        },
        nodeIndex: 3,
        payload: "stock=38 ✓",
      },
    ],
  },
  "postgresql/triggers-audit-notify": {
    title: {
      ar: "محاكاة: تدقيق وإشعار معاملة (Audit & Notify Transaction)",
      en: "Simulation: audit and notify transaction",
    },
    intro: {
      ar: "تغيير وتدقيق داخل معاملة وإشعار بعد التزام فقط.",
      en: "Change and audit inside transaction, notification only after commit.",
    },
    layout: "flow",
    nodes: [
      {
        id: "change",
        label: { ar: "تغيير (Change)", en: "Change" },
        role: { ar: "تعديل منتج", en: "Product update" },
        detail: {
          ar: "صف يتغير بمعاملة تطبيق.",
          en: "Row changes in app transaction.",
        },
        examples: ["UPDATE"],
        hue: 210,
      },
      {
        id: "audit",
        label: { ar: "تدقيق (Audit)", en: "Audit" },
        role: { ar: "قديم وجديد", en: "Old and new" },
        detail: {
          ar: "مشغل بعد يسجل JSONB مستخدمًا وقتًا.",
          en: "After trigger logs JSONB user/time.",
        },
        examples: ["OLD", "NEW"],
        hue: 180,
      },
      {
        id: "commit",
        label: { ar: "التزام (Commit)", en: "Commit" },
        role: { ar: "ذرية معًا", en: "Atomic together" },
        detail: {
          ar: "تغيير وتدقيق ينجحان أو يتراجعان معًا.",
          en: "Change/audit succeed or rollback together.",
        },
        examples: ["COMMIT"],
        hue: 150,
      },
      {
        id: "notify",
        label: { ar: "إشعار (Notify)", en: "Notify" },
        role: { ar: "معرف مستمع", en: "Id to listener" },
        detail: {
          ar: "بعد التزام يبطل مستمع ذاكرة ويقرأ حقيقة.",
          en: "After commit listener invalidates and reads truth.",
        },
        examples: ["product_changed"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: { ar: "1 · تعديل صف", en: "1 · Update row" },
        body: { ar: "سعر منتج يتغير.", en: "Product price changes." },
        nodeIndex: 0,
        payload: "UPDATE",
      },
      {
        title: { ar: "2 · مشغل تدقيق", en: "2 · Audit trigger" },
        body: { ar: "قديم جديد يسجلان.", en: "Old/new logged." },
        nodeIndex: 1,
        payload: "audit row",
      },
      {
        title: { ar: "3 · التزام ذري", en: "3 · Atomic commit" },
        body: { ar: "كلاهما دائم أو لا شيء.", en: "Both durable or nothing." },
        nodeIndex: 2,
        payload: "COMMIT",
      },
      {
        title: { ar: "4 · إشعار مستمع", en: "4 · Notify listener" },
        body: {
          ar: "معرف فقط إبطال ذاكرة.",
          en: "Id only cache invalidation.",
        },
        nodeIndex: 3,
        payload: "42 ✓",
      },
    ],
  },
  "postgresql/roles-privileges-row-security": {
    title: {
      ar: "محاكاة: عزل مستأجر RLS (Tenant RLS Isolation)",
      en: "Simulation: tenant RLS isolation",
    },
    intro: {
      ar: "طلب مستأجر أ يمر سياسة وفهرسًا ولا يرى ب.",
      en: "Tenant A request passes policy/index, never sees B.",
    },
    layout: "flow",
    nodes: [
      {
        id: "auth",
        label: { ar: "مصادقة (Authentication)", en: "Authentication" },
        role: { ar: "هوية مستأجر موثوقة", en: "Trusted tenant identity" },
        detail: {
          ar: "خادم يتحقق جلسة ويستخرج مستأجرًا.",
          en: "Server verifies session extracts tenant.",
        },
        examples: ["tenant=42"],
        hue: 210,
      },
      {
        id: "var",
        label: { ar: "متغير معاملة (Tx Variable)", en: "Tx Variable" },
        role: { ar: "محلي آمن تجمع اتصال", en: "Pool-safe local" },
        detail: {
          ar: "set_config محلي لا يتسرب اتصالًا مجمعًا تاليًا.",
          en: "Local set_config does not leak pooled next connection.",
        },
        examples: ["set_config true"],
        hue: 180,
      },
      {
        id: "policy",
        label: { ar: "سياسة (Policy)", en: "Policy" },
        role: { ar: "USING وWITH CHECK", en: "USING/WITH CHECK" },
        detail: {
          ar: "قراءة وكتابة مقيدة مستأجرًا واحدًا.",
          en: "Read/write restricted one tenant.",
        },
        examples: ["RLS"],
        hue: 150,
      },
      {
        id: "index",
        label: { ar: "فهرس مستأجر (Tenant Index)", en: "Tenant Index" },
        role: { ar: "بداية مركب", en: "Composite leading" },
        detail: {
          ar: "طلبات مستأجر حديثة مباشرة بلا مسح آخرين.",
          en: "Tenant recent orders direct no scanning others.",
        },
        examples: ["tenant_id, created_at"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: { ar: "1 · مصادقة مستأجر", en: "1 · Authenticate tenant" },
        body: {
          ar: "هوية 42 موثوقة خادمًا.",
          en: "Identity 42 trusted server.",
        },
        nodeIndex: 0,
        payload: "tenant 42",
      },
      {
        title: { ar: "2 · ضبط محلي", en: "2 · Set local" },
        body: { ar: "متغير معاملة فقط.", en: "Transaction variable only." },
        nodeIndex: 1,
        payload: "set_config",
      },
      {
        title: { ar: "3 · سياسة تصفي", en: "3 · Policy filters" },
        body: { ar: "ب غير مرئي قراءة وكتابة.", en: "B invisible read/write." },
        nodeIndex: 2,
        payload: "RLS",
      },
      {
        title: { ar: "4 · فهرس يقرأ", en: "4 · Index reads" },
        body: { ar: "حديث مستأجر مباشرة.", en: "Tenant recent directly." },
        nodeIndex: 3,
        payload: "20 rows ✓",
      },
    ],
  },
  "postgresql/security-hardening-connections": {
    title: {
      ar: "محاكاة: اتصال محصن (Hardened Connection)",
      en: "Simulation: hardened connection",
    },
    intro: {
      ar: "اتصال تطبيق شبكة خاصة مصادقة TLS وصلاحية محدودة استعلام مربوط.",
      en: "Private-network app connection, TLS auth, limited privilege, bound query.",
    },
    layout: "flow",
    nodes: [
      {
        id: "network",
        label: { ar: "شبكة خاصة (Private Network)", en: "Private Network" },
        role: { ar: "جدار وعنوان", en: "Firewall/address" },
        detail: {
          ar: "مصدر تطبيق معروف فقط يصل منفذًا.",
          en: "Only known app source reaches port.",
        },
        examples: ["10.0.0.0/24"],
        hue: 210,
      },
      {
        id: "hba",
        label: { ar: "pg_hba", en: "pg_hba" },
        role: { ar: "قاعدة دور طريقة", en: "Database/role/method" },
        detail: {
          ar: "أول مطابقة ضيقة hostssl SCRAM.",
          en: "First narrow hostssl SCRAM match.",
        },
        examples: ["hostssl"],
        hue: 180,
      },
      {
        id: "tls",
        label: { ar: "TLS تحقق (Verify)", en: "Verify" },
        role: { ar: "CA واسم مضيف", en: "CA/hostname" },
        detail: {
          ar: "تشفير وهوية خادم مؤكدة.",
          en: "Encryption and confirmed server identity.",
        },
        examples: ["verify-full"],
        hue: 150,
      },
      {
        id: "role",
        label: { ar: "دور محدود (Limited Role)", en: "Limited Role" },
        role: { ar: "معامل مربوط RLS", en: "Bound parameter RLS" },
        detail: {
          ar: "استعلام قيمة مربوطة صلاحية جداول محددة.",
          en: "Bound-value query specific-table privilege.",
        },
        examples: ["$1", "app_role"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: { ar: "1 · مصدر معروف", en: "1 · Known source" },
        body: { ar: "شبكة تطبيق خاصة فقط.", en: "Private app network only." },
        nodeIndex: 0,
        payload: "10.0.0.5",
      },
      {
        title: { ar: "2 · قاعدة مطابقة", en: "2 · Rule match" },
        body: {
          ar: "hostssl دور قاعدة SCRAM.",
          en: "hostssl role/database SCRAM.",
        },
        nodeIndex: 1,
        payload: "scram-sha-256",
      },
      {
        title: { ar: "3 · تحقق شهادة", en: "3 · Certificate verify" },
        body: { ar: "CA ومضيف صحيحان.", en: "CA/hostname correct." },
        nodeIndex: 2,
        payload: "TLS ✓",
      },
      {
        title: { ar: "4 · استعلام آمن", en: "4 · Safe query" },
        body: { ar: "مربوط محدود مستأجر.", en: "Bound limited tenant." },
        nodeIndex: 3,
        payload: "rows ✓",
      },
    ],
  },
  "postgresql/backup-restore-point-in-time-recovery": {
    title: {
      ar: "محاكاة: استعادة لحظة PITR (PITR Recovery)",
      en: "Simulation: PITR recovery",
    },
    intro: {
      ar: "أساسية وأرشيف WAL إعادة حتى قبل حذف ثم فحص ترقية.",
      en: "Base and WAL archive replay to before deletion, verify promote.",
    },
    layout: "flow",
    nodes: [
      {
        id: "base",
        label: { ar: "أساسية (Base Backup)", en: "Base Backup" },
        role: { ar: "ملفات عنقود متسقة", en: "Consistent cluster files" },
        detail: {
          ar: "نقطة بداية فيزيائية قبل تغييرات لاحقة.",
          en: "Physical starting point before later changes.",
        },
        examples: ["pg_basebackup"],
        hue: 210,
      },
      {
        id: "wal",
        label: { ar: "أرشيف WAL (WAL Archive)", en: "WAL Archive" },
        role: { ar: "تغييرات مستمرة", en: "Continuous changes" },
        detail: {
          ar: "سجلات تعاد بترتيب حتى هدف زمني.",
          en: "Logs replay ordered to time target.",
        },
        examples: ["archive"],
        hue: 180,
      },
      {
        id: "target",
        label: { ar: "هدف لحظة (Target Time)", en: "Target Time" },
        role: { ar: "قبل حذف بدقيقة", en: "Minute before deletion" },
        detail: {
          ar: "إعادة تقف قبل كارثة وتفقد بعدها قصدًا.",
          en: "Replay stops before disaster, intentionally loses after.",
        },
        examples: ["03:59"],
        hue: 150,
      },
      {
        id: "verify",
        label: { ar: "فحص وترقية (Verify & Promote)", en: "Verify & Promote" },
        role: { ar: "أعداد قيود تطبيق", en: "Counts constraints app" },
        detail: {
          ar: "بيئة معزولة تتحقق ثم تبديل اتصال.",
          en: "Isolated verify then connection switch.",
        },
        examples: ["promote"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: { ar: "1 · استعادة أساسية", en: "1 · Restore base" },
        body: {
          ar: "ملفات عنقود مضيف معزول.",
          en: "Cluster files isolated host.",
        },
        nodeIndex: 0,
        payload: "base files",
      },
      {
        title: { ar: "2 · إعادة WAL", en: "2 · Replay WAL" },
        body: { ar: "أرشيف بترتيب تغييرات.", en: "Archive ordered changes." },
        nodeIndex: 1,
        payload: "replay",
      },
      {
        title: { ar: "3 · وقف هدف", en: "3 · Stop target" },
        body: { ar: "قبل حذف 04:00.", en: "Before 04:00 deletion." },
        nodeIndex: 2,
        payload: "03:59",
      },
      {
        title: { ar: "4 · فحص ترقية", en: "4 · Verify promote" },
        body: {
          ar: "أعداد وقيود ثم تبديل.",
          en: "Counts/constraints then switch.",
        },
        nodeIndex: 3,
        payload: "service ✓",
      },
    ],
  },
  "postgresql/replication-high-availability": {
    title: {
      ar: "محاكاة: تجاوز فشل نسخة (Standby Failover)",
      en: "Simulation: standby failover",
    },
    intro: {
      ar: "أساسي يفشل إجماع يرقي نسخة ويعزل قديمًا ويوجه تطبيقًا.",
      en: "Primary fails, consensus promotes standby, fences old, routes app.",
    },
    layout: "flow",
    nodes: [
      {
        id: "primary",
        label: { ar: "أساسي (Primary)", en: "Primary" },
        role: { ar: "كاتب WAL", en: "WAL writer" },
        detail: {
          ar: "معاملات تلتزم وتبث تغييرات نسخة.",
          en: "Transactions commit, stream changes standby.",
        },
        examples: ["WAL"],
        hue: 210,
      },
      {
        id: "standby",
        label: { ar: "جاهزة (Standby)", en: "Standby" },
        role: { ar: "إعادة قراءة فقط", en: "Replay read-only" },
        detail: {
          ar: "تطبق WAL بتأخر مراقب جاهزة ترقية.",
          en: "Applies WAL monitored lag ready promote.",
        },
        examples: ["replay_lag"],
        hue: 180,
      },
      {
        id: "consensus",
        label: {
          ar: "إجماع وعزل (Consensus & Fencing)",
          en: "Consensus & Fencing",
        },
        role: { ar: "قرار واحد", en: "Single decision" },
        detail: {
          ar: "شهود يختار نسخة ويمنع قديمًا كتابة.",
          en: "Witness chooses standby, prevents old writing.",
        },
        examples: ["Patroni"],
        hue: 150,
      },
      {
        id: "app",
        label: { ar: "تطبيق (Application)", en: "Application" },
        role: { ar: "اسم خدمة إعادة اتصال", en: "Service name reconnect" },
        detail: {
          ar: "يوجه لأساسي جديد ويتحقق كتابة.",
          en: "Routes new primary verifies writes.",
        },
        examples: ["endpoint"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: { ar: "1 · بث مستمر", en: "1 · Continuous stream" },
        body: {
          ar: "WAL أساسي لجاهزة تأخر صغير.",
          en: "Primary WAL standby small lag.",
        },
        nodeIndex: 1,
        payload: "streaming",
      },
      {
        title: { ar: "2 · فشل أساسي", en: "2 · Primary failure" },
        body: {
          ar: "كشف صحة متكرر لا نبضة واحدة.",
          en: "Repeated health detection not one heartbeat.",
        },
        nodeIndex: 2,
        payload: "failure",
      },
      {
        title: { ar: "3 · ترقية وعزل", en: "3 · Promote and fence" },
        body: {
          ar: "أحدث نسخة كاتبة قديم ممنوع.",
          en: "Newest standby writer, old fenced.",
        },
        nodeIndex: 2,
        payload: "promote",
      },
      {
        title: { ar: "4 · إعادة تطبيق", en: "4 · App reconnect" },
        body: {
          ar: "اسم خدمة كتابة متحقق زمن مقاس.",
          en: "Service name verified write measured time.",
        },
        nodeIndex: 3,
        payload: "service ✓",
      },
    ],
  },
  "postgresql/partitioning-pooling-scaling": {
    title: {
      ar: "محاكاة: تقليم قسم وتجميع (Pruning & Pooling)",
      en: "Simulation: pruning and pooling",
    },
    intro: {
      ar: "استعلام شهر يقلم أقسامًا وتطبيق مجمع اتصالات قليلة.",
      en: "Month query prunes partitions, app pooled few connections.",
    },
    layout: "flow",
    nodes: [
      {
        id: "app",
        label: { ar: "تطبيق كثير (Many Apps)", en: "Many Apps" },
        role: { ar: "مئات اتصالات عميل", en: "Hundreds client connections" },
        detail: {
          ar: "نسخ تطبيق تتصل مجمعًا لا قاعدة مباشرة.",
          en: "App instances connect pooler not database directly.",
        },
        examples: ["2000 clients"],
        hue: 210,
      },
      {
        id: "pool",
        label: { ar: "PgBouncer", en: "PgBouncer" },
        role: { ar: "معاملة اتصالات قليلة", en: "Transaction few connections" },
        detail: {
          ar: "يعيد استخدام خلفية لكل معاملة قصيرة.",
          en: "Reuses backend per short transaction.",
        },
        examples: ["pool 25"],
        hue: 180,
      },
      {
        id: "prune",
        label: { ar: "تقليم (Pruning)", en: "Pruning" },
        role: { ar: "شرط شهر مفتاح", en: "Month key predicate" },
        detail: {
          ar: "مخطط يستبعد أقسامًا خارج نطاق.",
          en: "Planner excludes out-of-range partitions.",
        },
        examples: ["created_at"],
        hue: 150,
      },
      {
        id: "partition",
        label: { ar: "قسم شهر (Month Partition)", en: "Month Partition" },
        role: { ar: "قراءة مركزة", en: "Focused read" },
        detail: {
          ar: "فهرس قسم يقرأ نتيجة فقط.",
          en: "Partition index reads result only.",
        },
        examples: ["2026_12"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: { ar: "1 · عملاء كثيرون", en: "1 · Many clients" },
        body: { ar: "مئات طلبات مجمع.", en: "Hundreds requests pooler." },
        nodeIndex: 0,
        payload: "2000 conn",
      },
      {
        title: { ar: "2 · خلفية قليلة", en: "2 · Few backends" },
        body: {
          ar: "معاملة تستعير اتصالًا.",
          en: "Transaction borrows connection.",
        },
        nodeIndex: 1,
        payload: "25 backends",
      },
      {
        title: { ar: "3 · تقليم أقسام", en: "3 · Prune partitions" },
        body: { ar: "شهر واحد يبقى.", en: "One month remains." },
        nodeIndex: 2,
        payload: "1 partition",
      },
      {
        title: { ar: "4 · قراءة مركزة", en: "4 · Focused read" },
        body: {
          ar: "فهرس قسم نتيجة سريعة.",
          en: "Partition index fast result.",
        },
        nodeIndex: 3,
        payload: "rows ✓",
      },
    ],
  },
  "postgresql/monitoring-tuning-operations": {
    title: {
      ar: "محاكاة: تشخيص بطء إنتاج (Production Slowness Diagnosis)",
      en: "Simulation: production slowness diagnosis",
    },
    intro: {
      ar: "تنبيه زمن إحصاءات استعلام قفل خطة إصلاح قياس.",
      en: "Latency alert, query statistics, lock, plan, fix, measure.",
    },
    layout: "flow",
    nodes: [
      {
        id: "alert",
        label: { ar: "تنبيه (Alert)", en: "Alert" },
        role: { ar: "زمن تطبيق عالٍ", en: "High app latency" },
        detail: {
          ar: "عتبة وسياق خدمة ووقت بداية.",
          en: "Threshold/service context/start time.",
        },
        examples: ["p95"],
        hue: 210,
      },
      {
        id: "stats",
        label: { ar: "إحصاءات استعلام (Query Stats)", en: "Query Stats" },
        role: { ar: "أثر كلي أعلى", en: "Top total impact" },
        detail: {
          ar: "مطبعة عدد زمن صفوف مخازن ترتب مرشحًا.",
          en: "Normalized calls/time/rows/buffers rank candidate.",
        },
        examples: ["pg_stat_statements"],
        hue: 180,
      },
      {
        id: "plan",
        label: { ar: "خطة وقفل (Plan & Locks)", en: "Plan & Locks" },
        role: { ar: "تقدير انتظار", en: "Estimate/waits" },
        detail: {
          ar: "EXPLAIN وحاجبون يفرقان حسابًا انتظارًا.",
          en: "EXPLAIN/blockers separate compute/wait.",
        },
        examples: ["EXPLAIN ANALYZE"],
        hue: 150,
      },
      {
        id: "fix",
        label: { ar: "إصلاح وقياس (Fix & Measure)", en: "Fix & Measure" },
        role: { ar: "تغيير واحد تحقق", en: "One change verify" },
        detail: {
          ar: "فهرس أو صياغة ثم زمن كلي بعد.",
          en: "Index/phrasing then total time after.",
        },
        examples: ["before/after"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: { ar: "1 · تنبيه سياق", en: "1 · Context alert" },
        body: { ar: "خدمة وزمن بداية أثر.", en: "Service/start/impact." },
        nodeIndex: 0,
        payload: "p95 high",
      },
      {
        title: { ar: "2 · أعلى كلي", en: "2 · Top total" },
        body: { ar: "استعلام مرشح أثرًا.", en: "Candidate by impact." },
        nodeIndex: 1,
        payload: "total_ms",
      },
      {
        title: { ar: "3 · خطة انتظار", en: "3 · Plan/waits" },
        body: { ar: "حساب أم قفل سبب.", en: "Compute or lock cause." },
        nodeIndex: 2,
        payload: "blockers",
      },
      {
        title: { ar: "4 · إصلاح قياس", en: "4 · Fix measure" },
        body: { ar: "تغيير واحد زمن ينخفض.", en: "One change time falls." },
        nodeIndex: 3,
        payload: "p95 ✓",
      },
    ],
  },
  "postgresql/postgresql-capstone-production": {
    title: {
      ar: "محاكاة: يوم كارثة مشروع (Capstone Disaster Day)",
      en: "Simulation: capstone disaster day",
    },
    intro: {
      ar: "حذف وفشل أساسي PITR وتجاوز وفحص خدمة روبرك.",
      en: "Deletion and primary failure, PITR, failover, service verification rubric.",
    },
    layout: "flow",
    nodes: [
      {
        id: "incident",
        label: { ar: "حادث (Incident)", en: "Incident" },
        role: { ar: "حذف وفشل أساسي", en: "Deletion/primary failure" },
        detail: {
          ar: "طلبات تحذف وأساسي يتوقف محاكاة معزولة.",
          en: "Orders deleted, primary stops isolated simulation.",
        },
        examples: ["disaster drill"],
        hue: 210,
      },
      {
        id: "pitr",
        label: { ar: "PITR", en: "PITR" },
        role: { ar: "هدف قبل حذف", en: "Pre-deletion target" },
        detail: {
          ar: "أساسية وWAL لحظة آمنة فحص أعداد.",
          en: "Base/WAL safe moment count verification.",
        },
        examples: ["03:59"],
        hue: 180,
      },
      {
        id: "failover",
        label: { ar: "تجاوز (Failover)", en: "Failover" },
        role: { ar: "ترقية عزل قديم", en: "Promote fence old" },
        detail: {
          ar: "نسخة أحدث كاتبة وإجماع منع انقسام.",
          en: "Newest standby writer, consensus anti-split.",
        },
        examples: ["Patroni"],
        hue: 150,
      },
      {
        id: "verify",
        label: { ar: "تحقق روبرك (Rubric Verify)", en: "Rubric Verify" },
        role: { ar: "خدمة أمن أدلة", en: "Service security evidence" },
        detail: {
          ar: "تطبيق وRLS وأعداد وزمن فقد تقرير.",
          en: "App, RLS, counts, time/loss report.",
        },
        examples: ["100 points"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: { ar: "1 · حادث محاكاة", en: "1 · Simulate incident" },
        body: {
          ar: "حذف وفشل بيئة معزولة.",
          en: "Deletion/failure isolated environment.",
        },
        nodeIndex: 0,
        payload: "incident",
      },
      {
        title: { ar: "2 · استعادة لحظة", en: "2 · PITR restore" },
        body: {
          ar: "قبل حذف فحص طلبات.",
          en: "Before deletion verify orders.",
        },
        nodeIndex: 1,
        payload: "recovered",
      },
      {
        title: { ar: "3 · تجاوز معزول", en: "3 · Fenced failover" },
        body: {
          ar: "نسخة كاتبة قديم ممنوع.",
          en: "Standby writer old fenced.",
        },
        nodeIndex: 2,
        payload: "promote",
      },
      {
        title: { ar: "4 · تحقق وتقرير", en: "4 · Verify/report" },
        body: { ar: "RPO وRTO وروبرك أدلة.", en: "RPO/RTO rubric evidence." },
        nodeIndex: 3,
        payload: "service ✓",
      },
    ],
  },
};
