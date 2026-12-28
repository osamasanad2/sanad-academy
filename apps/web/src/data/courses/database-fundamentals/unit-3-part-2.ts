import type { CourseLesson } from "@/data/course-types";

export const databaseUnit3Part2Lessons: CourseLesson[] = [
  {
    slug: "database-operations-ha-migrations-monitoring",
    titleAr:
      "تشغيل قواعد البيانات (Database Operations): توافر عالٍ (High Availability) وترحيلات (Migrations) ومراقبة (Monitoring)",
    titleEn:
      "Database operations: high availability, migrations, and monitoring",
    summaryAr:
      "إبقاء عيادة تعمل كل يوم: تجميع اتصالات، ترحيلات مخطط آمنة بلا توقف، نسخ وتجاوز فشل، مراقبة مؤشرات ذهبية وإنذارات، صيانة انتفاخ وفهارس، وخطة حادث مجربة قبل وقوعه.",
    summaryEn:
      "Keeping a clinic running daily: connection pooling, safe zero-downtime schema migrations, replication and failover, golden-signal monitoring and alerts, bloat and index maintenance, and an incident plan practiced before it happens.",
    duration: "65 دقيقة",
    source: "https://www.postgresql.org/docs/current/high-availability.html",
    prerequisitesAr: ["نسخ واسترجاع وأمن صفوف وصلاحيات."],
    prerequisitesEn: ["Replication, recovery, row security, and privileges."],
    objectivesAr: [
      "ضبط تجميع اتصالات يمنع إغراق القاعدة باتصالات تطبيق.",
      "تنفيذ ترحيل مخطط توسعي آمن بلا توقف طويل.",
      "تصميم تجاوز فشل بنسخة احتياطية ساخنة وانتخاب آمن.",
      "مراقبة مؤشرات ذهبية وإنذار قابل للتصرف.",
      "صيانة انتفاخ وفهارس وإحصائيات بجدول موثق.",
    ],
    objectivesEn: [
      "Configure connection pooling preventing app connection flooding.",
      "Execute safe expand-style schema migration without long downtime.",
      "Design failover with hot standby and safe election.",
      "Monitor golden signals with actionable alerts.",
      "Maintain bloat, indexes, and statistics on a documented schedule.",
    ],
    explanationAr: [
      "كل اتصال قاعدة عملية وذاكرة؛ ألف نسخة تطبيق باتصال مباشر تغرق القاعدة. مجمع اتصالات (Connection Pooling) يشارك اتصالات محدودة بين طلبات كثيرة بمهلات وحدود، فيحمي القاعدة من نجاح التطبيق نفسه.",
      "ترحيل مخطط آمن نمط توسع وانكماش (Expand and Contract): أضف عمودًا جديدًا قابلًا للفراغ، اكتب للقديم والجديد معًا، املأ تاريخيًا دفعات، حوّل قراءة، ثم احذف قديمًا لاحقًا. ترحيل واحد ضخم يقفل جدولًا في ذروة مقامرة توقف.",
      "توافر عالٍ (High Availability) نسخة احتياطية ساخنة تستقبل سجلًا باستمرار وتترقى عند عطل قائد بانتخاب يمنع قائدين، ونقطة اتصال ثابتة توجه تطبيقًا لقائد جديد. تجاوز فشل غير مجرب بتمرين دوري وعد نظري.",
      "مراقبة مؤشرات ذهبية: زمن استجابة وحركة وأخطاء وتشبع موارد، إضافة تأخر نسخ وأطول معاملة وانتفاخ ونسبة ذاكرة ومساحة قرص متوقعة النفاد. إنذار قابل للتصرف يقول ما حدث وأثره وخطوة أولى، لا ضجيج يعود الفريق تجاهله.",
    ],
    explanationEn: [
      "Each database connection is a process and memory; a thousand app instances connecting directly flood the database. Connection pooling shares limited connections among many requests with timeouts and bounds, protecting the database from the application's own success.",
      "Safe schema migration follows expand and contract: add new nullable column, dual-write old and new, backfill history in batches, switch reads, drop old later. One huge migration locking a table at peak is downtime gambling.",
      "High availability is a hot standby continuously receiving the log and promoting on leader failure via election preventing two leaders, with a stable endpoint routing apps to the new leader. Untested failover by periodic drill is a theoretical promise.",
      "Golden-signal monitoring: latency, traffic, errors, resource saturation, plus replication lag, longest transaction, bloat, cache ratio, and projected disk exhaustion. An actionable alert states what happened, impact, and first step—not noise training the team to ignore it.",
    ],
    sections: [
      {
        title: {
          ar: "تجميع اتصالات يحمي من النجاح",
          en: "Pooling protects from success",
        },
        paragraphs: {
          ar: [
            "حملة تسجيل تجلب ألف طلب متزامن؛ مجمع بحد خمسين اتصال قاعدة يصف الباقي بمهلة واضحة بدل انهيار قاعدة تحت ألف عملية. حدود ومهلات ورفض مهذب خير من موت جماعي.",
            "معاملة طويلة تحجز اتصال مجمع نادرًا؛ مهلات استعلام ومعاملة في التطبيق والقاعدة معًا تحرر الموارد قبل تكدسها.",
          ],
          en: [
            "A registration campaign brings a thousand concurrent requests; a pool capped at fifty database connections queues the rest with clear timeout instead of database collapse under a thousand processes. Bounds, timeouts, and polite rejection beat collective death.",
            "A long transaction hoards a scarce pooled connection; statement and transaction timeouts in app and database together free resources before pileup.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "App instances (1000 requests) -> Connection pool (max 50, queue + timeout)\n                              -> Database (50 active connections)\nProtects database memory/CPU from connection flood.",
          explanation: {
            ar: "مجمع محدود بين تطبيق متوسع وقاعدة محمية.",
            en: "Bounded pool between scaling app and protected database.",
          },
          expectedOutput: "Queue with timeout beats collapse.",
        },
        table: {
          title: {
            ar: "قرار: تشغيل لأي خطر؟",
            en: "Decision: operations for which danger?",
          },
          headers: {
            ar: ["الخطر", "الآلية", "المؤشر"],
            en: ["Danger", "Mechanism", "Signal"],
          },
          rows: [
            {
              cellsAr: [
                "إغراق اتصالات",
                "تجميع بحد ومهلة",
                "اتصالات نشطة وانتظار مجمع",
              ],
              cellsEn: [
                "Connection flood",
                "Bounded pooling with timeout",
                "Active connections, pool wait",
              ],
            },
            {
              cellsAr: [
                "ترحيل يقفل ذروة",
                "توسع وانكماش دفعات",
                "زمن قفل وصفوف مملوءة",
              ],
              cellsEn: [
                "Migration locks peak",
                "Expand-contract in batches",
                "Lock time, backfilled rows",
              ],
            },
            {
              cellsAr: [
                "عطل قائد",
                "احتياطية ساخنة وانتخاب",
                "تأخر نسخ وزمن تجاوز",
              ],
              cellsEn: [
                "Leader failure",
                "Hot standby and election",
                "Replication lag, failover time",
              ],
            },
            {
              cellsAr: [
                "قرص يمتلئ صامتًا",
                "مراقبة توقع نفاد وإنذار",
                "أيام متبقية بمعدل نمو",
              ],
              cellsEn: [
                "Disk silently fills",
                "Exhaustion forecast and alert",
                "Days left at growth rate",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: بلا حد اتصالات",
            en: "Warning: no connection bound",
          },
          body: {
            ar: "توسع تطبيق أفقي بلا مجمع يحول نجاحًا تسويقيًا إلى عطل قاعدة؛ حد ومهلة من اليوم الأول.",
            en: "Horizontal app scaling without pooling turns marketing success into database outage; bound and timeout from day one.",
          },
        },
      },
      {
        title: {
          ar: "ترحيل توسع وانكماش آمن",
          en: "Safe expand-and-contract migration",
        },
        paragraphs: {
          ar: [
            "تقسيم اسم مريض لاسم أول وأخير: أضف عمودين، اكتب ثلاثيًا مؤقتًا، املأ دفعات صغيرة بلا قفل طويل، تحقق مجاميع، حوّل قراءة، وبعد استقرار احذف قديمًا في ترحيل منفصل.",
            "كل ترحيل قابل للتراجع أو تقدم آمن موثق، ويختبر على نسخة بحجم إنتاج قبل نافذة تنفيذ، بزمن قفل مقاس لا مفترض.",
          ],
          en: [
            "Splitting patient name into first and last: add two columns, temporarily triple-write, backfill in small batches without long locks, verify counts, switch reads, and after stability drop old in a separate migration.",
            "Every migration is reversible or safely forward-only documented, tested on a production-size copy before the execution window, with measured lock time not assumed.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "-- Expand: add new columns, keep old working\nALTER TABLE patients ADD COLUMN first_name TEXT;\nALTER TABLE patients ADD COLUMN last_name TEXT;\n-- Backfill in small batches, dual-write in app, verify counts,\n-- switch reads, then contract in a later migration:\n-- ALTER TABLE patients DROP COLUMN full_name;",
          explanation: {
            ar: "توسع آمن ثم انكماش لاحق منفصل.",
            en: "Safe expansion, later separate contraction.",
          },
          expectedOutput: "No long lock, old app keeps working.",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: ترحيل صغير قابل للعكس",
            en: "Tip: small reversible migrations",
          },
          body: {
            ar: "خطوات صغيرة مختبرة بحجم واقعي خير من ترحيل بطولي واحد ليلة إطلاق.",
            en: "Small steps tested at realistic volume beat one heroic launch-night migration.",
          },
        },
      },
      {
        title: {
          ar: "مراقبة وإنذار وحادث مجرب",
          en: "Monitoring, alerts, and practiced incidents",
        },
        paragraphs: {
          ar: [
            "لوحة مؤشرات ذهبية وتأخر نسخ وأطول معاملة ومساحة متوقعة، وإنذارات بأثر وخطوة أولى ومالك. تمرين حادث ربع سنوي: قائد يسقط ونسخة تترقى وتطبيق يتصل من نقطة ثابتة بزمن مقاس.",
            "بعد حادث مراجعة بلا لوم توثق سببًا جذريًا وإصلاحًا نظاميًا ومالكًا وتاريخًا؛ حادث يتكرر بنفس السبب فشل تعلم لا قدر.",
          ],
          en: [
            "Golden-signal dashboard plus replication lag, longest transaction, projected disk; alerts with impact, first step, and owner. Quarterly incident drill: leader falls, standby promotes, app reconnects via stable endpoint, time measured.",
            "After an incident, blameless review documents root cause, systemic fix, owner, and date; an incident repeating for the same cause is learning failure, not fate.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Alerts (actionable):\n- Replication lag > 30s for 5m -> check standby/network, owner: on-call\n- Disk forecast < 14 days -> expand or archive, owner: platform\n- Longest transaction > 10m -> identify session, owner: app team",
          explanation: {
            ar: "إنذارات بأثر وخطوة أولى ومالك واضح.",
            en: "Alerts with impact, first step, and clear owner.",
          },
          expectedOutput: "Signal teams act on, not noise they mute.",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: تجاوز فشل يُمارس لا يُفترض",
            en: "Note: failover is practiced, not assumed",
          },
          body: {
            ar: "تمرين دوري بزمن مقاس يكشف نقطة اتصال وصلاحيات ونسخًا متأخرة قبل حادث حقيقي.",
            en: "Periodic drill with measured time reveals endpoint, permission, and lag issues before a real incident.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: ترحيل ضخم يقفل جدول ذروة",
          en: "Mistake: huge migration locking peak table",
        },
        body: {
          ar: "توقف حجوزات لترحيل غير مختبر بحجم واقعي؛ توسع وانكماش دفعات صغيرة.",
          en: "Booking downtime for migration untested at realistic volume; expand-contract in small batches.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: إنذارات ضجيج بلا مالك",
          en: "Mistake: noisy alerts without owner",
        },
        body: {
          ar: "فريق يكتم كل شيء فيفوت الحقيقي؛ إنذار قليل قابل للتصرف بأثر وخطوة.",
          en: "Team mutes everything missing the real one; few actionable alerts with impact and step.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: احتياطية لم تجرب ترقيتها",
          en: "Mistake: standby never test-promoted",
        },
        body: {
          ar: "يوم عطل قائد تكتشف صلاحيات ونقطة اتصال مكسورة؛ تمرين تجاوز دوري مقاس.",
          en: "Leader-failure day reveals broken permissions and endpoint; periodic measured failover drill.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: خطة ترحيل تقسيم اسم",
          en: "Exercise: name-split migration plan",
        },
        prompt: {
          ar: "اكتب خطة توسع وانكماش لتقسيم full_name مع كتابة مزدوجة وملء دفعات وتحقق وتراجع لكل مرحلة.",
          en: "Write expand-contract plan splitting full_name with dual-write, batched backfill, verification, and rollback per stage.",
        },
        requirements: {
          ar: ["زمن قفل مقاس على نسخة واقعية."],
          en: ["Measured lock time on realistic copy."],
        },
        hint: {
          ar: "قديم يعمل حتى تستقر قراءة جديدة.",
          en: "Old keeps working until new reads stabilize.",
        },
        solution: {
          language: "text",
          code: "1 Expand columns (fast, nullable). 2 Dual-write app release.\n3 Backfill batches of 1000 with pauses; verify null counts -> 0.\n4 Switch reads; monitor errors. 5 Contract drop old later.\nRollback: before step 4 revert reads; after, forward-fix documented.",
          explanation: {
            ar: "مراحل صغيرة كل منها قابلة للتراجع أو تقدم آمن.",
            en: "Small stages each reversible or safely forward.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: إنذارات عيادة قابلة للتصرف",
          en: "Exercise: actionable clinic alerts",
        },
        prompt: {
          ar: "صمم أربعة إنذارات: تأخر نسخ وقرص ومعاملة طويلة وأخطاء حجز، بعتبة وأثر وخطوة أولى ومالك لكل.",
          en: "Design four alerts: replication lag, disk, long transaction, booking errors, with threshold, impact, first step, owner each.",
        },
        requirements: {
          ar: ["لا إنذار بلا مالك وخطوة."],
          en: ["No alert without owner and step."],
        },
        hint: {
          ar: "عتبة من أثر عمل لا رقم عشوائي.",
          en: "Threshold from business impact, not random number.",
        },
        solution: {
          language: "text",
          code: "Lag>30s/5m: stale reads risk; check standby; owner on-call.\nDisk<14d forecast: outage ahead; expand/archive; owner platform.\nTxn>10m: locks/bloat; identify session; owner app.\nBooking errors>2%/5m: patients affected; check deploy/DB; owner on-call.",
          explanation: {
            ar: "إنذار يقول أثرًا وخطوة ومالكًا.",
            en: "Alert stating impact, step, and owner.",
          },
        },
      },
    ],
    takeawaysAr: [
      "تجميع اتصالات محدود يحمي قاعدة من نجاح تطبيق.",
      "ترحيل توسع وانكماش صغير مختبر بلا قفل ذروة.",
      "توافر عالٍ احتياطية ساخنة وانتخاب ونقطة ثابتة مجربة.",
      "مؤشرات ذهبية وإنذار قابل للتصرف بمالك وخطوة.",
      "حادث يراجع بلا لوم ويصلح نظاميًا بمالك وتاريخ.",
    ],
    takeawaysEn: [
      "Bounded pooling protects database from app success.",
      "Expand-contract migration small and tested without peak locks.",
      "High availability is hot standby, election, stable endpoint, practiced.",
      "Golden signals and actionable alerts with owner and step.",
      "Incidents reviewed blamelessly, fixed systemically with owner and date.",
    ],
    glossary: [
      {
        term: "Connection pooling",
        definition: {
          ar: "تجميع اتصالات محدودة مشتركة بمهلات.",
          en: "Sharing bounded connections with timeouts.",
        },
      },
      {
        term: "Expand and contract",
        definition: {
          ar: "ترحيل توسع ثم انكماش آمن مرحلي.",
          en: "Phased safe expansion then contraction migration.",
        },
      },
      {
        term: "Hot standby",
        definition: {
          ar: "نسخة احتياطية ساخنة جاهزة ترقية فورية.",
          en: "Standby ready for immediate promotion.",
        },
      },
      {
        term: "Failover",
        definition: {
          ar: "تجاوز فشل بترقية احتياطية لقائد.",
          en: "Promoting standby to leader on failure.",
        },
      },
      {
        term: "Golden signals",
        definition: {
          ar: "مؤشرات زمن وحركة وأخطاء وتشبع.",
          en: "Latency, traffic, errors, saturation signals.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "-- Sanad Academy — Database Fundamentals demo: safe expand migration\nCREATE TABLE patients (id INTEGER PRIMARY KEY, full_name TEXT NOT NULL);\nINSERT INTO patients VALUES (1,'Lina Haddad');\nALTER TABLE patients ADD COLUMN first_name TEXT;\nUPDATE patients SET first_name='Lina' WHERE id=1;\nSELECT id, full_name, first_name FROM patients;",
    quiz: [
      {
        questionAr: "ألف نسخة تطبيق باتصال قاعدة مباشر انهارت القاعدة. العلاج؟",
        questionEn:
          "A thousand app instances with direct DB connections collapsed it. Cure?",
        optionsAr: [
          "اتصالات أكثر",
          "حذف فهارس",
          "تجميع اتصالات محدود بمهلة وانتظار",
          "معاملات أطول",
        ],
        optionsEn: [
          "More connections",
          "Drop indexes",
          "Bounded connection pooling with timeout and queue",
          "Longer transactions",
        ],
        answer: 2,
        explanationAr: "مجمع يحمي قاعدة من إغراق اتصالات نجاح تطبيق.",
        explanationEn:
          "Pool protects database from app-success connection flood.",
      },
      {
        questionAr: "تقسيم عمود اسم بلا توقف حجوزات. النمط؟",
        questionEn: "Splitting name column without booking downtime. Pattern?",
        optionsAr: [
          "ترحيل ضخم واحد ذروة",
          "حذف عمود فورًا",
          "إيقاف تطبيق أسبوعًا",
          "توسع وكتابة مزدوجة وملء دفعات ثم انكماش لاحق",
        ],
        optionsEn: [
          "One huge peak migration",
          "Drop column immediately",
          "Stop app a week",
          "Expand, dual-write, batched backfill, later contract",
        ],
        answer: 3,
        explanationAr: "مراحل صغيرة تبقي قديمًا عاملًا حتى استقرار جديد.",
        explanationEn: "Small stages keep old working until new stabilizes.",
      },
      {
        questionAr: "احتياطية ساخنة لم تجرب ترقيتها قط. الحكم؟",
        questionEn: "Hot standby never test-promoted. Verdict?",
        optionsAr: [
          "وعد نظري؛ تمرين تجاوز دوري بزمن مقاس",
          "توافر مضمون",
          "لا حاجة لنسخ",
          "أسرع قراءة حتمًا",
        ],
        optionsEn: [
          "Theoretical promise; periodic failover drill with measured time",
          "Guaranteed availability",
          "No replication needed",
          "Certainly faster reads",
        ],
        answer: 0,
        explanationAr: "تجاوز فشل يمارس قبل حادث حقيقي.",
        explanationEn: "Failover is practiced before a real incident.",
      },
      {
        questionAr: "إنذارات كثيرة يكتمها الفريق. الإصلاح؟",
        questionEn: "Many alerts team mutes. Fix?",
        optionsAr: [
          "إنذارات أكثر",
          "إنذارات قليلة قابلة للتصرف بأثر وخطوة ومالك",
          "حذف مراقبة",
          "عتبات عشوائية",
        ],
        optionsEn: [
          "More alerts",
          "Few actionable alerts with impact, step, owner",
          "Delete monitoring",
          "Random thresholds",
        ],
        answer: 1,
        explanationAr: "إشارة قابلة للتصرف خير من ضجيج يخفي حقيقيًا.",
        explanationEn: "Actionable signal beats noise hiding the real one.",
      },
    ],
  },
  {
    slug: "choosing-database-design-review",
    titleAr:
      "اختيار قاعدة بيانات ومراجعة تصميم (Choosing a Database & Design Review): معايير وأنماط مضادة (Anti-Patterns)",
    titleEn:
      "Choosing a database and design review: criteria and anti-patterns",
    summaryAr:
      "قرار اختيار مهني لا موضة: شكل بيانات وأسئلة واتساق وحجم وتشغيل وفريق وكلفة، مقارنة علائقي ومستندي ومفتاح-قيمة ورسمي ومستودع، مراجعة تصميم بقائمة فحص، وأنماط مضادة تتكرر في كل مشروع.",
    summaryEn:
      "A professional choice, not fashion: data shape, questions, consistency, volume, operations, team, and cost; comparing relational, document, key-value, graph, and warehouse; design review by checklist; and anti-patterns repeating in every project.",
    duration: "60 دقيقة",
    source: "https://www.postgresql.org/docs/current/indexes.html",
    prerequisitesAr: ["نماذج بيانات وتوزيع وNoSQL ومستودعات."],
    prerequisitesEn: ["Data models, distribution, NoSQL, warehouses."],
    objectivesAr: [
      "بناء مصفوفة قرار اختيار بمعايير موزونة معلنة.",
      "مقارنة مرشحين بأسئلة واتساق وحجم وتشغيل وكلفة.",
      "مراجعة تصميم قائم بقائمة فحص سلامة وأداء وأمن وتشغيل.",
      "كشف أنماط مضادة شائعة وعلاجها.",
      "توثيق قرار معماري بمقايضات وبدائل مرفوضة.",
    ],
    objectivesEn: [
      "Build a choice decision matrix with declared weighted criteria.",
      "Compare candidates by questions, consistency, volume, operations, cost.",
      "Review an existing design by integrity, performance, security, operations checklist.",
      "Spot common anti-patterns and their cures.",
      "Document an architecture decision with trade-offs and rejected alternatives.",
    ],
    explanationAr: [
      "اختيار قاعدة يبدأ أسئلة لا أسماء منتجات: ما شكل البيانات وعلاقاتها؟ ما الأسئلة الغالبة وحداثتها؟ ما اتساق لا يقبل مساومة؟ ما حجم وكتابة اليوم وغدًا بقياس؟ ما خبرة فريق وتشغيل ونسخ واستعادة؟ منتج يلمع في عرض قد يخنق فريقًا صغيرًا تشغيلًا.",
      "علائقي افتراضي أعمال مترابطة وقيود ومعاملات وأسئلة مرنة. مستندي كيانات متداخلة تقرأ كاملة بأسئلة معروفة. مفتاح-قيمة وصول مفتاحي هائل قصير العمر. رسمي مسارات علاقات. مستودع تحليل سنوات. تعدد نماذج عند حدود واضحة لا هروبًا من تصميم.",
      "مراجعة تصميم قائمة فحص: مفاتيح وقيود وتطبيع أو تكرار موثق، فهارس بأسئلة مقاسة، معاملات حدود وعزل وإعادة، أمن أدوار وصفوف وحقن، نسخ واستعادة مجربة، مراقبة وترحيل وتجاوز فشل، وكلفة نمو. مراجعة بلا أدلة قياس واختبار رأي لا هندسة.",
      "أنماط مضادة متكررة: جدول عملاق لكل شيء، قيم مفصولة بفواصل، مفتاح طبيعي متغير، فهرس لكل عمود، منطق في محفزات مخفية، توزيع قبل حاجة، واختيار بالموضة. كل نمط علاج تعلمته في درس سابق؛ المراجعة تربطها قرارًا واحدًا موثقًا.",
    ],
    explanationEn: [
      "Choosing a database starts with questions, not product names: data shape and relations? Dominant questions and freshness? Non-negotiable consistency? Volume and writes today and tomorrow, measured? Team expertise, operations, backup and restore? A product shining in a demo may choke a small team operationally.",
      "Relational is default for interrelated business, constraints, transactions, flexible questions. Document for nested entities read whole with known questions. Key-value for huge short-lived keyed access. Graph for relationship paths. Warehouse for years of analysis. Multiple models at clear boundaries, not escaping design.",
      "Design review checklist: keys, constraints, normalization or documented duplication; indexes by measured questions; transaction boundaries, isolation, retry; security roles, rows, injection; tested backup and restore; monitoring, migration, failover; growth cost. Review without measurement and test evidence is opinion, not engineering.",
      "Repeating anti-patterns: giant table for everything, comma-separated values, changing natural key, index per column, hidden trigger logic, distribution before need, choosing by fashion. Each cure was learned in an earlier lesson; review connects them into one documented decision.",
    ],
    sections: [
      {
        title: {
          ar: "مصفوفة قرار لعيادة فروع",
          en: "Decision matrix for a branch clinic",
        },
        paragraphs: {
          ar: [
            "معايير موزونة: سلامة حجوزات وفواتير وزن عالٍ، أسئلة تقارير مرنة، فريق صغير تشغيل، نمو فروع متوسط. علائقي يتفوق بوضوح، ومستودع لاحق للتحليل، وجلسات مفتاح-قيمة عند حاجة مقاسة.",
            "وثق بدائل مرفوضة وأسبابها حتى لا يعاد نقاش بلا دليل جديد كل ربع سنة.",
          ],
          en: [
            "Weighted criteria: booking and invoice integrity high weight, flexible report questions, small-team operations, moderate branch growth. Relational wins clearly, warehouse later for analysis, key-value sessions on measured need.",
            "Document rejected alternatives and reasons so discussion does not repeat without new evidence every quarter.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Criteria (weight): integrity 5, flexible queries 4, team ops 4,\nscale 3, cost 3. Scores: Relational 5/5/5/4/4, Document 3/3/3/5/3,\nKey-value 2/1/4/5/4 => Relational primary; warehouse later for OLAP.",
          explanation: {
            ar: "مصفوفة موزونة تجعل قرارًا قابلًا للمراجعة لا ذوقًا.",
            en: "Weighted matrix making decision reviewable, not taste.",
          },
          expectedOutput: "Relational primary on declared criteria.",
        },
        table: {
          title: {
            ar: "قرار: مرشح لأي عمل غالب؟",
            en: "Decision: candidate for which dominant work?",
          },
          headers: {
            ar: ["العمل الغالب", "المرشح", "حسمه"],
            en: ["Dominant work", "Candidate", "Decider"],
          },
          rows: [
            {
              cellsAr: [
                "حجوزات وفواتير وقيود",
                "علائقي",
                "معاملات وسلامة وأسئلة مرنة",
              ],
              cellsEn: [
                "Bookings, invoices, constraints",
                "Relational",
                "Transactions, integrity, flexible questions",
              ],
            },
            {
              cellsAr: [
                "كتالوج متداخل يقرأ كاملًا",
                "مستندي",
                "وثيقة واحدة بأسئلة معروفة",
              ],
              cellsEn: [
                "Nested catalog read whole",
                "Document",
                "One document, known questions",
              ],
            },
            {
              cellsAr: [
                "جلسات ملايين قصيرة العمر",
                "مفتاح-قيمة",
                "وصول مفتاحي وانتهاء تلقائي",
              ],
              cellsEn: [
                "Millions of short-lived sessions",
                "Key-value",
                "Keyed access, automatic expiry",
              ],
            },
            {
              cellsAr: ["إحالات ومسارات علاقات", "رسمي", "عبور علاقات طبيعي"],
              cellsEn: [
                "Referrals and relationship paths",
                "Graph",
                "Natural edge traversal",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: أوزان معلنة قبل درجات",
            en: "Tip: declared weights before scores",
          },
          body: {
            ar: "اتفق على معايير وأوزانها قبل تقييم منتجات حتى لا تبرر نتيجة محبوبة بأثر رجعي.",
            en: "Agree criteria and weights before scoring products so a beloved result is not justified retroactively.",
          },
        },
      },
      {
        title: {
          ar: "مراجعة تصميم بقائمة فحص",
          en: "Design review by checklist",
        },
        paragraphs: {
          ar: [
            "راجع مخططًا بأسئلة: أين مفاتيح وقيود كل قاعدة؟ أي تكرار موثق بخطة؟ أي فهرس بسؤال مقاس؟ حدود معاملة وعزل وإعادة؟ أدوار وصفوف وحقن؟ استعادة مجربة متى؟ مراقبة وترحيل وتجاوز؟ كل إجابة بدليل أو مهمة.",
            "مراجعة مبكرة على ورق أرخص من إعادة تصميم بعد بيانات إنتاج واعتماد تطبيقات؛ راجع عند قرارات يصعب عكسها كمفتاح تجزئة ونموذج بيانات.",
          ],
          en: [
            "Review a schema by questions: where are keys and constraints per rule? Which duplication is documented with a plan? Which index by measured question? Transaction boundaries, isolation, retry? Roles, rows, injection? Restore tested when? Monitoring, migration, failover? Every answer with evidence or a task.",
            "Early paper review is cheaper than redesign after production data and app dependence; review at hard-to-reverse decisions like shard key and data model.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Design review checklist:\n[ ] Keys/constraints per business rule   [ ] Duplication documented\n[ ] Indexes by measured questions        [ ] Txn boundaries/isolation/retry\n[ ] Roles/RLS/injection                  [ ] Restore tested (date)\n[ ] Monitoring/migration/failover        [ ] Growth cost estimated",
          explanation: {
            ar: "قائمة فحص مراجعة بأدلة لا انطباعات.",
            en: "Review checklist with evidence, not impressions.",
          },
          expectedOutput: "Every box evidence or an owned task.",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: مراجعة بلا أدلة",
            en: "Warning: review without evidence",
          },
          body: {
            ar: "«يبدو سريعًا وآمنًا» رأي؛ خطة مقاسة واختبار حسابين واستعادة موثقة أدلة.",
            en: "'Looks fast and safe' is opinion; measured plan, two-account test, documented restore are evidence.",
          },
        },
      },
      {
        title: {
          ar: "أنماط مضادة وعلاجها",
          en: "Anti-patterns and cures",
        },
        paragraphs: {
          ar: [
            "قيم بفواصل في عمود تعالج بجدول ربط، ومفتاح بريد متغير بمعرف ثابت وفريد، وفهرس لكل عمود بأسئلة مقاسة وحذف ميت، ومحفزات مخفية بقيود إعلانية ومنطق تطبيق واضح.",
            "نمط مضاد أخطر: قاعدة واحدة لكل شيء قسرًا أو قاعدة جديدة لكل ميزة هروبًا؛ حدود نماذج واضحة بمزامنة موثقة توازن الطرفين.",
          ],
          en: [
            "Comma values in a column cure by junction table; changing email key by stable ID plus unique; index per column by measured questions and dropping dead; hidden triggers by declarative constraints and clear app logic.",
            "Most dangerous anti-pattern: one database forced for everything or a new database per feature as escape; clear model boundaries with documented sync balance both.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Anti-pattern -> Cure\nComma list column -> junction table\nEmail as PK -> stable id + UNIQUE email\nIndex every column -> measured questions, drop dead\nDistribute early -> one machine until measured insufficient",
          explanation: {
            ar: "أنماط مضادة شائعة وعلاج كل منها المباشر.",
            en: "Common anti-patterns and each direct cure.",
          },
          expectedOutput: "Review spots pattern, cure is known.",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: قرار موثق يتعلم",
            en: "Note: documented decision learns",
          },
          body: {
            ar: "سجل قرار معماري بسياق وبدائل ومقايضات وعواقب؛ مستقبل الفريق يشكر ماضيه الموثق.",
            en: "Record architecture decision with context, alternatives, trade-offs, consequences; future team thanks documented past.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: اختيار بالموضة أو عرض منتج",
          en: "Mistake: choosing by fashion or product demo",
        },
        body: {
          ar: "أسئلة بيانات واتساق وفريق وتشغيل تحسم؛ شعبية ليست دليل ملاءمة.",
          en: "Data questions, consistency, team, operations decide; popularity is not fit evidence.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: قاعدة جديدة لكل ميزة",
          en: "Mistake: new database per feature",
        },
        body: {
          ar: "مزامنة وتشغيل ونسخ تتضاعف؛ تعدد نماذج بحدود واضحة فقط.",
          en: "Sync, operations, backup multiply; multiple models only at clear boundaries.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مراجعة انطباعية بلا قياس",
          en: "Mistake: impressionistic review without measurement",
        },
        body: {
          ar: "خطة واختبار واستعادة أدلة؛ رأي بلا دليل يؤجل اكتشاف كارثة.",
          en: "Plan, test, restore are evidence; opinion without evidence postpones disaster discovery.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: مصفوفة قرار متجر",
          en: "Exercise: store decision matrix",
        },
        prompt: {
          ar: "متجر: طلبات ودفع صارم، كتالوج متغير الخصائص، جلسات كثيرة، تقارير سنوات، فريق صغير. ابن مصفوفة واختر أساسيًا ومساعدين لاحقين.",
          en: "Store: strict orders and payment, varying-attribute catalog, many sessions, years of reports, small team. Build matrix and choose primary plus later auxiliaries.",
        },
        requirements: {
          ar: ["أوزان معلنة وبدائل مرفوضة."],
          en: ["Declared weights and rejected alternatives."],
        },
        hint: {
          ar: "سلامة طلب ودفع وزن أعلى.",
          en: "Order and payment integrity highest weight.",
        },
        solution: {
          language: "text",
          code: "Weights: integrity 5, flexible queries 4, ops 4, scale 3, cost 3.\nPrimary relational (orders/payment/catalog JSONB where varying).\nLater: key-value sessions if measured, warehouse for years reports.\nRejected document-primary: payment constraints/transactions weaker fit.",
          explanation: {
            ar: "أساسي علائقي ومساعدون بحاجة مقاسة لاحقة.",
            en: "Relational primary, auxiliaries on later measured need.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: راجع تصميمًا مريضًا",
          en: "Exercise: review a sick design",
        },
        prompt: {
          ar: "تصميم: جدول واحد عملاق، هواتف بفواصل، بريد مفتاح، فهرس كل عمود، تطبيق كمالك، بلا نسخ مجرب. اكتب مراجعة بأولويات علاج.",
          en: "Design: one giant table, comma phones, email key, index every column, app as owner, no tested backup. Write prioritized remediation review.",
        },
        requirements: {
          ar: ["ترتيب بخطر لا سهولة فقط."],
          en: ["Order by risk, not ease only."],
        },
        hint: {
          ar: "أمن واستعادة قبل أداء تجميلي.",
          en: "Security and restore before cosmetic performance.",
        },
        solution: {
          language: "text",
          code: "P0: narrow app account; tested off-site backup/restore.\nP1: split entities, junction phones, stable id + unique email.\nP2: drop dead indexes by usage; add measured composite indexes.\nEvidence: two-account test, restore drill date, EXPLAIN ANALYZE.",
          explanation: {
            ar: "خطر أمن وفقد أولًا ثم سلامة ثم أداء.",
            en: "Security and loss risk first, then integrity, then performance.",
          },
        },
      },
    ],
    takeawaysAr: [
      "اختيار يبدأ أسئلة واتساقًا وفريقًا لا أسماء منتجات.",
      "علائقي افتراضي أعمال مترابطة وقيود وأسئلة مرنة.",
      "مصفوفة موزونة وبدائل مرفوضة توثق قرارًا قابلًا لمراجعة.",
      "مراجعة تصميم قائمة فحص بأدلة قياس واختبار واستعادة.",
      "أنماط مضادة معروفة وعلاجها معروف؛ راجع مبكرًا.",
    ],
    takeawaysEn: [
      "Choice starts with questions, consistency, team—not product names.",
      "Relational default for interrelated business, constraints, flexible questions.",
      "Weighted matrix and rejected alternatives document a reviewable decision.",
      "Design review is a checklist with measurement, test, restore evidence.",
      "Anti-patterns are known with known cures; review early.",
    ],
    glossary: [
      {
        term: "Decision matrix",
        definition: {
          ar: "مصفوفة قرار بمعايير موزونة معلنة.",
          en: "Choice matrix with declared weighted criteria.",
        },
      },
      {
        term: "Anti-pattern",
        definition: {
          ar: "نمط مضاد شائع ضار بعلاج معروف.",
          en: "Common harmful pattern with known cure.",
        },
      },
      {
        term: "Design review",
        definition: {
          ar: "مراجعة تصميم بقائمة فحص وأدلة.",
          en: "Checklist review with evidence.",
        },
      },
      {
        term: "Architecture decision record",
        definition: {
          ar: "سجل قرار بسياق وبدائل ومقايضات.",
          en: "Decision record with context, alternatives, trade-offs.",
        },
      },
      {
        term: "Polyglot persistence",
        definition: {
          ar: "تعدد نماذج بحدود واضحة ومزامنة موثقة.",
          en: "Multiple models at clear boundaries, documented sync.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "-- Sanad Academy — Database Fundamentals demo: reviewable schema core\nCREATE TABLE patients (\n  id INTEGER PRIMARY KEY, email TEXT NOT NULL UNIQUE, full_name TEXT NOT NULL);\nCREATE TABLE appointments (\n  id INTEGER PRIMARY KEY, patient_id INTEGER NOT NULL REFERENCES patients(id),\n  doctor_id INTEGER NOT NULL, starts_at TEXT NOT NULL, status TEXT NOT NULL,\n  UNIQUE (doctor_id, starts_at));\nCREATE INDEX idx_appt_doctor_time ON appointments (doctor_id, starts_at);\nSELECT 'design core ready for review';",
    quiz: [
      {
        questionAr:
          "منتج مشهور بعرض مبهر وفريق صغير وبيانات مترابطة صارمة. الحسم؟",
        questionEn:
          "Famous product, dazzling demo, small team, strict interrelated data. Decider?",
        optionsAr: [
          "شهرة فقط",
          "عرض فقط",
          "أحدث إصدار",
          "معايير موزونة: سلامة وأسئلة وتشغيل فريق وكلفة",
        ],
        optionsEn: [
          "Popularity only",
          "Demo only",
          "Newest release",
          "Weighted criteria: integrity, questions, team ops, cost",
        ],
        answer: 3,
        explanationAr: "ملاءمة مقاسة لا شعبية تحسم اختيار قاعدة.",
        explanationEn: "Measured fit, not popularity, decides database choice.",
      },
      {
        questionAr: "هواتف بفواصل وبريد مفتاح وفهرس كل عمود. مراجعة صحيحة؟",
        questionEn:
          "Comma phones, email key, index every column. Correct review?",
        optionsAr: [
          "أنماط مضادة: جدول ربط ومعرف ثابت وفهارس مقاسة",
          "تصميم مثالي",
          "أضف فهارس أكثر",
          "احذف قيودًا",
        ],
        optionsEn: [
          "Anti-patterns: junction table, stable ID, measured indexes",
          "Perfect design",
          "Add more indexes",
          "Drop constraints",
        ],
        answer: 0,
        explanationAr: "كل نمط مضاد له علاج معروف من دروس سابقة.",
        explanationEn:
          "Each anti-pattern has a known cure from earlier lessons.",
      },
      {
        questionAr: "مراجعة تقول يبدو آمنًا وسريعًا بلا اختبار. الحكم؟",
        questionEn: "Review says looks safe and fast without testing. Verdict?",
        optionsAr: [
          "اعتماد فوري",
          "رأي لا هندسة؛ أدلة خطة وحسابين واستعادة",
          "يكفي انطباع خبير",
          "أجل كل شيء",
        ],
        optionsEn: [
          "Immediate approval",
          "Opinion, not engineering; plan, two-account, restore evidence",
          "Expert impression suffices",
          "Postpone everything",
        ],
        answer: 1,
        explanationAr: "أدلة قياس واختبار تميز مراجعة مهنية.",
        explanationEn:
          "Measurement and test evidence distinguish professional review.",
      },
      {
        questionAr: "قاعدة جديدة لكل ميزة هروبًا من تصميم. الخطر؟",
        questionEn: "New database per feature escaping design. Danger?",
        optionsAr: [
          "سرعة مضمونة",
          "اتساق أقوى تلقائيًا",
          "مزامنة وتشغيل ونسخ تتضاعف بلا حدود واضحة",
          "لا خطر",
        ],
        optionsEn: [
          "Guaranteed speed",
          "Automatically stronger consistency",
          "Sync, operations, backup multiply without clear boundaries",
          "No danger",
        ],
        answer: 2,
        explanationAr: "تعدد نماذج بحدود ومزامنة موثقة فقط.",
        explanationEn:
          "Multiple models only with boundaries and documented sync.",
      },
    ],
  },
  {
    slug: "capstone-clinic-database",
    titleAr:
      "المشروع الختامي (Capstone): قاعدة عيادة متكاملة من متطلبات إلى تشغيل آمن بروبرك 100",
    titleEn:
      "Capstone: a complete clinic database from requirements to safe operations, 100-point rubric",
    summaryAr:
      "مشروع ختامي يجمع الكورس كله: متطلبات ومخطط ER وتطبيع وDDL بقيود وفهارس مقاسة ومعاملات حجز آمنة وأمن أدوار وصفوف ونسخ مجرب ومراقبة، بروبرك 100 نقطة وبوابة 60% وشهادة إتمام.",
    summaryEn:
      "A capstone integrating the whole course: requirements, ER diagram, normalization, DDL with constraints, measured indexes, safe booking transactions, role and row security, tested backup and monitoring, with a 100-point rubric, 60% gate, and completion certificate.",
    duration: "150 دقيقة",
    source: "https://www.postgresql.org/docs/current/tutorial.html",
    prerequisitesAr: [
      "كل دروس الكورس: نمذجة وتطبيع وفهارس ومعاملات وأمن وتشغيل.",
    ],
    prerequisitesEn: [
      "All course lessons: modeling, normalization, indexes, transactions, security, operations.",
    ],
    objectivesAr: [
      "تحويل متطلبات عيادة فروع إلى ER ومخطط مطبع مبرر.",
      "تنفيذ DDL بقيود وفهارس مقاسة بخطط تنفيذ.",
      "بناء حجز ذري آمن من سباق وحقن وتراجع قابل لإعادة.",
      "تطبيق أدوار وأمن صفوف واختباره بحسابين.",
      "توثيق نسخ واستعادة مجربة ومراقبة وقرارات تصميم.",
    ],
    objectivesEn: [
      "Turn branch-clinic requirements into ER and justified normalized schema.",
      "Implement DDL with constraints and indexes measured by plans.",
      "Build atomic booking safe from races and injection with retryable rollback.",
      "Apply roles and row security tested with two accounts.",
      "Document tested backup/restore, monitoring, and design decisions.",
    ],
    explanationAr: [
      "المشروع عيادة فروع: مرضى وأطباء وتخصصات ومواعيد ووصفات وفواتير وفروع وموظفون. تبدأ متطلبات وأسئلة استثناء ومخطط ER بكاردينالية ومشاركة، ثم تحويل علائقي وتطبيع حتى BCNF أو تكرار موثق مبرر، وكل قرار بسؤال عمل أو خطر سلامة.",
      "تنفيذ DDL بقيود إعلانية كاملة وفريد يمنع حجزًا مزدوجًا، وفهارس مركبة بأسئلة مقاسة وخطط EXPLAIN قبل وبعد، وحجز معاملة قصيرة بمعاملات مربوطة وإلغاء تكرار وإعادة محاولة آمنة عند تراجع.",
      "أمن بأدوار ضيقة وأمن صفوف فروع مختبر بحسابين، وتشفير نقل وسكون وأسرار خارج شيفرة، وتدقيق وصول حساس. تشغيل بنسخ واستعادة مجربة موثقة بزمن وعدد صفوف، ومراقبة مؤشرات ذهبية وإنذارات مالك وخطوة.",
      "روبرك 100: نمذجة وتطبيع ومخطط 25، قيود وفهارس مقاسة 20، معاملات وحجز آمن 20، أمن أدوار وصفوف وحقن 15، نسخ واستعادة ومراقبة 10، توثيق قرارات وعرض 10. بوابة اجتياز 60% وشهادة إتمام، وخارطة تعلم تالية نحو محرك إنتاجي متخصص وتحليل بيانات فوق أساس صلب.",
    ],
    explanationEn: [
      "The project is a branch clinic: patients, doctors, specialties, appointments, prescriptions, invoices, branches, staff. Start with requirements, exception questions, and an ER diagram with cardinality and participation, then relational mapping and normalization to BCNF or justified documented duplication, every decision by business question or integrity risk.",
      "Implement DDL with complete declarative constraints and unique preventing double booking, composite indexes by measured questions with EXPLAIN plans before and after, and short booking transactions with bound parameters, idempotency, and safe retry on rollback.",
      "Security with narrow roles and branch row security tested with two accounts, transit and rest encryption, secrets outside code, sensitive-access audit. Operations with tested backup and restore documented by time and row counts, golden-signal monitoring, and alerts with owner and step.",
      "Rubric of 100: modeling, normalization, schema 25; constraints and measured indexes 20; transactions and safe booking 20; role, row, and injection security 15; backup, restore, monitoring 10; decision documentation and presentation 10. A 60% pass gate and completion certificate, with a next learning path toward a specialized production engine and data analysis over a solid foundation.",
    ],
    sections: [
      {
        title: {
          ar: "مخطط وبذرة قابلان لإعادة البناء",
          en: "Rebuildable schema and seed",
        },
        paragraphs: {
          ar: [
            "سكربت بناء واحد يعيد إنشاء قاعدة العيادة من صفر بقيودها وفهارسها وبذرة اختبار، يعاد تشغيله على بيئة جديدة بثقة. أصل هندسي لا تجربة عابرة على جهاز واحد.",
            "بذرة صغيرة واقعية تغطي فروعًا وتخصصات وحالات مواعيد وفواتير، وتسمح باختبار قيود وسباق حجز وأمن صفوف آليًا.",
          ],
          en: [
            "One build script recreates the clinic database from scratch with constraints, indexes, and test seed, re-runnable confidently on a new environment. An engineering asset, not a passing experiment on one machine.",
            "A small realistic seed covering branches, specialties, appointment statuses, and invoices enables automated testing of constraints, booking races, and row security.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "CREATE TABLE branches (id INTEGER PRIMARY KEY, name TEXT NOT NULL UNIQUE);\nCREATE TABLE specialties (id INTEGER PRIMARY KEY, name TEXT NOT NULL UNIQUE);\nCREATE TABLE patients (\n  id INTEGER PRIMARY KEY, full_name TEXT NOT NULL,\n  email TEXT NOT NULL UNIQUE, phone TEXT NOT NULL UNIQUE);\nCREATE TABLE doctors (\n  id INTEGER PRIMARY KEY, full_name TEXT NOT NULL,\n  specialty_id INTEGER NOT NULL REFERENCES specialties(id),\n  branch_id INTEGER NOT NULL REFERENCES branches(id));\nCREATE TABLE appointments (\n  id INTEGER PRIMARY KEY,\n  patient_id INTEGER NOT NULL REFERENCES patients(id),\n  doctor_id INTEGER NOT NULL REFERENCES doctors(id),\n  branch_id INTEGER NOT NULL REFERENCES branches(id),\n  starts_at TEXT NOT NULL, ends_at TEXT NOT NULL,\n  status TEXT NOT NULL CHECK (status IN ('pending','confirmed','completed','cancelled')),\n  CHECK (ends_at > starts_at), UNIQUE (doctor_id, starts_at));\nCREATE INDEX idx_appt_doctor_time ON appointments (doctor_id, starts_at);\nCREATE INDEX idx_appt_branch_time ON appointments (branch_id, starts_at);",
          explanation: {
            ar: "نواة مخطط عيادة مطبع بقيود وفهارس أساسية.",
            en: "Normalized clinic schema core with constraints and core indexes.",
          },
          expectedOutput:
            "Rebuildable clinic core with double-booking prevented.",
        },
        table: {
          title: {
            ar: "روبرك المشروع الختامي",
            en: "Capstone rubric",
          },
          headers: {
            ar: ["المعيار", "النقاط", "دليل الإنجاز"],
            en: ["Criterion", "Points", "Evidence"],
          },
          rows: [
            {
              cellsAr: [
                "نمذجة وتطبيع ومخطط",
                "25",
                "ER بكاردينالية وBCNF أو تكرار موثق",
              ],
              cellsEn: [
                "Modeling, normalization, schema",
                "25",
                "ER with cardinality, BCNF or documented duplication",
              ],
            },
            {
              cellsAr: [
                "قيود وفهارس مقاسة",
                "20",
                "قيود إعلانية وخطط قبل وبعد",
              ],
              cellsEn: [
                "Constraints and measured indexes",
                "20",
                "Declarative constraints, before/after plans",
              ],
            },
            {
              cellsAr: [
                "معاملات وحجز آمن",
                "20",
                "ذرية وفريد وإلغاء تكرار وإعادة آمنة",
              ],
              cellsEn: [
                "Transactions and safe booking",
                "20",
                "Atomicity, unique, idempotency, safe retry",
              ],
            },
            {
              cellsAr: [
                "أمن أدوار وصفوف وحقن",
                "15",
                "حسابان مختبران ومعاملات مربوطة",
              ],
              cellsEn: [
                "Role, row, injection security",
                "15",
                "Two accounts tested, bound parameters",
              ],
            },
            {
              cellsAr: [
                "نسخ واستعادة ومراقبة",
                "10",
                "استعادة موثقة بزمن وإنذارات مالك",
              ],
              cellsEn: [
                "Backup, restore, monitoring",
                "10",
                "Documented restore time, owned alerts",
              ],
            },
            {
              cellsAr: [
                "توثيق قرارات وعرض",
                "10",
                "بدائل ومقايضات وحدود معلنة",
              ],
              cellsEn: [
                "Decision documentation and presentation",
                "10",
                "Alternatives, trade-offs, declared limits",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: أدلة لكل نقطة روبرك",
            en: "Tip: evidence for every rubric point",
          },
          body: {
            ar: "مخطط وخطة واختبار حسابين وسجل استعادة أدلة؛ ادعاء بلا دليل لا يمنح نقطة.",
            en: "Diagram, plan, two-account test, restore log are evidence; claim without evidence earns no point.",
          },
        },
      },
      {
        title: {
          ar: "حجز ذري آمن من سباق وحقن",
          en: "Atomic booking safe from race and injection",
        },
        paragraphs: {
          ar: [
            "معاملة قصيرة تدخل موعدًا وفاتورة بمعاملات مربوطة ومفتاح طلب فريد، وفريد طبيب ووقت يحسم سباقًا، وتراجع يعاد بأمان بوقت بديل. اختبار تزامن يطلق حجزين معًا ويتحقق واحدًا فقط نجح.",
            "مدخل بحث خبيث في اختبار حقن يبقى بيانات خاملة، وفرز أعمدة بقائمة سماح. أمن مثبت باختبار لا بوعد شيفرة.",
          ],
          en: [
            "Short transaction inserting appointment and invoice with bound parameters and unique request key; doctor-time unique decides races; rollback retries safely with alternative time. A concurrency test fires two bookings together verifying exactly one succeeded.",
            "Malicious search input in an injection test stays inert data; column sorting by allowlist. Security proven by test, not code promise.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "BEGIN;\nINSERT INTO appointments (id, patient_id, doctor_id, branch_id, starts_at, ends_at, status)\nVALUES (601, 1, 7, 1, '2027-02-01 09:00', '2027-02-01 09:30', 'confirmed');\nINSERT INTO invoices (id, appointment_id, issued_at) VALUES (9101, 601, '2027-02-01');\nCOMMIT;  -- unique doctor/time + bound parameters in app code",
          explanation: {
            ar: "حجز وفاتورة ذريًا وفريد يحسم سباق وقت طبيب.",
            en: "Booking and invoice atomically; unique decides doctor-time race.",
          },
          expectedOutput: "Exactly one concurrent booking succeeds.",
        },
        callout: {
          kind: "security",
          title: {
            ar: "تحذير: اختبر سباقًا وحقنًا فعليًا",
            en: "Warning: actually test race and injection",
          },
          body: {
            ar: "حجزان متزامنان ومدخل حقن في اختبارات آلية؛ سلامة مدعاة بلا اختبار سباق وهم.",
            en: "Two concurrent bookings and injection input in automated tests; claimed safety without race test is illusion.",
          },
        },
      },
      {
        title: {
          ar: "أمن وتشغيل وعرض قرارات",
          en: "Security, operations, and decision presentation",
        },
        paragraphs: {
          ar: [
            "أدوار استقبال وطبيب ومحاسب وتقارير بأقل امتياز، وأمن صفوف فروع يختبر بحسابين قراءة وكتابة، وأسرار خارج شيفرة وتدقيق حساس. نسخة تستعاد على بيئة منفصلة بزمن وعدد صفوف موثقين وإنذارات بمالك وخطوة.",
            "عرض أخير يشرح قرارات ومقايضات وحدود: لماذا علائقي، أين تكرار موثق، ما مستوى عزل، ما RPO وRTO، وما تالٍ عند نمو فروع. مهندس يعرف حدود تصميمه أثمن من تصميم يدعي كمالًا.",
          ],
          en: [
            "Reception, doctor, accountant, reports roles with least privilege; branch row security tested with two accounts read and write; secrets outside code and sensitive audit. A backup restored on a separate environment with documented time and row counts; alerts with owner and step.",
            "Final presentation explains decisions, trade-offs, limits: why relational, where documented duplication, what isolation level, what RPO and RTO, what is next as branches grow. An engineer knowing design limits is worth more than a design claiming perfection.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Evidence pack:\n- ER diagram + normalization notes + build script + seed\n- EXPLAIN before/after for doctor-week and branch-day queries\n- Concurrency test: 2 bookings same slot -> 1 success\n- Two-account RLS test (read + write) + injection test\n- Restore drill log: date, duration, row counts verified",
          explanation: {
            ar: "حزمة أدلة تغطي كل معيار روبرك بدليل قابل فحص.",
            en: "Evidence pack covering every rubric criterion checkably.",
          },
          expectedOutput: "Every rubric point backed by evidence.",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: بوابة 60% وشهادة",
            en: "Note: 60% gate and certificate",
          },
          body: {
            ar: "اجتياز بوابات الوحدات والمشروع بروبرك 100 عند 60% فأعلى يمنح شهادة إتمام أساسيات قواعد البيانات.",
            en: "Passing unit gates and the 100-point project at 60% or above grants the Database Fundamentals completion certificate.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: مشروع بلا أدلة اختبار",
          en: "Mistake: project without test evidence",
        },
        body: {
          ar: "مخطط جميل بلا سباق وحقن وحسابين واستعادة ادعاءات؛ حزمة أدلة لكل روبرك.",
          en: "Beautiful schema without race, injection, two-account, restore evidence is claims; evidence pack per rubric.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نسخ لم تستعد في مشروع ختامي",
          en: "Mistake: backup never restored in capstone",
        },
        body: {
          ar: "تشغيل مدعى بلا استعادة موثقة ناقص؛ استعد على بيئة منفصلة ووثق زمنًا وصفوفًا.",
          en: "Claimed operations without documented restore is incomplete; restore separately documenting time and rows.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: حدود تصميم مخفية في عرض",
          en: "Mistake: hidden design limits in presentation",
        },
        body: {
          ar: "ادعاء كمال ينهار بسؤال نمو؛ أعلن مقايضات وحدودًا وخطوة تالية بثقة.",
          en: "Perfection claims collapse on a growth question; declare trade-offs, limits, next step confidently.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: اختبار سباق حجز",
          en: "Exercise: booking race test",
        },
        prompt: {
          ar: "صمم اختبارًا آليًا يطلق حجزين متزامنين لطبيب ووقت واحدين ويتحقق نجاح واحد وتراجع آخر بلا فاتورة يتيمة.",
          en: "Design an automated test firing two concurrent bookings for one doctor and time, verifying one success and other rollback with no orphan invoice.",
        },
        requirements: {
          ar: ["فحص فواتير يتيمة بعد السباق."],
          en: ["Check orphan invoices after race."],
        },
        hint: {
          ar: "فريد ومعاملة ذرية يحسمان؛ اختبار يثبت.",
          en: "Unique and atomic transaction decide; test proves.",
        },
        solution: {
          language: "text",
          code: "Fire two booking transactions concurrently (same doctor/time,\ndifferent patients/request keys). Assert: exactly 1 COMMIT,\n1 rollback on unique violation, appointments count for slot = 1,\ninvoices join appointments with zero orphans.",
          explanation: {
            ar: "سباق مثبت باختبار لا بوعد تصميم.",
            en: "Race proven by test, not design promise.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: عرض قرارات بخمس دقائق",
          en: "Exercise: five-minute decision presentation",
        },
        prompt: {
          ar: "اكتب مخطط عرض: مشكلة ونموذج وقيود وفهارس مقاسة وحجز آمن وأمن واستعادة وحدود وتالٍ، بدليل واحد لكل قسم.",
          en: "Write presentation outline: problem, model, constraints, measured indexes, safe booking, security, restore, limits, next step, one evidence per section.",
        },
        requirements: {
          ar: ["حد تصميم واحد معلن صراحة."],
          en: ["One explicitly declared design limit."],
        },
        hint: {
          ar: "دليل لكل ادعاء وحد بثقة.",
          en: "Evidence per claim and a confident limit.",
        },
        solution: {
          language: "text",
          code: "Problem/ER -> schema/BCNF -> constraints + EXPLAIN evidence ->\nrace test -> two-account RLS + injection test -> restore log ->\nlimits (single leader, nightly warehouse) -> next (standby, OLAP).",
          explanation: {
            ar: "عرض قرارات بأدلة وحدود وتالٍ واضح.",
            en: "Decision presentation with evidence, limits, clear next step.",
          },
        },
      },
    ],
    takeawaysAr: [
      "مشروع متكامل يربط نمذجة وتطبيعًا وقيودًا وفهارس ومعاملات وأمنًا وتشغيلًا.",
      "روبرك 100 بأدلة لكل معيار وبوابة اجتياز 60%.",
      "حجز ذري بفريد وإلغاء تكرار يثبت باختبار سباق.",
      "أمن صفوف يختبر بحسابين واستعادة توثق بزمن وصفوف.",
      "حدود ومقايضات معلنة جزء نضج هندسي لا ضعف عرض.",
    ],
    takeawaysEn: [
      "Integrated project linking modeling, normalization, constraints, indexes, transactions, security, operations.",
      "100-point rubric with evidence per criterion and 60% pass gate.",
      "Atomic booking with unique and idempotency proven by race test.",
      "Row security tested with two accounts; restore documented by time and rows.",
      "Declared limits and trade-offs are engineering maturity, not presentation weakness.",
    ],
    glossary: [
      {
        term: "Capstone",
        definition: {
          ar: "مشروع ختامي يجمع مهارات الكورس كلها.",
          en: "Final project integrating all course skills.",
        },
      },
      {
        term: "Rubric",
        definition: {
          ar: "روبرك معايير تقييم بنقاط وأدلة.",
          en: "Scoring criteria with points and evidence.",
        },
      },
      {
        term: "Evidence pack",
        definition: {
          ar: "حزمة أدلة مخططات وخطط واختبارات وسجلات.",
          en: "Diagrams, plans, tests, and logs evidence bundle.",
        },
      },
      {
        term: "Pass gate",
        definition: {
          ar: "بوابة اجتياز عند 60% فأعلى.",
          en: "Pass threshold at 60% or above.",
        },
      },
      {
        term: "Design limits",
        definition: {
          ar: "حدود تصميم ومقايضات معلنة بوعي.",
          en: "Consciously declared design limits and trade-offs.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "-- Sanad Academy — Database Fundamentals capstone core\nCREATE TABLE branches (id INTEGER PRIMARY KEY, name TEXT NOT NULL UNIQUE);\nCREATE TABLE specialties (id INTEGER PRIMARY KEY, name TEXT NOT NULL UNIQUE);\nCREATE TABLE patients (id INTEGER PRIMARY KEY, full_name TEXT NOT NULL,\n  email TEXT NOT NULL UNIQUE, phone TEXT NOT NULL UNIQUE);\nCREATE TABLE doctors (id INTEGER PRIMARY KEY, full_name TEXT NOT NULL,\n  specialty_id INTEGER NOT NULL REFERENCES specialties(id),\n  branch_id INTEGER NOT NULL REFERENCES branches(id));\nCREATE TABLE appointments (\n  id INTEGER PRIMARY KEY, patient_id INTEGER NOT NULL REFERENCES patients(id),\n  doctor_id INTEGER NOT NULL REFERENCES doctors(id),\n  branch_id INTEGER NOT NULL REFERENCES branches(id),\n  starts_at TEXT NOT NULL, ends_at TEXT NOT NULL,\n  status TEXT NOT NULL CHECK (status IN ('pending','confirmed','completed','cancelled')),\n  CHECK (ends_at > starts_at), UNIQUE (doctor_id, starts_at));\nCREATE TABLE invoices (id INTEGER PRIMARY KEY,\n  appointment_id INTEGER NOT NULL REFERENCES appointments(id), issued_at TEXT NOT NULL);\nCREATE INDEX idx_appt_doctor_time ON appointments (doctor_id, starts_at);\nINSERT INTO branches VALUES (1,'Main');\nINSERT INTO specialties VALUES (1,'Cardiology');\nINSERT INTO patients VALUES (1,'Lina Haddad','lina@example.com','+201001112233');\nINSERT INTO doctors VALUES (7,'Dr. Sara Nabil',1,1);\nBEGIN;\nINSERT INTO appointments VALUES (601,1,7,1,'2027-02-01 09:00','2027-02-01 09:30','confirmed');\nINSERT INTO invoices VALUES (9101,601,'2027-02-01');\nCOMMIT;\nSELECT COUNT(*) FROM appointments WHERE status='confirmed';",
    quiz: [
      {
        questionAr:
          "روبرك مشروع: نمذجة 25 وقيود وفهارس 20 ومعاملات 20 وأمن 15 وتشغيل 10 وتوثيق 10. المجموع وبوابة؟",
        questionEn:
          "Project rubric: modeling 25, constraints/indexes 20, transactions 20, security 15, operations 10, documentation 10. Total and gate?",
        optionsAr: [
          "100 نقطة وبوابة اجتياز 60%",
          "90 وبوابة 50%",
          "100 بلا بوابة",
          "60 وبوابة 100%",
        ],
        optionsEn: [
          "100 points and 60% pass gate",
          "90 and 50% gate",
          "100 with no gate",
          "60 and 100% gate",
        ],
        answer: 0,
        explanationAr: "مجموع المعايير مئة والاجتياز عند ستين فأعلى.",
        explanationEn: "Criteria sum to one hundred; pass at sixty or above.",
      },
      {
        questionAr:
          "حجزان متزامنان لوقت طبيب واحد في مشروعك. دليل سلامة مقبول؟",
        questionEn:
          "Two concurrent bookings for one doctor slot in your project. Acceptable safety evidence?",
        optionsAr: [
          "ادعاء تصميم فقط",
          "اختبار سباق آلي يثبت نجاح واحد وبلا فاتورة يتيمة",
          "فحص تطبيق متسلسل",
          "لقطة شاشة مخطط",
        ],
        optionsEn: [
          "Design claim only",
          "Automated race test proving one success and no orphan invoice",
          "Sequential app check",
          "Schema screenshot",
        ],
        answer: 1,
        explanationAr: "سباق يثبت باختبار تزامن فعلي.",
        explanationEn: "Race is proven by actual concurrency test.",
      },
      {
        questionAr: "أمن صفوف فروع في مشروع ختامي يثبت بـ؟",
        questionEn: "Branch row security in capstone is proven by?",
        optionsAr: [
          "قراءة سياسة فقط",
          "حساب مدير واحد",
          "اختبار حسابين قراءة وكتابة عبر فروع",
          "إخفاء واجهة",
        ],
        optionsEn: [
          "Reading policy only",
          "One admin account",
          "Two-account read and write test across branches",
          "Hiding interface",
        ],
        answer: 2,
        explanationAr: "من يرى ومن لا يرى كلاهما يختبر فعليًا.",
        explanationEn: "Who sees and who must not are both actually tested.",
      },
      {
        questionAr: "نسخ مشروع لم تستعد قط. أثر روبرك تشغيل؟",
        questionEn: "Project backup never restored. Operations rubric effect?",
        optionsAr: [
          "نقاط كاملة بحجم ملفات",
          "لا أثر",
          "أمن أقوى",
          "دليل ناقص؛ استعادة موثقة بزمن وصفوف مطلوبة",
        ],
        optionsEn: [
          "Full points by file size",
          "No effect",
          "Stronger security",
          "Incomplete evidence; documented restore with time and rows required",
        ],
        answer: 3,
        explanationAr: "قيمة نسخ تثبت باستعادة ناجحة موثقة فقط.",
        explanationEn:
          "Backup value proven only by documented successful restore.",
      },
    ],
  },
];
