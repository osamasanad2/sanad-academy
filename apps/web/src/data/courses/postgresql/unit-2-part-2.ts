import type { CourseLesson } from "@/data/course-types";

export const postgresqlUnit2Part2Lessons: CourseLesson[] = [
  {
    slug: "transactions-isolation-locking",
    titleAr:
      "المعاملات (Transactions) والعزل (Isolation) والقفل (Locking): مخزون وطابور مهام بلا سباقات",
    titleEn:
      "Transactions, isolation, and locking: inventory and job queues without races",
    summaryAr:
      "تزامن صحيح عمليًا: مستويات عزل PostgreSQL ولقطات وSSI تسلسلي، أقفال صف FOR UPDATE وSKIP LOCKED طابورًا، أقفال استشارية، جمود وكشف وإعادة محاولة. خصم مخزون وحجز مهام بلا بيع زائد.",
    summaryEn:
      "Correct concurrency practically: PostgreSQL isolation levels, snapshots, serializable SSI, row locks FOR UPDATE and SKIP LOCKED queues, advisory locks, deadlocks and retry. Deduct inventory and claim jobs without overselling.",
    duration: "60 دقيقة",
    source: "https://www.postgresql.org/docs/current/transaction-iso.html",
    prerequisitesAr: [
      "درس MVCC ولقطات ونسخ.",
      "أساسيات SQL: ACID وعزل تمهيدًا.",
    ],
    prerequisitesEn: [
      "MVCC snapshots/versions lesson.",
      "SQL Fundamentals: ACID/isolation introduction.",
    ],
    objectivesAr: [
      "مستويات عزل PostgreSQL وشذوذ كل مستوى.",
      "قفل صف FOR UPDATE وترتيب منع جمود.",
      "طابور مهام SKIP LOCKED آمن عمالًا.",
      "أقفال استشارية ومهلات قفل وبيان.",
      "إعادة محاولة تسلسلي وجمود بتراجع أسي.",
    ],
    objectivesEn: [
      "PostgreSQL isolation levels and anomalies.",
      "FOR UPDATE row locking and deadlock-avoiding order.",
      "SKIP LOCKED job queue safe for workers.",
      "Advisory locks and lock/statement timeouts.",
      "Retry serializable/deadlock with exponential backoff.",
    ],
    explanationAr: [
      "افتراضي Read Committed كل بيان لقطة جديدة ملتزمة، فيرى تحديثات بين بيانات معاملة. Repeatable Read لقطة معاملة ثابتة ويرفض تحديث صف تغير متزامنًا بخطأ تسلسل. Serializable SSI يكشف دورات اعتماد خطرة ويلغي واحدة، فيحتاج إعادة محاولة مصممة.",
      "خصم مخزون آمن إما تحديث ذري شرطي stock>=qty وفحص صفوف متأثرة، أو قفل صف FOR UPDATE ثم قراءة وقرار وكتابة بمعاملة قصيرة. قراءة ثم كتابة بلا قفل أو شرط سباق بيع زائد كلاسيكي.",
      "طابور مهام بقفل صفوف معلقة FOR UPDATE SKIP LOCKED وحد دفعة: عمال متوازون يتجاوزون مقفولة بلا انتظار أو معالجة مكررة، وحالة معالجة ومهلة استرداد عند موت عامل. نمط PostgreSQL إنتاجي مجرب.",
      "جمود دورتا قفل بترتيب معاكس يكشفه محرك ويلغي واحدة؛ منع بترتيب موارد ثابت ومعاملات قصيرة ومهلات، وعلاج إعادة محاولة كاملة بتراجع عشوائي. أقفال استشارية تنسق منطق تطبيق بلا صف مورد.",
    ],
    explanationEn: [
      "Default Read Committed each statement new committed snapshot, sees updates between statements. Repeatable Read fixed transaction snapshot and rejects updating concurrently changed row with serialization error. Serializable SSI detects dangerous dependency cycles aborting one, requiring designed retry.",
      "Safe inventory deduction is either atomic conditional update stock>=qty checking affected rows, or FOR UPDATE row lock then read/decide/write short transaction. Read-then-write without lock/condition is classic oversell race.",
      "Job queue locking pending rows FOR UPDATE SKIP LOCKED with batch limit: parallel workers skip locked without waiting or duplicate processing, with processing state and recovery timeout on worker death. Proven PostgreSQL production pattern.",
      "Deadlock is lock cycle opposite order; engine detects aborting one. Prevent with fixed resource order, short transactions, timeouts; treat with full retry random backoff. Advisory locks coordinate app logic without a resource row.",
    ],
    sections: [
      {
        title: { ar: "خصم مخزون ذري", en: "Atomic inventory deduction" },
        paragraphs: {
          ar: [
            "تحديث شرطي واحد يخصم إن كفى مخزون ويعيد صفًا؛ لا صف يعني نفاد أو غير موجود يميزه فحص لاحق. ذرية قاعدة تحسم متزامنين.",
            "قفل FOR UPDATE عند قرار معقد متعدد جداول، بترتيب معرفات ثابت ومهلة قفل حتى لا تعلق معاملة للأبد.",
          ],
          en: [
            "One conditional update deducts if stock suffices returning row; no row means out of stock or missing distinguished later. Database atomicity resolves concurrency.",
            "FOR UPDATE lock for complex multi-table decision, fixed id order and lock timeout so transaction never hangs forever.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "UPDATE app.products\nSET stock = stock - 2\nWHERE id = 1 AND stock >= 2\nRETURNING id, stock;\n-- no row returned: insufficient stock or missing product\nBEGIN;\nSET LOCAL lock_timeout = '2s';\nSELECT id, stock FROM app.products WHERE id IN (1,2) ORDER BY id FOR UPDATE;\nCOMMIT;",
          explanation: {
            ar: "شرطي ذري أو قفل مرتب مهلة.",
            en: "Atomic conditional or ordered lock timeout.",
          },
          expectedOutput: "id | stock (or 0 rows)",
        },
        table: {
          title: {
            ar: "قرار: آلية تزامن لهذا النمط؟",
            en: "Decision: concurrency mechanism?",
          },
          headers: {
            ar: ["النمط", "الآلية", "لماذا"],
            en: ["Pattern", "Mechanism", "Why"],
          },
          rows: [
            {
              cellsAr: ["خصم مخزون بسيط", "تحديث شرطي ذري", "شرط يحسم متزامنًا"],
              cellsEn: [
                "Simple stock deduction",
                "Atomic conditional update",
                "Condition resolves concurrency",
              ],
            },
            {
              cellsAr: [
                "قرار متعدد جداول",
                "FOR UPDATE مرتب",
                "قفل وقراءة وكتابة قصيرة",
              ],
              cellsEn: [
                "Multi-table decision",
                "Ordered FOR UPDATE",
                "Lock/read/write short",
              ],
            },
            {
              cellsAr: [
                "عمال طابور متوازون",
                "SKIP LOCKED",
                "تخطي محجوز بلا تكرار",
              ],
              cellsEn: [
                "Parallel queue workers",
                "SKIP LOCKED",
                "Skip claimed no duplicates",
              ],
            },
            {
              cellsAr: [
                "قاعدة شاملة صفوف",
                "Serializable وإعادة",
                "SSI يكشف دورة خطرة",
              ],
              cellsEn: [
                "Global row rule",
                "Serializable and retry",
                "SSI dangerous cycle",
              ],
            },
            {
              cellsAr: ["تنسيق بلا صف مورد", "قفل استشاري", "مفتاح منطق تطبيق"],
              cellsEn: [
                "Coordinate no resource row",
                "Advisory lock",
                "App logic key",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: قراءة ثم كتابة سباق",
            en: "Warning: read-then-write race",
          },
          body: {
            ar: "فحص مخزون بتطبيق ثم خصم لاحق يبيع زائدًا متزامنًا؛ شرط أو قفل بمعاملة.",
            en: "App stock check then later deduction oversells concurrently; condition or lock in transaction.",
          },
        },
      },
      {
        title: {
          ar: "طابور مهام عمال متوازون",
          en: "Parallel worker job queue",
        },
        paragraphs: {
          ar: [
            "حجز دفعة معلقة مرتبة أولوية ووقت، تخطي مقفولة، تعليم معالجة ومالك ومهلة، ثم إنجاز أو إعادة عند فشل. كل عامل معاملة قصيرة حجز لا معالجة طويلة داخل قفل.",
            "مهام خارجية آثار جانبية تحتاج مفتاح منع تكرار Idempotency لأن استردادًا قد يعيد معالجة بعد موت عامل.",
          ],
          en: [
            "Claim pending batch priority/time ordered, skip locked, mark processing/owner/deadline, then complete or retry on failure. Each worker short claim transaction, not long processing inside lock.",
            "External side-effect jobs need idempotency key because recovery may reprocess after worker death.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "WITH claimed AS (\n  SELECT id FROM app.jobs\n  WHERE status = 'pending' AND run_at <= now()\n  ORDER BY priority DESC, run_at, id\n  FOR UPDATE SKIP LOCKED\n  LIMIT 10\n)\nUPDATE app.jobs j SET status = 'processing',\n  locked_by = 'worker-1', locked_until = now() + interval '5 minutes'\nFROM claimed WHERE j.id = claimed.id\nRETURNING j.id, j.payload;",
          explanation: {
            ar: "حجز دفعة تخطي مقفول بلا تكرار عمال.",
            en: "Batch claim skip locked no worker duplicates.",
          },
          expectedOutput: "id | payload (up to 10 rows)",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: فهرس طابور جزئي",
            en: "Tip: partial queue index",
          },
          body: {
            ar: "فهرس معلقة أولوية ووقت يسرّع حجزًا جدول مهام ضخم منجز تاريخيًا.",
            en: "Pending priority/time index speeds claiming huge historically done jobs table.",
          },
        },
      },
      {
        title: { ar: "تسلسلي وإعادة محاولة", en: "Serializable and retry" },
        paragraphs: {
          ar: [
            "قاعدة لا طبيب مناوبة أخير يغادر: فحص وكتابة متزامنان قد يكسرانها Read Committed، وSerializable يلغي واحدة. تطبيق يعيد معاملة كاملة مرات محدودة تراجعًا عشوائيًا.",
            "أخطاء إعادة: 40001 تسلسل و40P01 جمود؛ غيرهما لا إعادة عمياء. سجل محاولات وسببًا ولا تعيد آثارًا خارجية بلا منع تكرار.",
          ],
          en: [
            "Rule last on-call doctor cannot leave: concurrent check/write can break it under Read Committed; Serializable aborts one. App retries whole transaction limited times random backoff.",
            "Retry errors: 40001 serialization and 40P01 deadlock; others no blind retry. Log attempts/reason and never repeat external effects without idempotency.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "BEGIN ISOLATION LEVEL SERIALIZABLE;\nSELECT COUNT(*) FROM app.doctors WHERE on_call;\nUPDATE app.doctors SET on_call = false WHERE id = 7;\nCOMMIT;\n-- on SQLSTATE 40001 or 40P01: retry whole transaction with backoff",
          explanation: {
            ar: "تسلسلي يحمي قاعدة شاملة وإعادة كاملة عند إلغاء.",
            en: "Serializable protects global rule, full retry on abort.",
          },
          expectedOutput: "COMMIT or serialization error to retry",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: مهلات بيان وقفل",
            en: "Note: statement/lock timeouts",
          },
          body: {
            ar: "statement_timeout وlock_timeout حدود أمان تطبيق لا بديل تصميم معاملات قصيرة.",
            en: "statement_timeout/lock_timeout app safety bounds, not short-transaction design substitute.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: معاملة طويلة قافلة",
          en: "Mistake: long locking transaction",
        },
        body: {
          ar: "انتظار مستخدم أو شبكة داخل قفل يعطل وينفخ؛ قصيرة وحساب خارجها.",
          en: "User/network wait inside lock blocks/bloats; short, compute outside.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: ترتيب قفل عشوائي",
          en: "Mistake: random lock order",
        },
        body: {
          ar: "دورات جمود متكررة؛ رتب معرفات ثابتًا دائمًا.",
          en: "Repeated deadlock cycles; always fixed id order.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تسلسلي بلا إعادة",
          en: "Mistake: serializable without retry",
        },
        body: {
          ar: "إلغاء متوقع تصميمًا يصبح خطأ مستخدم؛ إعادة كاملة محدودة.",
          en: "Expected abort becomes user error; limited full retry.",
        },
      },
    ],
    exercises: [
      {
        title: { ar: "تمرين: منع بيع زائد", en: "Exercise: prevent oversell" },
        prompt: {
          ar: "خصم 3 من منتج متزامنًا بتحديث شرطي وتمييز نفاد من غير موجود.",
          en: "Deduct 3 concurrently conditional update, distinguish out-of-stock vs missing.",
        },
        requirements: {
          ar: ["RETURNING وفحص صفوف.", "لا قراءة تطبيق سابقة قرارًا."],
          en: ["RETURNING and row check.", "No prior app read decision."],
        },
        hint: {
          ar: "stock >= 3 شرط تحديث.",
          en: "stock >= 3 update condition.",
        },
        solution: {
          language: "sql",
          code: "UPDATE app.products SET stock = stock - 3\nWHERE id = $1 AND stock >= 3\nRETURNING id, stock;",
          explanation: {
            ar: "ذري شرطي صف يعني نجاح ولا صف رفض آمن.",
            en: "Atomic conditional row success, no row safe rejection.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: حجز مهام عاملين",
          en: "Exercise: two-worker job claim",
        },
        prompt: {
          ar: "حجز خمس مهام معلقة عاملين بلا تكرار ومهلة استرداد ومفتاح منع تكرار.",
          en: "Claim five pending jobs two workers no duplicates, recovery deadline, idempotency key.",
        },
        requirements: {
          ar: ["SKIP LOCKED وحد.", "locked_until ومالك."],
          en: ["SKIP LOCKED and limit.", "locked_until and owner."],
        },
        hint: {
          ar: "CTE حجز ثم تحديث حالة.",
          en: "Claim CTE then status update.",
        },
        solution: {
          language: "sql",
          code: "WITH claimed AS (\n  SELECT id FROM app.jobs WHERE status = 'pending'\n  ORDER BY priority DESC, id FOR UPDATE SKIP LOCKED LIMIT 5\n)\nUPDATE app.jobs j SET status = 'processing', locked_by = $1,\n  locked_until = now() + interval '5 minutes'\nFROM claimed WHERE j.id = claimed.id RETURNING j.id, j.idempotency_key;",
          explanation: {
            ar: "عمال يتخطون محجوزًا واسترداد بمهلة.",
            en: "Workers skip claimed, deadline recovery.",
          },
        },
      },
    ],
    takeawaysAr: [
      "Read Committed بيان وRepeatable لقطة وSerializable SSI إعادة.",
      "مخزون شرطي ذري أو قفل مرتب قصير.",
      "SKIP LOCKED طابور عمال بلا تكرار.",
      "جمود ترتيب ثابت ومهلات وإعادة كاملة.",
      "استشاري تنسيق منطق بلا مورد صف.",
    ],
    takeawaysEn: [
      "Read Committed statement, Repeatable snapshot, Serializable SSI retry.",
      "Stock atomic conditional or ordered short lock.",
      "SKIP LOCKED worker queue no duplicates.",
      "Deadlock fixed order, timeouts, full retry.",
      "Advisory coordinates logic without row resource.",
    ],
    glossary: [
      {
        term: "Isolation level",
        definition: {
          ar: "مستوى عزل رؤية متزامن.",
          en: "Concurrent visibility isolation.",
        },
      },
      {
        term: "SSI",
        definition: {
          ar: "تسلسلي لقطات يكشف دورات خطرة.",
          en: "Serializable snapshot dangerous cycles.",
        },
      },
      {
        term: "SKIP LOCKED",
        definition: {
          ar: "تخطي صفوف مقفولة حجزًا.",
          en: "Skip locked rows claiming.",
        },
      },
      {
        term: "Deadlock",
        definition: {
          ar: "جمود دورة أقفال معاكسة.",
          en: "Opposite lock cycle.",
        },
      },
      {
        term: "Advisory lock",
        definition: {
          ar: "قفل استشاري مفتاح تطبيق.",
          en: "App-key advisory lock.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "-- Sanad Academy — PostgreSQL demo: concurrency patterns\nUPDATE app.products SET stock = stock - 2\nWHERE id = 1 AND stock >= 2 RETURNING id, stock;\nWITH claimed AS (\n  SELECT id FROM app.jobs WHERE status = 'pending'\n  ORDER BY priority DESC, id FOR UPDATE SKIP LOCKED LIMIT 10\n)\nUPDATE app.jobs j SET status = 'processing'\nFROM claimed WHERE j.id = claimed.id RETURNING j.id;",
    quiz: [
      {
        questionAr: "عاملان يحجزان مهام معلقة بلا انتظار تكرار. آلية؟",
        questionEn: "Two workers claim pending no wait/duplicates. Mechanism?",
        optionsAr: [
          "FOR UPDATE SKIP LOCKED",
          "قفل جدول",
          "Read Committed وحده",
          "حذف مهام",
        ],
        optionsEn: [
          "FOR UPDATE SKIP LOCKED",
          "Table lock",
          "Read Committed alone",
          "Delete jobs",
        ],
        answer: 0,
        explanationAr: "تخطي مقفولة حجز متوازٍ آمن.",
        explanationEn: "Skip locked safe parallel claiming.",
      },
      {
        questionAr: "مخزون واحد وطلبان متزامنان. منع بيع زائد؟",
        questionEn: "One stock, two concurrent orders. Prevent oversell?",
        optionsAr: [
          "فحص تطبيق ثم خصم",
          "تحديث شرطي stock>=qty",
          "نوم عشوائي",
          "فهرس اسم",
        ],
        optionsEn: [
          "App check then deduct",
          "Conditional stock>=qty",
          "Random sleep",
          "Name index",
        ],
        answer: 1,
        explanationAr: "شرط ذري يحسم واحدًا فقط.",
        explanationEn: "Atomic condition resolves only one.",
      },
      {
        questionAr: "Serializable ألغى 40001. تصرف تطبيق؟",
        questionEn: "Serializable aborted 40001. App action?",
        optionsAr: [
          "خطأ نهائي دائمًا",
          "إعادة بيان أخير فقط",
          "إعادة معاملة كاملة تراجعًا",
          "تجاهل كتابة",
        ],
        optionsEn: [
          "Final error always",
          "Retry last statement only",
          "Retry whole transaction backoff",
          "Ignore write",
        ],
        answer: 2,
        explanationAr: "إلغاء متوقع وإعادة كاملة محدودة.",
        explanationEn: "Expected abort, limited full retry.",
      },
      {
        questionAr: "جمود متكرر قفل منتجين ترتيب معاكس. منع؟",
        questionEn: "Repeated deadlock two products opposite order. Prevent?",
        optionsAr: [
          "ترتيب معرفات ثابت قصير",
          "معاملة أطول",
          "قفل كل جدول دائمًا",
          "إيقاف عزل",
        ],
        optionsEn: [
          "Fixed id order short",
          "Longer transaction",
          "Always table lock",
          "Disable isolation",
        ],
        answer: 3,
        explanationAr: "ترتيب ثابت يكسر دورات قفل.",
        explanationEn: "Fixed order breaks lock cycles.",
      },
    ],
  },
  {
    slug: "plpgsql-functions-procedures",
    titleAr:
      "دوال وإجراءات PL/pgSQL (Functions & Procedures): منطق قاعدة آمن قابل اختبار",
    titleEn: "PL/pgSQL functions and procedures: safe testable database logic",
    summaryAr:
      "منطق قرب بيانات عند ملاءمة: دوال SQL وPL/pgSQL وتقلب (Volatility) وأمان بحث مسار ومعالجة أخطاء وإجراءات معاملات. تبني حساب إجمالي وخصم مخزون قابل اختبار بلا منطق مخفي خطير.",
    summaryEn:
      "Logic near data when fitting: SQL and PL/pgSQL functions, volatility, search-path safety, error handling, and transactional procedures. You build testable total calculation and stock deduction without dangerous hidden logic.",
    duration: "60 دقيقة",
    source: "https://www.postgresql.org/docs/current/plpgsql.html",
    prerequisitesAr: ["معاملات وقفل وعزل درس سابق.", "دروس DDL وقيود ومخططات."],
    prerequisitesEn: [
      "Transactions, locking, isolation previous lesson.",
      "DDL, constraints, schemas lessons.",
    ],
    objectivesAr: [
      "دالة SQL وPL/pgSQL اختيار ملائم.",
      "تقلب IMMUTABLE وSTABLE وVOLATILE أثر مخطط.",
      "معالجة أخطاء ورفع استثناءات مقصودة.",
      "SECURITY DEFINER ومسار بحث آمن.",
      "إجراءات CALL ومعاملات واختبار وحدة.",
    ],
    objectivesEn: [
      "SQL vs PL/pgSQL function fit.",
      "Volatility IMMUTABLE/STABLE/VOLATILE planner effect.",
      "Error handling and deliberate exceptions.",
      "SECURITY DEFINER and safe search_path.",
      "Procedures CALL, transactions, unit testing.",
    ],
    explanationAr: [
      "دالة SQL تعبير أو استعلام قابل دمج مخططًا غالبًا، وPL/pgSQL إجرائية شروط وحلقات واستثناءات. منطق قاعدة يقلل رحلات ويفرض اتساقًا متعدد تطبيقات، لكنه يخفي منطق عمل ويصعب نسخًا واختبارًا إن بلا انضباط مستودع وترحيلات.",
      "تقلب إعلان صدق: IMMUTABLE نتيجة معاملات فقط لفهرس تعبيري، وSTABLE ثابتة بيانًا قراءة قاعدة، وVOLATILE افتراضية قد تغير كل استدعاء. كذب تقلب يصنع فهرسًا أو خطة خاطئة صامتة؛ أعلن أضيق صادق.",
      "معالجة أخطاء BEGIN EXCEPTION تلتقط SQLSTATE محددًا وتعيد رفعًا أو نتيجة مقصودة، وكل كتلة استثناء معاملة فرعية كلفة. لا ابتلاع عام يخفي فسادًا؛ أخطاء عمل رموز ورسائل مستقرة تطبيق يترجمها.",
      "SECURITY DEFINER تنفذ بصلاحيات مالك واجهة ضيقة آمنة إن مسار بحث مثبت ومدخلات مقيدة ومالك محدود. بلا تثبيت خطف كائنات، وبمالك خارق تصعيد صلاحية. إجراءات CALL تستطيع التزامًا داخليًا لدفعات صيانة.",
    ],
    explanationEn: [
      "SQL function is expression/query often planner-inlinable; PL/pgSQL is procedural conditions/loops/exceptions. Database logic reduces round trips and enforces multi-app consistency, but hides business logic and complicates versioning/testing without repository/migration discipline.",
      "Volatility is a truth declaration: IMMUTABLE result only from arguments for expression indexes, STABLE constant per statement reading database, VOLATILE default may change per call. Lying volatility creates silent wrong index/plan; declare narrowest truthful.",
      "BEGIN EXCEPTION catches specific SQLSTATE and re-raises or returns deliberate result; each exception block is a subtransaction cost. No broad swallowing hiding corruption; business errors stable codes/messages app translates.",
      "SECURITY DEFINER runs owner rights, a safe narrow interface if search_path pinned, inputs constrained, owner limited. Unpinned hijacking, superuser owner privilege escalation. CALL procedures can commit internally for maintenance batches.",
    ],
    sections: [
      {
        title: {
          ar: "دالة حساب نقية ودالة قراءة",
          en: "Pure calculation and reading functions",
        },
        paragraphs: {
          ar: [
            "خصم نسبة حساب معاملات IMMUTABLE يصلح فهرسًا وتعبيرًا. إجمالي طلب يقرأ بنودًا STABLE. فصل نقاء عن قراءة يجعل مخططًا واختبارًا واضحين.",
            "دوال مجموعة صفوف RETURNS TABLE واجهة تقرير، لكن استعلام مباشر أوضح غالبًا إن بلا إعادة استخدام.",
          ],
          en: [
            "Percentage discount argument-only IMMUTABLE fits index/expression. Order total reading items STABLE. Separating purity from reading clarifies planner/testing.",
            "RETURNS TABLE set functions are report interfaces, but direct query often clearer without reuse.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "CREATE OR REPLACE FUNCTION app.discounted_price(price numeric, percent numeric)\nRETURNS numeric LANGUAGE sql IMMUTABLE STRICT AS $$\n  SELECT round(price * (1 - percent / 100), 2)\n$$;\nCREATE OR REPLACE FUNCTION app.order_total(p_order_id bigint)\nRETURNS numeric LANGUAGE sql STABLE AS $$\n  SELECT COALESCE(SUM(line_total), 0) FROM app.order_items\n  WHERE order_id = p_order_id\n$$;",
          explanation: {
            ar: "نقية حسابية وقراءة مستقرة إعلان صادق.",
            en: "Pure calculation and stable read truthful declaration.",
          },
          expectedOutput: "CREATE FUNCTION",
        },
        table: {
          title: {
            ar: "قرار: منطق أين؟",
            en: "Decision: where does logic live?",
          },
          headers: {
            ar: ["المنطق", "المكان", "لماذا"],
            en: ["Logic", "Place", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "حساب نقي متكرر",
                "دالة IMMUTABLE",
                "فهرس ودمج واختبار",
              ],
              cellsEn: [
                "Repeated pure calculation",
                "IMMUTABLE function",
                "Index/inline/test",
              ],
            },
            {
              cellsAr: [
                "اتساق متعدد تطبيقات",
                "دالة أو قيد قاعدة",
                "فرض مركزي ذري",
              ],
              cellsEn: [
                "Multi-app consistency",
                "DB function/constraint",
                "Central atomic enforcement",
              ],
            },
            {
              cellsAr: ["تجربة واجهة متغيرة", "تطبيق", "نشر واختبار أسرع"],
              cellsEn: [
                "Changing UX logic",
                "Application",
                "Faster deploy/test",
              ],
            },
            {
              cellsAr: ["صيانة دفعات التزام", "إجراء CALL", "تقدم بلا عملاقة"],
              cellsEn: [
                "Batch maintenance commit",
                "CALL procedure",
                "Progress no giant tx",
              ],
            },
            {
              cellsAr: [
                "واجهة جدول حساس",
                "SECURITY DEFINER ضيقة",
                "صلاحية عملية لا جدول",
              ],
              cellsEn: [
                "Sensitive table interface",
                "Narrow SECURITY DEFINER",
                "Operation not table privilege",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: { ar: "تحذير: كذب IMMUTABLE", en: "Warning: lying IMMUTABLE" },
          body: {
            ar: "دالة تقرأ جدولًا أو now() ليست ثابتة معاملات؛ فهرس تعبيري بها فساد صامت.",
            en: "Function reading table or now() is not argument-constant; expression index on it silent corruption.",
          },
        },
      },
      {
        title: {
          ar: "خصم مخزون استثناء مقصود",
          en: "Stock deduction deliberate exception",
        },
        paragraphs: {
          ar: [
            "دالة PL/pgSQL تحديث شرطي وإن لا صف ترفع استثناء عمل رمزًا مخصصًا؛ معاملة مستدعية تقرر تراجعًا أو معالجة. منطق ذري قرب بيانات.",
            "اختبار وحدة بمعاملة وتراجع وبيانات بذرة وحالات نفاد ونجاح ومدخل سالب، ضمن ترحيلات مستودع لا تعديل يدوي إنتاج.",
          ],
          en: [
            "PL/pgSQL conditional update, no row raises custom business exception; caller transaction decides rollback/handling. Atomic logic near data.",
            "Unit test in transaction rollback with seed data, out-of-stock/success/negative cases, in repository migrations not manual production edits.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "CREATE OR REPLACE FUNCTION app.deduct_stock(p_product_id bigint, p_qty integer)\nRETURNS integer LANGUAGE plpgsql AS $$\nDECLARE v_stock integer;\nBEGIN\n  IF p_qty <= 0 THEN RAISE EXCEPTION 'quantity must be positive' USING ERRCODE = '22023'; END IF;\n  UPDATE app.products SET stock = stock - p_qty\n  WHERE id = p_product_id AND stock >= p_qty\n  RETURNING stock INTO v_stock;\n  IF NOT FOUND THEN RAISE EXCEPTION 'insufficient stock' USING ERRCODE = 'P0001'; END IF;\n  RETURN v_stock;\nEND $$;",
          explanation: {
            ar: "شرطي ذري واستثناء عمل عند نفاد.",
            en: "Atomic conditional, business exception on shortage.",
          },
          expectedOutput: "CREATE FUNCTION",
        },
        callout: {
          kind: "tip",
          title: { ar: "نصيحة: SQLSTATE مستقر", en: "Tip: stable SQLSTATE" },
          body: {
            ar: "تطبيق يميز أخطاء عمل برمز لا نص رسالة قابل ترجمة وتغيير.",
            en: "App distinguishes business errors by code, not translatable/changeable message text.",
          },
        },
      },
      {
        title: {
          ar: "واجهة آمنة وإجراء دفعات",
          en: "Safe interface and batch procedure",
        },
        paragraphs: {
          ar: [
            "دالة تعريف أمني مالك محدود ومسار app, pg_catalog مثبت وصلاحية تنفيذ دور تطبيق فقط، تخفي جدولًا حساسًا خلف عملية ضيقة مدققة.",
            "إجراء أرشفة دفعات يلتزم كل دفعة CALL فيتقدم بلا معاملة عملاقة، مع قابلية إعادة واستئناف حالة.",
          ],
          en: [
            "Security-definer limited owner, pinned app, pg_catalog path, execute only app role, hides sensitive table behind narrow audited operation.",
            "Archive batch procedure commits each CALL batch progressing without giant transaction, resumable state.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "CREATE OR REPLACE FUNCTION app.current_customer_orders()\nRETURNS SETOF app.orders LANGUAGE sql STABLE SECURITY DEFINER\nSET search_path = app, pg_catalog AS $$\n  SELECT * FROM app.orders\n  WHERE customer_id = current_setting('app.customer_id')::bigint\n$$;\nREVOKE ALL ON FUNCTION app.current_customer_orders() FROM PUBLIC;\nGRANT EXECUTE ON FUNCTION app.current_customer_orders() TO app_role;",
          explanation: {
            ar: "واجهة ضيقة مسار مثبت وتنفيذ محدود دور.",
            en: "Narrow interface pinned path, role-limited execute.",
          },
          expectedOutput: "GRANT",
        },
        callout: {
          kind: "security",
          title: { ar: "أمن: مالك ومسار", en: "Security: owner and path" },
          body: {
            ar: "SECURITY DEFINER بمالك خارق ومسار حر تصعيد؛ مالك محدود وتثبيت ومراجعة مدخلات.",
            en: "Superuser owner/free path is escalation; limited owner, pin, review inputs.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: منطق مخفي بلا ترحيلات",
          en: "Mistake: hidden logic without migrations",
        },
        body: {
          ar: "تعديل يدوي إنتاج يضيع نسخًا واختبارًا؛ مستودع وترحيل ومراجعة.",
          en: "Manual production edits lose version/test; repository/migration/review.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: ابتلاع استثناء عام",
          en: "Mistake: broad exception swallowing",
        },
        body: {
          ar: "يخفي فسادًا ويكمل نصف عمل؛ رمز محدد وإعادة رفع.",
          en: "Hides corruption completes half work; specific code/re-raise.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: DEFINER خارق حر مسار",
          en: "Mistake: superuser free-path DEFINER",
        },
        body: {
          ar: "تصعيد وخطف كائنات؛ مالك محدود وتثبيت.",
          en: "Escalation/object hijack; limited owner/pin.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: دالة واختبارها",
          en: "Exercise: function and test",
        },
        prompt: {
          ar: "دالة خصم مخزون شرطية واختبارات نجاح ونفاد وسالب بمعاملة تراجع.",
          en: "Conditional stock deduction function, success/shortage/negative tests rollback transaction.",
        },
        requirements: {
          ar: ["SQLSTATE عمل مستقر.", "لا تغيير بيانات اختبار دائم."],
          en: ["Stable business SQLSTATE.", "No permanent test data change."],
        },
        hint: {
          ar: "BEGIN بذرة استدعاء ROLLBACK.",
          en: "BEGIN seed call ROLLBACK.",
        },
        solution: {
          language: "sql",
          code: "BEGIN;\nINSERT INTO app.products (name, price, stock) VALUES ('Test', 10, 2);\nSELECT app.deduct_stock(id, 1) FROM app.products WHERE name = 'Test';\nROLLBACK;",
          explanation: {
            ar: "اختبار معزول تراجع بلا أثر دائم.",
            en: "Isolated rollback test no permanent effect.",
          },
        },
      },
      {
        title: { ar: "تمرين: واجهة آمنة", en: "Exercise: safe interface" },
        prompt: {
          ar: "دالة طلبات عميل حالي DEFINER مالك محدود مسار مثبت وتنفيذ دور تطبيق فقط.",
          en: "Current customer orders DEFINER limited owner pinned path app-role execute only.",
        },
        requirements: {
          ar: ["REVOKE PUBLIC.", "search_path مثبت."],
          en: ["REVOKE PUBLIC.", "Pinned search_path."],
        },
        hint: {
          ar: "SET search_path = app, pg_catalog",
          en: "SET search_path = app, pg_catalog",
        },
        solution: {
          language: "sql",
          code: "CREATE OR REPLACE FUNCTION app.current_customer_orders()\nRETURNS SETOF app.orders LANGUAGE sql STABLE SECURITY DEFINER\nSET search_path = app, pg_catalog AS $$\n  SELECT * FROM app.orders\n  WHERE customer_id = current_setting('app.customer_id')::bigint $$;\nREVOKE ALL ON FUNCTION app.current_customer_orders() FROM PUBLIC;",
          explanation: {
            ar: "واجهة ضيقة آمنة صلاحية عملية.",
            en: "Narrow safe operation-privilege interface.",
          },
        },
      },
    ],
    takeawaysAr: [
      "SQL دمج وPL/pgSQL إجرائية ملاءمة منطق.",
      "تقلب صدق أضيق مخطط وفهرس صحيح.",
      "استثناء محدد رمز مستقر لا ابتلاع.",
      "DEFINER مالك محدود مسار مثبت واجهة ضيقة.",
      "إجراءات دفعات التزام واختبار ترحيلات مستودع.",
    ],
    takeawaysEn: [
      "SQL inline, PL/pgSQL procedural logic fit.",
      "Narrow truthful volatility correct planner/index.",
      "Specific exception stable code no swallowing.",
      "DEFINER limited owner pinned narrow interface.",
      "Batch procedures commit, repository migration tests.",
    ],
    glossary: [
      {
        term: "Volatility",
        definition: {
          ar: "تقلب ثبات نتيجة دالة.",
          en: "Function result stability.",
        },
      },
      {
        term: "SECURITY DEFINER",
        definition: {
          ar: "تنفيذ صلاحيات مالك دالة.",
          en: "Execute function owner rights.",
        },
      },
      {
        term: "SQLSTATE",
        definition: {
          ar: "رمز خطأ مستقر تطبيق.",
          en: "Stable app error code.",
        },
      },
      {
        term: "Procedure",
        definition: {
          ar: "إجراء CALL التزام داخلي.",
          en: "CALL internal commit.",
        },
      },
      {
        term: "Subtransaction",
        definition: {
          ar: "معاملة فرعية كتلة استثناء.",
          en: "Exception block subtransaction.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "-- Sanad Academy — PostgreSQL demo: PL/pgSQL logic\nCREATE OR REPLACE FUNCTION app.discounted_price(price numeric, percent numeric)\nRETURNS numeric LANGUAGE sql IMMUTABLE STRICT AS $$\n  SELECT round(price * (1 - percent / 100), 2) $$;\nSELECT app.discounted_price(100, 15) AS sale_price;",
    quiz: [
      {
        questionAr: "دالة تقرأ جدول أسعار وتعلن IMMUTABLE لفهرس. حكم؟",
        questionEn:
          "Function reads price table declared IMMUTABLE for index. Verdict?",
        optionsAr: [
          "كذب تقلب فساد صامت",
          "صحيح سريع",
          "STABLE فقط دائمًا",
          "VOLATILE فهرس",
        ],
        optionsEn: [
          "Volatility lie silent corruption",
          "Correct fast",
          "STABLE only always",
          "VOLATILE index",
        ],
        answer: 0,
        explanationAr: "نتيجة ليست معاملات فقط فلا ثابتة.",
        explanationEn: "Result not arguments only, not immutable.",
      },
      {
        questionAr: "DEFINER بلا مسار مثبت مالك قوي. خطر؟",
        questionEn: "DEFINER unpinned strong owner. Risk?",
        optionsAr: ["بطء فقط", "خطف كائنات تصعيد صلاحية", "لا خطر", "فهرس"],
        optionsEn: [
          "Slowness only",
          "Object hijack privilege escalation",
          "No risk",
          "Index",
        ],
        answer: 1,
        explanationAr: "مسار حر ومالك قوي واجهة خطرة.",
        explanationEn: "Free path strong owner dangerous interface.",
      },
      {
        questionAr: "استثناء عام يبتلع كل أخطاء دالة. مشكلة؟",
        questionEn: "Broad exception swallows all function errors. Problem?",
        optionsAr: [
          "رمز مستقر",
          "أسرع دائمًا",
          "يخفي فسادًا نصف عمل",
          "اختبار أسهل",
        ],
        optionsEn: [
          "Stable code",
          "Always faster",
          "Hides corruption half work",
          "Easier test",
        ],
        answer: 2,
        explanationAr: "محدد رمز وإعادة رفع غير متوقع.",
        explanationEn: "Specific code, re-raise unexpected.",
      },
      {
        questionAr: "أرشفة ملايين دفعات التزام تقدم. أداة؟",
        questionEn: "Archive millions batch commit progress. Tool?",
        optionsAr: [
          "دالة IMMUTABLE",
          "بحث نصي",
          "قفل جدول",
          "إجراء CALL دفعات",
        ],
        optionsEn: [
          "IMMUTABLE function",
          "Full-text",
          "Table lock",
          "CALL batch procedure",
        ],
        answer: 3,
        explanationAr: "إجراء يلتزم داخليًا كل دفعة.",
        explanationEn: "Procedure commits internally each batch.",
      },
    ],
  },
  {
    slug: "triggers-audit-notify",
    titleAr:
      "المشغلات (Triggers) والتدقيق (Audit) والإشعارات (LISTEN/NOTIFY): آثار جانبية مضبوطة داخل المعاملة",
    titleEn:
      "Triggers, audit, and LISTEN/NOTIFY: controlled side effects inside the transaction",
    summaryAr:
      "مشغلات قبل وبعد وصف وبيان، سجل تدقيق تغييرات لا يُزوّر تطبيقًا، وقيود مشغلة، وLISTEN/NOTIFY أحداث معاملات. آثار مضبوطة بلا منطق خفي متسلسل يصعب تتبعه.",
    summaryEn:
      "Before/after row/statement triggers, application-proof change audit log, constraint triggers, and transactional LISTEN/NOTIFY events. Controlled side effects without hard-to-trace cascading hidden logic.",
    duration: "60 دقيقة",
    source: "https://www.postgresql.org/docs/current/triggers.html",
    prerequisitesAr: ["PL/pgSQL ودوال ومعاملات.", "قيود وDDL وأدوار تمهيدًا."],
    prerequisitesEn: [
      "PL/pgSQL, functions, transactions.",
      "Constraints, DDL, roles introduction.",
    ],
    objectivesAr: [
      "مشغل قبل وبعد صف وبيان اختيار.",
      "تدقيق OLD وNEW ومستخدم ووقت معاملة.",
      "مشغل قيد مؤجل قاعدة شاملة.",
      "LISTEN/NOTIFY حمولة وحدود تسليم.",
      "تجنب تسلسل مشغلات خفي وأداء صفوف.",
    ],
    objectivesEn: [
      "Before/after row/statement trigger choice.",
      "Audit OLD/NEW, user, transaction time.",
      "Deferred constraint trigger global rule.",
      "LISTEN/NOTIFY payload and delivery limits.",
      "Avoid hidden trigger cascades and row performance traps.",
    ],
    explanationAr: [
      "مشغل قبل صف يعدل NEW أو يرفض قبل كتابة، وبعد صف يسجل أثرًا بعد نجاح صف، وبيان مرة لكل بيان مهما صفوف. اختيار توقيت ومستوى يقرر صحة وكلفة؛ مشغل صف على ملايين تحديثات ضريبة كل صف.",
      "تدقيق جدول تغييرات بمشغل بعد إدخال وتعديل وحذف يلتقط OLD وNEW JSONB ومستخدم جلسة ووقتًا، داخل معاملة نفسها فيلتزم أو يتراجع معًا. صلاحيات تمنع تطبيقًا تعديل سجل، وسياسة احتفاظ وأرشفة حجم.",
      "قيد مشغل مؤجل يفحص قاعدة شاملة نهاية معاملة كتوازن قيود محاسبية مجموع مدين دائن، حيث CHECK صف لا يكفي. تعقيد وكلفة؛ قيد عادي وفريد وإقصاء أولًا إن كفى.",
      "NOTIFY قناة وحمولة قصيرة يسلّم عند التزام معاملة لمستمعين متصلين، مناسب إبطال ذاكرة وتنبيه عامل لا طابور مهام دائم: غير متصل يفقد، وحمولة محدودة، ولا تأكيد معالجة. مهام دائمة جدول طابور درس قفل.",
    ],
    explanationEn: [
      "Before-row trigger modifies NEW or rejects before write; after-row records effect after row success; statement once per statement regardless rows. Timing/level decides correctness/cost; row trigger on million updates is per-row tax.",
      "Audit changes table via after insert/update/delete trigger captures OLD/NEW JSONB, session user, time, inside same transaction committing/rolling back together. Permissions prevent app modifying log; retention/archive policy for volume.",
      "Deferred constraint trigger checks global rule at transaction end like accounting debit/credit balance, where row CHECK insufficient. Complexity/cost; ordinary/unique/exclusion constraint first if enough.",
      "NOTIFY channel/short payload delivers on transaction commit to connected listeners, fitting cache invalidation/worker wakeup not durable job queue: disconnected miss, payload limited, no processing ack. Durable jobs are queue table from locking lesson.",
    ],
    sections: [
      {
        title: {
          ar: "updated_at وتدقيق تغييرات",
          en: "updated_at and change audit",
        },
        paragraphs: {
          ar: [
            "قبل تعديل يضبط updated_at الآن مهما نسي تطبيق. بعد تغييرات منتجات يسجل قديمًا وجديدًا JSONB ومستخدمًا ووقتًا بمعاملة نفسها.",
            "تدقيق كل أعمدة حساسة قد يسجل أسرارًا؛ اختر جداول وحقولًا واقنع قيمًا حساسة واحتفاظًا قانونيًا.",
          ],
          en: [
            "Before update sets updated_at now however app forgets. After product changes logs old/new JSONB, user, time same transaction.",
            "Auditing all sensitive columns may log secrets; choose tables/fields, mask sensitive values, legal retention.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "CREATE TABLE IF NOT EXISTS app.audit_log (\n  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,\n  table_name text NOT NULL, action text NOT NULL,\n  old_row jsonb, new_row jsonb,\n  changed_by text NOT NULL DEFAULT current_user,\n  changed_at timestamptz NOT NULL DEFAULT now()\n);\nCREATE OR REPLACE FUNCTION app.audit_products() RETURNS trigger\nLANGUAGE plpgsql AS $$\nBEGIN\n  INSERT INTO app.audit_log (table_name, action, old_row, new_row)\n  VALUES ('products', TG_OP,\n          CASE WHEN TG_OP IN ('UPDATE','DELETE') THEN to_jsonb(OLD) END,\n          CASE WHEN TG_OP IN ('INSERT','UPDATE') THEN to_jsonb(NEW) END);\n  RETURN COALESCE(NEW, OLD);\nEND $$;\nCREATE TRIGGER products_audit AFTER INSERT OR UPDATE OR DELETE\nON app.products FOR EACH ROW EXECUTE FUNCTION app.audit_products();",
          explanation: {
            ar: "تدقيق صف قديم جديد معاملة نفسها.",
            en: "Row audit old/new same transaction.",
          },
          expectedOutput: "CREATE TRIGGER",
        },
        table: {
          title: {
            ar: "قرار: مشغل أم قيد أم تطبيق؟",
            en: "Decision: trigger, constraint, or app?",
          },
          headers: {
            ar: ["الحاجة", "الآلية", "لماذا"],
            en: ["Need", "Mechanism", "Why"],
          },
          rows: [
            {
              cellsAr: ["updated_at دائمًا", "قبل صف مشغل", "لا نسيان تطبيق"],
              cellsEn: [
                "updated_at always",
                "Before-row trigger",
                "No app forgetting",
              ],
            },
            {
              cellsAr: ["فرادة وتداخل وفحص صف", "قيد عادي", "أبسط وأقوى مخطط"],
              cellsEn: [
                "Unique/overlap/row check",
                "Ordinary constraint",
                "Simpler stronger planner",
              ],
            },
            {
              cellsAr: [
                "تدقيق كل تغيير",
                "بعد صف مشغل",
                "معاملة نفسها قديم جديد",
              ],
              cellsEn: [
                "Audit every change",
                "After-row trigger",
                "Same tx old/new",
              ],
            },
            {
              cellsAr: ["توازن نهاية معاملة", "قيد مؤجل مشغل", "شامل بعد أسطر"],
              cellsEn: [
                "End-transaction balance",
                "Deferred constraint trigger",
                "Global after lines",
              ],
            },
            {
              cellsAr: [
                "مهمة دائمة مضمونة",
                "جدول طابور لا NOTIFY",
                "استرداد وتأكيد إنجاز",
              ],
              cellsEn: [
                "Guaranteed durable job",
                "Queue table not NOTIFY",
                "Recovery/completion ack",
              ],
            },
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: سجل لا يعدله تطبيق",
            en: "Security: app cannot modify log",
          },
          body: {
            ar: "دور تطبيق إدخال مشغل فقط لا تحديث أو حذف تدقيق؛ قراءة دور مدقق منفصل.",
            en: "App role trigger insert only, no audit update/delete; separate auditor read role.",
          },
        },
      },
      {
        title: {
          ar: "قيد مؤجل توازن محاسبي",
          en: "Deferred accounting balance constraint",
        },
        paragraphs: {
          ar: [
            "قيود يومية مجموع مدين يساوي دائنًا نهاية معاملة بعد إدخال أسطر عدة؛ مشغل قيد مؤجل يفحص مجموعًا ويرفض التزامًا مختلًا.",
            "فحص كل صف مكلف وسباقات تحتاج قفل قيد أو تسلسليًا بحسب قاعدة؛ صمم تزامنًا لا مشغلًا وحده.",
          ],
          en: [
            "Journal lines debit equals credit at transaction end after several inserts; deferred constraint trigger checks sum rejecting unbalanced commit.",
            "Per-row check costly and races need constraint locking or serializable by rule; design concurrency, not trigger alone.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "CREATE OR REPLACE FUNCTION app.check_journal_balanced() RETURNS trigger\nLANGUAGE plpgsql AS $$\nDECLARE v_diff numeric;\nBEGIN\n  SELECT COALESCE(SUM(debit - credit), 0) INTO v_diff\n  FROM app.journal_lines WHERE journal_id = COALESCE(NEW.journal_id, OLD.journal_id);\n  IF v_diff <> 0 THEN RAISE EXCEPTION 'journal not balanced: %', v_diff; END IF;\n  RETURN NULL;\nEND $$;\nCREATE CONSTRAINT TRIGGER journal_balanced\nAFTER INSERT OR UPDATE OR DELETE ON app.journal_lines\nDEFERRABLE INITIALLY DEFERRED\nFOR EACH ROW EXECUTE FUNCTION app.check_journal_balanced();",
          explanation: {
            ar: "توازن شامل نهاية معاملة مؤجلًا.",
            en: "Global balance deferred transaction end.",
          },
          expectedOutput: "CREATE TRIGGER",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: كلفة فحص شامل",
            en: "Warning: global check cost",
          },
          body: {
            ar: "مجموع كل صف بلا فهرس journal_id بطيء؛ فهرس وتصميم تجميع أو قفل.",
            en: "Sum per row without journal_id index slow; index and aggregation/locking design.",
          },
        },
      },
      {
        title: {
          ar: "NOTIFY إبطال ذاكرة لا طابور",
          en: "NOTIFY cache invalidation, not queue",
        },
        paragraphs: {
          ar: [
            "تغير منتج يرسل معرفه قناة عند التزام، خدمة تستمع تبطل ذاكرة وتعيد قراءة قاعدة مصدر حقيقة. حمولة معرف فقط لا بيانات كاملة.",
            "عامل غير متصل يفقد إشعارًا فلا مهمة دائمة؛ جدول مهام وSKIP LOCKED إنجاز مضمون واسترداد.",
          ],
          en: [
            "Product change sends id channel on commit; listening service invalidates cache and rereads database source of truth. Payload id only, not full data.",
            "Disconnected worker misses notification, so no durable job; jobs table SKIP LOCKED guaranteed completion/recovery.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "CREATE OR REPLACE FUNCTION app.notify_product_change() RETURNS trigger\nLANGUAGE plpgsql AS $$\nBEGIN\n  PERFORM pg_notify('product_changed', COALESCE(NEW.id, OLD.id)::text);\n  RETURN COALESCE(NEW, OLD);\nEND $$;\nCREATE TRIGGER products_notify AFTER INSERT OR UPDATE OR DELETE\nON app.products FOR EACH ROW EXECUTE FUNCTION app.notify_product_change();\nLISTEN product_changed;",
          explanation: {
            ar: "إشعار معرف عند التزام لمستمع متصل.",
            en: "Id notification on commit to connected listener.",
          },
          expectedOutput: "LISTEN",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: تسليم عند التزام",
            en: "Note: delivery on commit",
          },
          body: {
            ar: "تراجع معاملة لا يرسل إشعارًا؛ حدث يعكس حقيقة ملتزمة فقط.",
            en: "Rolled-back transaction sends no notification; event reflects committed truth only.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: تسلسل مشغلات خفي",
          en: "Mistake: hidden trigger cascade",
        },
        body: {
          ar: "مشغل يعدل جدولًا بمشغل آخر تتبع مستحيل وأداء غامض؛ وثّق وقلل واختبر.",
          en: "Trigger updates table with another trigger, impossible tracing/opaque performance; document, minimize, test.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: NOTIFY طابور دائم",
          en: "Mistake: NOTIFY durable queue",
        },
        body: {
          ar: "غير متصل يفقد ولا تأكيد؛ جدول مهام استرداد.",
          en: "Disconnected misses, no ack; jobs table recovery.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تدقيق أسرار بلا قناع",
          en: "Mistake: auditing secrets unmasked",
        },
        body: {
          ar: "سجل يصبح نسخة حساسة ثانية؛ حقول مختارة وقناع واحتفاظ.",
          en: "Log becomes second sensitive copy; selected fields, mask, retention.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: تدقيق منتجات آمن",
          en: "Exercise: safe product audit",
        },
        prompt: {
          ar: "مشغل تدقيق إدخال وتعديل وحذف قديم جديد وصلاحيات تطبيق لا تعدل سجلًا.",
          en: "Audit trigger insert/update/delete old/new, app permissions cannot modify log.",
        },
        requirements: {
          ar: ["معاملة نفسها.", "قناع حقل حساس إن وجد."],
          en: ["Same transaction.", "Mask sensitive field if any."],
        },
        hint: {
          ar: "to_jsonb OLD وNEW وTG_OP.",
          en: "to_jsonb OLD/NEW and TG_OP.",
        },
        solution: {
          language: "sql",
          code: "CREATE TRIGGER products_audit AFTER INSERT OR UPDATE OR DELETE\nON app.products FOR EACH ROW EXECUTE FUNCTION app.audit_products();\nREVOKE UPDATE, DELETE ON app.audit_log FROM app_role;",
          explanation: {
            ar: "تدقيق ذري وسجل محمي تعديل تطبيق.",
            en: "Atomic audit, log protected from app modification.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: إشعار وإبطال",
          en: "Exercise: notify and invalidate",
        },
        prompt: {
          ar: "إشعار معرف منتج تغير عند التزام ومستمع يبطل ذاكرة ويعيد قراءة، وبديل دائم مهام.",
          en: "Notify changed product id on commit, listener invalidates/rereads, durable job alternative.",
        },
        requirements: {
          ar: ["حمولة معرف فقط.", "لا اعتماد إنجاز على إشعار."],
          en: ["Id-only payload.", "No completion reliance on notification."],
        },
        hint: { ar: "pg_notify قناة معرف.", en: "pg_notify channel id." },
        solution: {
          language: "sql",
          code: "SELECT pg_notify('product_changed', '42');\n-- listener: invalidate cache key product:42, then SELECT from app.products",
          explanation: {
            ar: "إشعار تنبيه وقاعدة مصدر حقيقة.",
            en: "Notification wakeup, database source truth.",
          },
        },
      },
    ],
    takeawaysAr: [
      "قبل تعديل وبعد أثر وبيان مرة اختيار توقيت.",
      "تدقيق قديم جديد معاملة وصلاحيات واحتفاظ.",
      "قيد مؤجل شامل نهاية معاملة بكلفة وتصميم تزامن.",
      "NOTIFY تنبيه التزام لا طابور دائم.",
      "تسلسل خفي يوثق ويقلل ويختبر أداء.",
    ],
    takeawaysEn: [
      "Before modify, after effect, statement once timing choice.",
      "Audit old/new transaction, permissions, retention.",
      "Deferred global end-transaction cost/concurrency design.",
      "NOTIFY commit wakeup, not durable queue.",
      "Hidden cascades documented, minimized, performance tested.",
    ],
    glossary: [
      {
        term: "Trigger",
        definition: { ar: "مشغل حدث جدول دالة.", en: "Table event function." },
      },
      {
        term: "OLD / NEW",
        definition: {
          ar: "صف قبل وبعد تغيير.",
          en: "Row before/after change.",
        },
      },
      {
        term: "Constraint trigger",
        definition: {
          ar: "مشغل قيد مؤجل نهاية معاملة.",
          en: "Deferred end-transaction constraint.",
        },
      },
      {
        term: "LISTEN/NOTIFY",
        definition: {
          ar: "إشعار قناة عند التزام.",
          en: "Channel notification on commit.",
        },
      },
      {
        term: "Audit log",
        definition: { ar: "سجل تدقيق تغييرات.", en: "Change audit log." },
      },
    ],
    playgroundMode: "readonly",
    code: "-- Sanad Academy — PostgreSQL demo: audit trigger and notify\nCREATE TRIGGER products_audit AFTER INSERT OR UPDATE OR DELETE\nON app.products FOR EACH ROW EXECUTE FUNCTION app.audit_products();\nLISTEN product_changed;\nUPDATE app.products SET price = price + 1 WHERE id = 1;",
    quiz: [
      {
        questionAr: "updated_at لا ينساه أي تطبيق. آلية؟",
        questionEn: "updated_at never forgotten by any app. Mechanism?",
        optionsAr: ["قبل تعديل مشغل صف", "NOTIFY", "قيد فريد", "ذاكرة تطبيق"],
        optionsEn: [
          "Before-update row trigger",
          "NOTIFY",
          "Unique constraint",
          "App cache",
        ],
        answer: 0,
        explanationAr: "قبل صف يضبط NEW قبل كتابة.",
        explanationEn: "Before-row sets NEW before write.",
      },
      {
        questionAr: "عامل مهمة غير متصل وNOTIFY وحده. خطر؟",
        questionEn: "Job worker disconnected, NOTIFY alone. Risk?",
        optionsAr: [
          "بطء فقط",
          "يفقد إشعارًا لا إنجاز مضمون",
          "تكرار دائمًا",
          "قفل",
        ],
        optionsEn: [
          "Slowness only",
          "Misses notification, no guaranteed completion",
          "Always duplicate",
          "Lock",
        ],
        answer: 1,
        explanationAr: "طابور جدول دائم استرداد وتأكيد.",
        explanationEn: "Durable queue table recovery/ack.",
      },
      {
        questionAr: "توازن أسطر نهاية معاملة لا صف. آلية؟",
        questionEn: "Lines balance end transaction not row. Mechanism?",
        optionsAr: ["CHECK صف", "فهرس", "قيد مشغل مؤجل", "ILIKE"],
        optionsEn: [
          "Row CHECK",
          "Index",
          "Deferred constraint trigger",
          "ILIKE",
        ],
        answer: 2,
        explanationAr: "شامل بعد إدخال أسطر كلها.",
        explanationEn: "Global after all lines inserted.",
      },
      {
        questionAr: "تدقيق يسجل كلمات مرور نصًا. إصلاح؟",
        questionEn: "Audit logs passwords plain. Fix?",
        optionsAr: [
          "احتفاظ أطول",
          "قراءة عامة",
          "نسخ أكثر",
          "حقول مختارة قناع صلاحيات احتفاظ",
        ],
        optionsEn: [
          "Longer retention",
          "Public read",
          "More copies",
          "Selected fields mask permissions retention",
        ],
        answer: 3,
        explanationAr: "سجل لا يصبح نسخة حساسة ثانية.",
        explanationEn: "Log must not become second sensitive copy.",
      },
    ],
  },
];
