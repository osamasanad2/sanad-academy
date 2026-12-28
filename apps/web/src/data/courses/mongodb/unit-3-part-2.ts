import type { CourseLesson } from "@/data/course-types";

export const mongodbUnit3Part2Lessons: CourseLesson[] = [
  {
    slug: "backup-monitoring-performance",
    titleAr:
      "التشغيل والموثوقية (Operations): نسخ احتياطي واستعادة ومراقبة وأداء",
    titleEn:
      "Operations and reliability: backup, restore, monitoring, and performance",
    summaryAr:
      "قاعدة إنتاجية تُدار لا تُترك: نسخ احتياطي مجدول واستعادة مجربة فعليًا ونقطة استعادة زمنية، ومراقبة مؤشرات صحة وتنبيهات، وبروفايلر استعلامات بطيئة وتحليلها، وإدارة فهارس وحجم، وخطة حادث عند سقوط أو فساد بيانات.",
    summaryEn:
      "A production database is operated, not abandoned: scheduled backups with actually tested restores and point-in-time recovery, health metrics and alerts, slow-query profiler and analysis, index and size management, and an incident plan for failure or data corruption.",
    duration: "60 دقيقة",
    source: "https://www.mongodb.com/docs/manual/administration/",
    prerequisitesAr: [
      "الدروس السابقة: نسخ متماثل وأمن وفهارس وأداء استعلام.",
      "متجر إنتاجي ببيانات عملاء وطلبات لا تحتمل الضياع.",
    ],
    prerequisitesEn: [
      "Previous lessons: replication, security, indexes, and query performance.",
      "A production store with customer and order data that cannot be lost.",
    ],
    objectivesAr: [
      "خطة نسخ احتياطي بأهداف نقطة وزمن استعادة معلنة.",
      "استعادة مجربة دوريًا في بيئة معزولة وتوثيق زمنها.",
      "مراقبة مؤشرات صحة وتنبيهات قابلة للتصرف.",
      "تحليل استعلامات بطيئة بالبروفايلر وإصلاحها بفهارس وتصميم.",
      "خطة حادث لسقوط وفساد وحذف خاطئ.",
    ],
    objectivesEn: [
      "A backup plan with declared recovery point and time objectives.",
      "Periodically tested restore in isolation with documented duration.",
      "Health metrics and actionable alerts.",
      "Analyze slow queries with the profiler and fix via indexes and design.",
      "An incident plan for failure, corruption, and accidental deletion.",
    ],
    explanationAr: [
      "النسخ المتماثل ليس نسخًا احتياطيًا: حذف خاطئ أو فساد ينتسخ للثانويات فورًا بإخلاص. النسخ الاحتياطي (Backup) لقطات تاريخية تستعيد لحظة قبل الكارثة: Atlas يوفر نسخًا مجدولة واستعادة لنقطة زمنية (Point-in-Time Recovery) بسجل عمليات، وأدوات mongodump وmongorestore لنسخ منطقية محمولة لبيانات صغيرة ومتوسطة وترحيلات.",
      "نسخة لم تُستعد تجريبيًا أمل لا خطة. استعد دوريًا في بيئة معزولة، وتحقق بعدّ مستندات واستعلامات عمل حقيقية، وقس زمن الاستعادة. هدفا الاستعادة: RPO أقصى بيانات مقبول فقدانها زمنيًا، وRTO أقصى زمن عودة للخدمة — قرارا عمل يحددان تكرار النسخ وكلفته.",
      "مراقبة صحة: اتصالات نشطة، وعمليات قراءة وكتابة، وتأخر نسخ، وحجم قرص وذاكرة وكاش، واستعلامات بطيئة، وأخطاء انتخاب. تنبيهات قابلة للتصرف بعتبات ومالك وخطوة أولى موثقة، لا ضجيج يتجاهله الفريق. لوحة صحة واحدة يراها المناوب قبل أن يتصل العملاء.",
      "بروفايلر (Profiler) يسجل استعلامات تتجاوز عتبة زمن: حلل أنماطها المتكررة، وافحص explain، وأصلح بفهرس ESR أو إسقاط أو إعادة نمذجة، وقس قبل وبعد. إدارة حجم: أرشفة باردة، وTTL لزائل، وفهارس زائدة تُزال بمقياس استخدام. أداء مستدام عادة أسبوعية لا حملة ذعر سنوية.",
    ],
    explanationEn: [
      "Replication is not backup: an accidental delete or corruption replicates faithfully to secondaries instantly. Backup is historical snapshots restoring a moment before disaster: Atlas provides scheduled backups and point-in-time recovery via the oplog, and mongodump/mongorestore for portable logical backups of small-to-medium data and migrations.",
      "A backup never test-restored is hope, not a plan. Restore periodically in isolation, verify with document counts and real business queries, and measure restore duration. Recovery objectives: RPO, maximum acceptable data loss in time, and RTO, maximum time to return to service—business decisions setting backup frequency and cost.",
      "Health monitoring: active connections, read/write operations, replication lag, disk, memory and cache size, slow queries, election errors. Actionable alerts with thresholds, an owner, and a documented first step—not noise the team ignores. One health dashboard the on-call sees before customers call.",
      "The profiler records queries exceeding a time threshold: analyze recurring patterns, inspect explain, fix with an ESR index, projection, or remodeling, and measure before and after. Size management: cold archiving, TTL for ephemeral data, redundant indexes dropped by usage metrics. Sustainable performance is a weekly habit, not an annual panic campaign.",
    ],
    sections: [
      {
        title: { ar: "نسخ واستعادة مجربة", en: "Backup and tested restore" },
        paragraphs: {
          ar: [
            "نسخ Atlas مجدولة مع استعادة نقطة زمنية لمتجر إنتاجي، وmongodump مضغوط قبل ترحيلات كبيرة كشبكة أمان إضافية. كل نسخة مشفرة وبمفاتيح منفصلة وصلاحية وصول ضيقة.",
            "استعادة تجريبية ربع سنوية لبيئة معزولة: عدّ طلبات وعملاء، واستعلم إيراد شهر معروف، وقس الزمن من بدء الاستعادة لجاهزية الخدمة وقارنه بهدف RTO.",
          ],
          en: [
            "Scheduled Atlas backups with point-in-time recovery for the production store, and a compressed mongodump before large migrations as an extra safety net. Every backup encrypted, keys separate, access narrow.",
            "Quarterly test restore to an isolated environment: count orders and customers, query a known month's revenue, and measure time from restore start to service readiness against the RTO goal.",
          ],
        },
        code: {
          language: "javascript",
          snippet:
            '// Logical backup before a risky migration (shell):\n// mongodump --uri="$MONGODB_URI" --gzip --archive=store-pre-migration.gz\n// Test restore into an isolated database:\n// mongorestore --uri="$TEST_URI" --gzip --archive=store-pre-migration.gz\n//   --nsFrom=\'sanad_store.*\' --nsTo=\'sanad_restore_test.*\'\ndb.getSiblingDB("sanad_restore_test").orders.countDocuments()\ndb.getSiblingDB("sanad_restore_test").customers.countDocuments()',
          explanation: {
            ar: "نسخ منطقي قبل ترحيل واستعادة معزولة بعدّ تحقق.",
            en: "Logical backup before migration and isolated restore with count verification.",
          },
          expectedOutput: "restored counts match expectations",
        },
        table: {
          title: { ar: "قرار: أي نسخ احتياطي؟", en: "Decision: which backup?" },
          headers: {
            ar: ["الحالة", "الاختيار", "لماذا"],
            en: ["Situation", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "متجر إنتاجي بطلبات ودفع",
                "Atlas مجدول + نقطة زمنية",
                "RPO دقائق واستعادة لحظة قبل كارثة",
              ],
              cellsEn: [
                "Production store with orders and payments",
                "Atlas scheduled + point-in-time",
                "Minutes RPO, restore to a pre-disaster moment",
              ],
            },
            {
              cellsAr: [
                "قبل ترحيل مخطط خطير",
                "mongodump منطقي مضغوط",
                "شبكة أمان سريعة محمولة",
              ],
              cellsEn: [
                "Before a risky schema migration",
                "Compressed logical mongodump",
                "Fast portable safety net",
              ],
            },
            {
              cellsAr: [
                "بيانات تجريبية قابلة لإعادة توليد",
                "نسخ خفيف أو لا نسخ",
                "لا تدفع لحماية ما يُعاد توليده",
              ],
              cellsEn: [
                "Regenerable test data",
                "Light or no backup",
                "Do not pay to protect what regenerates",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: نسخ متماثل ليس احتياطيًا",
            en: "Warning: replication is not backup",
          },
          body: {
            ar: "حذف خاطئ ينتسخ لكل الأعضاء فورًا. الاحتياطي التاريخي وحده يعيد لحظة قبل الحذف.",
            en: "An accidental delete replicates to all members instantly. Only historical backup returns a moment before deletion.",
          },
        },
      },
      {
        title: {
          ar: "بروفايلر واستعلام بطيء يُصلح",
          en: "Profiler and a slow query fixed",
        },
        paragraphs: {
          ar: [
            "فعّل بروفايلر بعتبة 100ms في بيئة مضبوطة أو راجع سجل بطيء Atlas: نمط متكرر لطلبات عميل بحالة مرتبة تاريخًا يفحص مئات الآلاف. explain يؤكد غياب فهرس مركّب مناسب.",
            "أنشئ فهرس ESR واقس الخطة والزمن قبل وبعد، وراقب اختفاء النمط من السجل البطيء أسبوعًا. إصلاح بلا قياس تخمين.",
          ],
          en: [
            "Enable the profiler at a 100ms threshold in a controlled environment or review Atlas slow logs: a recurring customer-orders-by-status date-sorted pattern examining hundreds of thousands. explain confirms a missing compound index.",
            "Create the ESR index, measure plan and time before and after, and watch the pattern vanish from slow logs for a week. A fix without measurement is guessing.",
          ],
        },
        code: {
          language: "javascript",
          snippet:
            'db.setProfilingLevel(1, { slowms: 100 });\ndb.system.profile.find({ millis: { $gt: 100 } })\n  .sort({ ts: -1 }).limit(10)\n  .forEach(p => print(p.ns, p.millis + "ms", JSON.stringify(p.command).slice(0, 120)));\n// Fix with ESR index, then re-measure explain + profiler',
          explanation: {
            ar: "أبطأ الاستعلامات الحديثة بأنماطها لتشخيص وإصلاح مقاس.",
            en: "Recent slowest queries with patterns for measured diagnosis and fix.",
          },
          expectedOutput: "slow patterns listed with durations",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: عتبة بروفايلر واعية",
            en: "Tip: a conscious profiler threshold",
          },
          body: {
            ar: "عتبة صفر تسجل كل شيء وتضغط القاعدة. ابدأ 100ms وضيّق عند تحقيق محدد، وأوقف في الإنتاج إن لم يكن مراقبًا.",
            en: "A zero threshold logs everything and stresses the database. Start at 100ms, narrow for specific investigations, and disable in production if unmonitored.",
          },
        },
      },
      {
        title: { ar: "تنبيهات وخطة حادث", en: "Alerts and an incident plan" },
        paragraphs: {
          ar: [
            "تنبيهات بعتبات ومالك وخطوة أولى: تأخر نسخ فوق دقيقة، وقرص فوق 80%، واتصالات قريبة من حد، واستعلامات بطيئة متصاعدة، وانتخاب غير مخطط. كل تنبيه يفتح دليل تشغيل قصيرًا لا بحثًا مذعورًا.",
            "خطة حادث حذف خاطئ: أوقف كتابات متأثرة، وحدد لحظة قبل الحذف، واستعد لنقطة زمنية في بيئة جانبية، وقارن وادمج أو بدّل، وتواصل مع العملاء بصدق وزمن واضح.",
          ],
          en: [
            "Alerts with thresholds, owner, and first step: replication lag above a minute, disk above 80%, connections near limit, rising slow queries, unplanned election. Each alert opens a short runbook, not panicked searching.",
            "Accidental-delete incident plan: stop affected writes, identify the moment before deletion, restore point-in-time to a side environment, compare and merge or switch, and communicate honestly with customers and clear timing.",
          ],
        },
        code: {
          language: "javascript",
          snippet:
            "// Runbook sketch (documented, owned, rehearsed):\n// ALERT lag>60s -> check member health, disk, report load\n// ALERT disk>80% -> archive cold, expand storage, review indexes\n// DELETE incident -> freeze writes, PITR to side cluster,\n//   verify counts/revenue, merge or cut over, postmortem",
          explanation: {
            ar: "دليل تشغيل مختصر بتنبيهات وخطوات حادث محذوفات.",
            en: "A concise runbook with alerts and deletion-incident steps.",
          },
          expectedOutput: "documented, owned, rehearsed",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: تمرين حادث قبل الحادث",
            en: "Note: rehearse incidents before incidents",
          },
          body: {
            ar: "استعادة وانتخاب وحذف تجريبي في بيئة آمنة سنويًا على الأقل. أول مرة تنفذ خطة لا يجب أن تكون أثناء كارثة حقيقية.",
            en: "Rehearse restore, election, and test deletion in a safe environment at least yearly. The first execution of a plan must not be during a real disaster.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: اعتماد النسخ المتماثل احتياطيًا",
          en: "Mistake: treating replication as backup",
        },
        body: {
          ar: "فساد وحذف ينتسخان بإخلاص. احتياطي تاريخي مجرب وحده ينقذ.",
          en: "Corruption and deletion replicate faithfully. Only tested historical backup saves.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نسخة لم تُستعد أبدًا",
          en: "Mistake: a backup never restored",
        },
        body: {
          ar: "تكتشف فسادها يوم الكارثة. استعادة معزولة دورية بعدّ وتحقق.",
          en: "You discover its corruption on disaster day. Periodic isolated restore with counts and verification.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تنبيهات بلا مالك وخطوة أولى",
          en: "Mistake: alerts without owner and first step",
        },
        body: {
          ar: "ضجيج يتجاهل حتى كارثة صامتة. عتبة ومالك ودليل تشغيل لكل تنبيه.",
          en: "Noise ignored until a silent disaster. Threshold, owner, and runbook per alert.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: أهداف استعادة متجر",
          en: "Exercise: store recovery objectives",
        },
        prompt: {
          ar: "حدد RPO وRTO لمتجر طلبات ودفع وبرر بثمن فقدان وتوقف، واختر نسخًا وتكرار استعادة تجريبية يناسبهما.",
          en: "Set RPO and RTO for an orders-and-payments store, justify by loss and downtime cost, and choose backup and test-restore cadence fitting them.",
        },
        requirements: {
          ar: [
            "هدفان زمنيان صريحان مبرران بعمل.",
            "استعادة تجريبية بتكرار وتحقق محددين.",
          ],
          en: [
            "Two explicit time objectives justified by business.",
            "Test restore with defined cadence and verification.",
          ],
        },
        hint: {
          ar: "فقدان دقائق طلبات مقابل ساعات: ثمن مختلف تمامًا.",
          en: "Losing minutes of orders versus hours: entirely different cost.",
        },
        solution: {
          language: "javascript",
          code: "// RPO: 5 minutes (point-in-time recovery; losing paid orders\n//   beyond minutes breaks trust and accounting).\n// RTO: 1 hour (restore to side cluster, verify, cut over).\n// Atlas continuous backup + PITR; quarterly isolated test restore\n// verifying order/customer counts and a known month revenue;\n// restore duration measured against the 1-hour RTO.",
          explanation: {
            ar: "أهداف عمل تقود تقنية النسخ لا العكس.",
            en: "Business objectives drive backup technology, not the reverse.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: إصلاح بطء مقاس",
          en: "Exercise: measured slowness fix",
        },
        prompt: {
          ar: "استعلام طلبات عميل بحالة مرتب تاريخًا يفحص 400 ألف ويعيد 20 بزمن ثانيتين. خطط تشخيصًا وإصلاحًا وقياس تحقق.",
          en: "A customer-orders-by-status date-sorted query examines 400k, returns 20, takes two seconds. Plan diagnosis, fix, and verification measurement.",
        },
        requirements: {
          ar: ["explain قبل وبعد بأرقام فحص.", "فهرس ESR مبرر الحقول."],
          en: [
            "explain before and after with examination numbers.",
            "ESR index with justified fields.",
          ],
        },
        hint: {
          ar: "مساواتان ثم فرز تاريخ.",
          en: "Two equalities, then date sort.",
        },
        solution: {
          language: "javascript",
          code: '// Before: explain shows COLLSCAN/weak index, examined 400k, returned 20.\ndb.orders.createIndex({ "customer.id": 1, status: 1, createdAt: -1 });\n// After: IXSCAN, examined ~= returned, time in milliseconds;\n// watch profiler/slow log a week to confirm pattern gone.',
          explanation: {
            ar: "تشخيص أرقام وإصلاح فهرس وتحقق زمني وسجل.",
            en: "Numeric diagnosis, index fix, time and log verification.",
          },
        },
      },
    ],
    takeawaysAr: [
      "النسخ المتماثل توفر، والاحتياطي التاريخي نجاة من حذف وفساد.",
      "نسخة غير مستعادة تجريبيًا أمل لا خطة.",
      "RPO وRTO قرارا عمل يحددان النسخ وكلفته.",
      "بروفايلر وexplain وإصلاح مقاس قبل وبعد.",
      "تنبيهات بمالك ودليل تشغيل وخطة حادث متمرنة.",
    ],
    takeawaysEn: [
      "Replication is availability; historical backup is survival from deletion and corruption.",
      "An untested backup is hope, not a plan.",
      "RPO and RTO are business decisions setting backup and cost.",
      "Profiler, explain, and measured before-and-after fixes.",
      "Alerts with owners, runbooks, and rehearsed incident plans.",
    ],
    glossary: [
      {
        term: "Point-in-time recovery",
        definition: {
          ar: "استعادة نقطة زمنية: عودة للحظة محددة قبل كارثة.",
          en: "Returning to a specific moment before disaster.",
        },
      },
      {
        term: "RPO",
        definition: {
          ar: "هدف نقطة الاستعادة: أقصى فقدان بيانات مقبول زمنيًا.",
          en: "Maximum acceptable data loss in time.",
        },
      },
      {
        term: "RTO",
        definition: {
          ar: "هدف زمن الاستعادة: أقصى زمن عودة للخدمة.",
          en: "Maximum time to return to service.",
        },
      },
      {
        term: "Profiler",
        definition: {
          ar: "بروفايلر: مسجل استعلامات تتجاوز عتبة زمن.",
          en: "Recorder of queries exceeding a time threshold.",
        },
      },
      {
        term: "Runbook",
        definition: {
          ar: "دليل تشغيل: خطوات موثقة لتنبيه أو حادث.",
          en: "Documented steps for an alert or incident.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "// Sanad Academy — MongoDB demo: slow query profiler\ndb.setProfilingLevel(1, { slowms: 100 });\ndb.system.profile.find({ millis: { $gt: 100 } }).sort({ ts: -1 }).limit(10)",
    quiz: [
      {
        questionAr: "حذف خاطئ انتسخ لكل أعضاء مجموعة النسخ. ما ينقذك؟",
        questionEn:
          "An accidental delete replicated to all replica set members. What saves you?",
        optionsAr: [
          "نسخ احتياطي تاريخي باستعادة نقطة زمنية قبل الحذف",
          "ثانوي آخر",
          "فهرس فريد",
          "انتخاب جديد",
        ],
        optionsEn: [
          "Historical backup with point-in-time restore before the deletion",
          "Another secondary",
          "Unique index",
          "New election",
        ],
        answer: 0,
        explanationAr: "التوفر ينسخ الكارثة؛ التاريخ وحده يعود قبلها.",
        explanationEn:
          "Availability replicates disaster; only history returns before it.",
      },
      {
        questionAr: "نسخ احتياطي يعمل منذ سنة ولم يُستعد مرة. الحكم المهني؟",
        questionEn:
          "Backups running for a year, never once restored. Professional verdict?",
        optionsAr: [
          "ممتاز",
          "أمل لا خطة؛ استعادة معزولة دورية بعدّ وتحقق وزمن مقاس",
          "احذفه",
          "زد تكراره فقط",
        ],
        optionsEn: [
          "Excellent",
          "Hope, not a plan; periodic isolated restore with counts, verification, measured time",
          "Delete it",
          "Only increase frequency",
        ],
        answer: 1,
        explanationAr: "الاستعادة المجربة وحدها تثبت النسخة.",
        explanationEn: "Only a tested restore proves a backup.",
      },
      {
        questionAr: "استعلام بطيء متكرر يفحص 400 ألف ويعيد 20. خطوات الإصلاح؟",
        questionEn:
          "A recurring slow query examines 400k and returns 20. Fix steps?",
        optionsAr: [
          "ذاكرة أكبر فقط",
          "حذف البيانات",
          "بروفايلر وexplain ثم فهرس ESR وقياس قبل وبعد ومراقبة سجل",
          "إعادة إقلاع يومية",
        ],
        optionsEn: [
          "Only more memory",
          "Delete data",
          "Profiler and explain, then ESR index, before/after measurement, log monitoring",
          "Daily restart",
        ],
        answer: 2,
        explanationAr: "تشخيص أرقام وإصلاح مقاس لا تخمين.",
        explanationEn: "Numeric diagnosis and measured fix, not guessing.",
      },
      {
        questionAr:
          "تنبيهات كثيرة يتجاهلها الفريق حتى فات سقوط قرص. الإصلاح التنظيمي؟",
        questionEn:
          "Many alerts the team ignores until a disk failure is missed. Organizational fix?",
        optionsAr: [
          "تنبيهات أكثر",
          "إلغاء المراقبة",
          "بريد أكبر",
          "عتبات واعية ومالك وخطوة أولى بدليل تشغيل لكل تنبيه",
        ],
        optionsEn: [
          "More alerts",
          "Cancel monitoring",
          "Bigger email",
          "Conscious thresholds, owner, and runbook first step per alert",
        ],
        answer: 3,
        explanationAr: "تنبيه قابل للتصرف أو لا تنبيه.",
        explanationEn: "Actionable alert or no alert.",
      },
    ],
  },
  {
    slug: "atlas-search-change-streams-migration",
    titleAr:
      "منظومة Atlas والهجرة (Atlas Ecosystem & Migration): بحث ومتجهات وتدفقات تغيير وترحيل من SQL",
    titleEn:
      "Atlas ecosystem and migration: search, vectors, change streams, and migrating from SQL",
    summaryAr:
      "ما حول قاعدة البيانات: Atlas Search بحث نصي كامل بمرادفات وتصحيح، وبحث متجهي لدلالة وتوصيات وذكاء اصطناعي، وتدفقات تغيير تتفاعل مع الكتابة لحظيًا، وسلاسل زمنية أصلية، وخطة ترحيل واقعية من SQL إلى MongoDB بلا توقف طويل ولا وعود سحرية.",
    summaryEn:
      "Around the database: Atlas Search full-text with synonyms and typo tolerance, vector search for semantics, recommendations, and AI, change streams reacting to writes in real time, native time series, and a realistic SQL-to-MongoDB migration plan without long downtime or magic promises.",
    duration: "60 دقيقة",
    source: "https://www.mongodb.com/docs/atlas/atlas-search/",
    prerequisitesAr: [
      "الدروس السابقة: تشغيل وأمن ونسخ وتجميع وفهارس نصية.",
      "تعرف بحثًا نصيًا أساسيًا وحدوده من درس الفهارس المتخصصة.",
    ],
    prerequisitesEn: [
      "Previous lessons: operations, security, replication, aggregation, text indexes.",
      "You know basic text search and its limits from specialized indexes.",
    ],
    objectivesAr: [
      "بحث Atlas بفهرس بحث ومرادفات وتصحيح وترتيب صلة.",
      "بحث متجهي بتضمينات وتشابه دلالي لحالات توصية وذكاء.",
      "تدفقات تغيير لتفاعل لحظي مع كتابة بلا استطلاع.",
      "سلاسل زمنية أصلية لقياسات بضغط واستعلام نافذة.",
      "خطة ترحيل من SQL بنمذجة ونسخ مزدوج وتحقق وقطع تدريجي.",
    ],
    objectivesEn: [
      "Atlas Search with search index, synonyms, typo tolerance, and relevance.",
      "Vector search with embeddings and semantic similarity for recommendation and AI.",
      "Change streams for real-time write reaction without polling.",
      "Native time series for measurements with compression and window queries.",
      "SQL migration plan with modeling, dual write, verification, and gradual cutover.",
    ],
    explanationAr: [
      "Atlas Search محرك بحث نصي كامل مبني على Lucene بجانب بياناتك: فهرس بحث بحقول ومحللات لغة، ومرادفات، وتصحيح أخطاء إملائية، وإكمال تلقائي، وترتيب صلة قابل للضبط، وواجهات تصفية. استعلامه مرحلة $search في خط التجميع تليها تصفيات وفرز عادية، فتجمع بحثًا وبيانات بلا مزامنة محرك خارجي منفصل.",
      "البحث المتجهي (Vector Search) يخزن تضمينات (Embeddings) أرقامًا تمثل معنى نص أو صورة من نموذج ذكاء، ويفهرسها لبحث أقرب جيران بالتشابه: منتجات تشبه وصفًا، وأسئلة تشبه وثائق لدعم ذكي، وتوصيات دلالية. جودة النتيجة جودة التضمين والبيانات، والفهرس يحتاج أبعادًا ومقياس تشابه صحيحين وترشيحًا مسبقًا بمرشحات عمل.",
      "تدفقات التغيير (Change Streams) اشتراك لحظي بأحداث كتابة مجموعة: إدخال طلب يطلق إشعارًا وفهرسة بحث وتحديث لوحة، بلا استطلاع دوري يضغط القاعدة. رمز استئناف (Resume Token) يعيد الاشتراك من حيث توقف بعد انقطاع، ومرشح خط يختار أحداثًا وحقولًا تهمك فقط. تتطلب مجموعة نسخ لأنها مبنية على سجل العمليات.",
      "ترحيل من SQL ليس نسخ جداول لمجموعات: أعد نمذجة حول أنماط وصول، وحوّل علاقات لتضمين وإشارة بقرارات موثقة، وانسخ تاريخيًا، واكتب مزدوجًا أو التقط تغييرات أثناء انتقال، وتحقق بعدّ وعينات ومجاميع مالية، واقطع تدريجيًا بنسبة حركة ومراقبة وتراجع جاهز. وعد «ترحيل بلا ألم بضغطة» كذبة تسويقية؛ خطة مجربة ببيانات حقيقية هي الصدق.",
    ],
    explanationEn: [
      "Atlas Search is a full-text engine built on Lucene beside your data: a search index with fields and language analyzers, synonyms, typo tolerance, autocomplete, tunable relevance, and filter facets. Its query is a $search aggregation stage followed by ordinary filters and sorting, combining search and data with no separate external engine to sync.",
      "Vector search stores embeddings—numbers representing meaning of text or image from an AI model—and indexes them for nearest-neighbor similarity: products resembling a description, questions resembling documents for smart support, semantic recommendations. Result quality is embedding and data quality; the index needs correct dimensions, similarity metric, and business pre-filtering.",
      "Change streams are a real-time subscription to collection write events: an order insert triggers notification, search indexing, and dashboard update, with no periodic polling pressuring the database. A resume token resubscribes from where you stopped after disconnection, and a pipeline filter selects only events and fields you care about. They require a replica set, being built on the oplog.",
      "Migrating from SQL is not copying tables into collections: remodel around access patterns, convert relations to embedding and referencing with documented decisions, copy historically, dual-write or capture changes during transition, verify with counts, samples, and financial totals, and cut over gradually by traffic percentage with monitoring and ready rollback. 'Painless one-click migration' is a marketing lie; a plan rehearsed on real data is honesty.",
    ],
    sections: [
      {
        title: {
          ar: "بحث منتجات بمرادفات وتصحيح",
          en: "Product search with synonyms and typo tolerance",
        },
        paragraphs: {
          ar: [
            "فهرس بحث على اسم ووصف وفئة، واستعلام $search بنص وتصحيح خطأ حرف، ومرادفات عربية وإنجليزية للابتوب ومحمول. نتيجة مرتبة صلة ثم تصفية مخزون وسعر بمراحل عادية بعد البحث.",
            "قارن بفهرس نصي أساسي: لا مرادفات ولا تصحيح ولا إكمال. اختيار أداة البحث بجودة تجربة مطلوبة لا بتوفرها فقط.",
          ],
          en: [
            "A search index on name, description, and category; a $search query with one-character typo tolerance and Arabic-English synonyms for laptop. Relevance-ranked results, then stock and price filtering in ordinary stages after search.",
            "Compare with a basic text index: no synonyms, typo tolerance, or autocomplete. Choose the search tool by required experience quality, not mere availability.",
          ],
        },
        code: {
          language: "javascript",
          snippet:
            'db.products.aggregate([\n  { $search: { index: "products_search",\n      text: { query: "laptpo محمول", path: ["name", "description"],\n              fuzzy: { maxEdits: 1 } } } },\n  { $match: { stock: { $gt: 0 } } },\n  { $limit: 20 },\n  { $project: { name: 1, price: 1, score: { $meta: "searchScore" } } }\n])',
          explanation: {
            ar: "بحث متسامح مع خطأ ومرادفات ثم تصفية عمل عادية.",
            en: "Typo-tolerant synonym search, then ordinary business filtering.",
          },
          expectedOutput: "relevance-ranked in-stock products",
        },
        table: {
          title: {
            ar: "قرار: أي أداة بحث وتفاعل؟",
            en: "Decision: which search and reaction tool?",
          },
          headers: {
            ar: ["الحالة", "الاختيار", "لماذا"],
            en: ["Situation", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "بحث كتالوج بمرادفات وتصحيح",
                "Atlas Search",
                "صلة وإكمال ومحللات لغة",
              ],
              cellsEn: [
                "Catalog search with synonyms and typos",
                "Atlas Search",
                "Relevance, autocomplete, language analyzers",
              ],
            },
            {
              cellsAr: [
                "منتجات تشبه وصفًا بالمعنى",
                "بحث متجهي",
                "تضمينات وتشابه دلالي",
              ],
              cellsEn: [
                "Products resembling a description in meaning",
                "Vector search",
                "Embeddings and semantic similarity",
              ],
            },
            {
              cellsAr: [
                "إشعار لحظي بطلب جديد",
                "تدفق تغيير",
                "أحداث كتابة بلا استطلاع",
              ],
              cellsEn: [
                "Instant new-order notification",
                "Change stream",
                "Write events without polling",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: محلل لغة عربية",
            en: "Tip: Arabic language analyzer",
          },
          body: {
            ar: "بحث عربي جيد يحتاج محللًا يفهم صرفًا وتشكيلًا وهمزات. اختبر استعلامات عربية حقيقية بأخطائها الشائعة قبل إطلاق البحث.",
            en: "Good Arabic search needs an analyzer understanding morphology, diacritics, and hamza variants. Test real Arabic queries with common errors before launching search.",
          },
        },
      },
      {
        title: {
          ar: "توصيات دلالية ببحث متجهي",
          en: "Semantic recommendations with vector search",
        },
        paragraphs: {
          ar: [
            "كل منتج له تضمين من اسمه ووصفه بنموذج ذكاء، وفهرس متجهي بأبعاده ومقياس جيب تمام. بحث بمتجه وصف عميل يعيد منتجات قريبة المعنى ولو اختلفت الكلمات، مع ترشيح فئة ومخزون قبل النتيجة.",
            "حدّث التضمين عند تغير وصف المنتج، وراقب جودة نتائج بعينات بشرية. متجه قديم لوصف جديد توصية خاطئة بثقة.",
          ],
          en: [
            "Each product has an embedding from its name and description via an AI model, and a vector index with its dimensions and cosine metric. Searching by a customer description vector returns semantically near products even with different words, pre-filtered by category and stock.",
            "Refresh the embedding when a product description changes, and monitor result quality with human samples. A stale vector for a new description is a confident wrong recommendation.",
          ],
        },
        code: {
          language: "javascript",
          snippet:
            'db.products.aggregate([\n  { $vectorSearch: { index: "products_vector",\n      path: "embedding", queryVector: customerQueryEmbedding,\n      numCandidates: 100, limit: 10,\n      filter: { category: "laptops", stock: { $gt: 0 } } } },\n  { $project: { name: 1, price: 1, score: { $meta: "vectorSearchScore" } } }\n])',
          explanation: {
            ar: "أقرب منتجات دلاليًا لوصف عميل بترشيح عمل مسبق.",
            en: "Semantically nearest products to a customer description with business pre-filter.",
          },
          expectedOutput: "top 10 similar in-stock laptops",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: أبعاد ومقياس خاطئان",
            en: "Warning: wrong dimensions and metric",
          },
          body: {
            ar: "فهرس متجهي بأبعاد لا تطابق نموذج التضمين أو مقياس لا يناسبه يعيد نتائج عشوائية بلا خطأ صريح. وثّق النموذج والأبعاد والمقياس معًا.",
            en: "A vector index whose dimensions mismatch the embedding model or whose metric does not suit it returns random results with no explicit error. Document model, dimensions, and metric together.",
          },
        },
      },
      {
        title: {
          ar: "تدفق تغيير وترحيل آمن",
          en: "Change stream and safe migration",
        },
        paragraphs: {
          ar: [
            "اشتراك بطلبات مدفوعة جديدة يطلق إشعار مستودع وتحديث لوحة لحظيًا، برمز استئناف يحفظ موضعه بعد إعادة إقلاع الخدمة فلا يفوت حدث ولا يكرر بلا معالجة idempotent.",
            "ترحيل SQL: نمذجة جديدة ونسخ تاريخي وكتابة مزدوجة قصيرة وتحقق مجاميع وقطع بنسبة حركة متدرجة وتراجع جاهز. كل خطوة مجربة على نسخة بيانات حقيقية قبل الإنتاج.",
          ],
          en: [
            "A subscription to new paid orders triggers warehouse notification and live dashboard updates, with a resume token saving position across service restarts so no event is missed and duplicates are handled idempotently.",
            "SQL migration: new modeling, historical copy, brief dual writing, totals verification, gradual traffic-percentage cutover, ready rollback. Every step rehearsed on a real data copy before production.",
          ],
        },
        code: {
          language: "javascript",
          snippet:
            'const stream = db.orders.watch([\n  { $match: { operationType: "insert",\n              "fullDocument.status": "paid" } }\n], { fullDocument: "updateLookup" });\nstream.on("change", async (event) => {\n  await notifyWarehouse(event.fullDocument); // idempotent by orderNo\n  await saveResumeToken(event._id);\n});',
          explanation: {
            ar: "تفاعل لحظي مع طلبات مدفوعة برمز استئناف ومعالجة آمنة التكرار.",
            en: "Real-time reaction to paid orders with resume token and idempotent handling.",
          },
          expectedOutput: "warehouse notified per paid order",
        },
        callout: {
          kind: "note",
          title: { ar: "ملاحظة: حدث قد يتكرر", en: "Note: events may repeat" },
          body: {
            ar: "بعد انقطاع واستئناف قد يصلك حدث عالجته. معالجة idempotent بمفتاح عمل كرقم الطلب تجعل التكرار غير مؤذٍ.",
            en: "After disconnection and resume, an event you processed may arrive again. Idempotent handling by business key like order number makes repeats harmless.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: ترحيل جداول كما هي لمجموعات",
          en: "Mistake: migrating tables as-is into collections",
        },
        body: {
          ar: "تفقد ميزة المستندات وتدفع كلفة نموذجين. أعد نمذجة بأنماط وصول.",
          en: "You lose the document advantage and pay both models' costs. Remodel by access patterns.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تضمينات قديمة لوصف متغير",
          en: "Mistake: stale embeddings for changed descriptions",
        },
        body: {
          ar: "توصيات خاطئة بثقة. حدّث التضمين مع تغير مصدره وراقب جودة.",
          en: "Confident wrong recommendations. Refresh embeddings with source changes and monitor quality.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: معالج تدفق غير idempotent",
          en: "Mistake: non-idempotent stream handler",
        },
        body: {
          ar: "حدث مكرر بعد استئناف يكرر إشعارًا أو خصمًا. مفتاح عمل يحسم.",
          en: "A repeated event after resume repeats notification or charge. A business key settles it.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: بحث كتالوج عربي",
          en: "Exercise: Arabic catalog search",
        },
        prompt: {
          ar: "صمم فهرس بحث منتجات عربيًا وإنجليزيًا: حقول ومحللات ومرادفات وتصحيح وإكمال، واستعلامًا بتصفية مخزون وسعر.",
          en: "Design a product search index in Arabic and English: fields, analyzers, synonyms, typo tolerance, autocomplete, and a query with stock and price filtering.",
        },
        requirements: {
          ar: [
            "مرادفات عربية إنجليزية لمصطلحين على الأقل.",
            "تصفية عمل بعد مرحلة بحث.",
          ],
          en: [
            "Arabic-English synonyms for at least two terms.",
            "Business filtering after the search stage.",
          ],
        },
        hint: {
          ar: "$search أولًا ثم $match و$limit و$project.",
          en: "$search first, then $match, $limit, $project.",
        },
        solution: {
          language: "javascript",
          code: '// Index: name+description (arabic + english analyzers),\n// synonyms: لابتوب<->laptop<->محمول, هاتف<->phone<->جوال,\n// autocomplete on name, fuzzy maxEdits 1.\ndb.products.aggregate([\n  { $search: { index: "products_search",\n      text: { query: "هاتف", path: ["name", "description"],\n              fuzzy: { maxEdits: 1 } } } },\n  { $match: { stock: { $gt: 0 }, price: { $lte: 1000 } } },\n  { $limit: 20 },\n  { $project: { name: 1, price: 1, score: { $meta: "searchScore" } } }\n])',
          explanation: {
            ar: "بحث عربي مرادفات وتصحيح ثم تصفية عمل.",
            en: "Arabic synonym typo-tolerant search, then business filtering.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: خطة ترحيل متجر SQL",
          en: "Exercise: SQL store migration plan",
        },
        prompt: {
          ar: "اكتب خطة ترحيل متجر SQL لمونغو: نمذجة ونسخ وكتابة مزدوجة وتحقق وقطع وتراجع، بمعايير نجاح رقمية.",
          en: "Write a SQL store to MongoDB migration plan: modeling, copy, dual write, verification, cutover, rollback, with numeric success criteria.",
        },
        requirements: {
          ar: [
            "تحقق عدّ ومجاميع مالية وعينات.",
            "قطع متدرج وتراجع جاهز بمعيار قرار.",
          ],
          en: [
            "Count, financial-total, and sample verification.",
            "Gradual cutover and ready rollback with a decision criterion.",
          ],
        },
        hint: {
          ar: "طلب ببنوده مضمّن وعميل مرجع ممتد نموذج الهدف.",
          en: "Order with embedded lines and extended customer reference is the target model.",
        },
        solution: {
          language: "javascript",
          code: "// 1) Remodel: orders embed lines + extended customer; products polymorphic.\n// 2) Historical copy + indexes + validation; verify counts and\n//    revenue totals match SQL to the cent on sampled months.\n// 3) Dual-write 1 week; nightly reconciliation diff = 0 required.\n// 4) Cutover 5% -> 25% -> 100% traffic, error/latency gates each step.\n// 5) Rollback: flip reads to SQL within 15 min if error rate > 1%\n//    or totals diverge; keep SQL read-only 30 days after success.",
          explanation: {
            ar: "ترحيل مخطط بتحقق رقمي وقطع متدرج وتراجع جاهز.",
            en: "Planned migration with numeric verification, gradual cutover, ready rollback.",
          },
        },
      },
    ],
    takeawaysAr: [
      "Atlas Search بحث كامل بمرادفات وتصحيح وصلة بجانب بياناتك.",
      "بحث متجهي دلالة بتضمينات جودتها جودة النتيجة.",
      "تدفقات تغيير تفاعل لحظي برمز استئناف وidempotency.",
      "ترحيل SQL إعادة نمذجة وتحقق وقطع متدرج لا نسخ جداول.",
      "كل أداة منظومة بقرار حاجة وجودة مقاسة.",
    ],
    takeawaysEn: [
      "Atlas Search is full search with synonyms, typo tolerance, and relevance beside your data.",
      "Vector search is semantics via embeddings whose quality is result quality.",
      "Change streams react in real time with resume tokens and idempotency.",
      "SQL migration is remodeling, verification, and gradual cutover, not table copying.",
      "Every ecosystem tool by measured need and quality.",
    ],
    glossary: [
      {
        term: "Atlas Search",
        definition: {
          ar: "بحث نصي كامل بمرادفات وتصحيح وصلة ومحللات لغة.",
          en: "Full-text search with synonyms, typo tolerance, relevance, analyzers.",
        },
      },
      {
        term: "Embedding",
        definition: {
          ar: "تضمين: متجه أرقام يمثل معنى نص أو صورة.",
          en: "A number vector representing text or image meaning.",
        },
      },
      {
        term: "Vector search",
        definition: {
          ar: "بحث متجهي: أقرب جيران بتشابه تضمينات.",
          en: "Nearest neighbors by embedding similarity.",
        },
      },
      {
        term: "Change stream",
        definition: {
          ar: "تدفق تغيير: اشتراك لحظي بأحداث كتابة.",
          en: "Real-time subscription to write events.",
        },
      },
      {
        term: "Resume token",
        definition: {
          ar: "رمز استئناف: موضع اشتراك يعيد من حيث توقف.",
          en: "Subscription position resuming where it stopped.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '// Sanad Academy — MongoDB demo: Atlas Search stage\ndb.products.aggregate([\n  { $search: { index: "products_search",\n      text: { query: "laptop", path: ["name", "description"],\n              fuzzy: { maxEdits: 1 } } } },\n  { $match: { stock: { $gt: 0 } } }, { $limit: 20 }\n])',
    quiz: [
      {
        questionAr:
          "بحث كتالوج يحتاج مرادفات عربية وتصحيح أخطاء وإكمالًا. الأداة؟",
        questionEn:
          "Catalog search needs Arabic synonyms, typo tolerance, and autocomplete. The tool?",
        optionsAr: [
          "فهرس نصي أساسي",
          "Atlas Search بمحللات ومرادفات وfuzzy",
          "$regex منتصف",
          "فرز أبجدي",
        ],
        optionsEn: [
          "Basic text index",
          "Atlas Search with analyzers, synonyms, and fuzzy",
          "Mid-string $regex",
          "Alphabetical sort",
        ],
        answer: 1,
        explanationAr: "بحث كامل الجودة له محرك مخصص بجانب البيانات.",
        explanationEn:
          "Quality full search has a dedicated engine beside the data.",
      },
      {
        questionAr: "منتجات تشبه وصف عميل بالمعنى رغم اختلاف الكلمات. الأداة؟",
        questionEn:
          "Products resembling a customer description in meaning despite different words. The tool?",
        optionsAr: [
          "$text كلمات",
          "فهرس فريد",
          "بحث متجهي بتضمينات وتشابه دلالي",
          "TTL",
        ],
        optionsEn: [
          "$text words",
          "Unique index",
          "Vector search with embeddings and semantic similarity",
          "TTL",
        ],
        answer: 2,
        explanationAr: "الدلالة تضمينات لا مطابقة كلمات.",
        explanationEn: "Semantics is embeddings, not word matching.",
      },
      {
        questionAr: "إشعار مستودع لحظي بكل طلب مدفوع بلا استطلاع دوري. الأداة؟",
        questionEn:
          "Instant warehouse notification per paid order without periodic polling. The tool?",
        optionsAr: [
          "cron كل دقيقة",
          "فهرس جزئي",
          "$lookup",
          "تدفق تغيير برمز استئناف ومعالجة idempotent",
        ],
        optionsEn: [
          "Cron every minute",
          "Partial index",
          "$lookup",
          "Change stream with resume token and idempotent handling",
        ],
        answer: 3,
        explanationAr: "أحداث كتابة لحظية من سجل العمليات بلا ضغط استطلاع.",
        explanationEn:
          "Real-time write events from the oplog without polling pressure.",
      },
      {
        questionAr:
          "ترحيل SQL بنسخ كل جدول مجموعة كما هو وقطع فوري كامل. الحكم؟",
        questionEn:
          "Migrating SQL by copying each table as a collection with instant full cutover. Verdict?",
        optionsAr: [
          "خطأ؛ إعادة نمذجة وتحقق مجاميع وكتابة مزدوجة وقطع متدرج وتراجع",
          "مثالي دائمًا",
          "أسرع بلا خطر",
          "يحتاج فهرسًا نصيًا فقط",
        ],
        optionsEn: [
          "Wrong; remodel, verify totals, dual-write, gradual cutover, rollback",
          "Always ideal",
          "Fastest with no risk",
          "Only needs a text index",
        ],
        answer: 0,
        explanationAr: "الترحيل الآمن مخطط ومجرب ومتدرج بمعايير رقمية.",
        explanationEn:
          "Safe migration is planned, rehearsed, gradual, with numeric criteria.",
      },
    ],
  },
  {
    slug: "capstone-production-data-layer",
    titleAr:
      "المشروع الختامي (Capstone): طبقة بيانات متجر إنتاجية كاملة بروبرك 100 نقطة",
    titleEn:
      "Capstone: a complete production store data layer with a 100-point rubric",
    summaryAr:
      "مشروع ختامي يجمع الكورس كله: صمم وابنِ طبقة بيانات متجر إلكتروني إنتاجية — نمذجة مضمّنة ومرجعية مبررة، وتحقق وفهارس ESR ومتخصصة، وتجميع تقارير وبحث، ومعاملات دفع ومخزون، وأمن أقل امتياز، ونسخ ومراقبة واستعادة مجربة — وقدمها بتوثيق وقياسات وروبرك تقييم 100 نقطة وشهادة إتمام.",
    summaryEn:
      "A capstone gathering the whole course: design and build a production e-commerce data layer—justified embedded and referenced modeling, validation, ESR and specialized indexes, reporting aggregation and search, payment and stock transactions, least-privilege security, backup, monitoring, and tested restore—presented with documentation, measurements, a 100-point rubric, and a completion certificate.",
    duration: "60 دقيقة",
    source: "https://www.mongodb.com/docs/manual/data-modeling/",
    prerequisitesAr: [
      "كل دروس الكورس: نمذجة واستعلام وتجميع وفهارس ومعاملات وتكامل ونسخ وتجزئة وأمن وتشغيل وبحث.",
      "متجرنا المرافق بمنتجات وعملاء وطلبات ومراجعات جاهز للتطوير لمشروع كامل.",
    ],
    prerequisitesEn: [
      "All course lessons: modeling, querying, aggregation, indexes, transactions, integration, replication, sharding, security, operations, and search.",
      "Our companion store with products, customers, orders, and reviews ready to grow into a full project.",
    ],
    objectivesAr: [
      "نمذجة متجر كامل بقرارات تضمين وإشارة موثقة بأنماط وصول.",
      "بناء تحقق وفهارس واستعلامات وتقارير وبحث مقاسة الأداء.",
      "معاملات دفع ومخزون آمنة من تزامن وحقن.",
      "أمن ونسخ ومراقبة واستعادة مجربة بخطة حادث.",
      "عرض مشروع بتوثيق وقياسات وتقييم ذاتي بروبرك 100.",
    ],
    objectivesEn: [
      "Model a complete store with documented embed/reference decisions by access patterns.",
      "Build validation, indexes, queries, reports, and search with measured performance.",
      "Payment and stock transactions safe from concurrency and injection.",
      "Security, backup, monitoring, and tested restore with an incident plan.",
      "Present the project with documentation, measurements, and 100-point self-assessment.",
    ],
    explanationAr: [
      "المشروع: طبقة بيانات متجر إلكتروني تخدم كتالوجًا وبحثًا وسلة وطلبات ودفعًا ومراجعات وتقارير إدارة وإشعارات مستودع. ابدأ بوثيقة أنماط وصول: أكثر عشرة استعلامات وكتابات حجمًا وتكرارًا، ثم نمذجة لكل مجموعة بقرار تضمين أو إشارة وسببه، وحدود نمو مصفوفات، وسياسة نسخ ولقطات. وثيقة التصميم نصف المشروع وتُقيَّم كما تُقيَّم الشيفرة.",
      "التنفيذ بطبقات قابلة للقياس: تحقق $jsonSchema وفهارس فريدة وESR ومتخصصة مبررة بسؤال لكل فهرس، واستعلامات مرقمة مغطاة حيث يناسب، وتجميع تقارير إيراد ومبيعات، وبحث كتالوج، ومعاملة إتمام شراء بمخزون ودفع، وتكامل Node آمن من حقن بأسرار بيئية. كل ادعاء أداء برقم explain قبل وبعد على حجم بيانات واقعي مولّد.",
      "التشغيل جزء من التسليم لا ملحق: حسابات أقل امتياز وسماح شبكي وTLS، ونسخ مجدول واستعادة مجربة موثقة بزمن وعدّ، ومراقبة تأخر نسخ واستعلامات بطيئة وتنبيهات بمالك، وخطة حادث حذف وسقوط. مشروع يعمل اليوم وينهار غدًا بلا خطة ليس إنتاجيًا مهما كانت شيفرته أنيقة.",
      "التقييم بروبرك 100 نقطة في جدول هذا الدرس: نمذجة وتصميم، واستعلام وفهارس وأداء، وتجميع وبحث، ومعاملات وأمن تكامل، وتشغيل ونسخ ومراقبة، وتوثيق وعرض. قيّم نفسك بصدق بأدلة لكل بند: وثيقة وقياس واختبار واستعادة. ومسارك التالي: هندسة بيانات وتحليلها، وPostgreSQL للمقارنة العميقة، وشهادات MongoDB المهنية، وبناء مشروع ثانٍ بمجال مختلف كمنصة تعليم.",
    ],
    explanationEn: [
      "The project: an e-commerce data layer serving catalog, search, cart, orders, payment, reviews, admin reports, and warehouse notifications. Start with an access-pattern document: the ten largest and most frequent queries and writes, then modeling per collection with embed-or-reference decisions and reasons, array growth bounds, and copy and snapshot policy. The design document is half the project and is graded like code.",
      "Implementation in measurable layers: $jsonSchema validation, unique, ESR, and specialized indexes each justified by a question, paginated covered queries where fitting, revenue and sales reporting aggregation, catalog search, a checkout transaction with stock and payment, and injection-safe Node integration with environment secrets. Every performance claim backed by before-and-after explain numbers on generated realistic data volume.",
      "Operations are part of the deliverable, not an appendix: least-privilege accounts, network allowlist and TLS, scheduled backup with documented tested restore by time and counts, replication-lag and slow-query monitoring with owned alerts, and a deletion-and-failure incident plan. A project working today and collapsing tomorrow without a plan is not production, however elegant its code.",
      "Assessment uses the 100-point rubric in this lesson's table: modeling and design, querying, indexes and performance, aggregation and search, transactions and integration security, operations, backup and monitoring, documentation and presentation. Grade yourself honestly with evidence per item: document, measurement, test, restore. Your next path: data engineering and analysis, PostgreSQL for deep comparison, MongoDB professional certifications, and a second project in a different domain like a learning platform.",
    ],
    sections: [
      {
        title: {
          ar: "وثيقة تصميم وأنماط وصول أولًا",
          en: "Design document and access patterns first",
        },
        paragraphs: {
          ar: [
            "اكتب أنماط الوصول العشرة ونمذجة كل مجموعة وقراراتها وحدود نموها وسياسة لقطاتها قبل أي شيفرة. راجع الوثيقة بسؤال لكل مصفوفة: أقصى حجم؟ ولكل نسخة: لقطة أم تحديث؟ ولكل استعلام رئيسي: فهرسه؟",
            "ولّد بيانات واقعية الحجم: مئة ألف منتج ومليون طلب على الأقل للقياس، بتوزيع يشبه الحقيقة لا قيمًا متطابقة تخدع الفهارس.",
          ],
          en: [
            "Write the ten access patterns, per-collection modeling and decisions, growth bounds, and snapshot policy before any code. Review the document asking every array its maximum size, every copy snapshot-or-update, and every main query its index.",
            "Generate realistic-volume data: at least a hundred thousand products and a million orders for measurement, with truth-like distribution, not identical values deceiving indexes.",
          ],
        },
        code: {
          language: "javascript",
          snippet:
            "// Design doc outline (deliverable #1):\n// Access patterns (top 10 by volume/frequency)\n// Collections: products(polymorphic) customers orders(embed lines,\n//   extended customer) reviews(reference+subset) payments sessions(TTL)\n// Per collection: shape, embed/reference + why, array bounds,\n//   snapshot policy, validation, indexes per query, shard key if needed",
          explanation: {
            ar: "مخطط وثيقة تصميم تُقيَّم كنصف المشروع.",
            en: "Design document outline graded as half the project.",
          },
          expectedOutput: "design document ready for review",
        },
        table: {
          title: {
            ar: "روبرك المشروع الختامي — 100 نقطة",
            en: "Capstone rubric — 100 points",
          },
          headers: {
            ar: ["الحالة", "الاختيار", "لماذا"],
            en: ["Situation", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "نمذجة وتصميم بأنماط وصول وقرارات موثقة",
                "20 نقطة",
                "وثيقة تصميم وحدود نمو وسياسة لقطات",
              ],
              cellsEn: [
                "Modeling and design by access patterns, documented decisions",
                "20 points",
                "Design document, growth bounds, snapshot policy",
              ],
            },
            {
              cellsAr: [
                "استعلام وفهارس وأداء مقاس وتحقق مخطط",
                "20 نقطة",
                "explain قبل وبعد ورفض تحقق مجرب",
              ],
              cellsEn: [
                "Querying, indexes, measured performance, schema validation",
                "20 points",
                "Before/after explain, tested validation rejection",
              ],
            },
            {
              cellsAr: [
                "تجميع تقارير وبحث كتالوج صحيح المجاميع",
                "15 نقطة",
                "مجاميع مطابقة لحساب مستقل",
              ],
              cellsEn: [
                "Reporting aggregation and catalog search with correct totals",
                "15 points",
                "Totals matching independent calculation",
              ],
            },
            {
              cellsAr: [
                "معاملات دفع ومخزون وأمن تكامل وحقن",
                "20 نقطة",
                "محاكاة تزامن ورفض حقن مجربان",
              ],
              cellsEn: [
                "Payment/stock transactions, integration security, injection",
                "20 points",
                "Tested concurrency simulation and injection rejection",
              ],
            },
            {
              cellsAr: [
                "تشغيل: نسخ واستعادة مجربة ومراقبة وخطة حادث",
                "15 نقطة",
                "سجل استعادة بعدّ وزمن وتنبيهات بمالك",
              ],
              cellsEn: [
                "Operations: backup, tested restore, monitoring, incident plan",
                "15 points",
                "Restore log with counts/time, owned alerts",
              ],
            },
            {
              cellsAr: [
                "توثيق وعرض وتقييم ذاتي صادق بالأدلة",
                "10 نقاط",
                "عرض مرتب ودليل لكل بند",
              ],
              cellsEn: [
                "Documentation, presentation, honest evidence-based self-grade",
                "10 points",
                "Neat presentation, evidence per item",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: قياس على حجم واقعي",
            en: "Tip: measure at realistic volume",
          },
          body: {
            ar: "كل قياس أداء في المشروع على بيانات مولّدة بحجم إنتاجي وتوزيع واقعي، وإلا فالأرقام زخرفة لا دليل.",
            en: "Every project performance measurement on generated production volume with realistic distribution, or the numbers are decoration, not evidence.",
          },
        },
      },
      {
        title: {
          ar: "بناء وقياس وأمن وتشغيل",
          en: "Build, measure, secure, operate",
        },
        paragraphs: {
          ar: [
            "نفّذ بترتيب طبقات واختبر كل طبقة: تحقق يرفض مخالفًا، وفهارس تخدم استعلامات مقاسة، وتقارير مجاميعها تطابق حسابًا مستقلًا، ومعاملة شراء لا تبيع فوق مخزون تحت تزامن محاكى، وحقن مرفوض بأنواع صارمة.",
            "أمن وتشغيل بأدلة: حسابات أقل امتياز مجربة رفضًا، وسماح شبكي مختبر، واستعادة معزولة بعدّ وزمن، وتنبيه تأخر نسخ يصل مالكه. ادعاء بلا دليل لا نقاط له في الروبرك.",
          ],
          en: [
            "Implement in layers and test each: validation rejecting violations, indexes serving measured queries, reports whose totals match independent calculation, a checkout transaction never overselling under simulated concurrency, and injection rejected by strict types.",
            "Security and operations with evidence: least-privilege accounts tested by rejection, network allowlist tested, isolated restore with counts and time, and a lag alert reaching its owner. A claim without evidence earns no rubric points.",
          ],
        },
        code: {
          language: "javascript",
          snippet:
            "// Evidence checklist (deliverable #2):\n// [ ] validation rejects bad product/order (test output)\n// [ ] explain before/after per main query (examined vs returned)\n// [ ] report totals match independent calculation\n// [ ] concurrent checkout never oversells (simulation result)\n// [ ] injection payloads rejected 400 (test output)\n// [ ] restore test: counts + duration vs RTO\n// [ ] alerts fire to owner (lag, disk, slow query)",
          explanation: {
            ar: "قائمة أدلة قابلة للفحص لكل ادعاء مشروع.",
            en: "A checkable evidence list for every project claim.",
          },
          expectedOutput: "evidence attached per rubric item",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: عرض بلا قياسات",
            en: "Warning: presentation without measurements",
          },
          body: {
            ar: "شرائح جميلة وأرقام غائبة تعني مشروعًا غير مقاس. كل بند روبرك بدليل: وثيقة أو رقم أو اختبار.",
            en: "Pretty slides with absent numbers mean an unmeasured project. Every rubric item with evidence: document, number, or test.",
          },
        },
      },
      {
        title: {
          ar: "روبرك 100 ومسار تالٍ وشهادة",
          en: "100-point rubric, next path, certificate",
        },
        paragraphs: {
          ar: [
            "قيّم نفسك بالجدول التالي بصدق واجمع نقاطك وحدد أضعف بندين لخطة تحسين أسبوعين. اجتياز بوابات الوحدات 60% والمشروع بدرجة قوية يؤهلان شهادة إتمام الكورس في المنصة.",
            "مسارك التالي باختيار هدف: هندسة بيانات لخطوط معالجة، أو PostgreSQL لعمق علائقي مقارن، أو شهادة MongoDB مهنية لسوق عمل، أو مشروع ثانٍ بمجال جديد يثبت نقل المهارة.",
          ],
          en: [
            "Grade yourself honestly with the following table, total your points, and identify your two weakest items for a two-week improvement plan. Passing unit gates at 60% and a strong project qualify you for the course completion certificate on the platform.",
            "Your next path by goal: data engineering for pipelines, PostgreSQL for comparative relational depth, a MongoDB professional certification for the job market, or a second project in a new domain proving skill transfer.",
          ],
        },
        code: {
          language: "javascript",
          snippet:
            "// Self-assessment: score each rubric row with evidence link,\n// total /100, weakest two rows -> two-week improvement plan,\n// then final exam + certificate. Portfolio: design doc,\n// code repo, measurement report, restore log.",
          explanation: {
            ar: "تقييم ذاتي موثق بالأدلة وخطة تحسين ومعرض أعمال.",
            en: "Evidence-documented self-assessment, improvement plan, portfolio.",
          },
          expectedOutput: "score /100 with evidence per row",
        },
        callout: {
          kind: "note",
          title: { ar: "ملاحظة: معرض أعمالك", en: "Note: your portfolio" },
          body: {
            ar: "وثيقة تصميم وقياسات واستعادة مجربة تثبت مهارة إنتاجية أكثر من شهادة وحدها. انشرها مرتبة في معرض أعمالك.",
            en: "A design document, measurements, and tested restore prove production skill more than a certificate alone. Publish them neatly in your portfolio.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: شيفرة قبل وثيقة تصميم",
          en: "Mistake: code before design document",
        },
        body: {
          ar: "نمذجة مرتجلة تظهر كلفتها في كل استعلام لاحق. أنماط وصول وقرارات موثقة أولًا.",
          en: "Improvised modeling shows its cost in every later query. Access patterns and documented decisions first.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: قياس على بيانات لعبة",
          en: "Mistake: measuring on toy data",
        },
        body: {
          ar: "أرقام سريعة كاذبة تنهار إنتاجيًا. حجم واقعي وتوزيع حقيقي للقياس.",
          en: "False fast numbers collapsing in production. Realistic volume and distribution for measurement.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تشغيل ملحق أخير",
          en: "Mistake: operations as a final appendix",
        },
        body: {
          ar: "نسخ وأمن ومراقبة بعد الإطلاق يعني إطلاقًا مكشوفًا. التشغيل جزء تسليم من اليوم الأول.",
          en: "Backup, security, and monitoring after launch means an exposed launch. Operations are deliverable from day one.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: وثيقة تصميم متجرك",
          en: "Exercise: your store design document",
        },
        prompt: {
          ar: "اكتب وثيقة تصميم مشروعك: أنماط وصول عشرة ونمذجة مجموعات وقرارات وحدود نمو وفهارس لكل استعلام رئيسي.",
          en: "Write your project design document: ten access patterns, collection modeling, decisions, growth bounds, and indexes per main query.",
        },
        requirements: {
          ar: ["قرار مبرر لكل علاقة رئيسية.", "فهرس مسمى لكل استعلام رئيسي."],
          en: [
            "Justified decision per main relationship.",
            "A named index per main query.",
          ],
        },
        hint: {
          ar: "ابدأ بصفحة منتج وقائمة فئة وطلبات عميل وإتمام شراء وتقرير إيراد.",
          en: "Start with product page, category list, customer orders, checkout, revenue report.",
        },
        solution: {
          language: "javascript",
          code: "// Access patterns: product by sku; category list sorted price;\n// search Arabic/English; customer orders newest; checkout;\n// revenue by month; top products; reviews page; stock alerts;\n// warehouse paid-order feed.\n// Modeling: products polymorphic+subset reviews; orders embed lines\n// + extended customer; reviews/payments referenced; sessions TTL.\n// Indexes: sku unique; (category,price,name); text/search index;\n// (customer.id,status,createdAt); tags multikey; expiresAt TTL.",
          explanation: {
            ar: "وثيقة تصميم تربط كل قرار بنمط وصول وفهرس.",
            en: "A design document binding every decision to an access pattern and index.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تقييم ذاتي وخطة تحسين",
          en: "Exercise: self-grade and improvement plan",
        },
        prompt: {
          ar: "قيّم مشروعك بروبرك الدرس بندًا بندًا بدليل لكل درجة، واجمع المجموع، واكتب خطة أسبوعين لأضعف بندين.",
          en: "Grade your project by the lesson rubric item by item with evidence per score, total it, and write a two-week plan for the two weakest items.",
        },
        requirements: {
          ar: ["دليل مرفق لكل درجة لا انطباع.", "خطة تحسين بمهام وقياس نجاح."],
          en: [
            "Evidence attached per score, not impressions.",
            "Improvement plan with tasks and success measurement.",
          ],
        },
        hint: {
          ar: "درجة بلا دليل صفر حتى يظهر الدليل.",
          en: "A score without evidence is zero until evidence appears.",
        },
        solution: {
          language: "javascript",
          code: "// Example: modeling 17/20 (doc link), query/index 16/20 (explain),\n// aggregation/search 12/15 (totals check), transactions/security\n// 18/20 (concurrency + injection tests), operations 10/15\n// (restore log, alerts partial), docs 8/10. Total 81/100.\n// Weakest: operations + aggregation -> week 1: alert runbooks +\n// restore rehearsal; week 2: report reconciliation automation.",
          explanation: {
            ar: "تقييم صادق بالأدلة يتحول لخطة تحسين قابلة للقياس.",
            en: "Honest evidence-based grading turning into a measurable improvement plan.",
          },
        },
      },
    ],
    takeawaysAr: [
      "وثيقة تصميم بأنماط وصول نصف المشروع وتُقيَّم كالشيفرة.",
      "كل ادعاء أداء وأمن وتشغيل بدليل مقاس أو مجرب.",
      "روبرك 100: تصميم واستعلام وتجميع ومعاملات وتشغيل وتوثيق.",
      "قياس على حجم واقعي وتوزيع حقيقي لا بيانات لعبة.",
      "مسار تالٍ: هندسة بيانات أو PostgreSQL أو شهادة مهنية أو مشروع ثانٍ.",
    ],
    takeawaysEn: [
      "A design document by access patterns is half the project, graded like code.",
      "Every performance, security, and operations claim with measured or tested evidence.",
      "100-point rubric: design, querying, aggregation, transactions, operations, documentation.",
      "Measure at realistic volume and distribution, not toy data.",
      "Next path: data engineering, PostgreSQL, professional certification, or a second project.",
    ],
    glossary: [
      {
        term: "Capstone",
        definition: {
          ar: "مشروع ختامي: بناء متكامل يجمع مهارات الكورس كلها.",
          en: "An integrated build gathering all course skills.",
        },
      },
      {
        term: "Rubric",
        definition: {
          ar: "روبرك: معايير تقييم موزعة نقاطًا بأدلة مطلوبة.",
          en: "Grading criteria distributed in points with required evidence.",
        },
      },
      {
        term: "Access pattern document",
        definition: {
          ar: "وثيقة أنماط وصول: استعلامات وكتابات رئيسية تقود التصميم.",
          en: "Main queries and writes driving the design.",
        },
      },
      {
        term: "Evidence-based grading",
        definition: {
          ar: "تقييم بالأدلة: درجة مقابل وثيقة أو قياس أو اختبار.",
          en: "A score against a document, measurement, or test.",
        },
      },
      {
        term: "Portfolio",
        definition: {
          ar: "معرض أعمال: تصميم وقياسات ومشروع يثبت مهارة إنتاجية.",
          en: "Design, measurements, and project proving production skill.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "// Sanad Academy — MongoDB capstone: production store data layer\n// Design doc -> validation + indexes -> reports/search ->\n// checkout transaction -> security -> backup/restore evidence\n// Rubric: 20 design + 20 query/index + 15 aggregation/search\n//       + 20 transactions/security + 15 operations + 10 docs = 100",
    quiz: [
      {
        questionAr: "مشروع متجر بلا وثيقة أنماط وصول ونمذجة مرتجلة. أكبر خطر؟",
        questionEn:
          "A store project with no access-pattern document and improvised modeling. Biggest risk?",
        optionsAr: [
          "بطء كتابة شيفرة فقط",
          "قرارات تضمين وفهارس عشوائية تظهر كلفتها في كل استعلام وتشغيل لاحق",
          "اسم مشروع ضعيف",
          "ألوان واجهة",
        ],
        optionsEn: [
          "Only slower coding",
          "Random embed and index decisions whose cost appears in every later query and operation",
          "Weak project name",
          "UI colors",
        ],
        answer: 1,
        explanationAr:
          "التصميم بأنماط وصول يقود النمذجة والفهارس والتشغيل معًا.",
        explanationEn:
          "Access-pattern design drives modeling, indexes, and operations together.",
      },
      {
        questionAr: "ادعاء أداء مشروع على عشرة منتجات تجريبية. الحكم؟",
        questionEn:
          "A project performance claim on ten test products. Verdict?",
        optionsAr: [
          "دليل كافٍ",
          "يُقبل بلا قياس",
          "رقم زخرفي؛ القياس بحجم واقعي وتوزيع حقيقي وexplain قبل وبعد",
          "يحتاج فهرسًا نصيًا",
        ],
        optionsEn: [
          "Sufficient evidence",
          "Accepted without measurement",
          "A decorative number; measure at realistic volume and distribution with before/after explain",
          "Needs a text index",
        ],
        answer: 2,
        explanationAr: "بيانات لعبة تخفي كل مشاكل أداء إنتاجية.",
        explanationEn: "Toy data hides every production performance problem.",
      },
      {
        questionAr:
          "روبرك مشروع: بند تشغيل بلا سجل استعادة ولا تنبيه مجرب. الدرجة المستحقة؟",
        questionEn:
          "Rubric operations item with no restore log and no tested alert. Deserved score?",
        optionsAr: [
          "كاملة بالنية",
          "نصف تلقائيًا",
          "أعلى درجة",
          "قريبة من صفر حتى يظهر دليل مجرب",
        ],
        optionsEn: [
          "Full by intention",
          "Half automatically",
          "Top score",
          "Near zero until tested evidence appears",
        ],
        answer: 3,
        explanationAr: "التقييم بالأدلة: ادعاء بلا دليل لا نقاط له.",
        explanationEn:
          "Evidence-based grading: a claim without evidence earns no points.",
      },
      {
        questionAr: "مجموع روبرك المشروع وتوزيعه الصحيح؟",
        questionEn: "The capstone rubric total and correct distribution?",
        optionsAr: [
          "100: تصميم 20 واستعلام/فهارس 20 وتجميع/بحث 15 ومعاملات/أمن 20 وتشغيل 15 وتوثيق 10",
          "50 بلا توزيع",
          "100 كلها شيفرة",
          "60 بوابة فقط",
        ],
        optionsEn: [
          "100: design 20, query/index 20, aggregation/search 15, transactions/security 20, operations 15, docs 10",
          "50 undistributed",
          "100 all code",
          "60 gate only",
        ],
        answer: 0,
        explanationAr: "روبرك متوازن يجعل التصميم والتشغيل بقدر الشيفرة.",
        explanationEn:
          "A balanced rubric weights design and operations alongside code.",
      },
    ],
  },
];
