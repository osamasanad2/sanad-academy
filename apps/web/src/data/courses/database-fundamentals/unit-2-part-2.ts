import type { CourseLesson } from "@/data/course-types";

export const databaseUnit2Part2Lessons: CourseLesson[] = [
  {
    slug: "concurrency-locking-mvcc-isolation",
    titleAr:
      "التحكم بالتزامن (Concurrency Control): أقفال (Locking) وجمود (Deadlock) ومستويات عزل (Isolation Levels) وMVCC",
    titleEn:
      "Concurrency control: locking, deadlock, isolation levels, and MVCC",
    summaryAr:
      "كيف تتعايش معاملات متزامنة بلا فساد: أقفال مشتركة وحصرية وقفل مرحلتين، جمود وكشفه، ظواهر القراءة القذرة وغير القابلة للتكرار والوهمية، مستويات عزل قياسية، ونسخ متعددة MVCC تقرأ لقطات دون حجب كتابة.",
    summaryEn:
      "How concurrent transactions coexist without corruption: shared and exclusive locks, two-phase locking, deadlock detection, dirty reads, non-repeatable reads, phantoms, standard isolation levels, and MVCC snapshots reading without blocking writes.",
    duration: "70 دقيقة",
    source: "https://www.postgresql.org/docs/current/transaction-iso.html",
    prerequisitesAr: ["المعاملات وACID وقابلية التسلسل."],
    prerequisitesEn: ["Transactions, ACID, serializability."],
    objectivesAr: [
      "تمييز القفل المشترك والحصرية وتوافقهما.",
      "شرح قفل المرحلتين وعلاقته بقابلية التسلسل.",
      "تشخيص جمود وترتيب وصول يمنعه.",
      "مطابقة ظواهر قراءة مع مستويات عزل تمنعها.",
      "شرح MVCC ولقطة قراءة وكلفة النسخ القديمة.",
    ],
    objectivesEn: [
      "Distinguish shared and exclusive locks and compatibility.",
      "Explain two-phase locking and serializability.",
      "Diagnose deadlock and access ordering preventing it.",
      "Match read phenomena to isolation levels preventing them.",
      "Explain MVCC, read snapshots, and old-version cost.",
    ],
    explanationAr: [
      "الأقفال (Locks): قراءة بقفل مشترك (Shared) يسمح بقراء آخرين، وكتابة بقفل حصري (Exclusive) يمنع الكل. قفل المرحلتين (Two-Phase Locking) اكتساب أقفال ثم تحريرها دون اكتساب بعد تحرير، ويضمن قابلية تسلسل لكنه قد يحجب ويجمّد.",
      "الجمود (Deadlock) دائرة انتظار: معاملة تمسك موعدًا وتنتظر فاتورة، وأخرى عكسها. يكشفه النظام فيقتل ضحية تتراجع وتعيد المحاولة. الوقاية ترتيب وصول ثابت للموارد في كل الشيفرة ومعاملات قصيرة.",
      "ظواهر العزل الضعيف: قراءة قذرة (Dirty Read) لبيانات غير ملتزمة قد تتراجع، وقراءة غير قابلة للتكرار (Non-Repeatable) تتغير بين قراءتين، ووهمية (Phantom) صفوف جديدة تظهر في إعادة استعلام مدى. مستويات قياسية: قراءة ملتزمة، قراءة قابلة للتكرار، تسلسلي كامل، بكلفة تزامن متصاعدة.",
      "النسخ المتعددة MVCC تحتفظ بنسخ صفوف مؤرخة بالمعاملات، فتقرأ كل معاملة لقطة (Snapshot) متسقة دون حجب كتّاب، والكتّاب لا يحجبون القراء. الثمن نسخ قديمة تنظفها صيانة، وتعارض كتابة-كتابة يُحسم بانتظار أو تراجع تسلسلي.",
    ],
    explanationEn: [
      "Locks: reading takes a shared lock allowing other readers; writing takes an exclusive lock excluding all. Two-phase locking acquires locks then releases them with no acquisition after release, guaranteeing serializability but potentially blocking and deadlocking.",
      "Deadlock is a wait cycle: one transaction holds an appointment awaiting an invoice, another the reverse. The system detects it and kills a victim that rolls back and retries. Prevention is consistent resource access order across all code and short transactions.",
      "Weak-isolation phenomena: dirty read of uncommitted data that may roll back; non-repeatable read changing between two reads; phantom new rows appearing in a repeated range query. Standard levels: read committed, repeatable read, full serializable, at rising concurrency cost.",
      "MVCC keeps transaction-versioned row copies, so each transaction reads a consistent snapshot without blocking writers, and writers do not block readers. The price is old versions cleaned by maintenance, and write-write conflicts resolved by waiting or serialization rollback.",
    ],
    sections: [
      {
        title: {
          ar: "أقفال وجمود في عيادة",
          en: "Locks and deadlock in the clinic",
        },
        paragraphs: {
          ar: [
            "تعديلا موعد وفاتورة بترتيب معكوس يصنعان جمودًا كلاسيكيًا. ترتيب ثابت: موعد ثم فاتورة دائمًا في كل مسار شيفرة يكسر الدائرة قبل ولادتها.",
            "ضحية الجمود تتراجع برسالة واضحة؛ تطبيق يعيد المحاولة بتراجع زمني عشوائي قصير ينجح عادة فورًا لأن المنافس التزم وانصرف.",
          ],
          en: [
            "Editing appointment and invoice in reverse orders creates classic deadlock. Fixed order—appointment then invoice always in every code path—breaks the cycle before birth.",
            "The deadlock victim rolls back with a clear error; an app retrying after short random backoff usually succeeds immediately as the rival committed and left.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "-- Consistent lock order in every code path:\nBEGIN;\nSELECT * FROM appointments WHERE id = 502 FOR UPDATE;\nSELECT * FROM invoices WHERE appointment_id = 502 FOR UPDATE;\n-- ... update both ...\nCOMMIT;",
          explanation: {
            ar: "قفل صفوف بترتيب ثابت يمنع دوائر الانتظار.",
            en: "Row locks in fixed order prevent wait cycles.",
          },
          expectedOutput: "Same order everywhere: no deadlock cycle.",
        },
        table: {
          title: {
            ar: "قرار: مستوى عزل لأي سيناريو؟",
            en: "Decision: isolation level for which scenario?",
          },
          headers: {
            ar: ["السيناريو", "المستوى", "يمنع"],
            en: ["Scenario", "Level", "Prevents"],
          },
          rows: [
            {
              cellsAr: ["عمليات يومية عامة", "قراءة ملتزمة", "قراءة قذرة"],
              cellsEn: [
                "General daily operations",
                "Read committed",
                "Dirty reads",
              ],
            },
            {
              cellsAr: [
                "تقرير متسق متعدد الاستعلامات",
                "قابلة للتكرار / لقطة",
                "تغير بين القراءات",
              ],
              cellsEn: [
                "Consistent multi-query report",
                "Repeatable read / snapshot",
                "Change between reads",
              ],
            },
            {
              cellsAr: [
                "قاعدة مالية صارمة متداخلة",
                "تسلسلي",
                "وهميات وشذوذ كتابة",
              ],
              cellsEn: [
                "Strict interleaved financial rule",
                "Serializable",
                "Phantoms and write skew",
              ],
            },
            {
              cellsAr: [
                "حجز وقت طبيب",
                "قيد فريد + ملتزمة",
                "حجز مزدوج بنيويًا",
              ],
              cellsEn: [
                "Doctor slot booking",
                "Unique constraint + committed",
                "Double booking structurally",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: أقصر معاملة وأثبت ترتيب",
            en: "Tip: shortest transaction, most fixed order",
          },
          body: {
            ar: "أغلب مشكلات التزامن تذوب بمعاملات قصيرة وترتيب موارد ثابت وقيود بنيوية.",
            en: "Most concurrency problems melt with short transactions, fixed resource order, and structural constraints.",
          },
        },
      },
      {
        title: {
          ar: "مستويات عزل بلا وهم",
          en: "Isolation levels without illusion",
        },
        paragraphs: {
          ar: [
            "قراءة ملتزمة ترى كل استعلام أحدث ملتزم، فيتغير مجموع تقرير بين استعلاميه. قابلة للتكرار تثبت لقطة المعاملة كلها. تسلسلي يضمن مكافئًا متسلسلًا وقد يراجع معاملات متعارضة فتتطلب إعادة محاولة مبرمجة.",
            "اختر أضعف مستوى يحفظ قاعدة عملك، ووثق لماذا؛ تسلسلي لكل شيء كلفة تراجعات وإعادة، وضعيف لكل شيء فساد صامت.",
          ],
          en: [
            "Read committed sees newest committed per statement, so a report total can change between its queries. Repeatable read fixes the whole transaction snapshot. Serializable guarantees a serial equivalent and may abort conflicting transactions requiring programmed retry.",
            "Choose the weakest level preserving your business rule and document why; serializable for everything costs aborts and retries, weak for everything is silent corruption.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "BEGIN ISOLATION LEVEL REPEATABLE READ;\nSELECT COUNT(*) FROM appointments WHERE status='confirmed';\nSELECT SUM(amount) FROM invoice_lines;\nCOMMIT;  -- both reads see one consistent snapshot",
          explanation: {
            ar: "لقطة واحدة لتقرير متسق متعدد الاستعلامات.",
            en: "One snapshot for a consistent multi-query report.",
          },
          expectedOutput: "Report numbers agree with each other.",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: شذوذ كتابة في لقطات",
            en: "Warning: write skew under snapshots",
          },
          body: {
            ar: "طبيبان مناوبان كلاهما يرى الآخر متاحًا فينسحبان معًا تحت لقطة؛ تسلسلي أو قيد يحسم قاعدة «واحد على الأقل».",
            en: "Two on-call doctors each see the other available and both withdraw under snapshot; serializable or a constraint decides the 'at least one' rule.",
          },
        },
      },
      {
        title: {
          ar: "MVCC: قراء لا يحجبون كتّابًا",
          en: "MVCC: readers do not block writers",
        },
        paragraphs: {
          ar: [
            "كل تحديث يصنع نسخة صف جديدة ويترك القديمة لقراء بدأوا قبلها، فتقرأ تقارير طويلة لقطة ثابتة بينما الحجوزات تتابع. نسخ ميتة تتراكم حتى تنظيف VACUUM، ومعاملة قراءة طويلة تمنع تنظيف ما تحتاجه لقطتها.",
            "انتفاخ نسخ قديمة وجه آخر لثمن MVCC؛ مراقبة أطول معاملة وصحة التنظيف جزء تشغيل أساسي لا رفاهية.",
          ],
          en: [
            "Each update creates a new row version leaving the old for readers who started earlier, so long reports read a fixed snapshot while bookings continue. Dead versions accumulate until VACUUM cleanup, and a long read transaction prevents cleaning what its snapshot needs.",
            "Old-version bloat is MVCC's other price face; monitoring longest transaction and cleanup health is core operations, not luxury.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Row versions: v1 (committed, seen by old snapshot) -> v2 (newest committed)\nReader snapshot at T sees v1; new bookings write v3 freely.\nVACUUM removes v1 only when no snapshot can still need it.",
          explanation: {
            ar: "نسخ مؤرخة تخدم لقطات متزامنة مختلفة.",
            en: "Versioned rows serve different concurrent snapshots.",
          },
          expectedOutput: "Readers and writers coexist.",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: لا قفل قراءة في MVCC غالبًا",
            en: "Note: usually no read locks in MVCC",
          },
          body: {
            ar: "SELECT عادي لا يحجب كاتبًا؛ FOR UPDATE قفل صريح حين تريد حجز صف لتعديل لاحق.",
            en: "Plain SELECT does not block writers; FOR UPDATE is explicit locking when reserving a row for later update.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: ترتيب قفل مختلف في مسارين",
          en: "Mistake: different lock order in two paths",
        },
        body: {
          ar: "مسار يقفل موعدًا ثم فاتورة وآخر عكسهما جمود ينتظر الذروة؛ وحّد الترتيب عالميًا.",
          en: "One path locks appointment then invoice, another reverse: deadlock awaiting peak; unify order globally.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تقرير متعدد الاستعلامات بقراءة ملتزمة",
          en: "Mistake: multi-query report under read committed",
        },
        body: {
          ar: "أرقام لا تتفق لأن كل استعلام رأى زمنًا مختلفًا؛ لقطة قابلة للتكرار توحدها.",
          en: "Numbers disagree because each query saw a different time; repeatable-read snapshot unifies them.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: معاملة قراءة طويلة منسية",
          en: "Mistake: forgotten long read transaction",
        },
        body: {
          ar: "لقطة قديمة تمنع تنظيف نسخ ميتة فينتفخ الجدول؛ مهلات ومراقبة أطول معاملة.",
          en: "An old snapshot blocks dead-version cleanup bloating the table; timeouts and longest-transaction monitoring.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: شخّص جمودًا وامنعه",
          en: "Exercise: diagnose and prevent deadlock",
        },
        prompt: {
          ar: "مساران: الأول يعدل موعدًا ثم فاتورته، الثاني فاتورة ثم موعدها. اشرح الدائرة واقترح ترتيبًا موحدًا وإعادة محاولة.",
          en: "Two paths: first updates appointment then invoice, second invoice then appointment. Explain the cycle and propose unified order and retry.",
        },
        requirements: {
          ar: ["ذكر ضحية وتراجع وإعادة."],
          en: ["Mention victim, rollback, retry."],
        },
        hint: {
          ar: "كلٌّ يمسك ما ينتظره الآخر.",
          en: "Each holds what the other waits for.",
        },
        solution: {
          language: "text",
          code: "T1 holds appointment waits invoice; T2 holds invoice waits appointment: cycle.\nFix: both lock appointment then invoice; on deadlock error,\nretry whole transaction after short random backoff (idempotent request).",
          explanation: {
            ar: "ترتيب موحد يكسر الدائرة وإعادة آمنة تعالج الباقي.",
            en: "Unified order breaks cycle; safe retry handles the rest.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: اختر مستوى عزل مناوبة",
          en: "Exercise: choose on-call isolation",
        },
        prompt: {
          ar: "قاعدة: طبيب مناوب واحد على الأقل دائمًا، وطبيبان ينسحبان متزامنين. أي مستوى أو قيد يحفظ القاعدة ولماذا لا تكفي لقطة؟",
          en: "Rule: at least one on-call doctor always; two withdraw concurrently. Which level or constraint preserves it and why is snapshot insufficient?",
        },
        requirements: {
          ar: ["تسمية شذوذ الكتابة صراحة."],
          en: ["Name write skew explicitly."],
        },
        hint: {
          ar: "كلاهما رأى الآخر متاحًا في لقطته.",
          en: "Each saw the other available in its snapshot.",
        },
        solution: {
          language: "text",
          code: "Write skew: both snapshots show 2 on-call, both withdraw -> 0.\nUse SERIALIZABLE (one aborts, retries, sees 1 left and stops)\nor a structural constraint/guard row locked before withdrawal.",
          explanation: {
            ar: "تسلسلي أو حارس بنيوي يحفظ حدًا أدنى.",
            en: "Serializable or structural guard preserves the minimum.",
          },
        },
      },
    ],
    takeawaysAr: [
      "مشترك للقراءة وحصري للكتابة وقفل مرحلتين يضمن تسلسلًا.",
      "الجمود دائرة انتظار يكسرها ترتيب ثابت ومعاملات قصيرة.",
      "مستويات العزل مقايضة ظواهر ممنوعة مقابل تزامن وتراجعات.",
      "MVCC لقطات قراءة بلا حجب كتابة بثمن نسخ قديمة.",
      "أضعف مستوى يحفظ قاعدة العمل هو الاختيار الصحيح.",
    ],
    takeawaysEn: [
      "Shared for read, exclusive for write; two-phase locking ensures serializability.",
      "Deadlock is a wait cycle broken by fixed order and short transactions.",
      "Isolation levels trade prevented phenomena against concurrency and aborts.",
      "MVCC gives read snapshots without blocking writes at old-version cost.",
      "The weakest level preserving the business rule is the right choice.",
    ],
    glossary: [
      {
        term: "Deadlock",
        definition: {
          ar: "جمود: دائرة انتظار معاملات متبادلة.",
          en: "Circular waiting among transactions.",
        },
      },
      {
        term: "Isolation level",
        definition: {
          ar: "مستوى عزل يحدد ظواهر قراءة ممنوعة.",
          en: "Level defining prevented read phenomena.",
        },
      },
      {
        term: "Phantom",
        definition: {
          ar: "وهمية: صفوف جديدة في إعادة استعلام مدى.",
          en: "New rows in a repeated range query.",
        },
      },
      {
        term: "MVCC",
        definition: {
          ar: "تحكم تزامن بنسخ متعددة ولقطات قراءة.",
          en: "Multi-version concurrency with read snapshots.",
        },
      },
      {
        term: "Write skew",
        definition: {
          ar: "شذوذ كتابة: لقطتان صحيحتان تنتجان حالة فاسدة معًا.",
          en: "Two correct snapshots jointly producing corrupt state.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "-- Sanad Academy — Database Fundamentals demo: locked booking update\nCREATE TABLE appointments (\n  id INTEGER PRIMARY KEY, patient_id INTEGER NOT NULL,\n  doctor_id INTEGER NOT NULL, starts_at TEXT NOT NULL, status TEXT NOT NULL);\nINSERT INTO appointments VALUES (502,1,7,'2027-01-17 09:00','confirmed');\nBEGIN;\nUPDATE appointments SET status='completed' WHERE id=502;\nCOMMIT;\nSELECT status FROM appointments WHERE id=502;",
    quiz: [
      {
        questionAr:
          "معاملتان تمسك كل منهما ما تنتظره الأخرى. الظاهرة والعلاج الوقائي؟",
        questionEn:
          "Each transaction holds what the other waits for. Phenomenon and prevention?",
        optionsAr: [
          "قراءة قذرة؛ فهرس",
          "وهمية؛ ترتيب عرض",
          "انتفاخ؛ ضغط",
          "جمود؛ ترتيب قفل ثابت ومعاملات قصيرة",
        ],
        optionsEn: [
          "Dirty read; index",
          "Phantom; display order",
          "Bloat; compression",
          "Deadlock; fixed lock order and short transactions",
        ],
        answer: 3,
        explanationAr: "دائرة الانتظار جمود يكسره ترتيب موارد موحد.",
        explanationEn:
          "Wait cycle is deadlock broken by unified resource order.",
      },
      {
        questionAr: "تقرير استعلامان أعادا مجموعين لا يتفقان زمنيًا. العلاج؟",
        questionEn:
          "Two-query report returned temporally inconsistent totals. Cure?",
        optionsAr: [
          "لقطة قابلة للتكرار لمعاملة التقرير",
          "فهرس إضافي",
          "قراءة قذرة",
          "حذف قيود",
        ],
        optionsEn: [
          "Repeatable-read snapshot for the report transaction",
          "Extra index",
          "Dirty read",
          "Drop constraints",
        ],
        answer: 0,
        explanationAr: "لقطة واحدة توحد زمن كل استعلامات التقرير.",
        explanationEn: "One snapshot unifies time across report queries.",
      },
      {
        questionAr: "طبيبان مناوبان انسحبا معًا فبقي صفر تحت لقطة. الشذوذ؟",
        questionEn:
          "Two on-call doctors withdrew together leaving zero under snapshot. Anomaly?",
        optionsAr: [
          "قراءة قذرة",
          "شذوذ كتابة يحتاج تسلسليًا أو حارسًا",
          "جمود",
          "انتفاخ",
        ],
        optionsEn: [
          "Dirty read",
          "Write skew needing serializable or a guard",
          "Deadlock",
          "Bloat",
        ],
        answer: 1,
        explanationAr: "لقطتان صحيحتان منفردتين أنتجتا حالة فاسدة معًا.",
        explanationEn:
          "Two individually correct snapshots jointly produced corruption.",
      },
      {
        questionAr: "قراءة طويلة لا تحجب حجوزات جديدة في MVCC لأنها؟",
        questionEn: "Long read does not block new bookings in MVCC because it?",
        optionsAr: [
          "تقفل الجدول كله",
          "تقرأ من نسخة احتياطية",
          "تقرأ نسخ لقطتها القديمة بينما تكتب نسخ جديدة",
          "تتجاهل البيانات",
        ],
        optionsEn: [
          "Locks the whole table",
          "Reads from backup",
          "Reads its old snapshot versions while new versions are written",
          "Ignores data",
        ],
        answer: 2,
        explanationAr: "نسخ مؤرخة تخدم قراء وكتّابًا متزامنين.",
        explanationEn: "Versioned rows serve concurrent readers and writers.",
      },
    ],
  },
  {
    slug: "recovery-wal-checkpoints-backup",
    titleAr:
      "الاسترجاع (Recovery): سجل الكتابة المسبقة (WAL) ونقاط الحفظ (Checkpoints) والنسخ الاحتياطي المجرب",
    titleEn: "Recovery: write-ahead log, checkpoints, and tested backup",
    summaryAr:
      "كيف ينجو الالتزام من انقطاع كهرباء: سجل يكتب قبل البيانات، إعادة تشغيل وتراجع عند الإقلاع، نقاط حفظ تقصر الاسترجاع، ونسخ احتياطي واسترجاع لنقطة زمنية لا قيمة لهما بلا اختبار استعادة دوري.",
    summaryEn:
      "How a commit survives power loss: a log written before data, redo and undo at startup, checkpoints shortening recovery, and backup with point-in-time recovery worthless without periodic restore testing.",
    duration: "65 دقيقة",
    source: "https://www.postgresql.org/docs/current/wal-intro.html",
    prerequisitesAr: ["المعاملات والديمومة والصفحات المتسخة."],
    prerequisitesEn: ["Transactions, durability, and dirty pages."],
    objectivesAr: [
      "شرح مبدأ الكتابة المسبقة في السجل وسبب ترتيبه.",
      "تمييز إعادة التشغيل والتراجع عند استرجاع عطل.",
      "وصف نقطة الحفظ وأثرها في زمن الاسترجاع والكتابة.",
      "تصميم نسخ احتياطي واسترجاع لنقطة زمنية بأهداف واضحة.",
      "اختبار استعادة دوري وتوثيق نتيجته.",
    ],
    objectivesEn: [
      "Explain write-ahead logging and why order matters.",
      "Distinguish redo and undo in crash recovery.",
      "Describe checkpoints and effects on recovery time and write load.",
      "Design backup and point-in-time recovery with clear objectives.",
      "Test restore periodically and document results.",
    ],
    explanationAr: [
      "مبدأ سجل الكتابة المسبقة (Write-Ahead Log — WAL): قبل تعديل صفحة بيانات على القرص، اكتب وصف التعديل في سجل متسلسل وأجبره على القرص عند الالتزام. عند عطل، السجل ذاكرة ما حدث: ما التُزم يعاد، وما لم يلتزم يتراجع.",
      "استرجاع العطل (Crash Recovery) مرحلتان منطقيًا: إعادة تشغيل (Redo) تطبق كل تعديلات السجل لتصل الصفحات لأحدث حالة، ثم تراجع (Undo) يزيل آثار معاملات لم تلتزم. خوارزميات كـARIES تنفذها بكفاءة مع تتبع صفحات متسخة ومعاملات نشطة.",
      "نقطة الحفظ (Checkpoint) تكتب الصفحات المتسخة دوريًا وتسجل موضع سجل آمنًا، فيبدأ الاسترجاع منها لا من بداية التاريخ. نقاط متكررة تقصر الاسترجاع وتزيد كتابة دورية؛ نادرة عكسها. موازنة تشغيلية بأهداف زمن استرجاع معلنة.",
      "النسخ الاحتياطي (Backup) واسترجاع نقطة زمنية (Point-in-Time Recovery) يجمعان نسخة أساس وسجلات مؤرشفة ليعيدا القاعدة للحظة قبل خطأ بشري أو حذف جماعي. هدفا نقطة الاسترجاع وزمنه RPO وRTO يحددان التكرار والكلفة، واستعادة غير مختبرة أمل لا خطة.",
    ],
    explanationEn: [
      "Write-ahead log principle: before modifying a data page on disk, write the change description to a sequential log and force it to disk at commit. At a crash, the log remembers what happened: committed work is redone, uncommitted rolled back.",
      "Crash recovery logically has two phases: redo applies all log changes bringing pages to latest state, then undo removes effects of uncommitted transactions. Algorithms like ARIES implement this efficiently tracking dirty pages and active transactions.",
      "A checkpoint periodically writes dirty pages and records a safe log position, so recovery starts there, not from history's beginning. Frequent checkpoints shorten recovery and increase periodic write load; rare ones reverse. An operational balance with declared recovery-time objectives.",
      "Backup and point-in-time recovery combine a base backup with archived logs to restore the database to a moment before human error or mass deletion. Recovery point and time objectives, RPO and RTO, determine frequency and cost; an untested restore is hope, not a plan.",
    ],
    sections: [
      {
        title: {
          ar: "التزام ينجو من انقطاع كهرباء",
          en: "A commit surviving power loss",
        },
        paragraphs: {
          ar: [
            "حجز التُزم وسجله على القرص وصفحة بياناته ما تزال في الذاكرة حين انقطعت الكهرباء. عند الإقلاع يعيد الاسترجاع تطبيق السجل فيظهر الحجز؛ وعد الديمومة تحقق رغم موت الذاكرة.",
            "معاملة لم تلتزم قبل العطل تتراجع آثارها الجزئية، فلا نصف حجز يلوث الجدول. السجل يميز المصيرين برقم معاملة وحالة التزام.",
          ],
          en: [
            "A booking committed with its log on disk while its data page was still in memory when power died. At startup recovery replays the log and the booking appears; durability promise kept despite memory death.",
            "A transaction uncommitted before the crash has partial effects undone, so no half-booking pollutes the schedule. The log distinguishes fates by transaction ID and commit status.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "1) Append change record to WAL\n2) Force WAL to disk at COMMIT  <- durability point\n3) Data page written later (checkpoint / eviction)\nCrash anytime after 2: redo from WAL restores the booking.",
          explanation: {
            ar: "السجل قبل البيانات والالتزام عند إجبار السجل.",
            en: "Log before data; commit when log is forced.",
          },
          expectedOutput: "Committed booking survives crash.",
        },
        table: {
          title: {
            ar: "قرار: آلية استرجاع لأي خطر؟",
            en: "Decision: recovery mechanism for which danger?",
          },
          headers: {
            ar: ["الخطر", "الآلية", "النتيجة"],
            en: ["Danger", "Mechanism", "Result"],
          },
          rows: [
            {
              cellsAr: [
                "انقطاع كهرباء",
                "سجل WAL واسترجاع عطل",
                "ملتزم يبقى وغير ملتزم يزول",
              ],
              cellsEn: [
                "Power loss",
                "WAL and crash recovery",
                "Committed stays, uncommitted vanishes",
              ],
            },
            {
              cellsAr: [
                "حذف جماعي بشري",
                "نسخة + سجلات لنقطة زمنية",
                "عودة للحظة قبل الحذف",
              ],
              cellsEn: [
                "Human mass deletion",
                "Backup + logs to point in time",
                "Return to moment before deletion",
              ],
            },
            {
              cellsAr: [
                "فساد قرص كامل",
                "نسخة خارج الموقع",
                "بناء على عتاد جديد",
              ],
              cellsEn: [
                "Whole disk corruption",
                "Off-site backup",
                "Rebuild on new hardware",
              ],
            },
            {
              cellsAr: [
                "استرجاع بطيء جدًا",
                "نقاط حفظ أقرب",
                "سجل أقصر يعاد تشغيله",
              ],
              cellsEn: [
                "Recovery too slow",
                "Closer checkpoints",
                "Shorter log to replay",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: نسخ بلا اختبار استعادة",
            en: "Warning: backup without restore testing",
          },
          body: {
            ar: "ملفات نسخ تتراكم ولا أحد يعرف إن كانت تستعاد؛ اختبر دوريًا على بيئة منفصلة ووثق الزمن.",
            en: "Backup files accumulate and nobody knows if they restore; test periodically on a separate environment and document time.",
          },
        },
      },
      {
        title: {
          ar: "نقاط حفظ وموازنة كتابة",
          en: "Checkpoints and write balance",
        },
        paragraphs: {
          ar: [
            "نقطة حفظ تفرغ صفحات متسخة كثيرة دفعة فتسبب ذروة كتابة قد تبطئ الحجوزات لحظيًا؛ أنظمة حديثة توزع الكتابة تدريجيًا لتليين الذروة مع بقاء ضمان الاسترجاع.",
            "حجم سجل بين نقطتين يحدد أسوأ زمن إعادة تشغيل؛ راقبه كهدف تشغيلي لا كرقم فضولي.",
          ],
          en: [
            "A checkpoint flushing many dirty pages at once causes a write spike briefly slowing bookings; modern systems spread writes gradually to smooth the spike while keeping recovery guarantees.",
            "Log volume between checkpoints bounds worst replay time; monitor it as an operational objective, not a curiosity number.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "-- PostgreSQL: request a checkpoint (operations task, measured)\nCHECKPOINT;\nSELECT pg_current_wal_lsn();",
          explanation: {
            ar: "نقطة حفظ صريحة وموضع سجل حالي للمراقبة.",
            en: "Explicit checkpoint and current log position for monitoring.",
          },
          expectedOutput: "Dirty pages flushed; recovery start advanced.",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: عرّف RPO وRTO قبل الأدوات",
            en: "Tip: define RPO and RTO before tools",
          },
          body: {
            ar: "كم بيانات تقبل فقدها وكم زمن توقف تقبل؟ إجابتا العمل تختاران تكرار النسخ وكلفة البنية.",
            en: "How much data loss and downtime are acceptable? Business answers choose backup frequency and infrastructure cost.",
          },
        },
      },
      {
        title: {
          ar: "استرجاع نقطة زمنية قبل خطأ بشري",
          en: "Point-in-time recovery before human error",
        },
        paragraphs: {
          ar: [
            "حذف جماعي خاطئ التُزم فلا ينفع تراجع معاملة. نسخة أساس من الصباح وسجلات مؤرشفة تعيد القاعدة لدقيقة قبل الحذف، ثم تستخرج الصفوف المحذوفة أو تستبدل القاعدة بحسب الخطة.",
            "أرشفة سجلات فاشلة بصمت تكسر سلسلة الاسترجاع؛ راقب نجاح الأرشفة والنسخ كإنذار تشغيلي لا كتقرير يقرأ لاحقًا.",
          ],
          en: [
            "A mistaken mass deletion committed, so transaction rollback cannot help. Morning base backup plus archived logs restore to a minute before deletion, then extract deleted rows or replace the database per plan.",
            "Silently failing log archiving breaks the recovery chain; monitor archive and backup success as an operational alarm, not a report read later.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Base backup 02:00 + archived WAL 02:00..14:32\nAccidental DELETE commits 14:33\nRestore base, replay WAL stopping at 14:32:59\nVerify row counts, then reopen or extract missing rows.",
          explanation: {
            ar: "نسخة وسجلات تعيدان الزمن لدقيقة قبل الخطأ.",
            en: "Backup and logs rewind time to a minute before error.",
          },
          expectedOutput: "Deleted data recovered to pre-error moment.",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: الاسترجاع مهارة تُمارس",
            en: "Note: recovery is a practiced skill",
          },
          body: {
            ar: "تمرين استعادة ربع سنوي بسيناريو حذف وعطل يكشف ثغرات لا تكشفها الوثائق.",
            en: "A quarterly restore drill with deletion and crash scenarios reveals gaps documents never show.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: نسخ احتياطي على القرص نفسه فقط",
          en: "Mistake: backup only on the same disk",
        },
        body: {
          ar: "عطل قرص واحد يأخذ الأصل والنسخة معًا؛ نسخة خارج الموقع أو سحابية مشفرة.",
          en: "One disk failure takes original and backup together; off-site or encrypted cloud copy.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: أرشفة سجلات غير مراقبة",
          en: "Mistake: unmonitored log archiving",
        },
        body: {
          ar: "سلسلة استرجاع مكسورة تكتشف يوم الكارثة؛ إنذار فوري عند فشل أرشفة أو نسخ.",
          en: "Broken recovery chain discovered on disaster day; immediate alarm on archive or backup failure.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: استعادة لم تُختبر قط",
          en: "Mistake: restore never tested",
        },
        body: {
          ar: "نسخة فاسدة أو ناقصة صلاحيات تظهر عند الحاجة؛ اختبار دوري موثق بزمن وعدد صفوف.",
          en: "Corrupt backup or missing permissions appear when needed; periodic documented test with time and row counts.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: صمم أهداف استرجاع عيادة",
          en: "Exercise: design clinic recovery objectives",
        },
        prompt: {
          ar: "عيادة تقبل فقد خمس دقائق بيانات كحد أقصى وساعة توقف. ترجم RPO وRTO إلى تكرار نسخ وأرشفة سجلات واختبار استعادة.",
          en: "A clinic accepts at most five minutes of data loss and one hour downtime. Translate RPO and RTO into backup frequency, log archiving, and restore testing.",
        },
        requirements: {
          ar: ["ربط كل هدف بقرار تقني."],
          en: ["Tie each objective to a technical decision."],
        },
        hint: {
          ar: "RPO فقد بيانات وRTO زمن عودة.",
          en: "RPO is data loss, RTO is return time.",
        },
        solution: {
          language: "text",
          code: "RPO 5 min: archive WAL continuously (<=5 min batches), monitor lag alarm.\nRTO 1 h: base backup nightly + tested restore runbook under 1 h,\nhot standby if restore drill exceeds budget. Test monthly, document.",
          explanation: {
            ar: "أهداف عمل تتحول تكرارًا ومراقبة وتمرينًا.",
            en: "Business objectives become frequency, monitoring, drills.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تتبع مصير معاملتين عند عطل",
          en: "Exercise: trace two transactions at a crash",
        },
        prompt: {
          ar: "معاملة A التزمت وسجلها على القرص وبياناتها بالذاكرة، B كتبت نصف تعديلاتها ولم تلتزم، ثم عطل. مصير كل منهما وآليته؟",
          en: "Transaction A committed, log on disk, data in memory; B wrote half its changes uncommitted; then crash. Fate and mechanism of each?",
        },
        requirements: {
          ar: ["ذكر إعادة تشغيل وتراجع بالاسم."],
          en: ["Name redo and undo explicitly."],
        },
        hint: {
          ar: "السجل ذاكرة المصيرين.",
          en: "The log remembers both fates.",
        },
        solution: {
          language: "text",
          code: "A: redo replays its WAL records; booking survives (durability).\nB: undo removes partial effects; no half state remains (atomicity).",
          explanation: {
            ar: "إعادة للملتزم وتراجع لغير الملتزم.",
            en: "Redo for committed, undo for uncommitted.",
          },
        },
      },
    ],
    takeawaysAr: [
      "السجل يكتب قبل البيانات ويُجبر عند الالتزام.",
      "إعادة تشغيل للملتزم وتراجع لغير الملتزم عند العطل.",
      "نقاط الحفظ تقصر الاسترجاع بكلفة كتابة دورية.",
      "نسخة وسجلات مؤرشفة تعيدان نقطة زمنية قبل خطأ.",
      "استعادة غير مختبرة أمل لا خطة.",
    ],
    takeawaysEn: [
      "Log writes before data and is forced at commit.",
      "Redo committed, undo uncommitted at crash.",
      "Checkpoints shorten recovery at periodic write cost.",
      "Backup plus archived logs restore a point in time before error.",
      "Untested restore is hope, not a plan.",
    ],
    glossary: [
      {
        term: "WAL",
        definition: {
          ar: "سجل كتابة مسبقة قبل تعديل البيانات.",
          en: "Log written before data modification.",
        },
      },
      {
        term: "Checkpoint",
        definition: {
          ar: "نقطة حفظ تكتب متسخًا وتقدم بداية الاسترجاع.",
          en: "Flushes dirty pages, advances recovery start.",
        },
      },
      {
        term: "Redo",
        definition: {
          ar: "إعادة تشغيل تعديلات ملتزمة من السجل.",
          en: "Reapplying committed changes from log.",
        },
      },
      {
        term: "RPO / RTO",
        definition: {
          ar: "هدفا فقد البيانات وزمن العودة.",
          en: "Data-loss and return-time objectives.",
        },
      },
      {
        term: "Point-in-time recovery",
        definition: {
          ar: "استرجاع لنقطة زمنية بنسخة وسجلات.",
          en: "Restore to a moment via backup and logs.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "-- Sanad Academy — Database Fundamentals demo: commit durability shape\nCREATE TABLE appointments (\n  id INTEGER PRIMARY KEY, patient_id INTEGER NOT NULL,\n  doctor_id INTEGER NOT NULL, starts_at TEXT NOT NULL, status TEXT NOT NULL);\nBEGIN;\nINSERT INTO appointments VALUES (504,1,7,'2027-01-20 09:00','confirmed');\nCOMMIT;  -- log forced first; booking survives a crash after this point\nSELECT COUNT(*) FROM appointments WHERE status='confirmed';",
    quiz: [
      {
        questionAr:
          "التزام نجح ثم انقطعت الكهرباء قبل كتابة صفحة البيانات. الحجز؟",
        questionEn:
          "Commit succeeded, then power died before data page write. Booking?",
        optionsAr: [
          "ينجو بإعادة تشغيل سجل WAL",
          "يضيع حتمًا",
          "يظهر نصفًا",
          "يحتاج إعادة إدخال يدوية دائمًا",
        ],
        optionsEn: [
          "Survives via WAL redo",
          "Certainly lost",
          "Appears half",
          "Always needs manual re-entry",
        ],
        answer: 0,
        explanationAr: "السجل المجبر عند الالتزام ذاكرة الاسترجاع.",
        explanationEn: "Log forced at commit is recovery memory.",
      },
      {
        questionAr: "حذف جماعي خاطئ التُزم أمس. آلية العودة؟",
        questionEn:
          "Mistaken mass deletion committed yesterday. Return mechanism?",
        optionsAr: [
          "تراجع معاملة",
          "نسخة أساس وسجلات لنقطة قبل الحذف",
          "فهرس جديد",
          "إعادة تشغيل التطبيق",
        ],
        optionsEn: [
          "Transaction rollback",
          "Base backup and logs to a point before deletion",
          "New index",
          "Restart app",
        ],
        answer: 1,
        explanationAr: "الملتزم لا يتراجع؛ الزمن يعاد بنسخة وسجلات.",
        explanationEn:
          "Committed work does not roll back; time rewinds via backup and logs.",
      },
      {
        questionAr: "نقاط حفظ متقاربة جدًا أثرها المزدوج؟",
        questionEn: "Very frequent checkpoints' double effect?",
        optionsAr: [
          "لا أثر",
          "بيانات أقل دائمًا",
          "استرجاع أقصر وكتابة دورية أثقل",
          "عزل أقوى",
        ],
        optionsEn: [
          "No effect",
          "Always less data",
          "Shorter recovery, heavier periodic writes",
          "Stronger isolation",
        ],
        answer: 2,
        explanationAr: "موازنة زمن استرجاع مقابل كلفة كتابة.",
        explanationEn: "Recovery time versus write cost balance.",
      },
      {
        questionAr: "نسخ احتياطية تتراكم ولم تُستعد قط. الحكم المهني؟",
        questionEn: "Backups accumulate, never restored. Professional verdict?",
        optionsAr: [
          "أمان كامل",
          "يكفي حجم الملفات",
          "الاستعادة تفسد النسخ",
          "أمل لا خطة؛ اختبار استعادة دوري موثق",
        ],
        optionsEn: [
          "Complete safety",
          "File size suffices",
          "Restore corrupts backups",
          "Hope, not a plan; periodic documented restore test",
        ],
        answer: 3,
        explanationAr: "قيمة النسخ تثبت بالاستعادة الناجحة فقط.",
        explanationEn: "Backup value is proven only by successful restore.",
      },
    ],
  },
  {
    slug: "integrity-constraints-views-triggers",
    titleAr:
      "سلامة البيانات (Data Integrity): قيود ومحفزات (Triggers) وعروض (Views) وقواعد عمل داخل القاعدة",
    titleEn:
      "Data integrity: constraints, triggers, views, and business rules in the database",
    summaryAr:
      "أين تعيش قواعد العمل؟ قيود إعلانية أولًا: مفاتيح وفريد وفحص ومفاتيح خارجية، ثم عروض تخفي وتجمع، ومحفزات لحالات لا تعبرها القيود بحذر، وتأكيدات مؤجلة. القاعدة حارس أخير لا يعتمد على تطبيق واحد.",
    summaryEn:
      "Where do business rules live? Declarative constraints first: keys, unique, check, foreign keys; then views hiding and aggregating; triggers cautiously for cases constraints cannot express; deferred assertions. The database is the last guard, independent of any single application.",
    duration: "65 دقيقة",
    source: "https://www.postgresql.org/docs/current/ddl-constraints.html",
    prerequisitesAr: ["مخطط العيادة المطبع ومعاملاته."],
    prerequisitesEn: ["Normalized clinic schema and transactions."],
    objectivesAr: [
      "اختيار قيد إعلاني لكل قاعدة عمل بسيطة.",
      "استخدام عروض للإخفاء والتجميع وتبسيط الاستعلام.",
      "كتابة محفز آمن لحالة لا يعبرها قيد.",
      "تمييز قيود فورية ومؤجلة لنهاية المعاملة.",
      "تجنب منطق عمل مخفي متشابك في محفزات.",
    ],
    objectivesEn: [
      "Choose a declarative constraint for each simple business rule.",
      "Use views for hiding, aggregation, and query simplification.",
      "Write a safe trigger for a case constraints cannot express.",
      "Distinguish immediate and deferred-to-commit constraints.",
      "Avoid hidden tangled business logic in triggers.",
    ],
    explanationAr: [
      "القيود الإعلانية (Declarative Constraints) أقوى وأوضح حارس: مفتاح أساسي هوية، فريد عدم تكرار، فحص CHECK قاعدة صف، مفتاح خارجي إشارة موجودة، وNOT NULL إلزام. كل تطبيق وسكربت وصيانة يخضع لها سواء، فلا يفلت فاسد من باب جانبي.",
      "العروض (Views) استعلامات مسماة تخفي أعمدة حساسة عن أدوار، وتجمع تعقيد ربط متكرر في اسم واحد، وتعزل التطبيقات عن تغير مخطط داخلي. عرض مادي (Materialized View) يخزن النتيجة فيسرع تقارير بثمن حداثة تحتاج تحديثًا مجدولًا.",
      "المحفزات (Triggers) شيفرة تعمل تلقائيًا عند إدخال أو تحديث أو حذف: تدقيق تغييرات، منع تداخل مواعيد معقد، تحديث مجموع مخزن. قوتها خطورتها: منطق مخفي يصعب تتبعه واختباره وأداؤه، فلا محفز لما يعبره قيد إعلاني.",
      "قيود مؤجلة (Deferred Constraints) تُفحص عند التزام المعاملة لا كل خطوة، فتسمح بحالات وسيطة مؤقتة كتبديل موعدين لطبيب داخل معاملة واحدة دون اصطدام فريد لحظي. أداة دقيقة لحالات مدروسة لا افتراض عام.",
    ],
    explanationEn: [
      "Declarative constraints are the strongest clearest guard: primary key identity, unique no-duplication, CHECK row rule, foreign key existing reference, NOT NULL required. Every app, script, and maintenance obeys them equally; no corrupt data slips through a side door.",
      "Views are named queries hiding sensitive columns from roles, packaging repeated join complexity under one name, and insulating apps from internal schema change. A materialized view stores the result speeding reports at freshness cost needing scheduled refresh.",
      "Triggers are code running automatically on insert, update, or delete: auditing changes, preventing complex appointment overlap, maintaining a stored total. Their power is their danger: hidden logic hard to trace, test, and perform—so no trigger for what a declarative constraint expresses.",
      "Deferred constraints check at transaction commit, not each step, allowing temporary intermediate states like swapping two doctor appointments inside one transaction without instant unique collision. A precise tool for studied cases, not a general default.",
    ],
    sections: [
      {
        title: {
          ar: "قيود إعلانية لقواعد العيادة",
          en: "Declarative constraints for clinic rules",
        },
        paragraphs: {
          ar: [
            "وقت موعد مستقبلي معقول وحالة من قائمة ومبلغ غير سالب وطبيب موجود: CHECK ومفتاح خارجي وفريد يعبّرونها كلها إعلانيًا بلا شيفرة إجرائية.",
            "قيد استبعاد (Exclusion Constraint) في PostgreSQL يمنع تداخل مدد مواعيد طبيب واحد بنيويًا، وهو أقوى من فحص تطبيقي متسابق.",
          ],
          en: [
            "Reasonable appointment time, status from a list, non-negative amount, existing doctor: CHECK, foreign key, and unique express them all declaratively without procedural code.",
            "An exclusion constraint in PostgreSQL structurally prevents overlapping appointment ranges for one doctor, stronger than a racy application check.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "CREATE TABLE appointments (\n  id INTEGER PRIMARY KEY,\n  patient_id INTEGER NOT NULL REFERENCES patients(id),\n  doctor_id INTEGER NOT NULL REFERENCES doctors(id),\n  starts_at TEXT NOT NULL, ends_at TEXT NOT NULL,\n  status TEXT NOT NULL CHECK (status IN ('pending','confirmed','completed','cancelled')),\n  CHECK (ends_at > starts_at),\n  UNIQUE (doctor_id, starts_at));",
          explanation: {
            ar: "حالة ومدى وفريد ومفاتيح: قواعد إعلانية كاملة.",
            en: "Status, range, unique, and keys: complete declarative rules.",
          },
          expectedOutput: "Invalid states are structurally impossible.",
        },
        table: {
          title: {
            ar: "قرار: أين تعيش القاعدة؟",
            en: "Decision: where does the rule live?",
          },
          headers: {
            ar: ["القاعدة", "البيت", "لماذا"],
            en: ["Rule", "Home", "Why"],
          },
          rows: [
            {
              cellsAr: ["مبلغ غير سالب", "CHECK", "قاعدة صف إعلانية"],
              cellsEn: ["Non-negative amount", "CHECK", "Declarative row rule"],
            },
            {
              cellsAr: [
                "لا حجزين لوقت طبيب",
                "UNIQUE / استبعاد",
                "حسم بنيوي للسباق",
              ],
              cellsEn: [
                "No double doctor slot",
                "UNIQUE / exclusion",
                "Structural race decision",
              ],
            },
            {
              cellsAr: [
                "إخفاء ملاحظات طبية عن استقبال",
                "عرض + صلاحيات",
                "رؤية خارجية محدودة",
              ],
              cellsEn: [
                "Hide clinical notes from reception",
                "View + permissions",
                "Limited external view",
              ],
            },
            {
              cellsAr: [
                "تدقيق كل تغيير حالة",
                "محفز تدقيق",
                "أثر جانبي تلقائي شامل",
              ],
              cellsEn: [
                "Audit every status change",
                "Audit trigger",
                "Comprehensive automatic side effect",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: إعلاني أولًا دائمًا",
            en: "Tip: declarative first, always",
          },
          body: {
            ar: "اسأل هل يعبرها قيد؟ إن نعم انتهى النقاش؛ المحفز لما بعد القيود فقط.",
            en: "Ask whether a constraint expresses it; if yes, discussion ends. Triggers only for beyond constraints.",
          },
        },
      },
      {
        title: {
          ar: "عروض تخفي وتجمع وتبسط",
          en: "Views hide, aggregate, simplify",
        },
        paragraphs: {
          ar: [
            "عرض استقبال يعرض مواعيد اليوم بأسماء دون ملاحظات طبية، وعرض إدارة يجمع إيراد تخصص شهريًا. التطبيقات تستعلم أسماء مستقرة ولو تغير المخطط الداخلي تحتها.",
            "عرض مادي لتقرير ثقيل يُحدث ليليًا يقبل حداثة أمس مقابل سرعة فورية؛ وثق زمن تحديثه في اسمه أو وصفه حتى لا يقرأ كحقيقة لحظية.",
          ],
          en: [
            "A reception view shows today's appointments with names but no clinical notes; a management view aggregates monthly specialty revenue. Apps query stable names even if internal schema changes beneath.",
            "A materialized view for a heavy report refreshed nightly trades yesterday's freshness for instant speed; document refresh time in its name or description so it is not read as live truth.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "CREATE VIEW reception_today AS\nSELECT a.id, a.starts_at, p.full_name AS patient, d.full_name AS doctor, a.status\nFROM appointments a\nJOIN patients p ON p.id = a.patient_id\nJOIN doctors d ON d.id = a.doctor_id;\nSELECT * FROM reception_today ORDER BY starts_at;",
          explanation: {
            ar: "عرض استقبال بلا ملاحظات طبية حساسة.",
            en: "Reception view without sensitive clinical notes.",
          },
          expectedOutput: "Names and times only, no clinical detail.",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: عرض بلا صلاحيات لا يخفي شيئًا",
            en: "Warning: a view without permissions hides nothing",
          },
          body: {
            ar: "إن بقي الجدول الأصلي مكشوفًا للحساب فالعرض تجميل لا أمن؛ اسحب صلاحية الجدول وامنح العرض فقط.",
            en: "If the base table remains exposed to the account, the view is decoration not security; revoke table access, grant view only.",
          },
        },
      },
      {
        title: {
          ar: "محفز تدقيق بحذر",
          en: "Audit trigger with care",
        },
        paragraphs: {
          ar: [
            "محفز بعد تحديث حالة موعد يكتب سجل تدقيق بمن ومتى ومن أي حالة إلى أيها. شامل لكل مسارات الكتابة، لكنه يجب أن يكون صغيرًا سريعًا ومختبَرًا كشيفرة إنتاج لا سحرًا مخفيًا.",
            "محفزات متسلسلة تحدث بعضها بعضًا كابوس تتبع وأداء؛ وثق كل محفز وسببه واختبر أثره في كتابة جماعية قبل الإطلاق.",
          ],
          en: [
            "A trigger after appointment status update writes an audit record of who, when, from which status to which. Comprehensive across all write paths, but it must be small, fast, and tested like production code, not hidden magic.",
            "Cascading triggers updating each other are a tracing and performance nightmare; document each trigger and reason and test bulk-write impact before launch.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "CREATE TABLE appointment_audit (\n  id INTEGER PRIMARY KEY, appointment_id INTEGER NOT NULL,\n  old_status TEXT, new_status TEXT, changed_at TEXT NOT NULL);\n-- Trigger (engine syntax varies): AFTER UPDATE OF status ON appointments\n-- INSERT INTO appointment_audit VALUES (..., OLD.status, NEW.status, now)",
          explanation: {
            ar: "تدقيق تلقائي لكل تغيير حالة موعد.",
            en: "Automatic audit of every appointment status change.",
          },
          expectedOutput: "Who changed what, when, from what to what.",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: المحفز شيفرة إنتاج",
            en: "Note: a trigger is production code",
          },
          body: {
            ar: "مراجعة واختبار ومراقبة أداء كأي شيفرة؛ مخفي عن التطبيق لا يعني مخفيًا عن الفريق.",
            en: "Review, testing, and performance monitoring like any code; hidden from the app must not mean hidden from the team.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: قواعد عمل في التطبيق فقط",
          en: "Mistake: business rules in the app only",
        },
        body: {
          ar: "سكربت صيانة أو تطبيق ثانٍ يكتب فاسدًا؛ قيود القاعدة حارس أخير شامل.",
          en: "Maintenance script or second app writes corrupt data; database constraints are the comprehensive last guard.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: محفز لما يعبره قيد",
          en: "Mistake: trigger for what a constraint expresses",
        },
        body: {
          ar: "منطق مخفي بطيء هش بدل CHECK واضح؛ إعلاني أولًا دائمًا.",
          en: "Hidden slow brittle logic instead of clear CHECK; declarative first always.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: عرض مادي يُقرأ كحقيقة لحظية",
          en: "Mistake: materialized view read as live truth",
        },
        body: {
          ar: "تقرير أمس يوجّه قرار اليوم؛ وثق حداثته وجدول تحديثه بوضوح.",
          en: "Yesterday's report guiding today's decision; document freshness and refresh schedule clearly.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: وزع قواعد على بيوتها",
          en: "Exercise: assign rules to homes",
        },
        prompt: {
          ar: "وزع: خصم لا يتجاوز 50%، بريد فريد، إخفاء رواتب عن مديرين، سجل تدقيق حذف، مجموع فاتورة مخزن محدث تلقائيًا. قيد أم عرض أم محفز؟",
          en: "Assign: discount at most 50%, unique email, hide salaries from managers, deletion audit log, stored invoice total auto-maintained. Constraint, view, or trigger?",
        },
        requirements: {
          ar: ["تعليل كل توزيع بسطر."],
          en: ["One-line justification per assignment."],
        },
        hint: {
          ar: "إعلاني أولًا، إخفاء عرض، أثر جانبي محفز.",
          en: "Declarative first, hiding view, side effect trigger.",
        },
        solution: {
          language: "text",
          code: "Discount<=50%: CHECK. Unique email: UNIQUE constraint.\nHide salaries: view + revoke base table grant.\nDeletion audit: trigger (or soft-delete design).\nStored total: trigger-maintained, or compute in view if speed allows.",
          explanation: {
            ar: "كل قاعدة في أبسط بيت يعبرها.",
            en: "Each rule in the simplest home expressing it.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تبديل موعدين بقيد مؤجل",
          en: "Exercise: swap appointments with deferred constraint",
        },
        prompt: {
          ar: "طبيب يبدل وقتي موعدين داخل معاملة وفريد فوري يصطدم لحظيًا. اشرح حل القيد المؤجل وحدوده.",
          en: "A doctor swaps two appointment times in one transaction and immediate unique collides momentarily. Explain the deferred-constraint solution and its limits.",
        },
        requirements: {
          ar: ["ذكر فحص عند الالتزام لا كل خطوة."],
          en: ["Mention check at commit, not each step."],
        },
        hint: {
          ar: "حالة وسيطة مؤقتة داخل معاملة واحدة.",
          en: "Temporary intermediate state inside one transaction.",
        },
        solution: {
          language: "text",
          code: "Declare UNIQUE(doctor_id, starts_at) DEFERRABLE INITIALLY DEFERRED.\nSwap both times in one transaction; uniqueness checked at COMMIT\nwhen final state is valid. Limit: errors surface late at commit.",
          explanation: {
            ar: "مؤجل يسمح وسيطًا ويحسم عند الالتزام.",
            en: "Deferred allows intermediate, decides at commit.",
          },
        },
      },
    ],
    takeawaysAr: [
      "قيود إعلانية حارس أخير شامل لكل كاتب.",
      "عروض تخفي وتجمع وتعزل عن تغير داخلي.",
      "محفزات لما بعد القيود فقط وبشيفرة إنتاج مختبرة.",
      "مؤجل يفحص عند الالتزام لحالات وسيطة مدروسة.",
      "عرض مادي سرعة بثمن حداثة موثقة.",
    ],
    takeawaysEn: [
      "Declarative constraints are the comprehensive last guard for every writer.",
      "Views hide, aggregate, and insulate from internal change.",
      "Triggers only beyond constraints, as tested production code.",
      "Deferred checks at commit for studied intermediate states.",
      "Materialized view is speed at documented freshness cost.",
    ],
    glossary: [
      {
        term: "CHECK constraint",
        definition: {
          ar: "قيد فحص قاعدة صف إعلانية.",
          en: "Declarative row-rule constraint.",
        },
      },
      {
        term: "View",
        definition: {
          ar: "عرض: استعلام مسمى يخفي ويجمع.",
          en: "Named query hiding and aggregating.",
        },
      },
      {
        term: "Trigger",
        definition: {
          ar: "محفز: شيفرة تلقائية عند كتابة.",
          en: "Automatic code on write.",
        },
      },
      {
        term: "Deferred constraint",
        definition: {
          ar: "قيد مؤجل يفحص عند الالتزام.",
          en: "Constraint checked at commit.",
        },
      },
      {
        term: "Materialized view",
        definition: {
          ar: "عرض مادي مخزن النتيجة يحدث دوريًا.",
          en: "Stored-result view refreshed periodically.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "-- Sanad Academy — Database Fundamentals demo: constraints and view\nCREATE TABLE patients (id INTEGER PRIMARY KEY, full_name TEXT NOT NULL);\nCREATE TABLE doctors (id INTEGER PRIMARY KEY, full_name TEXT NOT NULL);\nCREATE TABLE appointments (\n  id INTEGER PRIMARY KEY,\n  patient_id INTEGER NOT NULL REFERENCES patients(id),\n  doctor_id INTEGER NOT NULL REFERENCES doctors(id),\n  starts_at TEXT NOT NULL, status TEXT NOT NULL\n    CHECK (status IN ('pending','confirmed','completed','cancelled')),\n  UNIQUE (doctor_id, starts_at));\nCREATE VIEW reception_today AS\nSELECT a.starts_at, p.full_name AS patient, d.full_name AS doctor\nFROM appointments a JOIN patients p ON p.id=a.patient_id\nJOIN doctors d ON d.id=a.doctor_id;\nSELECT * FROM reception_today;",
    quiz: [
      {
        questionAr: "مبلغ فاتورة سالب وصل من سكربت صيانة. الحارس الصحيح؟",
        questionEn:
          "Negative invoice amount arrived from a maintenance script. Correct guard?",
        optionsAr: [
          "فحص تطبيق فقط",
          "قيد CHECK في القاعدة يخضع له كل كاتب",
          "عرض مادي",
          "فهرس",
        ],
        optionsEn: [
          "App check only",
          "CHECK constraint in database binding every writer",
          "Materialized view",
          "Index",
        ],
        answer: 1,
        explanationAr: "القيود الإعلانية تشمل كل مسارات الكتابة.",
        explanationEn: "Declarative constraints cover all write paths.",
      },
      {
        questionAr: "إخفاء ملاحظات طبية عن الاستقبال فعليًا يتطلب؟",
        questionEn: "Actually hiding clinical notes from reception requires?",
        optionsAr: [
          "عرض فقط مع بقاء الجدول مكشوفًا",
          "اسم عرض سري",
          "عرض بلا ملاحظات وسحب صلاحية الجدول الأصلي",
          "ترتيب أعمدة مختلف",
        ],
        optionsEn: [
          "View only while table stays exposed",
          "Secret view name",
          "View without notes plus revoking base-table access",
          "Different column order",
        ],
        answer: 2,
        explanationAr: "بلا سحب صلاحية الأصل العرض تجميل لا أمن.",
        explanationEn:
          "Without revoking base access, a view is decoration not security.",
      },
      {
        questionAr: "محفز يمنع مبلغًا سالبًا بدل CHECK. الحكم؟",
        questionEn:
          "Trigger preventing negative amount instead of CHECK. Verdict?",
        optionsAr: [
          "أفضل دائمًا",
          "أسرع حتمًا",
          "لا فرق",
          "منطق مخفي لما يعبره قيد إعلاني واضح",
        ],
        optionsEn: [
          "Always better",
          "Certainly faster",
          "No difference",
          "Hidden logic for what a clear declarative constraint expresses",
        ],
        answer: 3,
        explanationAr: "إعلاني أولًا: أوضح وأقوى وأسهل تتبعًا.",
        explanationEn: "Declarative first: clearer, stronger, easier to trace.",
      },
      {
        questionAr: "تبديل وقتي موعدين يصطدم بفريد فوري لحظيًا. الحل الدقيق؟",
        questionEn:
          "Swapping two appointment times collides with immediate unique momentarily. Precise solution?",
        optionsAr: [
          "قيد فريد مؤجل يفحص عند التزام المعاملة",
          "حذف الفريد نهائيًا",
          "معاملتان منفصلتان بلا حماية",
          "عرض مادي",
        ],
        optionsEn: [
          "Deferred unique constraint checked at transaction commit",
          "Drop unique permanently",
          "Two unprotected transactions",
          "Materialized view",
        ],
        answer: 0,
        explanationAr: "المؤجل يسمح حالة وسيطة ويحسم عند الالتزام.",
        explanationEn: "Deferred allows intermediate state, decides at commit.",
      },
    ],
  },
];
